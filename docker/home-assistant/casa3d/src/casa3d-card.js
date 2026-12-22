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
//   weather: weather.forecast_casa     # opzionale, temperatura nell'intestazione
//   tv: { soggiorno: media_player.xxx } # opzionale, schermo acceso quando la TV è accesa
//   robot:                             # opzionale: il robot aspirapolvere dal vivo, nella posizione vera
//     vacuum: vacuum.xxx
//     map: camera.xxx_map              # attributi vacuum_position / charger_position (mm), integrazione Dreame
//   lamps:                             # opzionale: lampadari veri, ogni lampadina si tocca da sola
//     - { name: Sopra il tavolo, room: soggiorno, at: [tavolo], entities: [light.a, light.b] }
//       # at: mobili della stanza (media dei centri) | center (centro stanza) | omesso = etichetta stanza
//       # height: altezza delle lampadine in cm (default 205, 165 sopra il tavolo)
//   tree: switch.xxx                   # opzionale: toccando l'albero accendi/spegni le sue luci vere
//   scenes:                            # opzionale: barra delle scene in basso
//     - { name: Cena, icon: mdi:silverware-fork-knife, entity: script.scena_cena }
//     - { name: Esco, icon: mdi:exit-run, entity: script.jarvis_esco, confirm: true }
//
// Build: cd casa3d && npm ci && npm run build  ->  www/casa3d-card.js

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const VERSION = '1.4.2';
let MMU = 16.4; // mm per unità
const cm = (v) => (v * 10) / MMU;

// ───────────────────────── texture procedurali ─────────────────────────
function rng(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
function canvasTex(draw, size = 512) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
const woodTex = () =>
  canvasTex((g, n) => {
    const r = rng(7);
    const rows = 8;
    const h = n / rows;
    for (let i = 0; i < rows; i++) {
      let x = -r() * n * 0.5;
      while (x < n) {
        const len = n * (0.4 + r() * 0.5);
        g.fillStyle = `hsl(${25 + r() * 7}, ${40 + r() * 12}%, ${33 + r() * 11}%)`;
        g.fillRect(x, i * h, len, h);
        g.strokeStyle = 'rgba(40,20,8,0.13)';
        g.lineWidth = 1;
        for (let k = 0; k < 6; k++) {
          const yy = i * h + r() * h;
          g.beginPath();
          g.moveTo(x, yy);
          g.bezierCurveTo(x + len * 0.3, yy + (r() - 0.5) * 5, x + len * 0.7, yy + (r() - 0.5) * 5, x + len, yy);
          g.stroke();
        }
        g.fillStyle = 'rgba(20,10,5,0.55)';
        g.fillRect(x, i * h, 2, h);
        x += len;
      }
      g.fillStyle = 'rgba(20,10,5,0.5)';
      g.fillRect(0, i * h, n, 1.5);
    }
  });
const tileTex = (hue, sat, light, grout, kx = 4, ky = kx) =>
  canvasTex((g, n) => {
    const r = rng(11);
    const sx = n / kx;
    const sy = n / ky;
    g.fillStyle = grout;
    g.fillRect(0, 0, n, n);
    for (let i = 0; i < kx; i++)
      for (let j = 0; j < ky; j++) {
        g.fillStyle = `hsl(${hue}, ${sat}%, ${light + (r() - 0.5) * 4}%)`;
        g.fillRect(i * sx + 1.5, j * sy + 1.5, sx - 3, sy - 3);
        // grana leggera della pietra
        for (let k = 0; k < 140; k++) {
          g.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '60,55,50'},${0.05 + r() * 0.06})`;
          g.fillRect(i * sx + r() * sx, j * sy + r() * sy, 1 + r() * 2, 1 + r() * 2);
        }
      }
  });
// ── texture "premium": colore (moltiplica il colore del materiale) + rilievo (normal map) ──
// Tutte generate qui: niente file da scaricare. Le coordinate UV sono in unità del mondo
// (vedi worldUV), quindi ogni texture ha una misura reale (repeat = 1 / lato in unità).
function noiseGrid(r, n, cells) {
  // rumore "value noise" morbido, ripetibile ai bordi
  const g = Array.from({ length: cells * cells }, () => r());
  const at = (i, j) => g[((j + cells) % cells) * cells + ((i + cells) % cells)];
  return (x, y) => {
    const fx = (x / n) * cells, fy = (y / n) * cells;
    const i = Math.floor(fx), j = Math.floor(fy);
    const tx = fx - i, ty = fy - j;
    const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
    const a = at(i, j) + (at(i + 1, j) - at(i, j)) * sx;
    const b = at(i, j + 1) + (at(i + 1, j + 1) - at(i, j + 1)) * sx;
    return a + (b - a) * sy;
  };
}
// height(x, y) in 0..1 per ogni pixel -> normal map; tint(h, x, y) -> luminosità 0..1 del colore
function surface({ size = 256, height, tint, strength = 2, seed = 1 }) {
  const r = rng(seed);
  const ctx = { r, n: size, noise: (cells) => noiseGrid(r, size, cells) };
  const H = new Float32Array(size * size);
  const hf = height(ctx);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) H[y * size + x] = hf(x, y);
  const mk = (fill, srgb) => {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    const img = g.createImageData(size, size);
    fill(img.data);
    g.putImageData(img, 0, 0);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 8;
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    return t;
  };
  const h = (x, y) => H[((y + size) % size) * size + ((x + size) % size)];
  const normalMap = mk((d) => {
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const dx = (h(x + 1, y) - h(x - 1, y)) * strength;
        const dy = (h(x, y - 1) - h(x, y + 1)) * strength;
        const l = Math.hypot(dx, dy, 1);
        const i = (y * size + x) * 4;
        d[i] = (-dx / l * 0.5 + 0.5) * 255;
        d[i + 1] = (-dy / l * 0.5 + 0.5) * 255;
        d[i + 2] = (1 / l * 0.5 + 0.5) * 255;
        d[i + 3] = 255;
      }
  }, false);
  const tf = tint ? tint(ctx) : null;
  const map = tf && mk((d) => {
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const v = Math.max(0, Math.min(1, tf(h(x, y), x, y))) * 255;
        const i = (y * size + x) * 4;
        d[i] = d[i + 1] = d[i + 2] = v;
        d[i + 3] = 255;
      }
  }, true);
  return { normalMap, map };
}
const SURF = {
  // tessuto: trama incrociata fine + leggere irregolarità
  fabric: () => surface({ seed: 3, strength: 3, size: 256,
    height: ({ noise }) => { const nz = noise(32); return (x, y) => {
      const wx = Math.sin((x / 256) * Math.PI * 2 * 64), wy = Math.sin((y / 256) * Math.PI * 2 * 64);
      return 0.5 + 0.22 * ((x + y) % 2 ? wx : wy) + 0.25 * nz(x, y); }; },
    tint: ({ noise }) => { const nz = noise(16); return (h, x, y) => 0.86 + 0.1 * h + 0.06 * nz(x, y); } }),
  // legno: venature allungate (lungo u) con nodi leggeri
  wood: () => surface({ seed: 5, strength: 1.2, size: 512,
    height: ({ noise }) => { const a = noise(6), b = noise(48); return (x, y) => {
      const v = (y / 512) * 34 + a(x, y) * 6 + b(x, y) * 0.6;
      return 0.5 + 0.5 * Math.sin(v * Math.PI); }; },
    tint: ({ noise }) => { const a = noise(4); return (h, x, y) => 0.74 + 0.2 * h + 0.08 * a(x, y); } }),
  // intonaco: grana irregolare molto leggera
  plaster: () => surface({ seed: 9, strength: 1.4, size: 256,
    height: ({ noise }) => { const a = noise(8), b = noise(40), c = noise(128); return (x, y) => 0.5 * a(x, y) + 0.3 * b(x, y) + 0.2 * c(x, y); },
    tint: () => (h) => 0.94 + 0.06 * h }),
  // laccato opaco: quasi liscio, solo una buccia d'arancia finissima
  lacquer: () => surface({ seed: 13, strength: 0.5, size: 256,
    height: ({ noise }) => { const a = noise(64); return (x, y) => a(x, y); } }),
  // pietra / granito: puntinato
  stone: () => surface({ seed: 17, strength: 0.8, size: 256,
    height: ({ noise, r }) => { const a = noise(24); const sp = new Float32Array(256 * 256).map(() => (r() < 0.06 ? r() : 0));
      return (x, y) => 0.6 * a(x, y) + 0.4 * sp[y * 256 + x]; },
    tint: ({ noise }) => { const a = noise(10); return (h, x, y) => 0.8 + 0.3 * (h - 0.4) + 0.1 * a(x, y); } }),
  // metallo spazzolato: righe sottili lungo u
  brushed: () => surface({ seed: 21, strength: 0.6, size: 256,
    height: ({ r }) => { const rows = Float32Array.from({ length: 256 }, () => r()); return (x, y) => rows[y] * 0.8 + 0.2 * Math.sin(x * 0.05); },
    tint: () => (h) => 0.9 + 0.1 * h }),
  // tappeto: pelo fitto
  rug: () => surface({ seed: 25, strength: 3, size: 256,
    height: ({ noise, r }) => { const a = noise(64); return (x, y) => 0.6 * a(x, y) + 0.4 * r(); },
    tint: () => (h) => 0.8 + 0.2 * h }),
  // effetto cemento (libreria)
  concrete: () => surface({ seed: 29, strength: 1, size: 256,
    height: ({ noise }) => { const a = noise(6), b = noise(30), c = noise(100); return (x, y) => 0.5 * a(x, y) + 0.3 * b(x, y) + 0.2 * c(x, y); },
    tint: () => (h) => 0.82 + 0.22 * h }),
};
// coordinate UV in unità del mondo (proiezione per faccia): le texture hanno misura reale e
// continuano da un mobile all'altro senza stirarsi
function worldUV(g, ox = 0, oy = 0, oz = 0, sy = 1) {
  const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    const x = p.getX(i) + ox, y = p.getY(i) * sy + oy, z = p.getZ(i) + oz;
    if (ax >= ay && ax >= az) uv.setXY(i, z, y);
    else if (ay >= az) uv.setXY(i, x, z);
    else uv.setXY(i, x, y);
  }
  uv.needsUpdate = true;
  g.userData.wuv = true;
  return g;
}

// tovaglia a quadretti (tavolo da pranzo)
const ginghamTex = () =>
  canvasTex((g, n) => {
    const k = 16;
    const s = n / k;
    g.fillStyle = '#f4f2ee';
    g.fillRect(0, 0, n, n);
    g.fillStyle = 'rgba(70,100,150,0.45)';
    for (let i = 0; i < k; i += 2) {
      g.fillRect(i * s, 0, s, n);
      g.fillRect(0, i * s, n, s);
    }
  }, 256);

// ───────────────────────── utilità ─────────────────────────
const std = (color, roughness = 0.8, metalness = 0, extra = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });

let ROUND = true; // spigoli arrotondati sui mobili (quality: high)
function box(x0, z0, x1, z1, y0, y1, mat, cast = true) {
  const w = Math.max(0.05, x1 - x0), h = Math.max(0.05, y1 - y0), d = Math.max(0.05, z1 - z0);
  const r = Math.min(cm(1), Math.min(w, h, d) * 0.22);
  const g = ROUND && cast && r > 0.12 ? new RoundedBoxGeometry(w, h, d, 2, r) : new THREE.BoxGeometry(w, h, d);
  worldUV(g, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  const m = new THREE.Mesh(g, mat);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  m.castShadow = cast;
  m.receiveShadow = true;
  return m;
}
function cyl(cx, cz, rTop, rBot, y0, y1, mat, seg = 20) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, y1 - y0, seg), mat);
  m.position.set(cx, (y0 + y1) / 2, cz);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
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
    border: none; border-radius: 24px;
    background: radial-gradient(ellipse at 50% 35%, #2a3134 0%, #171b1d 55%, #0e1011 100%);
  }
  canvas { display: block; width: 100%; height: 100%; touch-action: none; outline: none; }
  .hud { position: absolute; top: 18px; left: 22px; pointer-events: none; color: #fff; }
  .hud .t { font-size: 22px; font-weight: 600; letter-spacing: .3px; }
  .hud .s { margin-top: 2px; font-size: 14px; color: rgba(255,255,255,.6); }
  .btns { position: absolute; top: 14px; right: 14px; display: flex; gap: 8px; }
  .btns button {
    width: 42px; height: 42px; border-radius: 50%; border: none; cursor: pointer; display: grid; place-items: center;
    background: rgba(18,22,24,.62); color: rgba(255,255,255,.85); backdrop-filter: blur(8px);
  }
  .btns button:hover { background: rgba(40,46,50,.8); }
  .hs {
    position: absolute; left: 0; top: 0; display: flex; flex-direction: column; align-items: center; gap: 6px;
    pointer-events: none; will-change: transform; --c: rgb(120,220,255);
  }
  .hs .dot {
    pointer-events: auto; cursor: pointer; width: 44px; height: 44px; border-radius: 50%;
    display: grid; place-items: center; color: rgba(255,255,255,.75);
    background: rgba(16,20,22,.72); backdrop-filter: blur(6px);
    border: 2px solid rgba(120,220,255,.55); box-shadow: 0 0 0 6px rgba(120,220,255,.10);
    transition: background .3s, box-shadow .3s, border-color .3s, transform .15s;
    -webkit-tap-highlight-color: transparent; user-select: none;
  }
  .hs .dot:active { transform: scale(.92); }
  .hs.on .dot {
    color: #fff; border-color: var(--c);
    background: color-mix(in srgb, var(--c) 38%, rgba(16,20,22,.7));
    box-shadow: 0 0 22px 4px color-mix(in srgb, var(--c) 70%, transparent), 0 0 0 7px color-mix(in srgb, var(--c) 22%, transparent);
  }
  .hs.na .dot { opacity: .45; }
  .hs .lab {
    font-size: 12px; line-height: 1; padding: 4px 9px; border-radius: 10px; white-space: nowrap;
    background: rgba(16,20,22,.62); color: #fff; backdrop-filter: blur(6px);
  }
  .hs .lab span { opacity: .65; margin-left: 4px; }
  .scenes {
    position: absolute; left: 50%; bottom: 14px; transform: translateX(-50%); display: flex; gap: 4px;
    padding: 5px; border-radius: 24px; background: rgba(18,22,24,.62); backdrop-filter: blur(10px);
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
  .hs.robot .dot { width: 36px; height: 36px; border-color: rgba(255,255,255,.4); box-shadow: none; }
  .hs.robot.attivo .dot { border-color: var(--c); box-shadow: 0 0 16px 2px color-mix(in srgb, var(--c) 60%, transparent); }
  .lampop {
    position: absolute; left: 0; top: 0; z-index: 3; min-width: 210px; padding: 12px 14px 14px;
    border-radius: 18px; background: rgba(18,22,24,.84); backdrop-filter: blur(12px); color: #fff;
    box-shadow: 0 10px 30px rgba(0,0,0,.45); font: 14px/1.3 var(--paper-font-body1_-_font-family, inherit);
  }
  .lampop[hidden] { display: none; }
  .lampop .top { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
  .lampop .tit { flex: 1; font-weight: 600; }
  .lampop .x { border: none; background: none; color: rgba(255,255,255,.6); font-size: 20px; cursor: pointer; padding: 0 2px; }
  .lampop .all { border: none; border-radius: 14px; padding: 6px 12px; cursor: pointer; color: #fff;
    background: rgba(255,255,255,.12); font: inherit; }
  .lampop .all.on { background: var(--c); color: #111; }
  .lampop input[type=range] { width: 100%; margin: 4px 0 12px; accent-color: var(--c); }
  .lampop .bulbs { display: flex; gap: 8px; flex-wrap: wrap; }
  .lampop .bulb { width: 38px; height: 38px; border-radius: 50%; border: 2px solid rgba(255,255,255,.25);
    background: rgba(255,255,255,.06); color: rgba(255,255,255,.75); cursor: pointer; font: 600 13px/1 inherit; }
  .lampop .bulb.on { background: var(--bc); border-color: var(--bc); color: #111; box-shadow: 0 0 12px var(--bc); }
  .lampop .bulb.na { opacity: .35; }
  .err { position: absolute; inset: 0; display: grid; place-items: center; color: #ff8a80; padding: 20px; text-align: center; }
  @media (max-width: 600px) {
    .hs .lab { display: none; } .hs .dot { width: 38px; height: 38px; }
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
    MMU = geo.mm_per_unit || MMU;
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
    ROUND = HQ;
    const renderer = new THREE.WebGLRenderer({ antialias: !HQ, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = HQ ? 0.88 : 1.05;
    this._glowK = HQ ? 2.4 : 1; // luci accese più intense: con il bloom brillano davvero
    this._card.prepend(renderer.domElement);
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
      woodDark: std(0x4a3022, 0.7),
      woodLight: std(0xb9946c, 0.65),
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
      kitchen: std(0xd3cec6, 0.55),      // ante cucina grigio chiaro caldo, opache
      ceramic: std(0xf6f6f4, 0.2),
      glass: std(0xcfe9ff, 0.05, 0, { transparent: true, opacity: 0.16, depthWrite: false }),
      mirror: std(0xc8d4dc, 0.05, 0.9),
      tubChair: std(0xb3b0aa, 0.97, 0, { side: THREE.DoubleSide }), // sedie pranzo, tessuto grigio chiaro
      cloth: std(0xffffff, 0.95, 0, { map: ginghamTex() }),
      mattressSide: std(0x3a3a3d, 0.95),
      mattressTop: std(0xf3f1ed, 0.95),
      rug: std(0xa58f86, 1),
      deskTop: std(0xdcd6cb, 0.6),       // piano scrivania effetto legno sbiancato
      deskLeg: std(0xf1f0ed, 0.45),
      hemnes: std(0x8d979e, 0.6),        // scarpiera grigia con pomelli
      bathGrey: std(0x9a9c9e, 0.55),     // mobile bagno grigio
      rebecca: std(0x9b9790, 0.85),      // libreria grigio cemento
      green: std(0x24603a, 0.85),
      trunk: std(0x5a3a22, 0.9),
      door: std(0xf2efe9, 0.55),
      parapet: std(0xbdb5a9, 0.95),      // parapetto terrazzo, intonaco grigio caldo
      granite: std(0x7a756f, 0.5),
      railing: std(0x3b2d24, 0.5, 0.4),  // ringhiera a bacchette marrone scuro
      alu: std(0xf0efec, 0.4, 0.2),      // salotto Lyra, alluminio bianco
      lyra: std(0xc4c3bd, 0.97),         // cuscini Lyra
      ceramicTop: std(0xd6ccc1, 0.5),    // tavolo terrazzo, piano ceramica tortora
      brown: std(0x3b2f27, 0.5, 0.3),
      sling: std(0xf2f2f0, 0.8),
      led: std(0x000000, 1, 0, { emissive: new THREE.Color(0x3d7bff), emissiveIntensity: 1.2 }),
      monitor: std(0x0b0e12, 0.3, 0, { emissive: new THREE.Color(0x2a5cff), emissiveIntensity: 0.35 }),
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
    dress('wood', 90, 0.25, [M.woodDark, M.woodLight, M.trunk]);
    dress('wood', 140, 0.12, [M.deskTop]);
    dress('plaster', 160, 0.35, [M.wall, M.parapet]);
    dress('lacquer', 60, 0.15, [M.white, M.kitchen, M.hemnes, M.bathGrey, M.door, M.deskLeg], (r) => Math.min(r, 0.45));
    dress('stone', 45, 0.3, [M.stoneTop, M.granite, M.ceramicTop], (r) => Math.min(r, 0.3));
    dress('brushed', 40, 0.25, [M.steel, M.metal, M.alu]);
    dress('rug', 30, 1, [M.rug]);
    dress('concrete', 80, 0.4, [M.rebecca]);
    // gres: semi-lucido, riflette un po' l'ambiente
    M.floorTile.roughness = 0.34;
    M.floorStone.roughness = 0.7;
    this._M = M;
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
    // terrazzo: pavimento in pietra, poco più basso, ringhiera in vetro sui lati esterni
    const tp = geo.terrace.poly;
    floor(tp, M.floorStone, -cm(4));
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
    rail(tx0 + 4, tz0 - PT / 2, tx1, tz0 + PT / 2);
    rail(tx1 - PT / 2, tz0, tx1 + PT / 2, tz1);
    rail(tx0 + 4, tz1 - PT / 2, tx1, tz1 + PT / 2);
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
    const holes = geo.holes;
    const addWall = (horizontal, c, a0, a1) => {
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
      const make = (s0, s1, y0) => {
        const len = s1 - s0;
        const mid = (s0 + s1) / 2;
        const g = horizontal ? new THREE.BoxGeometry(len, 1, T) : new THREE.BoxGeometry(T, 1, len);
        g.translate(0, 0.5, 0);
        // l'altezza vera arriva da scale.y (vista spaccato): UV verticali calcolate su WALL_H
        worldUV(g, horizontal ? mid : c, y0, horizontal ? c : mid, WALL_H);
        const m = new THREE.Mesh(g, wallMats);
        if (horizontal) m.position.set(mid, y0, c);
        else m.position.set(c, y0, mid);
        m.castShadow = true;
        m.receiveShadow = true;
        scene.add(m);
        return m;
      };
      const parts = segs.map(([s0, s1]) => make(s0 - (s0 === a0 ? T / 2 : 0), s1 + (s1 === a1 ? T / 2 : 0), 0));
      const lintels = cut.map(([s0, s1]) => make(s0, s1, DOOR_H));
      const mid = (a0 + a1) / 2;
      this._walls.push({ parts, lintels, mx: horizontal ? mid : c, mz: horizontal ? c : mid, WALL_H, DOOR_H });
    };
    for (const r of geo.rooms) {
      const p = r.poly;
      for (let i = 0; i < p.length; i++) {
        const [ax, az] = p[i];
        const [bx, bz] = p[(i + 1) % p.length];
        if (az === bz) addWall(true, az, Math.min(ax, bx), Math.max(ax, bx));
        else if (ax === bx) addWall(false, ax, Math.min(az, bz), Math.max(az, bz));
      }
    }
    // ante delle porte (aperte)
    for (const [x0, z0, x1, z1] of geo.leaves) {
      const horiz = z0 === z1;
      scene.add(horiz ? box(Math.min(x0, x1), z0 - 1, Math.max(x0, x1), z0 + 1, 0, DOOR_H - 1, M.door)
                      : box(x0 - 1, Math.min(z0, z1), x0 + 1, Math.max(z0, z1), 0, DOOR_H - 1, M.door));
    }

    // mobili
    this._twinkle = [];
    this._wallItems = [];
    this._lamps = [];
    for (const f of geo.furniture) {
      const [x0, z0, x1, z1] = f.rect;
      const cx = (x0 + x1) / 2;
      const cz = (z0 + z1) / 2;
      const room = this._rooms.find((r) => inPoly(cx, cz, r.poly));
      // i mobili del terrazzo non hanno una luce di stanza
      const g = this._furniture(f, room);
      scene.add(g);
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

    // hotspot HTML
    this._hs = this._rooms.map((r) => {
      const el = document.createElement('div');
      el.className = 'hs';
      el.innerHTML = `<div class="dot"><ha-icon icon="${r.icon}"></ha-icon></div><div class="lab">${r.name}<span></span></div>`;
      this._card.appendChild(el);
      this._bindPress(el.querySelector('.dot'), () => this._toggle(r), () => this._moreInfo(r.entity));
      return { el, lab: el.querySelector('.lab span'), room: r, pos: new THREE.Vector3(r.label[0], cm(70), r.label[1]) };
    });

    // tocco sul pavimento di una stanza
    const ray = new THREE.Raycaster();
    const pick = (ev) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const ndc = new THREE.Vector2(((ev.clientX - rect.left) / rect.width) * 2 - 1, -((ev.clientY - rect.top) / rect.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      if (this._robot?.group.visible && ray.intersectObject(this._robot.group, true).length) return 'robot';
      const lh = this._lamps.length ? ray.intersectObjects(this._lamps.map((l) => l.hit), false)[0] : null;
      if (lh) return { lamp: lh.object.userData.lamp };
      if (this._tree && this._hass?.states[this._config.tree] && ray.intersectObject(this._tree.group, true).length) return 'tree';
      const hit = ray.intersectObjects(this._floors, false)[0];
      return hit?.object.userData.room;
    };
    const robotInfo = () => this._moreInfo(this._config.robot.vacuum);
    this._bindPress(renderer.domElement, (ev) => {
      const r = pick(ev);
      if (r?.lamp) return this._openLamp(r.lamp);
      if (this._openL) return this._openLamp(null); // primo tocco fuori: chiude il pannello
      if (r === 'robot') robotInfo();
      else if (r === 'tree') this._hass?.callService('homeassistant', 'toggle', { entity_id: this._config.tree });
      else if (r) this._toggle(r);
    }, (ev) => {
      const r = pick(ev);
      if (r?.lamp) this._moreInfo(r.lamp.entities[0]);
      else if (r === 'robot') robotInfo();
      else if (r === 'tree') this._moreInfo(this._config.tree);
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
    if (HQ) this._buildComposer();
    this._resize();
    this._resetView(false);
  }

  // ── mobili, in base al tipo ──
  _furniture(f, room) {
    const M = this._M;
    const g = new THREE.Group();
    const [x0, z0, x1, z1] = f.rect;
    const w = x1 - x0;
    const d = z1 - z0;
    let cx = (x0 + x1) / 2;
    let cz = (z0 + z1) / 2;
    const B = (a, b, c, e, y0, y1, m, cast = true) => g.add(box(a, b, c, e, y0, y1, m, cast));
    const glow = (base, k) => {
      const m = std(base, 0.6, 0, { emissive: new THREE.Color(0x000000) });
      room?.glows.push({ m, k });
      return m;
    };
    switch (f.kind) {
      case 'letto': {
        // materasso appoggiato a terra (fianchi grigio scuro, sopra bianco trapuntato) su un telo
        const mw = Math.min(w, cm(160));
        const md = Math.min(d, cm(190));
        const ax = cx - mw / 2;
        const az = z0 + 1;
        B(ax - cm(12), az - cm(4), ax + mw + cm(12), az + md + cm(18), 0.2, 0.8, M.rug, false);
        B(ax, az, ax + mw, az + md, 0.8, cm(22), M.mattressSide);
        B(ax + 0.4, az + 0.4, ax + mw - 0.4, az + md - 0.4, cm(22), cm(25), M.mattressTop);
        B(ax + 1, az + md * 0.4, ax + mw - 1, az + md - 0.3, cm(25), cm(29), M.mattressTop);
        const gap = mw * 0.06;
        const pw = (mw - 3 * gap) / 2;
        for (let i = 0; i < 2; i++) {
          const px = ax + gap + i * (pw + gap);
          B(px, az + 3, px + pw, az + 3 + md * 0.16, cm(25), cm(36), M.pillow);
        }
        break;
      }
      case 'comodino': {
        B(x0, z0, x1, z1, 0, cm(50), M.white);
        const r = Math.min(w, d);
        g.add(cyl(cx, cz, r * 0.08, r * 0.14, cm(50), cm(80), M.metal));
        g.add(cyl(cx, cz, r * 0.2, r * 0.3, cm(78), cm(98), glow(0xf3e6cf, 2.2)));
        break;
      }
      case 'divano_l': {
        // tessuto beige chiaro, poggiatesta regolabili, cuscino grigio scuro, plaid rosso
        const D = 34;
        const BK = 10;
        B(x0 + 1, z0 + 1, x1 - D, z0 + D - 1, 0, cm(8), M.black);
        B(x1 - D + 1, z0 + 1, x1 - 1, z1 - 1, 0, cm(8), M.black);
        B(x0, z0, x1 - D, z0 + D, cm(8), cm(44), M.fabric);
        B(x1 - D, z0, x1, z1, cm(8), cm(44), M.fabric);
        B(x0, z0, x1, z0 + BK, cm(8), cm(80), M.fabricDark);
        B(x1 - BK, z0, x1, z1, cm(8), cm(80), M.fabricDark);
        // poggiatesta: un cuscinone per posto
        const seats = Math.max(2, Math.round((x1 - x0 - D) / cm(60)));
        for (let i = 0; i < seats; i++) {
          const a = x0 + 7 + ((x1 - x0 - 7 - BK) * i) / seats;
          B(a + 0.6, z0 + 1, a + (x1 - x0 - 7 - BK) / seats - 0.6, z0 + BK + 2, cm(80), cm(94), M.fabric);
        }
        // braccioli
        B(x0, z0, x0 + 7, z0 + D, cm(8), cm(62), M.fabric);
        B(x1 - D, z1 - 7, x1, z1, cm(8), cm(62), M.fabric);
        B(x0 + 8, z0 + BK, x0 + 21, z0 + BK + 4, cm(44), cm(80), M.cushion);
        B(x0 + 8, z0 + BK + 6, x0 + 26, z0 + D - 2, cm(44), cm(46), M.blanket);
        break;
      }
      case 'tavolo': {
        // tavolo ovale con tovaglia a quadretti, sedie a pozzetto grigio chiaro con gambe nere
        const rx = w / 2;
        const rz = d / 2;
        const top = cyl(cx, cz, 1, 1, cm(72), cm(76), M.cloth, 40);
        top.scale.set(rx, 1, rz);
        g.add(top);
        const skirt = cyl(cx, cz, 1, 1, cm(60), cm(72), M.cloth, 40);
        skirt.scale.set(rx + 0.3, 1, rz + 0.3);
        g.add(skirt);
        g.add(cyl(cx, cz, 2, 2, 0, cm(60), M.black));
        g.add(cyl(cx, cz, rx * 0.45, rx * 0.5, 0, cm(2), M.black, 24));
        const long = d >= w;
        for (let i = 0; i < 2; i++) {
          const t = (i + 0.5) / 2;
          for (const side of [-1, 1]) {
            if (long) this._tubChair(g, cx + side * (rx + cm(14)), z0 + d * (0.18 + t * 0.64), -side * Math.PI / 2);
            else this._tubChair(g, x0 + w * (0.18 + t * 0.64), cz + side * (rz + cm(14)), side > 0 ? Math.PI : 0);
          }
        }
        break;
      }
      case 'scarpiera': {
        // scarpiera grigia a ribalta con pomelli
        const H = cm(127);
        B(x0, z0, x1, z1, cm(2), H, M.hemnes);
        const n = Math.max(1, Math.round(w / cm(60)));
        for (let i = 0; i < n; i++) {
          const a = x0 + (w * (i + 0.5)) / n;
          for (const y of [cm(30), cm(68), cm(108)]) g.add(cyl(a, z1 + 0.5, 0.9, 0.9, y, y + cm(3), M.white, 10));
          if (i) B(x0 + (w * i) / n - 0.15, z1, x0 + (w * i) / n + 0.15, z1 + 0.2, cm(2), H, M.black, false);
        }
        for (const y of [cm(50), cm(90)]) B(x0, z1, x1, z1 + 0.2, y, y + 0.3, M.black, false);
        break;
      }
      case 'doccia':
        B(x0, z0, x1, z1, 0, cm(5), M.ceramic);
        B(x0, z0, x1, z1, cm(5), cm(200), M.glass, false);
        B(x0, z0, x1, z1, cm(199), cm(201), M.metal, false);
        g.add(cyl(cx, z0 + 4, 3, 3, cm(195), cm(197), M.metal));
        break;
      case 'lavabo':
        B(x0, z0, x1, z1, 0, cm(78), M.bathGrey); // mobile bagno grigio
        B(x0 - 0.5, z0 - 0.5, x1 + 0.5, z1 + 0.5, cm(78), cm(84), M.ceramic);
        g.add(cyl(cx, cz, w * 0.22, w * 0.22, cm(84), cm(84.6), std(0xd5dde2, 0.2)));
        B(x0 + w * 0.15, z0 - 1, x1 - w * 0.15, z0 + 0.4, cm(110), cm(175), M.mirror);
        break;
      case 'scrivania': {
        // scrivania elettrica bianca, piano effetto legno sbiancato, due monitor su braccio nero,
        // PC con frontale a esagoni e luce blu sul lato del mobiletto
        B(x0, z0, x1, z1, cm(72), cm(75), M.deskTop);
        B(x0 + 4, cz - 1, x1 - 4, cz + 1, cm(66), cm(72), M.deskLeg);
        for (const lx of [x0 + 5, x1 - 5]) {
          B(lx - 1.3, cz - 1.3, lx + 1.3, cz + 1.3, 0, cm(72), M.deskLeg);
          B(lx - 1.5, z0 + 1, lx + 1.5, z1 - 1, 0, cm(3), M.deskLeg);
        }
        // braccio monitor + due schermi (sx curvo Samsung, dx con webcam)
        B(cx - 1.5, z1 - 5, cx + 1.5, z1 - 2, cm(75), cm(110), M.black);
        const mw = Math.min(cm(70), w / 2 - 3);
        // monitor: scocca nera, schermo acceso solo sul lato di chi è seduto
        for (const [m0, m1, y0, y1] of [[cx - 1 - mw, cx - 1, cm(98), cm(138)], [cx + 1, cx + 1 + mw * 0.9, cm(100), cm(136)]]) {
          B(m0, z1 - 7, m1, z1 - 5.6, y0, y1, M.black);
          B(m0 + 0.4, z1 - 7.2, m1 - 0.4, z1 - 7, y0 + 0.4, y1 - 0.4, M.monitor, false);
        }
        B(cx + 1 + mw * 0.45 - 3, z1 - 7, cx + 1 + mw * 0.45 + 3, z1 - 4.5, cm(136), cm(140), M.white);
        B(cx - cm(22), z0 + 7, cx + cm(22), z0 + 13, cm(75), cm(76.5), std(0x15171a, 0.5, 0, { emissive: new THREE.Color(0x2c5cff), emissiveIntensity: 0.5 }));
        B(x0 + 6, z0 + 3, cx + cm(25), z1 - 9, cm(75), cm(75.4), M.white, false); // tappetino
        B(x1 - cm(36), z0 + 4, x1 - 3, z1 - 12, cm(75), cm(77), M.metal); // portatile
        const px = x0 + 7;
        B(px - cm(12), z1 - cm(50) - 2, px + cm(12), z1 - 2, 0, cm(48), std(0x1b1d20, 0.4));
        B(px - cm(12) - 0.3, z1 - cm(50) - 2, px - cm(12), z1 - 2, cm(4), cm(44), M.led, false);
        break;
      }
      case 'mobiletto': {
        // cassettiera bianca alta accanto alla scrivania
        const H = cm(115);
        B(x0, z0, x1, z1, 0, H, M.white);
        for (let i = 1; i < 5; i++) B(x0 + 0.3, z0 - 0.2, x1 - 0.3, z0, (H * i) / 5 - 0.2, (H * i) / 5 + 0.2, M.metal, false);
        break;
      }
      case 'cucina': {
        // ante grigio chiaro opache con maniglie a barra in acciaio, top antracite;
        // colonne alte (frigo + forno) sul lato dell'ingresso, pensili sopra
        const mod = cm(60);
        const colW = cm(120);
        const back = z1;
        const front = z0;
        const cols = x0 + Math.min(colW, w * 0.3);
        B(x0, front + 2, x1, back, 0, cm(10), M.black);
        // colonne
        B(x0 + 0.3, front, x0 + mod - 0.3, back, cm(10), cm(215), M.kitchen);
        B(x0 + mod + 0.3, front, cols - 0.3, back, cm(10), cm(215), M.kitchen);
        B(x0 + mod + 2, front - 0.6, cols - 2, front, cm(88), cm(147), std(0x181a1c, 0.25, 0.3)); // forno
        B(x0 + mod + 4, front - 1.5, cols - 4, front - 0.6, cm(140), cm(142), M.steel);
        B(x0 + mod - 2, front - 1.5, x0 + mod - 1, front - 0.3, cm(70), cm(150), M.steel);
        // basi
        for (let a = cols; a < x1 - 1; a += mod) {
          const b = Math.min(x1, a + mod);
          B(a + 0.3, front, b - 0.3, back, cm(10), cm(86), M.kitchen);
          B(a + 3, front - 1.2, b - 3, front - 0.4, cm(80), cm(81.5), M.steel);
        }
        B(cols, front - 1, x1, back, cm(86), cm(90), M.stoneTop);
        const hob = x0 + w * 0.3;
        B(hob, front + 3, hob + cm(60), back - 3, cm(90), cm(90.6), M.black);
        const sink = x0 + w * 0.62;
        B(sink, front + 3, sink + cm(80), back - 3, cm(89), cm(90.4), M.steel);
        // rubinetto alto ad arco
        g.add(cyl(sink + cm(40), back - 4, 0.8, 0.8, cm(90), cm(128), M.steel));
        B(sink + cm(40) - 0.7, back - 13, sink + cm(40) + 0.7, back - 4, cm(126), cm(128), M.steel);
        // pensili (spariscono quando il muro dietro è abbassato per la vista)
        const wall = new THREE.Group();
        const pd = cm(33);
        const shelf = cm(40);
        for (let a = cols; a < x1 - shelf - 1; a += mod) {
          const b = Math.min(x1 - shelf, a + mod);
          wall.add(box(a + 0.3, back - pd, b - 0.3, back, cm(145), cm(215), M.kitchen));
        }
        wall.add(box(x1 - shelf, back - pd, x1, back, cm(145), cm(147), M.kitchen));
        wall.add(box(x1 - shelf, back - pd, x1, back, cm(180), cm(182), M.kitchen));
        wall.add(box(x1 - shelf, back - pd, x1, back, cm(213), cm(215), M.kitchen));
        wall.add(box(hob, back - pd - 3, hob + cm(60), back - pd, cm(143), cm(147), M.steel)); // cappa estraibile
        g.add(wall);
        this._wallItems.push({ obj: wall, x: cx, z: back + 4 });
        break;
      }
      case 'albero': {
        // albero vero: ~1 m di diametro, ~2,1 m d'altezza; tenuto dentro la stanza
        const r = cm(50);
        if (room) {
          const xs = room.poly.map((q) => q[0]);
          const zs = room.poly.map((q) => q[1]);
          cx = Math.min(Math.max(cx, Math.min(...xs) + r + 4), Math.max(...xs) - r - 4);
          cz = Math.min(Math.max(cz, Math.min(...zs) + r + 4), Math.max(...zs) - r - 4);
        }
        const tg = new THREE.Group();
        g.add(tg);
        this._tree = { group: tg, lights: [], pl: null }; // luci dell'albero: config.tree
        g.add(cyl(cx, cz, r * 0.45, r * 0.38, 0, cm(26), std(0xa3262d, 0.6)));
        g.add(cyl(cx, cz, 1.6, 2, cm(20), cm(45), M.trunk));
        const cone = (rr, y0, h) => {
          const m = new THREE.Mesh(new THREE.ConeGeometry(rr, h, 18), M.green);
          m.position.set(cx, y0 + h / 2, cz);
          m.castShadow = true;
          g.add(m);
        };
        cone(r, cm(38), cm(85));
        cone(r * 0.8, cm(80), cm(75));
        cone(r * 0.58, cm(122), cm(65));
        cone(r * 0.34, cm(162), cm(45));
        const star = new THREE.Mesh(new THREE.OctahedronGeometry(2.6),
          std(0xffd54f, 0.4, 0.2, { emissive: new THREE.Color(0xffc107), emissiveIntensity: 1.6 }));
        star.position.set(cx, cm(212), cz);
        g.add(star);
        const cols = [0xff5252, 0xffd740, 0x40c4ff, 0xff80ab, 0xb2ff59];
        const rnd = rng(5);
        for (let i = 0; i < 46; i++) {
          const t = rnd();
          const y = cm(46) + t * cm(150);
          const rr = r * (1 - t * 0.75) * 0.86 + 0.6;
          const a = rnd() * Math.PI * 2;
          const mat = std(0x111111, 0.4, 0, { emissive: new THREE.Color(cols[i % cols.length]), emissiveIntensity: 1.2 });
          const s = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), mat);
          s.position.set(cx + Math.cos(a) * rr, y, cz + Math.sin(a) * rr);
          g.add(s);
          this._twinkle.push({ mat, phase: rnd() * 6 });
        }
        const pl = new THREE.PointLight(0xffb74d, 1, 110, 0);
        pl.position.set(cx, cm(120), cz);
        g.add(pl);
        this._tree.pl = pl;
        // zona di tocco (invisibile)
        const hit = new THREE.Mesh(new THREE.CylinderGeometry(r, r, cm(210), 10), new THREE.MeshBasicMaterial({ visible: false }));
        hit.position.set(cx, cm(105), cz);
        tg.add(hit);
        break;
      }
      case 'mobile_tv': {
        B(x0, z0, x1, z1, 0, cm(46), M.woodDark);
        const screen = std(0x05070a, 0.25, 0, { emissive: new THREE.Color(0x000000) });
        const vert = f.lato === 'sx' || f.lato === 'dx';
        const half = Math.min(cm(125), (vert ? d : w) - 4) / 2;
        const y0 = cm(88);
        const y1 = y0 + half * 2 * 0.5625;
        if (f.lato === 'sx') B(x0 - 3.5, cz - half, x0 - 1.8, cz + half, y0, y1, screen);
        else if (f.lato === 'dx') B(x1 + 1.8, cz - half, x1 + 3.5, cz + half, y0, y1, screen);
        else if (f.lato === 'su') B(cx - half, z0 - 3.5, cx + half, z0 - 1.8, y0, y1, screen);
        else B(cx - half, z1 + 1.8, cx + half, z1 + 3.5, y0, y1, screen);
        B(x0 + w * 0.3, z0 + d * 0.3, x1 - w * 0.3, z1 - d * 0.3, cm(46), cm(52), M.black);
        room?.tv.push(screen);
        break;
      }
      case 'armadio': {
        // armadio dei vestiti bianco
        const along = d >= w;
        if (along) {
          B(x0, z0, x1, cz - 0.3, 0, cm(225), M.white);
          B(x0, cz + 0.3, x1, z1, 0, cm(225), M.white);
          B(x1, cz - 4, x1 + 0.7, cz - 2.5, cm(95), cm(140), M.metal);
          B(x1, cz + 2.5, x1 + 0.7, cz + 4, cm(95), cm(140), M.metal);
        } else {
          B(x0, z0, cx - 0.3, z1, 0, cm(225), M.white);
          B(cx + 0.3, z0, x1, z1, 0, cm(225), M.white);
        }
        break;
      }
      case 'libreria': {
        // libreria alta e stretta grigio cemento: 5 vani grandi + 5 piccoli, sfalsati
        const H = cm(169);
        const long = w >= d;
        const L = Math.min(cm(60), long ? w : d);
        const P = Math.min(cm(24), long ? d : w);
        const wallSide = f.lato || 'giu';
        let [a0, b0, a1, b1] = long ? [cx - L / 2, 0, cx + L / 2, 0] : [0, cz - L / 2, 0, cz + L / 2];
        if (long) [b0, b1] = wallSide === 'su' ? [z0, z0 + P] : [z1 - P, z1];
        else [a0, a1] = wallSide === 'sx' ? [x0, x0 + P] : [x1 - P, x1];
        const S = cm(1.8);
        const part = (u0, u1, y0, y1) => long ? B(u0, b0, u1, b1, y0, y1, M.rebecca) : B(a0, u0, a1, u1, y0, y1, M.rebecca);
        const s0 = long ? a0 : b0;
        const s1 = long ? a1 : b1;
        part(s0, s0 + S, 0, H);
        part(s1 - S, s1, 0, H);
        if (long) B(a0, wallSide === 'su' ? b0 : b1 - 0.6, a1, wallSide === 'su' ? b0 + 0.6 : b1, 0, H, M.rebecca);
        else B(wallSide === 'sx' ? a0 : a1 - 0.6, b0, wallSide === 'sx' ? a0 + 0.6 : a1, b1, 0, H, M.rebecca);
        const rows = 5;
        const rnd = rng(9);
        const bookCols = [0x8e3b2e, 0x2e5c8e, 0xc9a227, 0x3f7a4f, 0xd8d2c4, 0x5d3f6a, 0x222222];
        for (let r = 0; r <= rows; r++) {
          const y = Math.min(H - S, cm(2) + ((H - cm(2) - S) * r) / rows);
          part(s0, s1, y, y + S);
          if (r === rows) break;
          // divisorio: vano grande da una parte, piccolo dall'altra, alternati
          const k = r % 2 ? 0.67 : 0.33;
          const dv = s0 + (s1 - s0) * k;
          part(dv - S / 2, dv + S / 2, y, y + (H - cm(2)) / rows);
          // qualche libro nel vano grande
          const [g0, g1] = r % 2 ? [s0 + S, dv - S / 2] : [dv + S / 2, s1 - S];
          let u = g0 + 0.3;
          const until = g0 + (g1 - g0) * (0.35 + rnd() * 0.5);
          while (u < until) {
            const bw = 0.9 + rnd() * 1.2;
            const bh = cm(18 + rnd() * 10);
            const mat = std(bookCols[Math.floor(rnd() * bookCols.length)], 0.8);
            const u2 = Math.min(until, u + bw);
            if (long) B(u, b0 + 1, u2 - 0.12, b1 - 1, y + S, y + S + bh, mat);
            else B(a0 + 1, u, a1 - 1, u2 - 0.12, y + S, y + S + bh, mat);
            u = u2;
          }
        }
        break;
      }
      // ── terrazzo ──
      case 'divano_lyra':
      case 'poltrona_lyra': {
        // salotto Lyra: telaio in alluminio bianco a listelli, cuscini grigio chiaro
        const sofa = f.kind === 'divano_lyra';
        const sw = sofa ? Math.min(w, cm(135)) : Math.min(w, cm(68));
        const sd = Math.min(d, cm(70));
        const ax = cx - sw / 2;
        const az = cz - sd / 2;
        const fr = 1.6;
        for (const xx of [ax, ax + sw - fr]) {
          B(xx, az, xx + fr, az + sd, 0, cm(4), M.alu);
          B(xx, az + sd - fr, xx + fr, az + sd, 0, cm(62), M.alu);
          B(xx, az, xx + fr, az + fr, 0, cm(62), M.alu);
          B(xx, az, xx + fr, az + sd, cm(60), cm(64), M.alu);
        }
        B(ax, az, ax + sw, az + fr, cm(30), cm(80), M.alu); // schienale (lato muro = z0)
        B(ax + fr, az + fr, ax + sw - fr, az + sd - fr, cm(28), cm(32), M.alu);
        const n = sofa ? 2 : 1;
        const cw = (sw - 2 * fr) / n;
        for (let i = 0; i < n; i++) {
          const a = ax + fr + i * cw;
          B(a + 0.3, az + fr + 0.5, a + cw - 0.3, az + sd - 1, cm(32), cm(44), M.lyra);
          B(a + 0.5, az + fr, a + cw - 0.5, az + fr + cm(14), cm(44), cm(78), M.lyra);
        }
        // le poltrone guardano il tavolino
        const tav = !sofa && this._geo.furniture.find((o) => o.kind === 'tavolino_lyra');
        if (tav) {
          const ang = Math.atan2((tav.rect[0] + tav.rect[2]) / 2 - cx, (tav.rect[1] + tav.rect[3]) / 2 - cz);
          for (const c of g.children) c.position.set(c.position.x - cx, c.position.y, c.position.z - cz);
          g.position.set(cx, 0, cz);
          g.rotation.y = ang;
        }
        break;
      }
      case 'tavolino_lyra': {
        const tw = Math.min(w, cm(90));
        const td = Math.min(d, cm(50));
        const ax = cx - tw / 2;
        const az = cz - td / 2;
        for (const xx of [ax, ax + tw - 1.5]) B(xx, az, xx + 1.5, az + td, 0, cm(38), M.alu);
        B(ax, az, ax + tw, az + td, cm(36), cm(38), M.alu);
        B(ax + 1, az + 1, ax + tw - 1, az + td - 1, cm(38), cm(39), std(0xf4f6f6, 0.1, 0, { transparent: true, opacity: 0.75 }));
        break;
      }
      case 'armadietto_nero':
        B(x0, z0, x1, z1, 0, cm(90), M.black);
        B(x1, cz - 0.15, x1 + 0.2, cz + 0.15, cm(4), cm(88), std(0x0c0d0e, 0.6), false);
        break;
      case 'tavolo_terrazzo': {
        // tavolo allungabile: piano in ceramica tortora a doghe, telaio marrone scuro,
        // sedie pieghevoli in textilene bianca
        const fr = cm(6);
        B(x0, z0, x1, z1, cm(70), cm(75), M.ceramicTop);
        for (let i = 1; i < 4; i++) B(x0 + (w * i) / 4 - 0.15, z0, x0 + (w * i) / 4 + 0.15, z1, cm(75), cm(75.2), M.brown, false);
        B(x0, z0, x1, z1, cm(64), cm(70), M.brown);
        for (const [lx, lz] of [[x0, z0], [x1 - fr, z0], [x0, z1 - fr], [x1 - fr, z1 - fr]]) B(lx, lz, lx + fr, lz + fr, 0, cm(70), M.brown);
        const long = w >= d;
        const n = Math.max(2, Math.round((long ? w : d) / cm(65)));
        for (let i = 0; i < n; i++) {
          const t = (i + 0.5) / n;
          for (const side of [-1, 1]) {
            const [sx, sz] = long ? [x0 + w * t, side < 0 ? z0 - cm(22) : z1 + cm(22)] : [side < 0 ? x0 - cm(22) : x1 + cm(22), z0 + d * t];
            const ang = long ? (side < 0 ? 0 : Math.PI) : side < 0 ? Math.PI / 2 : -Math.PI / 2;
            const ch = new THREE.Group();
            const add = (a, b, c, e, y0, y1, m) => ch.add(box(a, b, c, e, y0, y1, m));
            const hw = cm(24);
            add(-hw, -cm(22), hw, cm(20), cm(42), cm(45), M.sling);
            add(-hw, -cm(26), hw, -cm(23), cm(45), cm(100), M.sling);
            for (const xx of [-hw, hw - 0.9]) {
              add(xx, -cm(26), xx + 0.9, -cm(23), 0, cm(100), M.metal);
              add(xx, cm(18), xx + 0.9, cm(20), 0, cm(45), M.metal);
            }
            ch.position.set(sx, 0, sz);
            ch.rotation.y = ang;
            g.add(ch);
          }
        }
        break;
      }
      case 'condizionatore': {
        // unità esterna del condizionatore
        const along = d >= w;
        const [a, b, c, e] = along ? [x0, cz - cm(40), x0 + cm(30), cz + cm(40)] : [cx - cm(40), z0, cx + cm(40), z0 + cm(30)];
        B(a, b, c, e, cm(8), cm(62), std(0xe3e2de, 0.5));
        const fan = along ? cyl(c + 0.1, (b + e) / 2 - cm(8), cm(18), cm(18), 0, 0.3, M.black, 24) : cyl((a + c) / 2 - cm(8), e + 0.1, cm(18), cm(18), 0, 0.3, M.black, 24);
        fan.rotation[along ? 'z' : 'x'] = Math.PI / 2;
        fan.position.y = cm(36);
        g.add(fan);
        B(a + 1, b + 1, c - 1, e - 1, 0, cm(8), M.black);
        break;
      }
      case 'wc':
        B(x0 + 1, z0 + 1, x1 - 1, z1 - 1, 0, cm(40), M.ceramic);
        B(x0 + 1.6, z0 + 1.6, x1 - 1.6, z1 - 1.6, cm(40), cm(42), M.ceramic);
        break;
      default:
        B(x0, z0, x1, z1, 0, cm(60), M.white);
    }
    return g;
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
    this._bindPress(el.querySelector('.dot'), () => this._moreInfo(cfg.vacuum), () => this._moreInfo(cfg.vacuum));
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
    const colori = { cleaning: 0x29b6f6, returning: 0xffb300, error: 0xff3d00, paused: 0xffffff, idle: 0xffffff, docked: 0x66bb6a };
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
    const metal = std(0xd8d4cc, 0.3, 0.8);
    const dark = std(0x26282b, 0.5, 0.3);
    for (const cfg of list) {
      // altezza delle lampadine (cm): sopra un tavolo il lampadario scende di più
      const Y = cm(cfg.height ?? (Array.isArray(cfg.at) && cfg.at.includes('tavolo') ? 165 : 205));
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
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      // rosone a soffitto + stelo + mozzo
      g.add(cyl(0, 0, cm(7), cm(7), cm(257), cm(260), M.white, 24));
      g.add(cyl(0, 0, 0.35, 0.35, Y + cm(4), cm(257), dark, 6));
      g.add(cyl(0, 0, cm(3), cm(4), Y - cm(2), Y + cm(6), metal, 16));
      // bracci con una lampadina (globo) ciascuno
      const n = cfg.entities.length;
      const R = n === 1 ? 0 : cm(n > 4 ? 30 : 24);
      const bulbs = cfg.entities.map((entity, i) => {
        const a = (i / n) * Math.PI * 2 + 0.4;
        const bx = Math.cos(a) * R;
        const bz = Math.sin(a) * R;
        if (R) {
          const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, R, 6), metal);
          arm.rotation.z = Math.PI / 2;
          arm.rotation.y = -a;
          arm.position.set(bx / 2, Y + cm(1), bz / 2);
          g.add(arm);
          g.add(cyl(bx, bz, cm(1.6), cm(1.6), Y + cm(1), Y + cm(5), metal, 10)); // portalampada
        }
        const mat = std(0xf4f1ea, 0.15, 0, { emissive: new THREE.Color(0x000000), transparent: true, opacity: 0.9 });
        const globe = new THREE.Mesh(new THREE.SphereGeometry(cm(7), 20, 14), mat);
        globe.position.set(bx, Y - cm(4), bz);
        g.add(globe);
        return { entity, mat, n: i + 1 };
      });
      const light = new THREE.PointLight(0xffd8a8, 0, cm(520), 0);
      light.position.set(0, Y - cm(10), 0);
      g.add(light);
      // zona di tocco generosa (le lampadine viste da lontano sono piccole)
      const hit = new THREE.Mesh(new THREE.SphereGeometry(R + cm(30), 10, 8), new THREE.MeshBasicMaterial({ visible: false }));
      hit.position.set(0, Y, 0);
      g.add(hit);
      this._scene.add(g);
      const lamp = { name: cfg.name || room.name, room, entities: cfg.entities, bulbs, light, hit, group: g };
      hit.userData.lamp = lamp;
      this._lamps.push(lamp);
    }
    // pannello del lampadario (si apre toccandolo)
    const pop = document.createElement('div');
    pop.className = 'lampop';
    pop.hidden = true;
    pop.innerHTML = `<div class="top"><span class="tit"></span><button class="all"></button><button class="x" aria-label="Chiudi">×</button></div>
      <input type="range" min="1" max="100" step="1"><div class="bulbs"></div>`;
    pop.addEventListener('pointerdown', (e) => e.stopPropagation());
    pop.querySelector('.x').addEventListener('click', () => this._openLamp(null));
    pop.querySelector('.all').addEventListener('click', () => {
      const L = this._openL;
      if (!L) return;
      const anyOn = L.entities.some((e) => this._hass?.states[e]?.state === 'on');
      this._hass.callService('light', anyOn ? 'turn_off' : 'turn_on', { entity_id: L.entities });
    });
    pop.querySelector('input').addEventListener('change', (e) => {
      const L = this._openL;
      if (!L) return;
      const on = L.entities.filter((x) => this._hass?.states[x]?.state === 'on');
      this._hass.callService('light', 'turn_on', { entity_id: on.length ? on : L.entities, brightness_pct: +e.target.value });
    });
    this._card.appendChild(pop);
    this._pop = pop;
  }

  _openLamp(lamp) {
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
    pop.querySelector('.tit').textContent = L.name;
    const all = pop.querySelector('.all');
    all.textContent = on.length ? 'Spegni' : 'Accendi';
    all.classList.toggle('on', !!on.length);
    const range = pop.querySelector('input');
    if (document.activeElement !== range) range.value = on.length ? Math.round(((first?.brightness ?? 255) / 255) * 100) : 50;
    const box = pop.querySelector('.bulbs');
    box.innerHTML = '';
    for (const b of L.bulbs) {
      const s = st[b.entity];
      const el = document.createElement('button');
      el.className = 'bulb' + (s?.state === 'on' ? ' on' : '') + (!s || s.state === 'unavailable' ? ' na' : '');
      el.textContent = b.n;
      el.title = s?.attributes?.friendly_name || b.entity;
      el.style.setProperty('--bc', lightColor(s?.attributes).getStyle());
      this._bindPress(el, () => this._hass?.callService('light', 'toggle', { entity_id: b.entity }), () => this._moreInfo(b.entity));
      box.appendChild(el);
    }
  }

  _applyLamps(st) {
    for (const L of this._lamps) {
      let sum = 0;
      let col = null;
      for (const b of L.bulbs) {
        const s = st[b.entity];
        const on = s?.state === 'on';
        const k = on ? (s.attributes.brightness ?? 255) / 255 : 0;
        const c = lightColor(s?.attributes);
        b.mat.emissive.copy(on ? c : new THREE.Color(0x000000));
        b.mat.emissiveIntensity = on ? this._glowK * (0.5 + 1.3 * k) : 0;
        if (on) { sum += k; col = col || c; }
      }
      L.light.color.copy(col || new THREE.Color(0xffd8a8));
      L.light.intensity = sum ? 0.4 + 1.1 * sum : 0;
    }
    if (this._openL) this._fillLamp();
  }

  // ── barra delle scene ──
  _buildScenes() {
    const list = this._config.scenes || [];
    if (!list.length) return;
    const bar = document.createElement('div');
    bar.className = 'scenes';
    for (const sc of list) {
      const b = document.createElement('button');
      b.innerHTML = `<ha-icon icon="${sc.icon || 'mdi:palette'}"></ha-icon><span>${sc.name}</span>`;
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

  _tubChair(g, x, z, ang) {
    // sedia a pozzetto: seduta tonda, schienale avvolgente, gambe sottili nere
    const M = this._M;
    const ch = new THREE.Group();
    const r = cm(25);
    ch.add(cyl(0, 0, r, r * 0.95, cm(42), cm(48), M.tubChair, 24));
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.92, cm(30), 24, 1, true, Math.PI - 1.9, 3.8), M.tubChair);
    shell.position.y = cm(63);
    shell.castShadow = true;
    ch.add(shell);
    for (const [lx, lz] of [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]]) ch.add(cyl(lx * r, lz * r, 0.45, 0.35, 0, cm(43), M.black, 6));
    ch.position.set(x, 0, z);
    ch.rotation.y = ang;
    g.add(ch);
  }

  // ── interazione ──
  _bindPress(el, onTap, onHold) {
    let t0 = 0;
    let p0 = null;
    let timer = null;
    let held = false;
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
      if (p0 && Math.hypot(ev.clientX - p0[0], ev.clientY - p0[1]) > 6) clearTimeout(timer);
    });
    el.addEventListener('pointerup', (ev) => {
      clearTimeout(timer);
      if (!p0 || held) return;
      const moved = Math.hypot(ev.clientX - p0[0], ev.clientY - p0[1]);
      if (moved < 6 && performance.now() - t0 < 500) onTap(ev);
      p0 = null;
    });
    el.addEventListener('pointercancel', () => clearTimeout(timer));
    el.addEventListener('contextmenu', (ev) => ev.preventDefault());
  }

  _toggle(room) {
    if (!this._hass || !room.entity) return;
    this._hass.callService('light', 'toggle', { entity_id: room.entity });
  }

  _moreInfo(entityId) {
    this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId }, bubbles: true, composed: true }));
  }

  // ── stato → scena ──
  _applyStates() {
    const st = this._hass.states;
    const tvs = this._config.tv || {};
    const sun = st['sun.sun']?.state;
    const sig = JSON.stringify([
      sun,
      this._rooms.map((r) => {
        const s = st[r.entity];
        return [s?.state, s?.attributes.brightness, s?.attributes.rgb_color, s?.attributes.color_temp_kelvin];
      }),
      Object.values(tvs).map((e) => st[e]?.state),
      this._config.robot ? [st[this._config.robot.vacuum]?.state, st[this._config.robot.vacuum]?.attributes?.battery_level,
        st[this._config.robot.map]?.attributes?.vacuum_position, st[this._config.robot.map]?.attributes?.charger_position] : null,
      this._config.weather ? st[this._config.weather]?.attributes?.temperature : null,
      (this._config.lamps || []).flatMap((l) => l.entities.map((e) => {
        const s = st[e];
        return [s?.state, s?.attributes.brightness, s?.attributes.rgb_color, s?.attributes.color_temp_kelvin];
      })),
      this._config.tree ? st[this._config.tree]?.state : null,
    ]);
    if (sig === this._sig) return;
    this._sig = sig;

    const day = sun === 'above_horizon';
    this._scene.environmentIntensity = day ? 0.22 : 0.08;
    this._hemi.intensity = day ? 0.5 : 0.4;
    this._hemi.color.set(day ? 0xdfe8ff : 0xb8c4e8);
    this._amb.intensity = day ? 0.16 : 0.2;
    this._sun.intensity = day ? 1.6 : 0.3;
    this._sun.color.set(day ? 0xfff1dd : 0x9fb6ff);

    let on = 0;
    for (const [i, r] of this._rooms.entries()) {
      const s = st[r.entity];
      const isOn = s?.state === 'on';
      const b = isOn ? (s.attributes.brightness ?? 255) / 255 : 0;
      const c = lightColor(s?.attributes);
      if (isOn) on++;
      r.light.color.copy(c);
      // se la stanza ha i suoi lampadari, la luce la fanno loro
      const hasLamps = this._lamps.some((l) => l.room === r);
      r.light.intensity = isOn && !hasLamps ? 0.55 + 2.4 * b : 0;
      r.mat.emissive.copy(c);
      r.mat.emissiveIntensity = isOn ? 0.05 + 0.2 * b : 0;
      for (const { m, k } of r.glows) {
        m.emissive.copy(c);
        m.emissiveIntensity = isOn ? this._glowK * k * (0.4 + 0.6 * b) : 0;
      }
      const tvEnt = tvs[r.key];
      const tvOn = tvEnt && !['off', 'unavailable', 'unknown', 'standby', undefined].includes(st[tvEnt]?.state);
      for (const m of r.tv) {
        m.emissive.set(tvOn ? 0x4a78c8 : 0x000000);
        m.emissiveIntensity = tvOn ? 0.9 : 0;
      }
      const h = this._hs[i];
      h.el.classList.toggle('on', isOn);
      h.el.classList.toggle('na', !s || s.state === 'unavailable');
      h.el.style.setProperty('--c', c.getStyle());
      h.lab.textContent = isOn ? `${Math.round(b * 100)}%` : s?.state === 'unavailable' ? 'n/d' : '';
    }
    this._applyRobot(st);
    this._applyLamps(st);
    if (this._tree && this._config.tree) {
      // interruttore assente in HA: l'albero resta acceso come decorazione
      const ts = st[this._config.tree];
      this._treeOn = ts ? ts.state === 'on' : null;
      this._tree.pl.intensity = this._treeOn === false ? 0 : 1;
      if (this._treeOn === false) for (const t of this._twinkle) t.mat.emissiveIntensity = 0;
    }
    const temp = this._config.weather ? st[this._config.weather]?.attributes?.temperature : undefined;
    this._sub.textContent = [on === 0 ? 'Tutte le luci spente' : on === 1 ? '1 luce accesa' : `${on} luci accese`,
      temp !== undefined ? `${String(temp).replace('.', ',')}° fuori` : null].filter(Boolean).join(' · ');
    this._dirty = true;
  }

  // ── camera e rendering ──
  _fitDistance(dir) {
    // distanza minima a cui tutti gli spigoli della casa stanno nell'inquadratura (margine 6%)
    const [vx, vy, vw, vh] = this._geo.bounds;
    const corners = [];
    for (const x of [vx, vx + vw]) for (const z of [vy, vy + vh]) for (const y of [0, cm(120)]) corners.push(new THREE.Vector3(x, y, z));
    const cam = this._camera.clone();
    const v = new THREE.Vector3();
    const bottom = this._config.scenes?.length ? -0.8 : -0.94; // la barra delle scene copre il fondo
    const fits = (dist) => {
      cam.position.copy(dir).multiplyScalar(dist).add(this._center);
      cam.lookAt(this._center);
      cam.updateMatrixWorld();
      cam.updateProjectionMatrix();
      return corners.every((c) => {
        v.copy(c).project(cam);
        return Math.abs(v.x) <= 0.94 && v.y <= 0.94 && v.y >= bottom && v.z < 1;
      });
    };
    let lo = this._radius * 0.3;
    let hi = this._radius * 8;
    for (let i = 0; i < 30; i++) {
      const mid = (lo + hi) / 2;
      if (fits(mid)) hi = mid;
      else lo = mid;
    }
    return hi;
  }

  _resetView(animate) {
    const polar = 0.72;
    const az = -0.22;
    const dir = new THREE.Vector3(Math.sin(polar) * Math.sin(az), Math.cos(polar), Math.sin(polar) * Math.cos(az));
    const dist = this._fitDistance(dir);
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
    // il post-processing non conserva la trasparenza: lo sfondo sfumato della card lo disegno io
    const c = document.createElement('canvas');
    c.width = c.height = 512;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(256, 180, 0, 256, 256, 400);
    grad.addColorStop(0, '#2a3134');
    grad.addColorStop(0.55, '#171b1d');
    grad.addColorStop(1, '#0e1011');
    g.fillStyle = grad;
    g.fillRect(0, 0, 512, 512);
    const bg = new THREE.CanvasTexture(c);
    bg.colorSpace = THREE.SRGBColorSpace;
    this._scene.background = bg;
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
    this._camera.updateProjectionMatrix();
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
      for (const p of w.parts) p.scale.y = h;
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
    for (const hs of this._hs) {
      v.copy(hs.pos).project(this._camera);
      const x = (v.x * 0.5 + 0.5) * w;
      const y = (-v.y * 0.5 + 0.5) * h;
      hs.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -22px)`;
      hs.el.style.display = v.z < 1 ? '' : 'none';
    }
    if (this._openL) {
      v.copy(this._openL.group.position).setY(cm(230)).project(this._camera);
      const pw = this._pop.offsetWidth;
      const ph = this._pop.offsetHeight;
      const x = Math.min(Math.max((v.x * 0.5 + 0.5) * w - pw / 2, 8), w - pw - 8);
      const y = Math.min(Math.max((-v.y * 0.5 + 0.5) * h - ph - 18, 8), h - ph - 8);
      this._pop.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    }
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
    let last = performance.now();
    const loop = (now) => {
      this._raf = requestAnimationFrame(loop);
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (this._visible === false || document.hidden) return;
      if (this._anim) this._anim(now);
      if (this._stepRobot(dt)) this._dirty = true;
      if (this._controls.update() || this._anim) this._dirty = true;
      if (this._twinkle.length && this._treeOn !== false && now - lastTw > 450) {
        lastTw = now;
        for (const t of this._twinkle) t.mat.emissiveIntensity = this._glowK * (0.5 + 0.9 * (0.5 + 0.5 * Math.sin(now / 500 + t.phase * 3)));
        this._dirty = true;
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
