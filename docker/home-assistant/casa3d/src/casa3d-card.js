// casa3d-card — la casa in 3D dentro Home Assistant (three.js).
//
// Geometria: /local/casa3d.json, generato da tools/piantina.py (stessa fonte della piantina 2D:
// mappa del robot + mobili/porte indicati a mano sulla griglia). Unità: 1 = 16.4 mm.
// Stanze: tocco = accendi/spegni la luce della stanza, tieni premuto = dettagli (more-info).
// La luce di ogni stanza illumina davvero la scena, col colore e la luminosità reali.
//
// Config:
//   type: custom:casa3d-card
//   height: 70vh                       # altezza della card
//   geometry: /local/casa3d.json       # opzionale
//   textures: /local/casa3d/           # opzionale: pavimento.jpg / terrazzo.jpg (dalle foto); false = solo generate
//   quality: high                      # high (default): ombre di contatto, bagliore delle luci; low: per tablet lenti
//   weather: weather.forecast_casa     # opzionale: temperatura nell'intestazione, pioggia e neve intorno alla casa,
//                                      # luce più bassa col brutto tempo (è la condizione prevista, non un sensore)
//   weather_effects: true              # false = niente pioggia e neve
//   north: 0                           # verso dove guarda il lato ALTO della piantina, in gradi bussola (0 = nord, 90 = est)
//                                      # serve per far entrare il sole vero (sun.sun) dal lato giusto
//   tv: { soggiorno: media_player.xxx } # opzionale; tocco = accendi/spegni, tieni premuto = volume, app e sorgenti
//   tv_apps: [Netflix, YouTube]        # opzionale: app in evidenza nel pannello della TV
//   robot:                             # opzionale: il robot aspirapolvere dal vivo, nella posizione vera
//     vacuum: vacuum.xxx
//     map: camera.xxx_map              # attributi vacuum_position / charger_position (mm), integrazione Dreame
//   lamps:                             # opzionale: lampadari veri, ogni lampadina si tocca da sola
//     - { name: Sopra il tavolo, room: soggiorno, at: [tavolo], entities: [light.a, light.b] }
//       # at: mobili della stanza (media dei centri) | center (centro stanza) | omesso = etichetta stanza
//       # style: cupola (default) | onde | foglia | globo | sospensione — modelli in src/luci.js
//       # height: altezza in cm (default a filo del soffitto; sospensione 165)
//   (tocco = accendi/spegni; tieni premuto = pannello con luminosità, tavolozza e lampadine)
//   objects:                           # opzionale: altri dispositivi, ognuno col suo pulsante e il suo mobile toccabile
//     - { name: Lavatrice, icon: mdi:washing-machine, entity: switch.xxx, kind: lavatrice }   # oppure pos: [x, z]
//   cameras:                           # opzionale: telecamere; tocco = video dal vivo
//     - { name: Terrazzo, entity: camera.xxx, pos: [516, 218], height: 235, to: [700, 300] }
//   tree: switch.xxx                   # opzionale: toccando l'albero accendi/spegni le sue luci vere
//   terrace_lights: light.xxx          # opzionale: luci sulla ringhiera del terrazzo (tocco = accendi/spegni, tieni premuto = colori)
//   scenes:                            # opzionale: barra delle scene in basso
//     - { name: Cena, icon: mdi:silverware-fork-knife, entity: script.scena_cena, color: '#ffab5e' }   # color: pallino
//     - { name: Esco, icon: mdi:exit-run, entity: script.jarvis_esco, confirm: true }
//
// Build: cd casa3d && npm ci && npm run build  ->  www/casa3d-card.js

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { MMU, setMMU, setRound, cm, tileTex, SURF, worldUV, ginghamTex, std, box, cyl, mergeStatic } from './util.js';
import { Kit } from './kit.js';
import { furniture, furnitureMaterials } from './mobili.js';
import { lampada, ghiaccioli } from './luci.js';
import { Meteo, METEO } from './meteo.js';

const VERSION = '1.9.1';

// Cielo in base all'altezza vera del sole (gradi): intensità e colore del sole, cielo, riflessi.
// Sotto -5° il sole lascia il posto alla luna; a -5° la luce diretta è spenta, così il cambio non si vede.
const CIELO = [
  // alt   sole  colore    cielo colore    amb   colore    riflessi
  [-12, 0.3, 0x9fb6ff, 0.4, 0xb8c4e8, 0.2, 0xffffff, 0.08],
  [-5, 0, 0x8fa4ff, 0.46, 0x7f92e0, 0.17, 0xd8dcff, 0.1],
  [0, 0.55, 0xff7a3c, 0.5, 0xa9a2dc, 0.16, 0xffe2d0, 0.14],
  [6, 1.35, 0xffa65c, 0.48, 0xd3cbe6, 0.15, 0xfff0e0, 0.18],
  [18, 1.6, 0xffdfb4, 0.5, 0xdfe8ff, 0.16, 0xffffff, 0.22],
  [35, 1.7, 0xfff4e2, 0.52, 0xe4ecff, 0.17, 0xffffff, 0.23],
].map(([alt, ...v]) => ({ alt, v: v.map((x, i) => ([1, 3, 5].includes(i) ? new THREE.Color(x) : x)) }));
function cielo(alt) {
  const i = Math.max(1, CIELO.findIndex((k) => k.alt >= alt));
  const [a, b] = alt >= CIELO.at(-1).alt ? [CIELO.at(-1), CIELO.at(-1)] : [CIELO[i - 1], CIELO[i]];
  const t = a === b ? 0 : Math.min(1, Math.max(0, (alt - a.alt) / (b.alt - a.alt)));
  return a.v.map((x, j) => (x.isColor ? x.clone().lerp(b.v[j], t) : x + (b.v[j] - x) * t));
}
// app proposte nel pannello della TV, se la TV le ha (oppure tv_apps nella config)
const TV_APPS = ['Netflix', 'Prime Video', 'YouTube', 'Disney+', 'NOW', 'Jellyfin', 'RaiPlay', 'Canali TV'];

// tavolozza del pannello luci: bianchi (kelvin) e colori
const BIANCHI = [2500, 3000, 3700, 4700, 6500];
const COLORI = [[255, 138, 40], [255, 70, 50], [255, 80, 160], [165, 80, 255], [70, 110, 255], [40, 200, 255], [50, 225, 140]];
const NOMI_COLORI = ['Arancio', 'Rosso', 'Rosa', 'Viola', 'Blu', 'Azzurro', 'Verde'];
// testo scuro sui colori chiari, bianco su quelli scuri
const testoSu = (c) => (0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b > 0.27 ? '#1b1409' : '#fff');
const tinta = ([r, g, b]) => new THREE.Color(r / 255, g / 255, b / 255).getHSL({ h: 0, s: 0, l: 0 }, THREE.LinearSRGBColorSpace);

function inPoly(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
function kelvinColor(k) {
  const t = k / 100;
  let r, g, b;
  if (t <= 66) {
    r = 255;
    g = 99.47 * Math.log(t) - 161.12;
    b = t <= 19 ? 0 : 138.52 * Math.log(t - 10) - 305.04;
  } else {
    r = 329.7 * Math.pow(t - 60, -0.1332);
    g = 288.12 * Math.pow(t - 60, -0.0755);
    b = 255;
  }
  const c = (v) => Math.min(255, Math.max(0, v)) / 255;
  return new THREE.Color().setRGB(c(r), c(g), c(b), THREE.SRGBColorSpace);
}
function lightColor(a = {}) {
  if (Array.isArray(a.rgb_color)) return new THREE.Color().setRGB(...a.rgb_color.map((v) => v / 255), THREE.SRGBColorSpace);
  if (a.color_temp_kelvin) return kelvinColor(a.color_temp_kelvin);
  return new THREE.Color().setRGB(1, 0.85, 0.66, THREE.SRGBColorSpace);
}

// ───────────────────────── stile ─────────────────────────
const CSS = `
  :host { display: block; }
  ha-card {
    display: block;
    position: relative; overflow: hidden; height: var(--casa3d-h, 70vh); min-height: 320px;
    border: none; border-radius: 24px; box-shadow: none;
    background: radial-gradient(ellipse 49% 44% at 50% 52%, rgba(255,190,130,.075) 0%, rgba(255,190,130,0) 100%);
  }
  canvas { display: block; width: 100%; height: 100%; touch-action: none; outline: none; }
  canvas.meteo { position: absolute; inset: 0; pointer-events: none; }
  .hud { position: absolute; top: 18px; left: 22px; pointer-events: none; color: #fff; }
  .hud .t { font-size: 22px; font-weight: 600; letter-spacing: .3px; }
  .hud .s { margin-top: 2px; font-size: 14px; color: rgba(255,255,255,.6); }
  .btns { position: absolute; top: 14px; right: 14px; display: flex; gap: 8px; }
  .btns button {
    width: 42px; height: 42px; border-radius: 50%; border: none; cursor: pointer; display: grid; place-items: center;
    background: rgba(24,20,17,.62); color: rgba(255,255,255,.85); backdrop-filter: blur(8px);
  }
  .btns button:hover { background: rgba(58,48,40,.8); }
  .hs {
    position: absolute; left: 0; top: 0; display: flex; flex-direction: column; align-items: center; gap: 6px;
    pointer-events: none; will-change: transform; --c: rgb(255,183,77);
  }
  .hs .dot {
    pointer-events: auto; cursor: pointer; width: 42px; height: 42px; border-radius: 50%;
    display: grid; place-items: center; color: rgba(255,255,255,.82);
    background: rgba(22,18,15,.66); backdrop-filter: blur(6px);
    border: 1.5px solid rgba(255,255,255,.26); box-shadow: 0 2px 10px rgba(0,0,0,.35);
    transition: background .3s, box-shadow .3s, border-color .3s, transform .15s;
    -webkit-tap-highlight-color: transparent; user-select: none;
  }
  .hs .dot:active { transform: scale(.92); }
  .hs.on .dot {
    color: #fff; border-color: var(--c);
    background: color-mix(in srgb, var(--c) 38%, rgba(22,18,15,.7));
    box-shadow: 0 0 22px 4px color-mix(in srgb, var(--c) 70%, transparent), 0 0 0 7px color-mix(in srgb, var(--c) 22%, transparent);
  }
  .hs.na .dot { opacity: .45; }
  .hs .lab {
    font-size: 12px; line-height: 1; padding: 4px 9px; border-radius: 10px; white-space: nowrap;
    background: rgba(22,18,15,.86); color: #fff;
    opacity: 0; transform: translateY(-4px); transition: opacity .2s, transform .2s;
  }
  .hs .lab span { opacity: .7; margin-left: 5px; }
  /* solo icone: il nome compare al tocco (o passandoci sopra col mouse) */
  .hs.nome { z-index: 2; }
  .hs.nome .lab, .etichette .hs .lab { opacity: 1; transform: none; }
  @media (hover: hover) { .hs:hover { z-index: 2; } .hs:hover .lab { opacity: 1; transform: none; } }
  .scenes {
    position: absolute; left: 50%; bottom: 14px; transform: translateX(-50%); display: flex; gap: 4px;
    padding: 5px; border-radius: 24px; background: rgba(24,20,17,.62); backdrop-filter: blur(10px);
    max-width: calc(100% - 28px); overflow-x: auto; scrollbar-width: none;
  }
  .scenes button {
    display: flex; align-items: center; gap: 7px; height: 40px; padding: 0 15px; border: none; border-radius: 20px;
    background: transparent; color: rgba(255,255,255,.85); font: 500 14px/1 var(--paper-font-body1_-_font-family, inherit);
    cursor: pointer; white-space: nowrap; transition: background .25s, color .25s; -webkit-tap-highlight-color: transparent;
  }
  .scenes button:hover { background: rgba(255,255,255,.08); }
  .scenes button.armed { background: rgba(255,167,38,.38); color: #fff; }
  .scenes button.done { background: rgba(79,195,247,.38); color: #fff; }
  .scenes ha-icon { --mdc-icon-size: 20px; }
  .scenes button.colore { padding-left: 7px; }
  .scenes .palla { width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; color: rgba(20,14,8,.82);
    background: radial-gradient(circle at 34% 28%, color-mix(in srgb, var(--s) 55%, #fff), var(--s) 68%); box-shadow: 0 0 12px -3px var(--s); }
  .scenes .palla ha-icon { --mdc-icon-size: 17px; }
  .hs.robot .dot { width: 36px; height: 36px; border-color: rgba(255,255,255,.4); box-shadow: none; }
  .hs.robot.attivo .dot { border-color: var(--c); color: #fff; background: color-mix(in srgb, var(--c) 42%, rgba(22,18,15,.75)); box-shadow: 0 0 16px 2px color-mix(in srgb, var(--c) 60%, transparent); }
  .hs.mini .dot { width: 32px; height: 32px; border: 1.5px solid rgba(255,255,255,.32); box-shadow: none; --mdc-icon-size: 18px; }
  .hs.mini.on .dot { border-color: var(--c); box-shadow: 0 0 14px 2px color-mix(in srgb, var(--c) 60%, transparent); }
  .hs.mini.wait .dot { animation: attesa 1s ease-in-out infinite alternate; }
  @keyframes attesa { to { border-color: #fff; box-shadow: 0 0 16px 3px rgba(255,255,255,.45); } }
  .toast {
    position: absolute; left: 50%; bottom: 74px; transform: translateX(-50%); z-index: 4; padding: 9px 16px; border-radius: 18px;
    background: rgba(24,20,17,.88); color: #fff; font: 500 14px/1.3 var(--paper-font-body1_-_font-family, inherit);
    pointer-events: none; opacity: 0; transition: opacity .25s; text-align: center; max-width: 80%;
  }
  .toast.su { opacity: 1; }
  .lampop.tv { width: 268px; }
  .lampop .riga { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
  .lampop .riga input[type=range] { margin: 0; flex: 1; min-width: 0; }
  .lampop .riga button { flex: none; width: 38px; height: 38px; border: none; border-radius: 50%; cursor: pointer; color: #fff;
    background: rgba(255,255,255,.12); display: grid; place-items: center; --mdc-icon-size: 20px; }
  .lampop .riga.centro { justify-content: center; gap: 14px; }
  .lampop .riga button.on { background: #ffb74d; color: #1b1409; }
  .lampop .app { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; margin-bottom: 10px; }
  .lampop .app button { border: none; border-radius: 12px; padding: 9px 6px; cursor: pointer; color: #fff; background: rgba(255,255,255,.1);
    font: 500 13px/1.1 inherit; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .lampop .app button.on { background: #ffb74d; color: #1b1409; }
  .lampop select { width: 100%; padding: 9px 10px; border: none; border-radius: 12px; color: #fff; background: rgba(255,255,255,.1); font: inherit; }
  .lampop select option { color: #111; }
  .lampop.tv.spenta .riga, .lampop.tv.spenta .app, .lampop.tv.spenta select { opacity: .35; pointer-events: none; }
  .lampop .det { display: block; margin: 10px auto 0; border: none; background: none; color: rgba(255,255,255,.6); cursor: pointer; font: inherit; }
  .lampop .azioni { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .lampop .azioni button { border: none; border-radius: 14px; padding: 10px 12px; cursor: pointer; color: #fff; background: rgba(255,255,255,.12); font: inherit; }
  .lampop {
    position: absolute; left: 0; top: 0; z-index: 3; min-width: 210px; padding: 12px 14px 14px;
    border-radius: 18px; background: rgba(24,20,17,.84); backdrop-filter: blur(12px); color: #fff;
    box-shadow: 0 10px 30px rgba(0,0,0,.45); font: 14px/1.3 var(--paper-font-body1_-_font-family, inherit);
  }
  .lampop[hidden] { display: none; }
  .lampop .top { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
  .lampop .tit { flex: 1; font-weight: 600; }
  .lampop .x { border: none; background: none; color: rgba(255,255,255,.6); font-size: 20px; cursor: pointer; padding: 0 2px; }
  .lampop .all { border: none; border-radius: 14px; padding: 6px 12px; cursor: pointer; color: #fff;
    background: rgba(255,255,255,.12); font: inherit; }
  .lampop .all.on { background: var(--c); color: var(--t, #111); }
  .lampop input[type=range] { width: 100%; margin: 4px 0 12px; accent-color: var(--c); }
  .lampop .lum { position: relative; margin-bottom: 12px; }
  .lampop .lum input[type=range] { -webkit-appearance: none; appearance: none; display: block; height: 40px; margin: 0; border-radius: 13px; cursor: pointer;
    overflow: hidden; outline-offset: 2px; background: linear-gradient(90deg, var(--c) var(--v, 50%), rgba(255,255,255,.1) var(--v, 50%)); transition: opacity .3s; }
  .lampop .lum input::-webkit-slider-thumb { -webkit-appearance: none; width: 22px; height: 40px; background: transparent; border: none; }
  .lampop .lum input::-moz-range-thumb { width: 22px; height: 40px; background: transparent; border: none; }
  .lampop .lum span { position: absolute; left: 13px; top: 0; line-height: 40px; font-weight: 600; pointer-events: none; color: var(--t, #1b1409); }
  .lampop.spenta .lum input { opacity: .45; } .lampop.spenta .lum span { color: #fff; }
  .lampop.luce { width: 262px; box-sizing: border-box; }
  .lampop .tav { display: flex; justify-content: space-between; margin-bottom: 9px; }
  .lampop .tav button { width: 28px; height: 28px; padding: 0; border: none; border-radius: 50%; cursor: pointer; background: var(--s);
    box-shadow: inset 0 0 0 1px rgba(255,255,255,.16); transition: transform .15s, box-shadow .2s; -webkit-tap-highlight-color: transparent; }
  .lampop .tav button:active { transform: scale(.88); }
  .lampop .tav button.on { box-shadow: 0 0 0 2px #1b1613, 0 0 0 4px #fff; }
  .lampop .tav.bianchi { justify-content: flex-start; gap: 10px; }
  .lampop .bulbs:not(:empty) { margin-top: 13px; }
  .lampop .bulbs { display: flex; gap: 8px; flex-wrap: wrap; }
  .lampop .bulb { width: 38px; height: 38px; border-radius: 50%; border: 2px solid rgba(255,255,255,.25);
    background: rgba(255,255,255,.06); color: rgba(255,255,255,.75); cursor: pointer; font: 600 13px/1 inherit; }
  .lampop .bulb.on { background: var(--bc); border-color: var(--bc); color: var(--bt, #111); box-shadow: 0 0 12px var(--bc); }
  .lampop .bulb.na { opacity: .35; }
  .err { position: absolute; inset: 0; display: grid; place-items: center; color: #ff8a80; padding: 20px; text-align: center; }
  @media (max-width: 600px) {
    .hs .dot, .hs.robot .dot { width: 29px; height: 29px; --mdc-icon-size: 17px; } .hs.mini .dot { width: 25px; height: 25px; --mdc-icon-size: 15px; }
    .scenes button span { display: none; } .scenes button { padding: 0 12px; }
  }
`;

// ───────────────────────── card ─────────────────────────
class Casa3dCard extends HTMLElement {
  setConfig(config) {
    this._config = { height: '70vh', geometry: '/local/casa3d.json', textures: '/local/casa3d/', tv: {}, ...config };
    if (this._card) this._card.style.setProperty('--casa3d-h', this._config.height);
  }

  set hass(hass) {
    this._hass = hass;
    if (this._ready) this._applyStates();
  }

  getCardSize() {
    return 10;
  }

  static getStubConfig() {
    return { height: '70vh' };
  }

  connectedCallback() {
    if (this.shadowRoot) return this._start();
    if (this._initQueued) return;
    this._initQueued = true;
    // a volte la card viene collegata prima di setConfig: costruisco al giro successivo
    setTimeout(() => {
      if (!this._config) this.setConfig({});
      this._init();
    }, 0);
  }

  disconnectedCallback() {
    this._stop();
  }

  // ── costruzione ──
  async _init() {
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${CSS}</style>
      <ha-card>
        <div class="hud"><div class="t">Casa</div><div class="s"></div></div>
        <div class="btns"><button class="reset" title="Ricentra"><ha-icon icon="mdi:crosshairs"></ha-icon></button></div>
      </ha-card>`;
    this._card = root.querySelector('ha-card');
    this._card.style.setProperty('--casa3d-h', this._config.height);
    this._card.classList.toggle('etichette', this._config.labels === 'sempre'); // predefinito: solo icone
    this._sub = root.querySelector('.hud .s');
    root.querySelector('.reset').addEventListener('click', () => this._resetView(true));
    this._buildScenes();

    let geo;
    try {
      const res = await fetch(this._config.geometry, { cache: 'no-cache' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      geo = await res.json();
    } catch (e) {
      this._card.insertAdjacentHTML('beforeend', `<div class="err">casa3d: geometria non trovata (${this._config.geometry}): ${e.message}</div>`);
      return;
    }
    setMMU(geo.mm_per_unit || MMU);
    this._geo = geo;
    this._build(geo);
    this._ready = true;
    if (this._hass) this._applyStates();
    this._start();
  }

  _build(geo) {
    const [vx, vy, vw, vh] = geo.bounds;
    this._center = new THREE.Vector3(vx + vw / 2, 0, vy + vh / 2);
    this._radius = 0.5 * Math.hypot(vw, vh);

    const HQ = this._config.quality !== 'low';
    setRound(HQ);
    const renderer = new THREE.WebGLRenderer({ antialias: !HQ, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = HQ ? 0.88 : 1.05;
    this._glowK = HQ ? 2.4 : 1; // luci accese più intense: con il bloom brillano davvero
    this._card.prepend(renderer.domElement);
    const cielo2d = document.createElement('canvas');
    cielo2d.className = 'meteo';
    renderer.domElement.after(cielo2d);
    this._renderer = renderer;

    const scene = new THREE.Scene();
    this._scene = scene;
    // riflessi: un ambiente "stanza" sfocato illumina e si riflette su metallo, ceramica, pavimento
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    scene.environmentIntensity = 0.2;
    const camera = new THREE.PerspectiveCamera(32, 1, 5, 6000);
    this._camera = camera;
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minPolarAngle = 0.12;
    controls.maxPolarAngle = 1.2;
    controls.screenSpacePanning = true;
    controls.target.copy(this._center);
    controls.addEventListener('start', () => {
      this._userMoved = true;
      this._moving = true; // mentre giri la casa: niente ombre di contatto, per restare fluido
    });
    controls.addEventListener('end', () => {
      this._moving = false;
      this._dirty = true;
    });
    controls.addEventListener('change', () => {
      const t = controls.target;
      t.y = 0;
      t.x = Math.min(vx + vw, Math.max(vx, t.x));
      t.z = Math.min(vy + vh, Math.max(vy, t.z));
      this._dirty = true;
    });
    this._controls = controls;

    // luci d'ambiente (giorno/notte da sun.sun)
    this._hemi = new THREE.HemisphereLight(0xbcd0ff, 0x3a3028, 0.5);
    this._amb = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(this._hemi, this._amb);
    const sun = new THREE.DirectionalLight(0xffffff, 0.4);
    sun.position.set(this._center.x - 260, 700, this._center.z + 320);
    sun.target.position.copy(this._center);
    sun.castShadow = true;
    sun.shadow.mapSize.set(HQ ? 4096 : 2048, HQ ? 4096 : 2048);
    const sc = sun.shadow.camera;
    sc.left = sc.bottom = -this._radius * 1.1;
    sc.right = sc.top = this._radius * 1.1;
    sc.near = 100;
    sc.far = 2000;
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.6;
    scene.add(sun, sun.target);
    this._sun = sun;

    // materiali — colori presi dalle foto di casa.
    // Pavimento: gres 60x60 grigio caldo in tutte le stanze; terrazzo: piastrelle 15x30 beige.
    // Se in /local/casa3d/ ci sono le texture ricavate dalle foto (privato/www, fuori da git)
    // le uso, altrimenti restano queste generate.
    const gres = tileTex(36, 7, 69, '#8f8980', 2);
    gres.repeat.set(1 / cm(120), 1 / cm(120));
    const terr = tileTex(34, 14, 77, '#a69c8e', 4, 2);
    terr.repeat.set(1 / cm(60), 1 / cm(60));
    const M = {
      floorTile: std(0xffffff, 0.55, 0, { map: gres }),
      floorStone: std(0xffffff, 0.85, 0, { map: terr }),
      slab: std(0x15181a, 1),
      wall: std(0xebe6de, 0.92),
      wallTop: std(0x34383b, 0.9),
      white: std(0xeeebe6, 0.6),
      fabric: std(0xcfc6ba, 0.97),       // divano: tessuto beige chiaro
      fabricDark: std(0xbdb3a6, 0.97),
      cushion: std(0x4f4d50, 0.97),      // cuscino grigio scuro
      blanket: std(0xc0302e, 0.95),      // plaid rosso natalizio
      pillow: std(0xf1ede6, 0.95),
      black: std(0x1c2023, 0.5),
      metal: std(0x9aa0a6, 0.32, 0.7),
      steel: std(0xc4c8cc, 0.25, 0.85),
      stoneTop: std(0x34322f, 0.35),     // top cucina antracite
      ceramic: std(0xf6f6f4, 0.2),
      glass: std(0xcfe9ff, 0.05, 0, { transparent: true, opacity: 0.16, depthWrite: false }),
      mirror: std(0xc8d4dc, 0.05, 0.9),
      tubChair: std(0xb3b0aa, 0.97, 0, { side: THREE.DoubleSide }), // sedie pranzo, tessuto grigio chiaro
      cloth: std(0xffffff, 0.95, 0, { map: ginghamTex() }),
      mattressSide: std(0x3a3a3d, 0.95),
      mattressTop: std(0xf3f1ed, 0.95),
      rug: std(0xa58f86, 1),
      deskLeg: std(0xf1f0ed, 0.45),
      bathGrey: std(0x9a9c9e, 0.55),     // mobile bagno grigio
      bathAnthracite: std(0x3a3d41, 0.5), // colonna sospesa del bagno
      rebecca: std(0x9b9790, 0.85),      // libreria grigio cemento
      trunk: std(0x5a3a22, 0.9),
      door: std(0xf2efe9, 0.55),
      parapet: std(0xbdb5a9, 0.95),      // parapetto terrazzo, intonaco grigio caldo
      granite: std(0x7a756f, 0.5),
      railing: std(0x3b2d24, 0.5, 0.4),  // ringhiera a bacchette marrone scuro
      alu: std(0xf0efec, 0.4, 0.2),      // salotto Lyra, alluminio bianco
      lyra: std(0xc4c3bd, 0.97),         // cuscini Lyra
      ceramicTop: std(0xb5aaa0, 0.42),    // tavolo terrazzo, piano ceramica tortora
      brown: std(0x3b2f27, 0.5, 0.3),
      sling: std(0xf2f2f0, 0.8, 0, { side: THREE.DoubleSide }),
    };
    // superfici con texture e rilievo (misura reale in cm del lato della texture)
    const S = {};
    const dress = (kind, tileCm, normalScale, mats, roughVar) => {
      S[kind] = S[kind] || SURF[kind]();
      const { map, normalMap } = S[kind];
      for (const m of mats) {
        if (map) { const t = map.clone(); t.repeat.set(1 / cm(tileCm), 1 / cm(tileCm)); t.needsUpdate = true; if (!m.map) m.map = t; }
        const n = normalMap.clone();
        n.repeat.set(1 / cm(tileCm), 1 / cm(tileCm));
        n.needsUpdate = true;
        m.normalMap = n;
        m.normalScale = new THREE.Vector2(normalScale, normalScale);
        if (roughVar != null) m.roughness = roughVar(m.roughness);
        m.needsUpdate = true;
      }
    };
    dress('fabric', 12, 0.7, [M.fabric, M.fabricDark, M.cushion, M.blanket, M.pillow, M.tubChair, M.lyra, M.mattressTop, M.mattressSide, M.sling]);
    dress('fabric', 12, 0.5, [M.cloth]);
    dress('wood', 90, 0.25, [M.trunk]);
    dress('plaster', 160, 0.35, [M.wall, M.parapet]);
    dress('lacquer', 60, 0.15, [M.white, M.bathGrey, M.door, M.deskLeg], (r) => Math.min(r, 0.45));
    dress('stone', 45, 0.3, [M.stoneTop, M.granite], (r) => Math.min(r, 0.3));
    dress('brushed', 40, 0.25, [M.steel, M.metal, M.alu]);
    dress('rug', 30, 1, [M.rug]);
    dress('concrete', 80, 0.4, [M.rebecca]);
    // gres: semi-lucido, riflette un po' l'ambiente
    M.floorTile.roughness = 0.34;
    M.floorStone.roughness = 0.7;
    furnitureMaterials(M);
    this._M = M;
    this._val = new Map(); // valori mostrati delle luci, vedi _anima
    this._pietra = M.floorStone.roughness;
    this._floorMats = [];
    const tex = this._config.textures;
    if (tex) {
      const loader = new THREE.TextureLoader();
      const use = (file, size, apply) =>
        loader.load(`${tex}${file}`, (t) => {
          t.wrapS = t.wrapT = THREE.RepeatWrapping;
          t.colorSpace = THREE.SRGBColorSpace;
          t.anisotropy = 8;
          t.repeat.set(1 / cm(size), 1 / cm(size));
          apply(t);
          this._dirty = true;
        }, undefined, () => {}); // file assente: resta la texture generata
      const relief = (t, size, strength) => {
        // normal map dalla foto: le fughe (più scure) diventano incavi
        const img = t.image;
        const n = 512;
        const c = document.createElement('canvas');
        c.width = c.height = n;
        const g = c.getContext('2d');
        g.drawImage(img, 0, 0, n, n);
        const src = g.getImageData(0, 0, n, n).data;
        const L = new Float32Array(n * n);
        for (let i = 0; i < n * n; i++) L[i] = (src[i * 4] * 0.3 + src[i * 4 + 1] * 0.59 + src[i * 4 + 2] * 0.11) / 255;
        const at = (x, y) => L[((y + n) % n) * n + ((x + n) % n)];
        const out = g.createImageData(n, n);
        for (let y = 0; y < n; y++)
          for (let x = 0; x < n; x++) {
            const dx = (at(x + 1, y) - at(x - 1, y)) * strength;
            const dy = (at(x, y - 1) - at(x, y + 1)) * strength;
            const l = Math.hypot(dx, dy, 1);
            const i = (y * n + x) * 4;
            out.data[i] = (-dx / l * 0.5 + 0.5) * 255;
            out.data[i + 1] = (-dy / l * 0.5 + 0.5) * 255;
            out.data[i + 2] = (1 / l * 0.5 + 0.5) * 255;
            out.data[i + 3] = 255;
          }
        g.putImageData(out, 0, 0);
        const nt = new THREE.CanvasTexture(c);
        nt.wrapS = nt.wrapT = THREE.RepeatWrapping;
        nt.colorSpace = THREE.NoColorSpace;
        nt.anisotropy = 8;
        nt.repeat.set(1 / cm(size), 1 / cm(size));
        return nt;
      };
      use('pavimento.jpg', 120, (t) => {
        const nt = HQ ? relief(t, 120, 4) : null;
        for (const m of [M.floorTile, ...this._floorMats]) {
          m.map = t;
          if (nt) { m.normalMap = nt; m.normalScale = new THREE.Vector2(0.6, 0.6); }
          m.needsUpdate = true;
        }
      });
      use('terrazzo.jpg', 60, (t) => {
        M.floorStone.map = t;
        if (HQ) { M.floorStone.normalMap = relief(t, 60, 4); M.floorStone.normalScale = new THREE.Vector2(0.7, 0.7); }
        M.floorStone.needsUpdate = true;
      });
    }

    // base sotto la casa
    const roomsBB = geo.rooms.flatMap((r) => r.poly);
    const bx0 = Math.min(...roomsBB.map((p) => p[0])) - 6;
    const bx1 = Math.max(...roomsBB.map((p) => p[0])) + 6;
    const bz0 = Math.min(...roomsBB.map((p) => p[1])) - 6;
    const bz1 = Math.max(...roomsBB.map((p) => p[1])) + 6;
    scene.add(box(bx0, bz0, bx1, bz1, -cm(25), 0, M.slab, false));

    // pavimenti (cliccabili) + luce di stanza
    this._rooms = [];
    this._floors = [];
    const floor = (poly, mat, y) => {
      const shape = new THREE.Shape(poly.map(([x, z]) => new THREE.Vector2(x, -z)));
      const g = new THREE.ShapeGeometry(shape);
      g.rotateX(-Math.PI / 2);
      const m = new THREE.Mesh(g, mat);
      m.position.y = y;
      m.receiveShadow = true;
      g.userData.wuv = true; // le UV della forma sono già in unità del mondo
      scene.add(m);
      return m;
    };
    for (const r of geo.rooms) {
      const mat = M.floorTile.clone();
      mat.emissive = new THREE.Color(0x000000);
      this._floorMats.push(mat);
      const mesh = floor(r.poly, mat, 0.4);
      const xs = r.poly.map((p) => p[0]);
      const zs = r.poly.map((p) => p[1]);
      const diag = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...zs) - Math.min(...zs));
      const light = new THREE.PointLight(0xffd8a8, 0, diag * 0.95 + 70, 0);
      light.position.set(r.label[0], cm(215), r.label[1]);
      scene.add(light);
      const room = { ...r, mesh, mat, light, glows: [], tv: [] };
      mesh.userData.room = room;
      this._rooms.push(room);
      this._floors.push(mesh);
    }
    // soglie: il pavimento continua sotto porte e passaggi
    for (const [a, b, c, d] of geo.holes) floor([[a, b], [c, b], [c, d], [a, d]], M.floorTile, 0.3);
    // terrazzo: pavimento in pietra, poco più basso, ringhiera in vetro sui lati esterni
    const tp = geo.terrace.poly;
    floor(tp, M.floorStone, -cm(4));
    // velo di neve sul terrazzo (visibile solo quando nevica)
    M.neve = std(0xf4f7fb, 0.95, 0, { transparent: true, opacity: 0, depthWrite: false });
    this._neve = floor(tp, M.neve, -cm(3.2));
    scene.add(box(Math.min(...tp.map((p) => p[0])), Math.min(...tp.map((p) => p[1])),
      Math.max(...tp.map((p) => p[0])), Math.max(...tp.map((p) => p[1])), -cm(25), -cm(7), M.slab, false));
    const tx0 = Math.min(...tp.map((p) => p[0]));
    const tx1 = Math.max(...tp.map((p) => p[0]));
    const tz0 = Math.min(...tp.map((p) => p[1]));
    const tz1 = Math.max(...tp.map((p) => p[1]));
    // parapetto ~75 cm, copertina in granito, ringhiera a bacchette marrone fino a ~110 cm
    const PH = cm(75);
    const RH = cm(110);
    const PT = cm(18);
    const bars = [];
    const rail = (a, b, c, d) => {
      scene.add(box(a, b, c, d, -cm(4), PH, M.parapet));
      scene.add(box(a - 1, b - 1, c + 1, d + 1, PH, PH + cm(4), M.granite));
      const horiz = c - a > d - b;
      const [mx, mz] = [(a + c) / 2, (b + d) / 2];
      scene.add(horiz ? box(a, mz - 0.6, c, mz + 0.6, RH - cm(4), RH, M.railing) : box(mx - 0.6, b, mx + 0.6, d, RH - cm(4), RH, M.railing));
      const len = horiz ? c - a : d - b;
      const n = Math.floor(len / cm(12));
      for (let i = 1; i < n; i++) {
        const t = (horiz ? a : b) + (len * i) / n;
        bars.push(horiz ? [t, mz] : [mx, t]);
      }
    };
    rail(tx1 - PT / 2, tz0, tx1 + PT / 2, tz1);
    const barGeo = new THREE.BoxGeometry(0.8, RH - PH - cm(4), 0.8);
    const barMesh = new THREE.InstancedMesh(barGeo, M.railing, bars.length);
    const mtx = new THREE.Matrix4();
    bars.forEach(([x, z], i) => barMesh.setMatrixAt(i, mtx.makeTranslation(x, (PH + RH) / 2, z)));
    scene.add(barMesh);

    // muri (con aperture delle porte) — altezza variabile per la vista "spaccato"
    this._walls = [];
    const T = 7;
    const WALL_H = cm(260);
    const DOOR_H = cm(210);
    const wallMats = [M.wall, M.wall, M.wallTop, M.wall, M.wall, M.wall];
    this._wallItems = [];
    // testate del terrazzo: muri pieni; in fondo, verso la ringhiera, il pannello bianco forato
    const PW = cm(95);
    for (const [z, x1] of [[tz0, tx1 + PT / 2], [tz1, tx1 - PW]]) {
      const g = new THREE.BoxGeometry(x1 - tx0 - 4, 1, PT);
      g.translate(0, 0.5, 0);
      worldUV(g, (tx0 + 4 + x1) / 2, 0, z, WALL_H);
      const m = new THREE.Mesh(g, [M.parapet, M.parapet, M.wallTop, M.parapet, M.parapet, M.parapet]);
      m.position.set((tx0 + 4 + x1) / 2, 0, z);
      m.castShadow = m.receiveShadow = true;
      scene.add(m);
      this._walls.push({ parts: [m], lintels: [], mx: m.position.x, mz: z, WALL_H, DOOR_H });
    }
    const panel = box(tx1 - PW, tz1 - 2, tx1 + PT / 2, tz1 + 2, 0, WALL_H, M.perf);
    scene.add(panel);
    this._wallItems.push({ obj: panel, x: tx1 - PW / 2, z: tz1 });
    // tenda di luci lungo la ringhiera e sul muro in fondo (config.terrace_lights)
    const rx = tx1 - PT / 2 - 2.5;
    scene.add(ghiaccioli([rx, tz0 + 14], [rx, tz1 - 6], 108, M.ice, M.insert));
    const iceWall = ghiaccioli([tx0 + 40, tz1 - PT / 2 - 1.5], [rx, tz1 - PT / 2 - 1.5], 150, M.ice, M.insert);
    scene.add(iceWall);
    this._wallItems.push({ obj: iceWall, x: (tx0 + tx1) / 2, z: tz1 });
    const iceHit = new THREE.Mesh(new THREE.BoxGeometry(cm(40), cm(120), tz1 - tz0), new THREE.MeshBasicMaterial({ visible: false }));
    iceHit.position.set(rx, cm(60), (tz0 + tz1) / 2);
    scene.add(iceHit);
    const icePl = new THREE.PointLight(0xffffff, 0, cm(520), 0);
    icePl.position.set(tx1 - cm(90), cm(95), (tz0 + tz1) / 2);
    scene.add(icePl);
    this._ice = { hit: iceHit, light: icePl };
    const holes = geo.holes;
    const skirting = new THREE.Group();
    const addWall = (horizontal, c, a0, a1, room) => {
      // tratto di muro sulla linea (z=c se orizzontale, x=c se verticale) da a0 ad a1
      let segs = [[a0, a1]];
      const cut = [];
      for (const [hx0, hz0, hx1, hz1] of holes) {
        const [lo, hi, p0, p1] = horizontal ? [hz0, hz1, hx0, hx1] : [hx0, hx1, hz0, hz1];
        if (c < lo - 0.5 || c > hi + 0.5) continue;
        const next = [];
        for (const [s0, s1] of segs) {
          if (p1 <= s0 || p0 >= s1) next.push([s0, s1]);
          else {
            if (p0 > s0) next.push([s0, p0]);
            if (p1 < s1) next.push([p1, s1]);
            cut.push([Math.max(p0, s0), Math.min(p1, s1)]);
          }
        }
        segs = next;
      }
      // lato interno alla stanza: nel bagno è piastrellato, altrove ha il battiscopa bianco
      const mm = (a0 + a1) / 2;
      const inner = inPoly(horizontal ? mm : c + 5, horizontal ? c + 5 : mm, room.poly) ? 1 : -1;
      let mats = wallMats;
      if (room.key === 'bagno') {
        mats = [...wallMats];
        mats[horizontal ? (inner > 0 ? 4 : 5) : inner > 0 ? 0 : 1] = M.bathWall;
      }
      const make = (s0, s1, y0) => {
        const len = s1 - s0;
        const mid = (s0 + s1) / 2;
        const g = horizontal ? new THREE.BoxGeometry(len, 1, T) : new THREE.BoxGeometry(T, 1, len);
        g.translate(0, 0.5, 0);
        // l'altezza vera arriva da scale.y (vista spaccato): UV verticali calcolate su WALL_H
        worldUV(g, horizontal ? mid : c, y0, horizontal ? c : mid, WALL_H);
        const m = new THREE.Mesh(g, mats);
        if (room.key === 'bagno' && !y0) m.userData.uv0 = g.attributes.uv.array.slice(); // piastrelle a misura vera anche col muro abbassato
        if (horizontal) m.position.set(mid, y0, c);
        else m.position.set(c, y0, mid);
        m.castShadow = true;
        m.receiveShadow = true;
        scene.add(m);
        return m;
      };
      const parts = segs.map(([s0, s1]) => make(s0 - (s0 === a0 ? T / 2 : 0), s1 + (s1 === a1 ? T / 2 : 0), 0));
      const lintels = cut.map(([s0, s1]) => make(s0, s1, DOOR_H));
      if (room.key !== 'bagno') {
        const [i0, i1] = inner > 0 ? [c + T / 2, c + T / 2 + cm(1.2)] : [c - T / 2 - cm(1.2), c - T / 2];
        for (const [s0, s1] of segs) skirting.add(horizontal ? box(s0, i0, s1, i1, 0, cm(7.5), M.door, false) : box(i0, s0, i1, s1, 0, cm(7.5), M.door, false));
      }
      const mid = (a0 + a1) / 2;
      this._walls.push({ parts, lintels, mx: horizontal ? mid : c, mz: horizontal ? c : mid, WALL_H, DOOR_H });
    };
    for (const r of geo.rooms) {
      const p = r.poly;
      for (let i = 0; i < p.length; i++) {
        const [ax, az] = p[i];
        const [bx, bz] = p[(i + 1) % p.length];
        if (az === bz) addWall(true, az, Math.min(ax, bx), Math.max(ax, bx), r);
        else if (ax === bx) addWall(false, ax, Math.min(az, bz), Math.max(az, bz), r);
      }
    }
    mergeStatic([skirting], scene);
    // porte interne bianche: anta aperta, maniglia satinata, stipiti nel vano
    const doors = new THREE.Group();
    for (const [x0, z0, x1, z1] of geo.leaves) {
      // x0,z0 = cerniera; x1,z1 = lato maniglia
      const len = Math.hypot(x1 - x0, z1 - z0);
      const leaf = new Kit();
      leaf.g.position.set(x0, 0, z0);
      leaf.g.rotation.y = -Math.atan2(z1 - z0, x1 - x0);
      const L = len / cm(1);
      leaf.b(0, -2, L, 2, 1, 207, M.insert);
      for (const s of [-1, 1]) {
        leaf.disc(L - 7, 103, s > 0 ? 2 : -2.8, 2.5, 0.8, M.satin);
        leaf.rod([L - 7, 103, s * 2.4], [L - 7, 103, s * 6], 0.8, M.satin);
        leaf.rod([L - 7, 103, s * 6], [L - 18, 103, s * 6], 0.8, M.satin);
        leaf.disc(L - 7, 93, s > 0 ? 2 : -2.6, 2.2, 0.6, M.satin);
      }
      leaf.p(L - 0.2, -0.8, L + 0.1, 0.8, 92, 108, M.satin);
      doors.add(leaf.g);
      const h = holes.find(([a, b, c, d]) => x0 > a - 12 && x0 < c + 12 && z0 > b - 12 && z0 < d + 12);
      if (!h) continue;
      const [a, b, c, d] = h, j = cm(3);
      const vert = d - b > c - a; // muro verticale
      const [mx, mz] = [(a + c) / 2, (b + d) / 2], t = T / 2 + 2.6;
      if (vert) doors.add(box(mx - t, b, mx + t, b + j, 0, DOOR_H, M.insert), box(mx - t, d - j, mx + t, d, 0, DOOR_H, M.insert));
      else doors.add(box(a, mz - t, a + j, mz + t, 0, DOOR_H, M.insert), box(c - j, mz - t, c, mz + t, 0, DOOR_H, M.insert));
    }
    mergeStatic([doors], scene);
    // vetrate sul terrazzo: telaio bianco a tre ante, maniglie, cassonetto
    for (const [x0, z0, x1, z1] of geo.windows || []) {
      const k = new Kit(), H = 208, W = (z1 - z0) / cm(1), a = W / 2;
      k.g.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2);
      k.g.rotation.y = -Math.PI / 2; // davanti = verso la stanza
      k.b(-a, -4, -a + 6, 4, 0, H, M.insert); k.b(a - 6, -4, a, 4, 0, H, M.insert);
      k.b(-a, -4, a, 4, H - 6, H, M.insert); k.b(-a, -4, a, 4, 0, 5, M.insert);
      const w = (W - 12) / 3;
      for (let i = 0; i < 3; i++) {
        const p0 = -a + 6 + i * w, p1 = p0 + w;
        k.b(p0, -2.5, p0 + 5.5, 3.5, 5, H - 6, M.insert); k.b(p1 - 5.5, -2.5, p1, 3.5, 5, H - 6, M.insert);
        k.b(p0 + 5.5, -2.5, p1 - 5.5, 3.5, 5, 11, M.insert); k.b(p0 + 5.5, -2.5, p1 - 5.5, 3.5, H - 12, H - 6, M.insert);
        k.p(p0 + 5.5, 0, p1 - 5.5, 0.8, 11, H - 12, M.winGlass);
        k.p(p0 + 5.5, -2, p1 - 5.5, -1.2, H - 24, H - 12, M.satin);
        if (i !== 1) { k.p(p1 - 4, 3.5, p1 - 1.5, 4.6, 98, 112, M.satin); k.rod([p1 - 2.7, 105, 6.5], [p1 - 2.7, 93, 6.5], 0.8, M.satin); k.rod([p1 - 2.7, 105, 4], [p1 - 2.7, 105, 6.5], 0.8, M.satin); }
      }
      const win = new THREE.Group();
      mergeStatic([k.g], win);
      scene.add(box(x0, z0, x1, z1, -cm(7), cm(1), M.granite, false)); // soglia
      win.userData.keep = true;
      scene.add(win);
      this._wallItems.push({ obj: win, x: (x0 + x1) / 2, z: (z0 + z1) / 2 });
    }

    // mobili
    this._twinkle = [];
    this._lamps = [];
    const pieces = [];
    for (const f of geo.furniture) {
      const [x0, z0, x1, z1] = f.rect;
      const cx = (x0 + x1) / 2;
      const cz = (z0 + z1) / 2;
      const room = this._rooms.find((r) => inPoly(cx, cz, r.poly));
      // i mobili del terrazzo non hanno una luce di stanza
      const g = furniture(this, f, room);
      scene.add(g);
      pieces.push(g);
    }

    this._buildRobot();
    this._buildLamps(geo);
    scene.updateMatrixWorld(true);
    const wp = new THREE.Vector3();
    scene.traverse((o) => {
      const g = o.geometry;
      if (!o.isMesh || o.isInstancedMesh || !g?.attributes.uv || g.userData.wuv) return;
      o.getWorldPosition(wp);
      worldUV(g, wp.x, wp.y, wp.z);
    });
    // migliaia di pezzettini -> poche mesh, una per materiale (le parti appese restano a sé)
    for (const it of this._wallItems) {
      const own = new THREE.Group();
      scene.add(own);
      mergeStatic([it.obj], own);
      it.obj = own;
    }
    mergeStatic(pieces, scene);

    // hotspot HTML
    this._hs = this._rooms.map((r) => {
      const el = document.createElement('div');
      el.className = 'hs';
      el.innerHTML = `<div class="dot"><ha-icon icon="${r.icon}"></ha-icon></div><div class="lab">${r.name}<span></span></div>`;
      this._card.appendChild(el);
      el.querySelector('.dot').setAttribute('aria-label', r.name);
      this._bindPress(el.querySelector('.dot'), () => this._toggle(r), () => this._moreInfo(r.entity));
      return { el, lab: el.querySelector('.lab span'), room: r, pos: new THREE.Vector3(r.label[0], cm(70), r.label[1]) };
    });

    this._buildSmart();
    // tocco sul pavimento di una stanza
    const ray = new THREE.Raycaster();
    const pick = (ev) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const ndc = new THREE.Vector2(((ev.clientX - rect.left) / rect.width) * 2 - 1, -((ev.clientY - rect.top) / rect.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      if (this._robot?.group.visible && ray.intersectObject(this._robot.group, true).length) return 'robot';
      const lh = this._lamps.length ? ray.intersectObjects(this._lamps.map((l) => l.hit), false)[0] : null;
      if (lh) return { lamp: lh.object.userData.lamp };
      const sh = ray.intersectObjects(this._smart.filter((o) => o.hit).map((o) => o.hit), false)[0];
      if (sh) return { smart: sh.object.userData.smart };
      const hit = ray.intersectObjects(this._floors, false)[0];
      return hit?.object.userData.room;
    };
    this._bindPress(renderer.domElement, (ev) => {
      const r = pick(ev);
      if (this._openL || this._openT || !(this._rpop?.hidden ?? true)) { // primo tocco fuori: chiude il pannello
        const era = this._openL;
        this._closePanels();
        if (r?.lamp && r.lamp !== era) this._tapLamp(r.lamp); // tocco su un altro lampadario: passa a quello
        return;
      }
      if (r?.lamp) return this._tapLamp(r.lamp);
      if (r?.smart) return this._tapSmart(r.smart);
      if (r === 'robot') this._openRobot(true);
      else if (r) this._toggle(r);
    }, (ev) => {
      const r = pick(ev);
      if (r?.lamp) { this._closePanels(); this._tapLamp(r.lamp); }
      else if (r?.smart) this._holdSmart(r.smart);
      else if (r === 'robot') this._moreInfo(this._config.robot.vacuum);
      else if (r) this._moreInfo(r.entity);
    });

    // dimensioni
    this._ro = new ResizeObserver(() => this._resize());
    this._ro.observe(this._card);
    this._io = new IntersectionObserver((e) => {
      this._visible = e[0].isIntersecting;
      if (this._visible) this._dirty = true;
    });
    this._io.observe(this._card);
    this._meteo = new Meteo(cielo2d, { bounds: geo.bounds, stanze: geo.rooms.map((r) => r.poly), terrazzo: geo.terrace.poly,
      dentro: inPoly, centro: this._center, raggio: this._radius });
    if (HQ) this._buildComposer();
    this._resize();
    this._resetView(false);
  }

  // ── robot aspirapolvere dal vivo ──
  _buildRobot() {
    const cfg = this._config.robot;
    const tf = this._geo.robot;
    if (!cfg?.vacuum || !cfg?.map || !tf) return;
    const M = this._M;
    const r = cm(17.5);
    const group = new THREE.Group();
    const body = std(0xf3f3f1, 0.35);
    const dark = std(0x1d2024, 0.4);
    const led = std(0x111111, 0.5, 0, { emissive: new THREE.Color(0x66bb6a), emissiveIntensity: 0.8 });
    group.add(cyl(0, 0, r, r, cm(1.2), cm(8.5), body, 40));
    group.add(cyl(0, 0, r * 1.01, r * 1.01, cm(3), cm(5.5), dark, 40)); // paraurti
    group.add(cyl(0, 0, r * 0.97, r * 0.97, cm(8.5), cm(9), dark, 40));
    group.add(cyl(0, r * 0.25, r * 0.3, r * 0.3, cm(9), cm(11.5), dark, 24)); // torretta laser
    const ring = cyl(0, r * 0.25, r * 0.31, r * 0.31, cm(10.2), cm(10.6), led, 24);
    group.add(ring);
    const nose = cyl(0, r * 0.82, r * 0.08, r * 0.08, cm(9), cm(9.3), led, 10); // indica la direzione
    group.add(nose);
    group.visible = false;
    this._scene.add(group);
    // base di ricarica: dietro al robot quando è in carica (verso il muro)
    const dock = new THREE.Group();
    dock.add(box(-cm(17), -cm(9), cm(17), cm(9), 0, cm(42), body));
    dock.add(box(-cm(15), cm(9), cm(15), cm(15), 0, cm(1.5), dark, false));
    dock.add(box(-cm(5), -cm(9.3), cm(5), -cm(9), cm(30), cm(32), led, false));
    dock.visible = false;
    this._scene.add(dock);
    const map = (p) => [tf.x[0] * p.x + tf.x[1] * p.y + tf.x[2], tf.z[0] * p.x + tf.z[1] * p.y + tf.z[2]];
    const heading = (a) => {
      const t = (a * Math.PI) / 180;
      return Math.atan2(tf.x[0] * Math.cos(t) + tf.x[1] * Math.sin(t), tf.z[0] * Math.cos(t) + tf.z[1] * Math.sin(t));
    };
    const el = document.createElement('div');
    el.className = 'hs robot';
    el.innerHTML = `<div class="dot"><ha-icon icon="mdi:robot-vacuum"></ha-icon></div><div class="lab"></div>`;
    el.style.display = 'none';
    this._card.appendChild(el);
    this._bindPress(el.querySelector('.dot'), () => this._openRobot(this._rpop.hidden), () => this._moreInfo(cfg.vacuum));
    // pannello del robot: pulisci, pausa, base
    const pop = document.createElement('div');
    pop.className = 'lampop';
    pop.hidden = true;
    pop.innerHTML = `<div class="top"><span class="tit"></span><button class="x" aria-label="Chiudi">×</button></div><div class="azioni">
      <button data-s="start">Pulisci</button><button data-s="pause">Pausa</button><button data-s="return_to_base">Alla base</button><button data-s="">Dettagli</button></div>`;
    pop.addEventListener('pointerdown', (e) => e.stopPropagation());
    pop.querySelector('.x').addEventListener('click', () => this._openRobot(false));
    for (const b of pop.querySelectorAll('.azioni button')) b.addEventListener('click', () => {
      this._openRobot(false);
      if (!b.dataset.s) return this._moreInfo(cfg.vacuum);
      this._hass?.callService('vacuum', b.dataset.s, { entity_id: cfg.vacuum });
      this._toast(`Robot: ${b.textContent.toLowerCase()}`);
    });
    this._card.appendChild(pop);
    this._rpop = pop;
    this._robot = { group, dock, led, r, map, heading, el, lab: el.querySelector('.lab'), target: null, angle: 0, placed: false };
  }

  _applyRobot(st) {
    const R = this._robot;
    if (!R) return;
    const cfg = this._config.robot;
    const attrs = st[cfg.map]?.attributes || {};
    const vac = st[cfg.vacuum];
    const pos = attrs.vacuum_position;
    const ch = attrs.charger_position;
    if (ch && Number.isFinite(ch.x)) {
      const [cx, cz] = R.map(ch);
      const a = R.heading(ch.a ?? 0);
      const back = R.r + cm(6);
      R.dock.position.set(cx - Math.sin(a) * back, 0, cz - Math.cos(a) * back);
      R.dock.rotation.y = a;
      R.dock.visible = true;
    }
    if (pos && Number.isFinite(pos.x)) {
      const [x, z] = R.map(pos);
      R.target = { x, z, a: R.heading(pos.a ?? 0) };
      if (!R.placed) {
        R.group.position.set(x, 0, z);
        R.group.rotation.y = R.target.a;
        R.placed = true;
      }
      R.group.visible = true;
    } else R.group.visible = false;
    const state = vac?.state;
    const nomi = { cleaning: 'Pulisce', returning: 'Torna alla base', paused: 'In pausa', error: 'Errore', idle: 'Fermo', docked: 'In base' };
    const colori = { cleaning: 0x64b5f6, returning: 0xffb300, error: 0xff3d00, paused: 0xffffff, idle: 0xffffff, docked: 0x66bb6a };
    const col = new THREE.Color(colori[state] ?? 0x888888);
    R.led.emissive.copy(col);
    R.led.emissiveIntensity = state === 'docked' ? 0.6 : 1.4;
    const fuori = R.group.visible && state && state !== 'docked' && state !== 'unavailable';
    R.el.style.display = fuori ? '' : 'none';
    R.el.classList.toggle('attivo', fuori);
    R.el.style.setProperty('--c', col.getStyle());
    const batt = vac?.attributes?.battery_level;
    R.lab.textContent = [nomi[state] || state, batt != null ? `${batt}%` : null].filter(Boolean).join(' · ');
  }

  _stepRobot(dt) {
    // insegue la posizione vera senza scatti (gli aggiornamenti arrivano ogni pochi secondi)
    const R = this._robot;
    if (!R?.target || !R.group.visible) return false;
    const g = R.group;
    const k = 1 - Math.exp(-dt * 2.5);
    const dx = R.target.x - g.position.x;
    const dz = R.target.z - g.position.z;
    let da = R.target.a - g.rotation.y;
    da = Math.atan2(Math.sin(da), Math.cos(da));
    if (Math.abs(dx) + Math.abs(dz) < 0.05 && Math.abs(da) < 0.005) return false;
    g.position.x += dx * k;
    g.position.z += dz * k;
    g.rotation.y += da * Math.min(1, k * 1.6);
    return true;
  }

  // ── lampadari: uno per lampada vera, ogni lampadina toccabile ──
  _buildLamps(geo) {
    this._lamps = [];
    const list = this._config.lamps || [];
    if (!list.length) return;
    const M = this._M;
    for (const cfg of list) {
      // altezza (cm): a filo del soffitto, o più in basso per la sospensione
      const Yc = cfg.height ?? (cfg.style === 'sospensione' ? 165 : 252);
      const Y = cm(Yc);
      const room = this._rooms.find((r) => r.key === cfg.room);
      if (!room || !cfg.entities?.length) continue;
      // posizione: media dei mobili indicati, centro stanza o etichetta
      const xs = room.poly.map((q) => q[0]);
      const zs = room.poly.map((q) => q[1]);
      let x = room.label[0];
      let z = room.label[1];
      if (cfg.at === 'center') {
        x = (Math.min(...xs) + Math.max(...xs)) / 2;
        z = (Math.min(...zs) + Math.max(...zs)) / 2;
      } else if (Array.isArray(cfg.at)) {
        const pts = cfg.at.map((k) => geo.furniture.find((f) => f.kind === k &&
          inPoly((f.rect[0] + f.rect[2]) / 2, (f.rect[1] + f.rect[3]) / 2, room.poly))).filter(Boolean)
          .map((f) => [(f.rect[0] + f.rect[2]) / 2, (f.rect[1] + f.rect[3]) / 2]);
        if (pts.length) {
          x = pts.reduce((a, q) => a + q[0], 0) / pts.length;
          z = pts.reduce((a, q) => a + q[1], 0) / pts.length;
        }
      }
      if (Array.isArray(cfg.pos)) [x, z] = cfg.pos; // posizione esplicita in unità della piantina
      const bulbs = cfg.entities.map((entity, i) => ({ entity, n: i + 1 }));
      const fix = lampada(cfg.style, M, Yc, bulbs.length);
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      mergeStatic([fix.group], g);
      g.add(fix.glow); // il vetro acceso resta a parte: i suoi colori cambiano
      const light = new THREE.PointLight(0xffd8a8, 0, cm(520), 0);
      light.position.set(0, Math.min(Y, cm(215)) - cm(10), 0);
      g.add(light);
      // zona di tocco generosa (le lampadine viste da lontano sono piccole)
      const hit = new THREE.Mesh(new THREE.SphereGeometry(cm(fix.R + 14), 10, 8), new THREE.MeshBasicMaterial({ visible: false }));
      hit.position.set(0, Y, 0);
      g.add(hit);
      this._scene.add(g);
      const lamp = { name: cfg.name || room.name, room, entities: cfg.entities, bulbs, light, hit, group: g, accendi: fix.accendi };
      hit.userData.lamp = lamp;
      this._lamps.push(lamp);
    }
  }

  // ── pannello delle luci: accendi/spegni, luminosità, tavolozza, lampadine una per una ──
  _buildLampPanel() {
    const pop = document.createElement('div');
    pop.className = 'lampop luce';
    pop.hidden = true;
    pop.innerHTML = `<div class="top"><span class="tit"></span><button class="all"></button><button class="x" aria-label="Chiudi">×</button></div>
      <div class="lum"><input type="range" min="1" max="100" step="1" aria-label="Luminosità"><span></span></div>
      <div class="tav colori"></div><div class="tav bianchi"></div><div class="bulbs"></div><button class="det">Dettagli</button>`;
    pop.addEventListener('pointerdown', (e) => e.stopPropagation());
    pop.querySelector('.x').addEventListener('click', () => this._openLamp(null));
    pop.querySelector('.det').addEventListener('click', () => { const e = this._openL.entities[0]; this._openLamp(null); this._moreInfo(e); });
    pop.querySelector('.all').addEventListener('click', () => this._openL && this._toggleLamp(this._openL));
    const range = pop.querySelector('input'), pct = pop.querySelector('.lum span');
    this._lumUi = (v) => { pop.style.setProperty('--v', `${v}%`); pct.textContent = `${v}%`; };
    range.addEventListener('input', () => { this._lumDrag = performance.now(); this._lumUi(+range.value); });
    range.addEventListener('change', () => this._setLamp({ brightness_pct: +range.value }));
    const tasto = (riga, colore, nome, dati) => {
      const b = document.createElement('button');
      b.style.setProperty('--s', colore);
      b.title = nome;
      b.setAttribute('aria-label', nome);
      b.addEventListener('click', () => this._setLamp(dati));
      pop.querySelector(riga).appendChild(b);
    };
    COLORI.forEach((c, i) => tasto('.colori', `rgb(${c})`, NOMI_COLORI[i], { rgb_color: c }));
    BIANCHI.forEach((k) => tasto('.bianchi', kelvinColor(k).getStyle(), `Bianco ${k} K`, { color_temp_kelvin: k }));
    this._card.appendChild(pop);
    this._pop = pop;
  }

  // vale per le lampadine accese; se sono tutte spente le accende
  _setLamp(data) {
    const L = this._openL, st = this._hass?.states || {};
    if (!L) return;
    const ok = L.entities.filter((e) => st[e] && st[e].state !== 'unavailable'), on = ok.filter((e) => st[e].state === 'on');
    if (!ok.length) return this._toast(`Luce ${L.name}: non raggiungibile. L'interruttore a muro è spento?`);
    this._hass.callService('light', 'turn_on', { entity_id: on.length ? on : ok, ...data });
  }

  // ── oggetti smart: pulsante piccolo + oggetto 3D toccabile ──
  _buildSmart() {
    this._smart = [];
    const cfg = this._config;
    const invisible = new THREE.MeshBasicMaterial({ visible: false });
    const rectOf = (kind, room) => this._geo.furniture.find((f) => f.kind === kind &&
      (!room || inPoly((f.rect[0] + f.rect[2]) / 2, (f.rect[1] + f.rect[3]) / 2, room.poly)))?.rect;
    const over = ([x0, z0, x1, z1], h) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, cm(h), z1 - z0), invisible);
      m.position.set((x0 + x1) / 2, cm(h) / 2, (z0 + z1) / 2);
      this._scene.add(m);
      return m;
    };
    const add = (o) => {
      const el = document.createElement('div');
      el.className = 'hs mini';
      el.innerHTML = '<div class="dot"><ha-icon></ha-icon></div><div class="lab"></div>';
      el.querySelector('ha-icon').setAttribute('icon', o.icon);
      el.querySelector('.lab').textContent = o.name;
      el.querySelector('.dot').setAttribute('aria-label', o.name);
      this._card.appendChild(el);
      o.el = el;
      if (o.hit) o.hit.userData.smart = o;
      this._bindPress(el.querySelector('.dot'), () => this._tapSmart(o), () => this._holdSmart(o));
      this._smart.push(o);
    };
    for (const r of this._rooms) {
      const entity = cfg.tv?.[r.key], q = entity && (rectOf('mobile_tv', r) || rectOf('cassettiera_tv', r));
      if (q) add({ name: 'TV', tv: true, icon: 'mdi:television', entity, color: '#ffb74d', hit: over(q, 150), pos: new THREE.Vector3((q[0] + q[2]) / 2, cm(120), (q[1] + q[3]) / 2) });
    }
    if (cfg.tree && this._tree) {
      const p = this._tree.group.getWorldPosition(new THREE.Vector3());
      add({ name: 'Albero di Natale', icon: 'mdi:pine-tree', entity: cfg.tree, color: '#ffc46b', hit: this._tree.group.children[0], pos: p.setY(cm(232)) });
    }
    if (cfg.terrace_lights) {
      const p = this._ice.hit.position.clone().setY(cm(125));
      add({ name: 'Luci del terrazzo', icon: 'mdi:string-lights', entity: cfg.terrace_lights, hit: this._ice.hit, pos: p });
    }
    for (const c of cfg.objects || []) {
      const q = c.kind && rectOf(c.kind);
      if (!q && !c.pos) continue;
      const [x, z] = c.pos || [(q[0] + q[2]) / 2, (q[1] + q[3]) / 2], h = c.height ?? 100;
      add({ name: c.name, icon: c.icon || 'mdi:power', entity: c.entity, color: '#64b5f6', hit: q && over(q, h), pos: new THREE.Vector3(x, cm(h + 15), z) });
    }
    for (const c of cfg.cameras || []) {
      // telecamera: staffa, corpo bianco e obiettivo rivolto verso il punto `to`
      const [x, z] = c.pos, y = c.height ?? 235, M = this._M, k = new Kit();
      k.g.position.set(x, cm(y), z);
      if (c.to) k.g.rotation.y = Math.atan2(c.to[0] - x, c.to[1] - z);
      k.c(0, -4, 3.5, 3.5, 5, 8, M.white); k.c(0, 0, 1.4, 1.4, 1, 6, M.white);
      k.soft(-4, -6, 4, 11, -7, 1.5, 3, M.white); k.disc(0, -2.8, 10.6, 3.1, 0.8, M.glassBlack); k.disc(0, -2.8, 11.3, 1.3, 0.4, M.chrome);
      this._scene.add(k.g);
      add({ name: c.name || 'Telecamera', icon: 'mdi:cctv', entity: c.entity, camera: true, color: '#64b5f6', pos: new THREE.Vector3(x, cm(y + 14), z) });
    }
    if (this._smart.some((o) => o.tv)) this._buildTv();
    this._buildLampPanel();
    this._toastEl = document.createElement('div');
    this._toastEl.className = 'toast';
    this._card.appendChild(this._toastEl);
  }

  _closePanels() {
    this._openLamp(null);
    this._openTv(null);
    this._openRobot(false);
  }

  _holdSmart(o) {
    this._closePanels();
    if (o.entity.startsWith('light.')) return this._openLamp({ name: o.name, entities: [o.entity], bulbs: [], pos: o.pos });
    if (!o.tv) return this._moreInfo(o.entity);
    this._openTv(o);
  }

  _toast(t) {
    this._toastEl.textContent = t;
    this._toastEl.classList.add('su');
    clearTimeout(this._toastT);
    this._toastT = setTimeout(() => this._toastEl.classList.remove('su'), 2600);
  }

  _isOn(entity) {
    return !['off', 'unavailable', 'unknown', 'standby', undefined].includes(this._hass?.states[entity]?.state);
  }

  _tapSmart(o) {
    const s = this._hass?.states[o.entity];
    if (o.camera) return this._moreInfo(o.entity);
    if (!s || s.state === 'unavailable') return this._toast(`${o.name}: non raggiungibile`);
    const dom = o.entity.split('.')[0], on = this._isOn(o.entity);
    if (!['light', 'switch', 'media_player', 'fan', 'input_boolean', 'climate', 'humidifier'].includes(dom)) return this._moreInfo(o.entity);
    this._hass.callService(dom, on ? 'turn_off' : 'turn_on', { entity_id: o.entity });
    this._toast(`${o.name}: ${on ? 'spengo' : 'accendo'}${dom === 'media_player' && !on ? ' (ci mette qualche secondo)' : ''}`);
    // il pulsante pulsa finché lo stato vero non cambia
    o.wait = s.state;
    o.el.classList.add('wait');
    clearTimeout(o.waitT);
    o.waitT = setTimeout(() => { o.wait = null; o.el.classList.remove('wait'); }, 25000);
  }

  // tocco su un lampadario: colori, luminosità e lampadine (per accendere tutta la stanza c'è la sua icona)
  _tapLamp(L) {
    this._openLamp(L);
    const st = this._hass?.states || {};
    if (!L.entities.some((e) => st[e] && st[e].state !== 'unavailable')) this._toast(`Luce ${L.name}: non raggiungibile. L'interruttore a muro è spento?`);
  }

  _toggleLamp(L) {
    const st = this._hass?.states || {};
    const ok = L.entities.filter((e) => st[e] && st[e].state !== 'unavailable');
    if (!ok.length) return this._toast(`Luce ${L.name}: non raggiungibile. L'interruttore a muro è spento?`);
    const on = ok.some((e) => st[e].state === 'on');
    this._hass.callService('light', on ? 'turn_off' : 'turn_on', { entity_id: ok });
  }

  _applySmart(st) {
    for (const o of this._smart) {
      const s = st[o.entity], on = !o.camera && this._isOn(o.entity);
      o.el.classList.toggle('on', on);
      o.el.classList.toggle('na', !s || s.state === 'unavailable');
      o.el.style.setProperty('--c', o.color || lightColor(s?.attributes).getStyle());
      if (o.wait != null && s?.state !== o.wait) { o.wait = null; clearTimeout(o.waitT); o.el.classList.remove('wait'); }
    }
  }

  // ── pannello della TV: volume, riproduzione, app e sorgenti ──
  _buildTv() {
    const pop = document.createElement('div');
    pop.className = 'lampop tv';
    pop.hidden = true;
    const ic = (n, a, t) => `<button data-a="${a}" aria-label="${t}"><ha-icon icon="mdi:${n}"></ha-icon></button>`;
    pop.innerHTML = `<div class="top"><span class="tit"></span><button class="all"></button><button class="x" aria-label="Chiudi">×</button></div>
      <div class="riga">${ic('volume-off', 'mute', 'Muto')}<input type="range" min="0" max="100" step="1" aria-label="Volume"><span class="vol"></span></div>
      <div class="riga centro">${ic('skip-previous', 'media_previous_track', 'Precedente')}${ic('play', 'media_play', 'Riproduci')}${ic('pause', 'media_pause', 'Pausa')}${ic('skip-next', 'media_next_track', 'Successivo')}</div>
      <div class="app"></div><select aria-label="Tutte le sorgenti"></select><button class="det">Dettagli</button>`;
    pop.addEventListener('pointerdown', (e) => e.stopPropagation());
    const call = (service, data = {}) => this._hass?.callService('media_player', service, { entity_id: this._openT.entity, ...data });
    pop.querySelector('.x').addEventListener('click', () => this._openTv(null));
    pop.querySelector('.all').addEventListener('click', () => this._tapSmart(this._openT));
    pop.querySelector('.det').addEventListener('click', () => { const e = this._openT.entity; this._openTv(null); this._moreInfo(e); });
    pop.querySelector('input').addEventListener('change', (e) => call('volume_set', { volume_level: +e.target.value / 100 }));
    pop.querySelector('select').addEventListener('change', (e) => e.target.value && call('select_source', { source: e.target.value }));
    pop.querySelector('.app').addEventListener('click', (e) => { const n = e.target.dataset?.s; if (n) { call('select_source', { source: n }); this._toast(`TV: apro ${n}`); } });
    for (const b of pop.querySelectorAll('[data-a]')) b.addEventListener('click', () => {
      if (b.dataset.a === 'mute') call('volume_mute', { is_volume_muted: !this._hass.states[this._openT.entity]?.attributes.is_volume_muted });
      else call(b.dataset.a);
    });
    this._card.appendChild(pop);
    this._tvpop = pop;
  }

  _openTv(o) {
    if (!this._tvpop) return;
    this._openT = o;
    this._tvpop.hidden = !o;
    if (o) this._fillTv();
    this._dirty = true;
  }

  _fillTv() {
    const p = this._tvpop, s = this._hass?.states[this._openT.entity], a = s?.attributes || {}, on = this._isOn(this._openT.entity);
    p.classList.toggle('spenta', !on);
    p.querySelector('.tit').textContent = on ? a.media_title || a.source || 'TV' : 'TV spenta';
    const all = p.querySelector('.all');
    all.textContent = on ? 'Spegni' : 'Accendi';
    const v = Math.round((a.volume_level ?? 0) * 100), r = p.querySelector('input');
    if (this.shadowRoot.activeElement !== r || !r.matches(':active')) r.value = v;
    p.querySelector('.vol').textContent = a.volume_level != null ? `${v}%` : '';
    p.querySelector('[data-a=mute]').classList.toggle('on', !!a.is_volume_muted);
    const list = a.source_list || [], key = JSON.stringify(list);
    if (key !== this._tvList) {
      this._tvList = key;
      p.querySelector('.app').replaceChildren(...(this._config.tv_apps || TV_APPS).filter((n) => list.includes(n)).map((n) => {
        const b = document.createElement('button');
        b.textContent = b.dataset.s = n;
        return b;
      }));
      p.querySelector('select').replaceChildren(new Option('Tutte le sorgenti…', ''), ...list.map((n) => new Option(n, n)));
    }
    p.querySelector('select').value = list.includes(a.source) ? a.source : '';
    for (const b of p.querySelectorAll('.app button')) b.classList.toggle('on', on && b.dataset.s === a.source);
  }

  _openRobot(open) {
    if (!this._rpop) return;
    this._rpop.hidden = !open;
    if (open) this._rpop.querySelector('.tit').textContent = `Robot · ${this._robot.lab.textContent}`;
    this._dirty = true;
  }

  _openLamp(lamp) {
    if (!this._pop) return;
    this._openL = lamp;
    this._pop.hidden = !lamp;
    if (lamp) this._fillLamp();
    this._dirty = true;
  }

  _fillLamp() {
    const L = this._openL;
    const st = this._hass?.states || {};
    if (!L || !this._pop) return;
    const pop = this._pop;
    const on = L.entities.filter((e) => st[e]?.state === 'on');
    const first = st[on[0]]?.attributes;
    const c = lightColor(first);
    pop.style.setProperty('--c', on.length ? c.getStyle() : '#9e9e9e');
    pop.style.setProperty('--t', testoSu(c));
    pop.querySelector('.tit').textContent = L.name;
    const all = pop.querySelector('.all');
    all.textContent = on.length ? 'Spegni' : 'Accendi';
    all.classList.toggle('on', !!on.length);
    const range = pop.querySelector('input');
    pop.classList.toggle('spenta', !on.length);
    // mentre trascini (e subito dopo) comanda il dito, non lo stato che arriva da Home Assistant
    if (!range.matches(':active') && !(performance.now() - (this._lumDrag || 0) < 1200)) {
      range.value = on.length ? Math.max(1, Math.round(((first?.brightness ?? 255) / 255) * 100)) : 50;
      this._lumUi(+range.value);
    }
    const attr = first || st[L.entities[0]]?.attributes || {}, modi = attr.supported_color_modes || [];
    const conBianchi = modi.includes('color_temp'), conColori = modi.some((m) => ['xy', 'rgb', 'hs', 'rgbw', 'rgbww'].includes(m));
    const righe = [pop.querySelector('.colori'), pop.querySelector('.bianchi')];
    righe[0].hidden = !conColori; righe[1].hidden = !conBianchi;
    righe[0].style.display = conColori ? '' : 'none'; righe[1].style.display = conBianchi ? '' : 'none';
    const bianco = first?.color_mode === 'color_temp' ? first.color_temp_kelvin : null;
    const hsl = first && !bianco && Array.isArray(first.rgb_color) ? tinta(first.rgb_color) : null;
    const vicino = (lista, dist, max) => { let i = -1, m = max; lista.forEach((x, j) => { const d = dist(x); if (d < m) { m = d; i = j; } }); return i; };
    const iB = bianco ? vicino(BIANCHI, (k) => Math.abs(1e6 / k - 1e6 / bianco), 45) : -1;
    const iC = hsl && hsl.s > 0.4 ? vicino(COLORI, (c) => { const d = Math.abs(tinta(c).h - hsl.h); return Math.min(d, 1 - d); }, 0.05) : -1;
    [...righe[0].children].forEach((b, i) => b.classList.toggle('on', i === iC));
    [...righe[1].children].forEach((b, i) => b.classList.toggle('on', i === iB));
    const box = pop.querySelector('.bulbs');
    box.innerHTML = '';
    for (const b of L.bulbs) {
      const s = st[b.entity];
      const el = document.createElement('button');
      el.className = 'bulb' + (s?.state === 'on' ? ' on' : '') + (!s || s.state === 'unavailable' ? ' na' : '');
      el.textContent = b.n;
      el.title = s?.attributes?.friendly_name || b.entity;
      const bc = lightColor(s?.attributes);
      el.style.setProperty('--bc', bc.getStyle());
      el.style.setProperty('--bt', testoSu(bc));
      this._bindPress(el, () => this._hass?.callService('light', 'toggle', { entity_id: b.entity }), () => this._moreInfo(b.entity));
      box.appendChild(el);
    }
  }

  // ── sfumature: ogni luce (e il meteo) ha un valore mostrato che insegue quello vero in circa mezzo secondo ──
  // p = quanto è accesa (0..1), k = luminosità, c = colore
  _anima(key, p, k = 1, c = null) {
    let a = this._val.get(key);
    if (!a) { // prima volta: niente animazione
      a = { p, k, c: c ? c.clone() : new THREE.Color(1, 1, 1), tp: p, tk: k, tc: c ? c.clone() : new THREE.Color(1, 1, 1) };
      this._val.set(key, a);
      return;
    }
    if (p > 0 && a.p < 0.02) { a.k = k; if (c) a.c.copy(c); } // si accende già col colore giusto
    a.tp = p;
    if (p > 0) { a.tk = k; if (c) a.tc.copy(c); } // spegnendosi tiene il suo colore
  }

  _stepLights(dt) {
    let mosso = false;
    const e = 1 - Math.exp(-dt * 5.5);
    for (const a of this._val.values()) {
      const d = Math.abs(a.tp - a.p) + Math.abs(a.tk - a.k) + Math.abs(a.tc.r - a.c.r) + Math.abs(a.tc.g - a.c.g) + Math.abs(a.tc.b - a.c.b);
      if (d === 0) continue;
      mosso = true;
      if (d < 0.012) { a.p = a.tp; a.k = a.tk; a.c.copy(a.tc); continue; }
      a.p += (a.tp - a.p) * e;
      a.k += (a.tk - a.k) * e;
      a.c.lerp(a.tc, e);
    }
    return mosso;
  }

  _paintLights() {
    const V = (k) => this._val.get(k), G = this._glowK;
    for (const r of this._rooms) {
      const a = V(`stanza:${r.key}`);
      if (!a) continue;
      r.light.color.copy(a.c);
      // se la stanza ha i suoi lampadari, la luce la fanno loro
      r.light.intensity = this._lamps.some((l) => l.room === r) ? 0 : a.p * (0.55 + 2.4 * a.k);
      r.mat.emissive.copy(a.c);
      r.mat.emissiveIntensity = a.p * (0.05 + 0.2 * a.k);
      for (const { m, k } of r.glows) {
        m.emissive.copy(a.c);
        m.emissiveIntensity = G * k * a.p * (0.4 + 0.6 * a.k);
      }
      const tv = V(`tv:${r.key}`)?.p ?? 0;
      for (const m of r.tv) { m.emissive.set(0x4a78c8); m.emissiveIntensity = 0.9 * tv; }
    }
    for (const L of this._lamps) {
      const val = L.bulbs.map((b) => V(b.entity));
      const firma = val.map((a) => `${a.p.toFixed(3)},${a.k.toFixed(3)},${a.c.getHex()}`).join();
      if (firma === L.firma) continue; // questo lampadario non è cambiato
      L.firma = firma;
      L.accendi(val.map((a) => ({ color: a.c, k: a.p > 0.004 ? G * a.p * (0.22 + 0.55 * a.k) : 0 })));
      let sum = 0, tot = 0;
      const col = new THREE.Color(0, 0, 0);
      for (const a of val) { const q = a.p * a.k; sum += q; tot += a.p; col.r += a.c.r * a.p; col.g += a.c.g * a.p; col.b += a.c.b * a.p; }
      if (tot > 0) L.light.color.copy(col.multiplyScalar(1 / tot));
      L.light.intensity = Math.min(1, tot) * 0.4 + 1.1 * sum;
    }
    const ice = V('terrazzo');
    if (ice) {
      this._M.ice.emissive.copy(ice.c);
      this._M.ice.emissiveIntensity = G * ice.p * (0.7 + 1.3 * ice.k);
      this._ice.light.color.copy(ice.c);
      this._ice.light.intensity = ice.p * (0.3 + 0.9 * ice.k);
    }
    // tempo: sole velato, terrazzo bagnato o imbiancato
    const sole = V('sole')?.p ?? 1, pioggia = V('pioggia')?.p ?? 0, neve = V('neve')?.p ?? 0;
    this._sun.intensity = this._sunK * sole;
    this._hemi.intensity = this._hemiK * (0.8 + 0.2 * sole);
    this._M.floorStone.color.setScalar(1 - 0.42 * Math.min(1, pioggia * 1.6));
    this._M.floorStone.roughness = this._pietra - (this._pietra - 0.3) * Math.min(1, pioggia * 1.6);
    this._M.neve.opacity = 0.82 * neve;
    this._neve.visible = neve > 0.01;
    this._meteo.pioggia = pioggia;
    this._meteo.neve = neve;
  }

  // ── barra delle scene ──
  _buildScenes() {
    const list = this._config.scenes || [];
    if (!list.length) return;
    const bar = document.createElement('div');
    bar.className = 'scenes';
    for (const sc of list) {
      const b = document.createElement('button');
      b.innerHTML = '<i class="palla"><ha-icon></ha-icon></i><span></span>';
      b.querySelector('ha-icon').setAttribute('icon', sc.icon || 'mdi:palette');
      b.querySelector('span').textContent = sc.name;
      b.setAttribute('aria-label', sc.name);
      if (sc.color) { b.classList.add('colore'); b.style.setProperty('--s', sc.color); } else b.querySelector('i').className = '';
      const label = b.querySelector('span');
      let armed = null;
      b.addEventListener('click', () => {
        if (sc.confirm && !armed) {
          b.classList.add('armed');
          label.textContent = 'Confermi?';
          armed = setTimeout(() => { armed = null; b.classList.remove('armed'); label.textContent = sc.name; }, 3000);
          return;
        }
        clearTimeout(armed);
        armed = null;
        b.classList.remove('armed');
        label.textContent = sc.name;
        this._runScene(sc.entity);
        b.classList.add('done');
        setTimeout(() => b.classList.remove('done'), 1200);
      });
      bar.appendChild(b);
    }
    this._card.appendChild(bar);
  }

  _runScene(entity) {
    if (!this._hass || !entity) return;
    const domain = entity.split('.')[0];
    const [d, s] = domain === 'script' ? ['script', 'turn_on'] : domain === 'scene' ? ['scene', 'turn_on'] : ['homeassistant', 'turn_on'];
    this._hass.callService(d, s, { entity_id: entity });
  }

  // ── interazione ──
  _bindPress(el, onTap, onHold) {
    let t0 = 0;
    let p0 = null;
    let timer = null;
    let held = false;
    const gioco = (ev) => (ev.pointerType === 'touch' ? 14 : 6); // il dito non sta mai del tutto fermo
    el.addEventListener('pointerdown', (ev) => {
      t0 = performance.now();
      p0 = [ev.clientX, ev.clientY];
      held = false;
      clearTimeout(timer);
      timer = setTimeout(() => {
        held = true;
        onHold(ev);
      }, 550);
    });
    el.addEventListener('pointermove', (ev) => {
      if (p0 && Math.hypot(ev.clientX - p0[0], ev.clientY - p0[1]) > gioco(ev)) clearTimeout(timer);
    });
    el.addEventListener('pointerup', (ev) => {
      clearTimeout(timer);
      if (!p0 || held) return;
      const moved = Math.hypot(ev.clientX - p0[0], ev.clientY - p0[1]);
      if (moved < gioco(ev) && performance.now() - t0 < 500) onTap(ev);
      p0 = null;
    });
    el.addEventListener('pointercancel', () => clearTimeout(timer));
    el.addEventListener('contextmenu', (ev) => ev.preventDefault());
  }

  _flash(el) {
    if (!el) return;
    el.classList.add('nome');
    clearTimeout(el._nomeT);
    el._nomeT = setTimeout(() => el.classList.remove('nome'), 2600);
  }

  _toggle(room) {
    if (!this._hass || !room.entity) return;
    this._flash(this._hs.find((h) => h.room === room)?.el);
    this._hass.callService('light', 'toggle', { entity_id: room.entity });
  }

  _moreInfo(entityId) {
    this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId }, bubbles: true, composed: true }));
  }

  // ── stato → scena ──
  _applySky(s) {
    const alt = s?.attributes?.elevation ?? (s?.state === 'above_horizon' ? 30 : -20);
    const az = s?.attributes?.azimuth ?? 180;
    const [k, col, hk, hcol, ak, acol, env] = cielo(alt);
    this._sunK = k; // il valore finale lo mette _paintLights, col meteo
    this._sun.color.copy(col);
    this._hemiK = hk;
    this._hemi.color.copy(hcol);
    this._amb.intensity = ak;
    this._amb.color.copy(acol);
    this._scene.environmentIntensity = env;
    const c = this._center;
    if (alt > -5) {
      // mai più basso di 11°: ombre lunghe al tramonto, ma la casa resta leggibile
      const e = THREE.MathUtils.degToRad(Math.max(alt, 11));
      const a = THREE.MathUtils.degToRad(az - (this._config.north ?? 0));
      const R = 900;
      this._sun.position.set(c.x + Math.sin(a) * Math.cos(e) * R, Math.sin(e) * R, c.z - Math.cos(a) * Math.cos(e) * R);
    } else this._sun.position.set(c.x - 260, 700, c.z + 320); // luna
  }

  _applyStates() {
    const st = this._hass.states;
    const tvs = this._config.tv || {};
    const sun = st['sun.sun']?.state;
    const sig = JSON.stringify([
      sun, Math.round(st['sun.sun']?.attributes?.elevation), Math.round(st['sun.sun']?.attributes?.azimuth),
      this._rooms.map((r) => {
        const s = st[r.entity];
        return [s?.state, s?.attributes.brightness, s?.attributes.rgb_color, s?.attributes.color_temp_kelvin];
      }),
      Object.values(tvs).map((e) => st[e]?.state),
      this._config.robot ? [st[this._config.robot.vacuum]?.state, st[this._config.robot.vacuum]?.attributes?.battery_level,
        st[this._config.robot.map]?.attributes?.vacuum_position, st[this._config.robot.map]?.attributes?.charger_position] : null,
      this._config.weather ? `${st[this._config.weather]?.attributes?.temperature} ${st[this._config.weather]?.state}` : null,
      (this._config.lamps || []).flatMap((l) => l.entities.map((e) => {
        const s = st[e];
        return [s?.state, s?.attributes.brightness, s?.attributes.rgb_color, s?.attributes.color_temp_kelvin];
      })),
      this._smart.map((o) => { const x = st[o.entity]; return [x?.state, x?.attributes.brightness, x?.attributes.rgb_color, x?.attributes.color_temp_kelvin,
        x?.attributes.volume_level, x?.attributes.is_volume_muted, x?.attributes.source, x?.attributes.media_title]; }),
    ]);
    if (sig === this._sig) return;
    this._sig = sig;

    this._applySky(st['sun.sun']);

    let on = 0;
    for (const [i, r] of this._rooms.entries()) {
      const s = st[r.entity];
      const isOn = s?.state === 'on';
      const b = isOn ? (s.attributes.brightness ?? 255) / 255 : 0;
      const c = lightColor(s?.attributes);
      if (isOn) on++;
      this._anima(`stanza:${r.key}`, isOn ? 1 : 0, b, c);
      this._anima(`tv:${r.key}`, tvs[r.key] && this._isOn(tvs[r.key]) ? 1 : 0);
      const h = this._hs[i];
      h.el.classList.toggle('on', isOn);
      h.el.classList.toggle('na', !s || s.state === 'unavailable');
      h.el.style.setProperty('--c', c.getStyle());
      h.lab.textContent = isOn ? `${Math.round(b * 100)}%` : s?.state === 'unavailable' ? 'n/d' : 'spenta';
    }
    this._applyRobot(st);
    for (const L of this._lamps) for (const { entity } of L.bulbs) {
      const x = st[entity], acc = x?.state === 'on';
      this._anima(entity, acc ? 1 : 0, acc ? (x.attributes.brightness ?? 255) / 255 : 0, lightColor(x?.attributes));
    }
    if (this._openL) this._fillLamp();
    this._applySmart(st);
    if (this._openT) this._fillTv();
    const ice = st[this._config.terrace_lights], iceOn = ice?.state === 'on';
    this._anima('terrazzo', iceOn ? 1 : 0, iceOn ? (ice.attributes.brightness ?? 255) / 255 : 0, lightColor(ice?.attributes));
    const meteo = (this._config.weather && METEO[st[this._config.weather]?.state]) || {}, effetti = this._config.weather_effects !== false;
    this._anima('sole', meteo.sole ?? 1);
    this._anima('pioggia', effetti ? meteo.pioggia ?? 0 : 0);
    this._anima('neve', effetti ? meteo.neve ?? 0 : 0);
    this._paintLights();
    if (this._tree && this._config.tree) {
      // interruttore assente in HA: l'albero resta acceso come decorazione
      const ts = st[this._config.tree];
      this._treeOn = ts ? ts.state === 'on' : null;
      this._tree.pl.intensity = this._treeOn === false ? 0 : 1;
      if (this._treeOn === false) for (const t of this._twinkle) t.mat.emissiveIntensity = 0;
    }
    const temp = this._config.weather ? st[this._config.weather]?.attributes?.temperature : undefined;
    this._sub.textContent = [on === 0 ? 'Tutte le luci spente' : on === 1 ? '1 luce accesa' : `${on} luci accese`,
      temp !== undefined ? `${String(temp).replace('.', ',')}° fuori` : null, meteo.testo].filter(Boolean).join(' · ');
    this._dirty = true;
  }

  // ── camera e rendering ──
  // ingombro della casa sullo schermo (coordinate -1..1) guardandola da `dir` a distanza `dist`
  _screenBox(cam, dir, dist) {
    cam.position.copy(dir).multiplyScalar(dist).add(this._center);
    cam.lookAt(this._center);
    cam.updateMatrixWorld();
    const v = new THREE.Vector3(), b = [Infinity, Infinity, -Infinity, -Infinity];
    const flat = new THREE.Vector3(dir.x, 0, dir.z).normalize();
    for (const poly of [...this._geo.rooms.map((r) => r.poly), this._geo.terrace.poly]) for (const [x, z] of poly) {
      // come lo spaccato: muri interi sul fondo, bassi davanti
      const s = ((x - this._center.x) * flat.x + (z - this._center.z) * flat.z) / this._radius;
      for (const y of [0, s < -0.2 ? cm(260) : cm(85)]) {
        v.set(x, y, z).project(cam);
        if (v.z >= 1) return null;
        b[0] = Math.min(b[0], v.x); b[1] = Math.min(b[1], v.y); b[2] = Math.max(b[2], v.x); b[3] = Math.max(b[3], v.y);
      }
    }
    return b;
  }

  // la casa più grande che sta fra il titolo e la barra delle scene, e di quanto spostarla per centrarla
  _fit() {
    const w = this._card.clientWidth || 1, h = this._card.clientHeight || 1;
    const top = 62, bottom = this._config.scenes?.length ? 74 : 14;
    const maxW = 2 * 0.97, maxH = 2 * Math.max(0.3, (h - top - bottom) / h);
    const cam = this._camera.clone();
    cam.clearViewOffset();
    const az = -0.22;
    let best = null;
    // nei riquadri quasi quadrati conviene guardarla un po' più dall'alto: riempie anche l'altezza
    for (const polar of [0.72, 0.64, 0.56]) {
      const dir = new THREE.Vector3(Math.sin(polar) * Math.sin(az), Math.cos(polar), Math.sin(polar) * Math.cos(az));
      let lo = this._radius * 0.3, hi = this._radius * 8;
      for (let i = 0; i < 26; i++) {
        const mid = (lo + hi) / 2, b = this._screenBox(cam, dir, mid);
        if (b && b[2] - b[0] <= maxW && b[3] - b[1] <= maxH) hi = mid;
        else lo = mid;
      }
      const b = this._screenBox(cam, dir, hi), area = (b[2] - b[0]) * (b[3] - b[1]);
      const shift = [(b[0] + b[2]) / 4, (1 - (b[1] + b[3]) / 2) / 2 - (top + h - bottom) / 2 / h];
      if (!best || area > best.area * 1.04) best = { dir, dist: hi, area, shift };
    }
    return best;
  }

  _applyShift() {
    const w = this._card.clientWidth, h = this._card.clientHeight, [x, y] = this._shift || [0, 0];
    this._camera.setViewOffset(w, h, x * w, y * h, w, h);
  }

  _resetView(animate) {
    const { dir, dist, shift } = this._fit();
    this._shift = shift;
    this._applyShift();
    const pos = dir.clone().multiplyScalar(dist).add(this._center);
    this._controls.minDistance = dist * 0.3;
    this._controls.maxDistance = dist * 1.7;
    if (!animate) {
      this._camera.position.copy(pos);
      this._controls.target.copy(this._center);
      this._controls.update();
    } else {
      const from = this._camera.position.clone();
      const tFrom = this._controls.target.clone();
      const t0 = performance.now();
      this._anim = (now) => {
        const k = Math.min(1, (now - t0) / 650);
        const e = 1 - Math.pow(1 - k, 3);
        this._camera.position.lerpVectors(from, pos, e);
        this._controls.target.lerpVectors(tFrom, this._center, e);
        if (k >= 1) this._anim = null;
      };
    }
    this._userMoved = false;
    this._dirty = true;
  }

  // ── post-processing: ombre di contatto (GTAO) + bagliore delle luci accese (bloom) ──
  _buildComposer() {
    const renderer = this._renderer;
    const size = renderer.getDrawingBufferSize(new THREE.Vector2());
    const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4 });
    const composer = new EffectComposer(renderer, rt);
    composer.addPass(new RenderPass(this._scene, this._camera));
    const gtao = new GTAOPass(this._scene, this._camera, size.x, size.y);
    gtao.updateGtaoMaterial({ radius: cm(45), distanceExponent: 1.6, thickness: cm(30), scale: 1, samples: 16 });
    gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 16 });
    gtao.blendIntensity = 0.9;
    composer.addPass(gtao);
    // soglia alta: brillano solo lampade, lucine e LED (non le pareti illuminate)
    const bloom = new UnrealBloomPass(new THREE.Vector2(size.x, size.y), 0.5, 0.5, 2.0);
    composer.addPass(bloom);
    composer.addPass(new OutputPass());
    this._composer = composer;
    this._gtao = gtao;
    // il bagliore somma solo il colore e non copre: la casa resta su sfondo trasparente e la luce
    // si posa direttamente sulla pagina
    Object.assign(bloom.blendMaterial, {
      blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
      blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
    });
  }

  _resize() {
    const w = this._card.clientWidth;
    const h = this._card.clientHeight;
    if (!w || !h) return;
    this._renderer.setSize(w, h, false);
    if (this._composer) {
      this._composer.setPixelRatio(this._renderer.getPixelRatio());
      this._composer.setSize(w, h);
    }
    this._camera.aspect = w / h;
    this._applyShift(); // aggiorna anche la proiezione
    if (!this._userMoved) this._resetView(false);
    this._dirty = true;
  }

  _updateCutaway() {
    // muri dal lato della camera bassi, muri sul fondo interi: si vede dentro le stanze
    const d = new THREE.Vector3().subVectors(this._camera.position, this._controls.target);
    d.y = 0;
    if (d.lengthSq() < 1e-6) d.set(0, 0, 1);
    d.normalize();
    const low = cm(75);
    for (const w of this._walls) {
      const s = ((w.mx - this._center.x) * d.x + (w.mz - this._center.z) * d.z) / this._radius;
      const h = w.WALL_H + (low - w.WALL_H) * smooth(-0.42, -0.05, s);
      for (const p of w.parts) {
        if (p.scale.y === h) continue;
        p.scale.y = h;
        const u0 = p.userData.uv0, uv = p.geometry.attributes.uv;
        if (!u0) continue;
        for (let i = 0; i < uv.count; i++) if (i < 8 || i > 15) uv.setY(i, u0[i * 2 + 1] * (h / w.WALL_H));
        uv.needsUpdate = true;
      }
      for (const l of w.lintels) {
        l.visible = h > w.DOOR_H + 1;
        l.scale.y = Math.max(0.01, h - w.DOOR_H);
      }
    }
    // pensili: visibili solo se il loro muro è alzato
    for (const it of this._wallItems) {
      const s = ((it.x - this._center.x) * d.x + (it.z - this._center.z) * d.z) / this._radius;
      it.obj.visible = smooth(-0.42, -0.05, s) < 0.5;
    }
  }

  _updateHotspots() {
    const w = this._card.clientWidth;
    const h = this._card.clientHeight;
    const v = new THREE.Vector3();
    for (const hs of [...this._hs, ...this._smart]) {
      v.copy(hs.pos).project(this._camera);
      const x = (v.x * 0.5 + 0.5) * w;
      const y = (-v.y * 0.5 + 0.5) * h;
      hs.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -22px)`;
      hs.el.style.display = v.z < 1 ? '' : 'none';
    }
    const place = (pop) => {
      const pw = pop.offsetWidth;
      const ph = pop.offsetHeight;
      const x = Math.min(Math.max((v.x * 0.5 + 0.5) * w - pw / 2, 8), w - pw - 8);
      const y = Math.min(Math.max((-v.y * 0.5 + 0.5) * h - ph - 18, 8), h - ph - 8);
      pop.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    };
    if (this._openL) { (this._openL.pos ? v.copy(this._openL.pos) : v.copy(this._openL.group.position).setY(cm(230))).project(this._camera); place(this._pop); }
    if (this._openT) { v.copy(this._openT.pos).project(this._camera); place(this._tvpop); }
    if (this._rpop && !this._rpop.hidden) { v.copy(this._robot.group.position).setY(cm(40)).project(this._camera); place(this._rpop); }
    const R = this._robot;
    if (R && R.el.style.display !== 'none') {
      v.copy(R.group.position).setY(cm(40)).project(this._camera);
      R.el.style.transform = `translate(${((v.x * 0.5 + 0.5) * w).toFixed(1)}px, ${((-v.y * 0.5 + 0.5) * h).toFixed(1)}px) translate(-50%, -36px)`;
    }
  }

  _start() {
    if (!this._ready || this._raf) return;
    this._dirty = true;
    let lastTw = 0;
    let lastMeteo = 0;
    let last = performance.now();
    const loop = (now) => {
      this._raf = requestAnimationFrame(loop);
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (this._visible === false || document.hidden) return;
      if (this._anim) this._anim(now);
      if (this._stepRobot(dt)) this._dirty = true;
      if (this._stepLights(dt)) { this._paintLights(); this._dirty = true; }
      if (this._controls.update() || this._anim) this._dirty = true;
      if (this._twinkle.length && this._treeOn !== false && now - lastTw > 450) {
        lastTw = now;
        for (const t of this._twinkle) t.mat.emissiveIntensity = this._glowK * (0.5 + 0.9 * (0.5 + 0.5 * Math.sin(now / 500 + t.phase * 3)));
        this._dirty = true;
      }
      // pioggia e neve: 30 disegni al secondo bastano, e insieme alla telecamera quando si muove
      if (this._dirty || (this._meteo.attivo && now - lastMeteo > 32)) {
        lastMeteo = now;
        this._camera.updateMatrixWorld();
        this._meteo.disegna(now, this._camera, this._card.clientWidth, this._card.clientHeight);
      }
      if (!this._dirty) return;
      this._dirty = false;
      this._updateCutaway();
      if (this._composer) {
        this._gtao.enabled = !this._moving;
        this._composer.render();
      } else this._renderer.render(this._scene, this._camera);
      this._updateHotspots();
    };
    this._raf = requestAnimationFrame(loop);
  }

  _stop() {
    if (this._raf) cancelAnimationFrame(this._raf);
    this._raf = null;
  }
}

if (!customElements.get('casa3d-card')) {
  customElements.define('casa3d-card', Casa3dCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: 'casa3d-card', name: 'Casa 3D', description: 'La casa in 3D con le luci vere' });
  console.info(`%c casa3d-card %c ${VERSION} `, 'background:#4fc3f7;color:#000', 'background:#263238;color:#fff');
}
