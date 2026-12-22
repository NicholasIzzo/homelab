// Mobili della casa 3D, modellati uno per uno sulle foto di casa.
// Le foto non sono nel repo: qui ci sono solo forme, misure e colori ricavati a occhio.
import * as THREE from 'three';
import { cm, rng, canvasTex, surface, SURF, std, box, cyl } from './util.js';
import { Kit } from './kit.js';

const T2 = 3.6; // mezzo spessore dei muri (unità), con un filo di gioco

// ───────────────────────── stampe e materiali ─────────────────────────
const wrapDraw = (n, x, y, r, fn) => {
  for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n])
    if (x + ox > -r && x + ox < n + r && y + oy > -r && y + oy < n + r) fn(x + ox, y + oy);
};
// federe: grandi fiori colorati su fondo panna
const floral = () => canvasTex((g, n) => {
  const r = rng(31);
  g.fillStyle = '#f3ecdf';
  g.fillRect(0, 0, n, n);
  const cols = ['#e0699a', '#8cb84a', '#e9a13b', '#8a62ac', '#d9534a', '#d6c84a', '#c986b8', '#5f9f8f'];
  for (let i = 0; i < 95; i++) {
    const c = cols[Math.floor(r() * cols.length)], c2 = cols[Math.floor(r() * cols.length)];
    const R = 14 + r() * 30, petals = 8 + Math.floor(r() * 9), rot = r() * 6;
    wrapDraw(n, r() * n, r() * n, R, (x, y) => {
      g.fillStyle = c;
      for (let k = 0; k < petals; k++) {
        const a = rot + (k / petals) * Math.PI * 2;
        g.beginPath();
        g.ellipse(x + Math.cos(a) * R * 0.6, y + Math.sin(a) * R * 0.6, R * 0.36, R * 0.13, a, 0, 7);
        g.fill();
      }
      g.fillStyle = c2;
      g.beginPath(); g.arc(x, y, R * 0.24, 0, 7); g.fill();
      g.fillStyle = '#f3ecdf';
      g.beginPath(); g.arc(x, y, R * 0.09, 0, 7); g.fill();
    });
  }
});
// plaid maculato: cellule chiare con bordi (distanza dal secondo punto più vicino)
const giraffe = () => canvasTex((g, n) => {
  const r = rng(37), k = 9, s = n / k;
  const P = Array.from({ length: k * k }, (_, i) => [((i % k) + 0.15 + r() * 0.7) * s, (Math.floor(i / k) + 0.15 + r() * 0.7) * s]);
  const img = g.createImageData(n, n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let a = 1e9, b = 1e9;
    const ci = Math.floor(x / s), cj = Math.floor(y / s);
    for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) {
      const q = P[((cj + dj + k) % k) * k + ((ci + di + k) % k)];
      let dx = Math.abs(q[0] - x), dy = Math.abs(q[1] - y);
      dx = Math.min(dx, n - dx); dy = Math.min(dy, n - dy);
      const d = Math.hypot(dx, dy);
      if (d < a) { b = a; a = d; } else if (d < b) b = d;
    }
    const t = Math.min(1, Math.max(0, (b - a - 1.5) / 3));
    const i = (y * n + x) * 4;
    img.data[i] = 150 + 74 * t; img.data[i + 1] = 134 + 80 * t; img.data[i + 2] = 118 + 80 * t; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
}, 256);
// plaid di Natale: rosso con file di fiocchi, alberelli e greche bianche
const xmas = () => canvasTex((g, n) => {
  g.fillStyle = '#9a1c25';
  g.fillRect(0, 0, n, n);
  g.fillStyle = g.strokeStyle = '#f4ece6';
  const row = (y, step, fn) => { for (let x = step / 2; x < n; x += step) fn(x, y); };
  const flake = (R) => (x, y) => { g.lineWidth = R * 0.16; for (let k = 0; k < 6; k++) {
    const a = (k * Math.PI) / 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R); g.stroke();
    g.beginPath(); g.arc(x + Math.cos(a) * R * 0.75, y + Math.sin(a) * R * 0.75, R * 0.15, 0, 7); g.fill(); } };
  const tree = (x, y) => { for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x, y - 30 + k * 14); g.lineTo(x - 11 - k * 4, y - 8 + k * 14); g.lineTo(x + 11 + k * 4, y - 8 + k * 14); g.fill(); } };
  const zig = (y) => { g.lineWidth = 5; g.beginPath(); for (let x = 0; x <= n; x += 16) g.lineTo(x, y + ((x / 16) % 2 ? 8 : -8)); g.stroke(); };
  row(52, 85.33, flake(32)); zig(112); row(168, 64, tree); zig(222); row(290, 128, flake(46)); row(290, 128, (x, y) => { g.beginPath(); g.arc(x + 64, y, 9, 0, 7); g.fill(); });
  zig(360); row(400, 32, (x, y) => { g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); }); zig(440); row(482, 42.67, flake(14));
});
// asciugamano azzurro con le rose bianche
const roses = () => canvasTex((g, n) => {
  g.fillStyle = '#86b4dc';
  g.fillRect(0, 0, n, n);
  g.strokeStyle = '#eef3f6';
  g.lineWidth = 5;
  for (const [x, y] of [[64, 60], [190, 128], [70, 196]]) for (let R = 4; R < 30; R += 8) { g.beginPath(); g.arc(x, y, R, R, R + 5.2); g.stroke(); }
}, 256);
// top effetto marmo bianco
const marble = () => canvasTex((g, n) => {
  const r = rng(41);
  g.fillStyle = '#eceae6';
  g.fillRect(0, 0, n, n);
  for (let i = 0; i < 46; i++) {
    let x = r() * n, y = r() * n, a = 0.6 + (r() - 0.5) * 0.9;
    g.strokeStyle = `rgba(${120 + r() * 40},${122 + r() * 40},${126 + r() * 40},${0.05 + r() * 0.16})`;
    g.lineWidth = 1 + r() * (i % 5 ? 3 : 9);
    g.beginPath(); g.moveTo(x, y);
    for (let k = 0; k < 14; k++) { a += (r() - 0.5) * 0.7; x += Math.cos(a) * 22; y += Math.sin(a) * 22; g.lineTo(x, y); }
    g.stroke();
  }
});
// piastrelle del bagno: grandi lastre tortora, fuga chiara sottile
const bathTile = () => canvasTex((g, n) => {
  const r = rng(43);
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
    g.fillStyle = `hsl(33, 11%, ${59 + (r() - 0.5) * 2.5}%)`;
    g.fillRect((i * n) / 2, (j * n) / 2, n / 2, n / 2);
  }
  for (let k = 0; k < 9000; k++) { g.fillStyle = `rgba(${r() < 0.5 ? '255,250,240' : '70,62,52'},${r() * 0.05})`; const s = 1 + r() * 2.5; g.fillRect(r() * n, r() * n, s, s); }
  g.fillStyle = '#c9c1b4';
  for (const t of [0, n / 2]) { g.fillRect(t, 0, 2, n); g.fillRect(0, t, n, 2); }
});
// parete del bagno: tre file di piastrelle tortora (2 m), sopra intonaco bianco
const bathWall = () => canvasTex((g, n) => {
  const r = rng(47), top = (n * 60) / 260;
  g.fillStyle = '#ebe6de'; g.fillRect(0, 0, n, top);
  const h = (n - top) / 3;
  for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) {
    g.fillStyle = `hsl(33, 9%, ${58 + (r() - 0.5) * 2.5}%)`;
    g.fillRect((i * n) / 2, top + j * h, n / 2, h);
  }
  for (let k = 0; k < 9000; k++) { g.fillStyle = `rgba(${r() < 0.5 ? '255,250,240' : '70,62,52'},${r() * 0.05})`; g.fillRect(r() * n, top + r() * (n - top), 3, 1.5); }
  g.fillStyle = '#bdb5a8';
  for (const x of [0, n / 2]) g.fillRect(x, top, 2, n);
  for (let j = 0; j < 3; j++) g.fillRect(0, top + j * h, n, 1.5);
}, 1024);
const perforated = () => canvasTex((g, n) => {
  g.fillStyle = '#e4e5e3'; g.fillRect(0, 0, n, n);
  const s = n / 6;
  for (let j = 0; j < 12; j++) for (let i = -1; i < 7; i++) {
    const x = (i + (j % 2) / 2 + 0.25) * s, y = (j + 0.5) * (n / 12);
    g.fillStyle = '#565b5e'; g.beginPath(); g.ellipse(x, y, s * 0.27, n * 0.017, 0, 0, 7); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(x, y + n * 0.02, s * 0.27, n * 0.008, 0, 0, 7); g.fill();
  }
});
// schermo del PC / della TV acceso: sfumature generiche, niente contenuti veri
const glowScreen = (stops) => canvasTex((g, n) => {
  const d = g.createLinearGradient(0, 0, n, n);
  stops.forEach((c, i) => d.addColorStop(i / (stops.length - 1), c));
  g.fillStyle = d;
  g.fillRect(0, 0, n, n);
  g.fillStyle = 'rgba(255,255,255,.12)';
  for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(n * (0.2 + i * 0.17), n * (0.75 - (i % 2) * 0.2), n * 0.22, n * 0.12, 0.5, 0, 7); g.fill(); }
}, 256);

export function furnitureMaterials(M) {
  const sized = (t, w, h = w) => { t.repeat.set(1 / cm(w), 1 / cm(h)); return t; };
  const surf = {};
  // rilievo generato (misura reale in cm) su un materiale esistente
  const relief = (m, kind, tile, k, tint = false) => {
    surf[kind] = surf[kind] || (OWN[kind] || SURF[kind])();
    const { map, normalMap } = surf[kind];
    m.normalMap = sized(normalMap.clone(), tile);
    m.normalMap.needsUpdate = true;
    m.normalScale = new THREE.Vector2(k, k);
    if (tint && map && !m.map) { m.map = sized(map.clone(), tile); m.map.needsUpdate = true; }
    return m;
  };
  const OWN = {
    // bouclé: riccioli fitti
    boucle: () => surface({ seed: 51, strength: 5, size: 256,
      height: ({ noise }) => { const a = noise(52), b = noise(90); return (x, y) => Math.abs(a(x, y) - 0.5) * 1.6 + 0.3 * b(x, y); },
      tint: () => (h) => 0.72 + 0.34 * h }),
    // lenzuolo: pieghe morbide
    crease: () => surface({ seed: 53, strength: 7, size: 256,
      height: ({ noise }) => { const a = noise(5), b = noise(11); return (x, y) => { const v = a(x, y) * 5 + b(x, y) * 1.6; return Math.abs(Math.sin(v * Math.PI)) ** 0.6 * 0.6; }; } }),
    // laminato opaco effetto materico: variazioni appena percettibili
    matt: () => surface({ seed: 59, strength: 0.8, size: 256,
      height: ({ noise }) => { const a = noise(9), b = noise(70), c = noise(128); return (x, y) => 0.3 * a(x, y) + 0.35 * b(x, y) + 0.35 * c(x, y); },
      tint: () => (h) => 0.93 + 0.09 * h }),
    // pelle: grana fine
    leather: () => surface({ seed: 57, strength: 1.6, size: 256,
      height: ({ noise }) => { const a = noise(44), b = noise(100); return (x, y) => Math.abs(a(x, y) - 0.5) + 0.3 * b(x, y); } }),
  };
  const two = { side: THREE.DoubleSide };
  Object.assign(M, {
    taupe: relief(std(0xaca398, 0.62), 'matt', 60, 0.2, true),            // camera: letto, comodini, cassettiera
    deskWhite: relief(std(0xdfdcd6, 0.55), 'matt', 60, 0.15, true),
    insert: std(0xf5f4f1, 0.42),                                          // fascia bianca verticale
    groove: std(0x2a2826, 0.9),                                           // fughe e ombre fra le ante
    anthracite: relief(std(0x41464b, 0.5), 'lacquer', 60, 0.12),          // mobile sospeso del soggiorno
    shoeGrey: relief(std(0x6f757a, 0.5), 'lacquer', 60, 0.15),            // scarpiera
    knob: std(0x868c91, 0.4),
    knox: relief(std(0x4b4e52, 0.55), 'lacquer', 60, 0.12),               // mobile grigio scuro della cucina
    marble: std(0xffffff, 0.28, 0, { map: sized(marble(), 90) }),
    boucle: relief(std(0xd3c9bd, 1), 'boucle', 14, 1.1, true),
    leather: relief(std(0x191a1d, 0.4), 'leather', 12, 0.35),
    leatherSoft: relief(std(0x24262a, 0.5), 'leather', 12, 0.4),
    plastic: std(0x17191c, 0.45),
    plasticGrey: std(0x3a3d41, 0.5),
    glassBlack: std(0x07080a, 0.22, 0),
    chrome: std(0xe6e9ec, 0.12, 0.6),
    satin: std(0xc9ccce, 0.3, 0.55),
    sheet: relief(std(0x285f9f, 0.85, 0, two), 'crease', 170, 0.16),
    duvet: relief(std(0xeeeeee, 0.95, 0, two), 'fabric', 12, 0.35),
    floral: relief(std(0xffffff, 0.92, 0, { map: sized(floral(), 62), ...two }), 'fabric', 12, 0.4),
    giraffe: relief(std(0xffffff, 0.95, 0, { map: sized(giraffe(), 56), ...two }), 'fabric', 10, 0.6),
    xmas: relief(std(0xffffff, 0.95, 0, { map: sized(xmas(), 70), ...two }), 'fabric', 10, 0.6),
    roses: relief(std(0xffffff, 0.98, 0, { map: sized(roses(), 26), ...two }), 'rug', 10, 0.6),
    towelBlue: relief(std(0x1757b0, 0.98, 0, two), 'rug', 10, 0.7),
    towelGreen: relief(std(0x6fb52c, 0.98, 0, two), 'rug', 10, 0.7),
    clothTeal: relief(std(0x4aa3bf, 0.95, 0, two), 'fabric', 10, 0.6),
    olive: relief(std(0x4c5444, 0.97, 0, two), 'fabric', 10, 0.7),
    plush: relief(std(0xa8642c, 1), 'boucle', 12, 1.4, true),
    plushDark: relief(std(0x55301a, 1), 'boucle', 12, 1.4, true),
    plushWhite: relief(std(0xf0e9df, 1), 'boucle', 12, 1.4, true),
    steelDark: std(0x6d7175, 0.3, 0.6),
    kitchen: relief(std(0xbdbbb7, 0.5), 'lacquer', 60, 0.12),             // ante grigio chiaro
    bathTile: std(0xffffff, 0.4, 0, { map: sized(bathTile(), 120, 120) }),
    bathWall: std(0xffffff, 0.45, 0, { map: sized(bathWall(), 120, 260) }), // piastrelle fino a 2 m, poi bianco
    mirrorLed: std(0xffffff, 0.5, 0, { emissive: new THREE.Color(0xf4f8ff), emissiveIntensity: 1.1 }),
    terry: relief(std(0xf1ede6, 0.98, 0, two), 'rug', 10, 0.6),
    stripeRed: std(0xa52a2e, 0.95, 0, two),
    stripeDark: std(0x24222a, 0.95, 0, two),
    woven: relief(std(0xa8987f, 0.98, 0, two), 'boucle', 9, 1.6, true),
    towelDark: relief(std(0x35333a, 0.98, 0, two), 'rug', 10, 0.6),
    towelGrey: relief(std(0xb7b1b3, 0.98, 0, two), 'rug', 10, 0.5),
    appliance: std(0xf3f3f1, 0.3),
    pot: std(0xa3262d, 0.6),
    pine: std(0xffffff, 0.85, 0, two),
    pineDark: std(0x0f2217, 1),
    bauble: std(0xffffff, 0.22, 0.35, { vertexColors: true }),
    starSilver: std(0xd9dce0, 0.25, 0.6),
    frosted: std(0xe3efec, 0.12),
    chairGrey: std(0x7f8487, 0.45, 0.3),
    ivory: std(0xded8c8, 0.55),
    rattan: relief(std(0x3b3c40, 0.85), 'boucle', 9, 1.2),
    vacBlue: std(0x1d56c4, 0.3, 0.2),
    perf: std(0xffffff, 0.55, 0.1, { map: sized(perforated(), 24) }),       // pannello forato del terrazzo
    ice: std(0xdfe6ea, 0.4, 0, { emissive: new THREE.Color(0x000000) }),   // lucine della tenda
    winGlass: std(0xbfd6e2, 0.06, 0, { transparent: true, opacity: 0.2, depthWrite: false }),
    inox: std(0xaeb2b5, 0.42, 0.55),                                       // lavello
    ledViolet: std(0x000000, 1, 0, { emissive: new THREE.Color(0x9a6bff), emissiveIntensity: 1.1 }),
    sanit: std(0xf7f7f5, 0.14, 0, two),
    sanitCloth: relief(std(0xd4dbe2, 0.95, 0, two), 'rug', 10, 0.5),
    water: std(0xb9cdd4, 0.05),
    seam: std(0xa79c90, 0.95),
    stripe: relief(std(0x6b5243, 0.97, 0, two), 'fabric', 10, 0.6),
    bronze: std(0x4a4039, 0.35, 0.5),
    ovenGlass: std(0x1b1a19, 0.1, 0.1),
    hob: std(0x0b0c0e, 0.5),
    hobLine: std(0x6d7278, 0.5),
    mat: relief(std(0x8b8e91, 0.8), 'fabric', 8, 0.5),
    laptop: std(0x07090c, 0.2, 0, { emissive: new THREE.Color(0x3b63a8), emissiveIntensity: 0.35 }),
    hoodLight: std(0xffffff, 0.5, 0, { emissive: new THREE.Color(0xdfeaff), emissiveIntensity: 0.5 }),
    ledBlue: std(0x000000, 1, 0, { emissive: new THREE.Color(0x4fb4ff), emissiveIntensity: 1.2 }),
    vivid: std(0xffffff, 0.7, 0, { vertexColors: true }),                 // tutti gli oggettini colorati
  });
  sized(M.cloth.map, 38); // quadretti da ~2,4 cm
  return M;
}

// colore per oggetto dentro un unico materiale (libri, bottiglie, scatole): così si uniscono in una mesh
const _c = new THREE.Color();
function tinted(mesh, hex) {
  const g = mesh.geometry;
  _c.set(hex);
  const n = g.attributes.position.count;
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = _c.r; a[i * 3 + 1] = _c.g; a[i * 3 + 2] = _c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return mesh;
}

// ───────────────────────── posa dei mobili ─────────────────────────
// muro della stanza dal lato indicato (unità), come segmento più vicino al mobile
function wallOf(room, lato, cx, cz) {
  if (!room) return null;
  const p = room.poly;
  const side = lato === 'sx' || lato === 'dx';
  const c = side ? cx : cz, o = side ? cz : cx;
  let best = null;
  p.forEach((a, i) => {
    const b = p[(i + 1) % p.length];
    const [k, j] = side ? [0, 1] : [1, 0];
    if (a[k] !== b[k] || Math.min(a[j], b[j]) > o || Math.max(a[j], b[j]) < o) return;
    const before = lato === 'sx' || lato === 'su';
    if (before ? a[k] > c : a[k] < c) return;
    if (best === null || (before ? a[k] > best : a[k] < best)) best = a[k];
  });
  return best;
}
// riferimento locale: origine al centro del lato a muro, z verso la stanza. W, D in cm
function place(f, room, snap = true) {
  const [x0, z0, x1, z1] = f.rect;
  const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  const lato = f.lato || 'sx';
  const side = lato === 'sx' || lato === 'dx';
  const wall = snap ? wallOf(room, lato, cx, cz) : null;
  const edge = { sx: x0, dx: x1, su: z0, giu: z1 }[lato];
  const sgn = lato === 'sx' || lato === 'su' ? 1 : -1;
  const at = wall === null ? edge : wall + sgn * T2;
  const k = new Kit();
  k.g.position.set(side ? at : cx, 0, side ? cz : at);
  k.g.rotation.y = { su: 0, giu: Math.PI, sx: Math.PI / 2, dx: -Math.PI / 2 }[lato];
  const toCm = 1 / cm(1);
  k.W = (side ? z1 - z0 : x1 - x0) * toCm;
  k.D = Math.abs((side ? (lato === 'sx' ? x1 : x0) : lato === 'su' ? z1 : z0) - at) * toCm;
  return k;
}
// parte appesa al muro: sparisce quando quel muro si abbassa per far vedere dentro
function hung(card, k, f) {
  const h = k.sub();
  h.g.userData.keep = true;
  k.g.updateMatrixWorld(true);
  const p = new THREE.Vector3(0, 0, -cm(6)).applyMatrix4(k.g.matrixWorld);
  card._wallItems.push({ obj: h.g, x: p.x, z: p.z });
  return h;
}
const D = (u) => {
  // sagoma a "D" dei sanitari: dritta verso il muro, tonda davanti (54 cm)
  const a = u * Math.PI * 2;
  const s = Math.sin(a), c = Math.cos(a);
  return c > 0 ? [18 * s, 30 + 24 * c] : [18 * Math.sign(s) * Math.pow(Math.abs(s), 0.35), 30 + 28 * Math.sign(c) * Math.pow(Math.abs(c), 0.45)];
};

// televisore: pannello sottile, bordo argento, schermo che si accende con la TV vera
function tvPanel(k, M, room, w, y0, z, on = true) {
  const h = w * 0.565;
  k.b(-w / 2, z, w / 2, z + 1.4, y0, y0 + h, M.plastic);
  k.b(-w / 2, z + 1.2, w / 2, z + 2.2, y0, y0 + h, M.satin);
  const scr = std(0x050609, 0.1, 0.1, { emissive: new THREE.Color(0x000000), emissiveMap: glowScreen(['#7f5bd6', '#3f8fe0', '#7fe0d0', '#f0b070']) });
  const g = new THREE.PlaneGeometry(cm(w - 0.8), cm(h - 0.8));
  g.userData.wuv = true;
  k.add(g, scr, 0, y0 + h / 2, z + 2.35, false);
  if (on) room?.tv.push(scr);
  return y0 + h;
}
// bottiglia: corpo, spalla, collo, tappo
function bottle(k, M, x, z, y, h, r, body, cap, flat = 1) {
  const s = k.sub(x, z, 0, y);
  s.g.scale.z = flat;
  tinted(s.c(0, 0, r, r, 0, h * 0.68, M.vivid, 14), body);
  tinted(s.c(0, 0, r, r * 0.4, h * 0.68, h * 0.82, M.vivid, 14), body);
  tinted(s.c(0, 0, r * 0.42, r * 0.38, h * 0.82, h, M.vivid, 12), cap);
}

// ───────────────────────── camera ─────────────────────────
function letto(k, M) {
  const W = 172, L = 206, h = W / 2;
  // testiera tortora con le due fasce bianche verticali
  k.b(-h, 0, h, 6, 6, 96, M.taupe);
  for (const s of [-1, 1]) {
    k.p(s * (h - 30) - 8, 5.6, s * (h - 30) + 8, 7, 34, 96.4, M.insert);
    k.p(s * (h - 62) - 0.15, 5.9, s * (h - 62) + 0.15, 6.15, 34, 95, M.groove);
    k.disc(s * (h - 62), 90, 6, 0.9, 0.3, M.groove, 10);
  }
  // giroletto alto, rientrato da terra
  k.p(-h + 6, 8, h - 6, L - 6, 0.5, 9, M.groove);
  k.b(-h, 6, -h + 4, L, 9, 40, M.taupe);
  k.b(h - 4, 6, h, L, 9, 40, M.taupe);
  k.b(-h + 4, L - 4, h - 4, L, 9, 40, M.taupe);
  // materasso antracite con bordino bianco
  k.soft(-80, 8, 80, L - 6, 24, 51, 5, M.mattressSide);
  k.soft(-80.4, 7.6, 80.4, L - 5.6, 45, 52, 3, M.mattressTop);
  for (const z of [55, 105, 155]) for (const s of [-1, 1]) k.p(s * 80.2 - 0.5, z - 2, s * 80.2 + 0.5, z + 2, 40.5, 47, M.black);
  // lenzuolo azzurro con pieghe, un po' tirato su
  const wob = (u, v) => 1.2 * Math.sin(u * 9 + v * 14 + 2 * Math.sin(v * 5)) * Math.sin(v * 6 + 1) + 0.6 * Math.sin(u * 22 - v * 31 + 3 * Math.sin(u * 6));
  k.sheet((u, v) => {
    const a = u * 2 - 1, edge = Math.max(0, Math.abs(a) - 0.94) / 0.06;
    return [a * 81.4, 53.4 + wob(u, v) * (1 - edge) - edge * edge * (7 + 2.5 * Math.sin(v * 21)), 10 + v * (L - 17)];
  }, 64, 60, 166, 190, M.sheet);
  // piumone bianco trapuntato ammucchiato ai piedi, che scende di lato
  k.sheet((u, v) => {
    const x = -52 + u * 142, over = Math.max(0, x - 83);
    const q = 4 * Math.pow(Math.abs(Math.sin(u * Math.PI * 5) * Math.sin(v * Math.PI * 4)), 0.5);
    const roll = 10 * Math.exp(-(((v - 0.1) / 0.13) ** 2)) + 4 * Math.sin(u * 7 + v * 3);
    const z = 112 + v * 102 + 7 * Math.sin(u * 5), down = Math.max(0, z - 203);
    return [Math.min(x, 88 + 0.12 * over), 59.5 + q + roll * (1 - Math.min(1, (over + down) / 12)) - Math.min(38, over * 5.2) - Math.min(30, down * 2.7), Math.min(z, 208 + down * 0.15)];
  }, 72, 56, 150, 110, M.duvet);
  // due guanciali fiorati per lato, uno sull'altro
  for (const s of [-1, 1]) {
    k.pillow(s * 41, 60, 34, 76, 48, 15, M.floral, s * 0.05, 0.05);
    k.pillow(s * 39, 71, 32, 74, 46, 15, M.floral, -s * 0.14, 0.2, s * 0.03);
  }
}
function comodino(k, M, mirror) {
  const w = 25, s = mirror ? -1 : 1;
  k.p(-w + 4, 3, w - 4, 34, 0.5, 6, M.groove);
  k.b(-w, 0, w, 38, 6, 46, M.taupe);
  k.p(-w + 0.3, 38, w - 0.3, 38.2, 25.6, 26.2, M.groove);
  k.p(s * -4 - 4.5, 37.6, s * -4 + 4.5, 39.2, 26.4, 46.3, M.insert);
  k.p(s * -4 - 4.5, 37.6, s * -4 + 4.5, 39.2, 6, 25.4, M.insert);
  if (!mirror) {
    // caricatore senza fili
    k.c(12, 18, 4, 4, 46, 47, M.plastic, 24);
    k.sub(12, 14, 0, 47, -0.3).b(-3.6, -0.5, 3.6, 0.5, 0, 9, M.plastic);
  }
}
function armadio(k, M) {
  const h = k.W / 2, d = k.D, n = 3, H = 240;
  k.p(-h + 1, 2, h - 1, d - 3, 0.5, 6, M.white);
  k.b(-h, 0, h, d - 2, 6, H, M.white);
  // tre ante lisce senza maniglia, con la gola in ombra
  for (let i = 0; i < n; i++) {
    const a = -h + (k.W * i) / n, b = a + k.W / n;
    k.b(a + 0.25, d - 2, b - 0.25, d, 6, H, M.insert);
    if (i) k.p(a - 0.35, d - 2.4, a + 0.35, d - 0.4, 6, H, M.groove);
  }
}
function cassettiera(k, M, room) {
  const w = 60, d = 46, H = 78;
  k.p(-w + 5, 4, w - 5, d - 4, 0.5, 6, M.groove);
  k.b(-w, 0, w, d - 2, 6, H, M.taupe);
  for (let i = 0; i < 3; i++) {
    const y0 = 6.3 + i * 24, y1 = y0 + 23.3;
    k.b(-w, d - 2, w, d, y0, y1, M.taupe);
    k.p(6, d - 0.4, 15, d + 1.2, y0, y1 + 0.2, M.insert);
    if (i) k.p(-w + 0.3, d - 2.1, w - 0.3, d - 0.3, y0 - 0.75, y0 + 0.05, M.groove);
  }
  // TV da 55" appoggiata sul mobile, piede centrale basso
  k.b(-16, 12, 16, 34, H, H + 1.6, M.plastic);
  k.b(-9, 17, 9, 21, H, H + 6, M.plastic);
  tvPanel(k, M, room, 122, H + 4.5, 20);
  // console bianca nella base, controller, cavi, orologio, bottiglie
  k.b(-54, 28, -37, 34, H, H + 10.5, M.white);
  k.p(-52, 33.6, -39, 34.15, H + 1.2, H + 9.4, M.insert);
  k.disc(-39.5, H + 1.6, 34, 0.35, 0.2, M.ledBlue, 8);
  const pad = k.sub(-13, 39, 0.1, H);
  pad.b(-5, -2, 5, 2, 0.4, 9, M.plastic);
  for (const s of [-1, 1]) {
    pad.soft(s * 6.6 - 1.9, -1.6, s * 6.6 + 1.9, 2, 0.2, 10, 1.5, M.white);
    pad.disc(s * 6.6, s > 0 ? 4 : 7, 2, 0.9, 0.7, M.plastic, 12);
    for (const [a, b] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) pad.disc(s * 6.6 + a, (s > 0 ? 7.2 : 4) + b, 2, 0.32, 0.3, M.plastic, 8);
  }
  k.tube([[-34, H + 0.6, 33], [-28, H + 2.5, 36], [-24, H + 0.6, 31], [-30, H + 0.6, 28], [-20, H + 1.4, 34]], 0.3, M.plastic);
  k.soft(-32, 36, -26, 40, H, H + 3, 0.8, M.plastic);
  k.soft(17, 38, 24, 41, H, H + 6.5, 1, M.white);
  k.p(18.2, 40.9, 22.8, 41.15, H + 1.6, H + 5, M.plasticGrey);
  bottle(k, M, 31, 36, H, 22, 3.2, 0xb9cbd0, 0xc77a8a);
  k.c(36, 41, 2, 2, H, H + 14, M.plastic, 14);
  bottle(k, M, 41, 36, H, 22, 4.2, 0xa3262a, 0xf2f2f0, 0.6);
  tinted(k.p(37.5, 35, 44.5, 38.7, H + 4, H + 12, M.vivid), 0xe9d9b8);
  tinted(k.b(37, 34.6, 43.5, 37.4, H + 21, H + 25, M.vivid), 0xf2f2f0);
  tinted(k.p(35, 35.4, 37.5, 36.6, H + 23, H + 24.4, M.vivid), 0xf2f2f0);
}
function librerie(k, M) {
  // due scaffali da 60 affiancati: 5 piani, fianchi e divisori sfalsati, piano in alto sporgente
  const P = 24, H = 169, S = 1.8, rows = 5, rnd = rng(9);
  const pal = [
    [0x22252e, 0x2c3040, 0x8a2f3c, 0xc65f7c, 0x3e5a50, 0xb98a4b, 0x1a1b1f, 0x6d2430], // in alto: scuri e rossi
    [0xd38a3a, 0x3d6fa5, 0xe8dcc4, 0x23242a, 0x5a5f69, 0x9c4a2f, 0x17181b, 0xa9a49a],
    [0xb94a72, 0x6f3f8f, 0x7f4aa3, 0x8f58b4, 0x33343c, 0x8a3fa0, 0x2a2b30, 0x54535a],
    [0xb5232d, 0x2f62b0, 0xefece6, 0xe07a9e, 0x7b2a5e, 0x1d1e22, 0xd9433f, 0x4a9ac0],
    [0x4a4e57, 0x2c2f36, 0xb3202a, 0xd8b52c, 0x27518c, 0x6f6a78, 0x8f8b94, 0x1b1c20],
  ];
  const step = (H - 2 - S) / rows;
  for (const u of [0, 1]) {
    const a = -60 + u * 60;
    for (let r = 0; r <= rows; r++) {
      const y = 2 + step * r, top = r === rows;
      k.b(a + (top ? -1 : 0), 0, a + 60 + (top ? 1 : 0), P + (top ? 1 : 0), y, y + S, M.rebecca);
      if (top) break;
      const lvl = rows - 1 - r, odd = r % 2;
      const s0 = a + (odd ? 5 : 0), s1 = a + 60 - (odd ? 0 : 5);
      const dv = odd ? s0 + 19 : s1 - 19;
      for (const x of [s0, dv, s1 - S]) k.p(x, 0.3, x + S, P - 0.3, y + S, y + step, M.rebecca, true);
      k.p(s0, 0.3, s1, 1, y + S, y + step, M.rebecca);
      for (const [g0, g1] of [[s0 + S, dv], [dv + S, s1 - S]]) {
        let x = g0 + 0.4;
        const run = { left: 0, c: 0, h: 0, w: 0 };
        while (true) {
          if (!run.left) { // serie: stessi colori e altezza, come nelle saghe
            run.left = 1 + Math.floor(rnd() * 5);
            run.c = pal[lvl][Math.floor(rnd() * 8)];
            run.h = 19.5 + rnd() * 6.5;
            run.w = 2.1 + rnd() * 2.1;
          }
          run.left--;
          if (x + run.w > g1 - 0.3) break;
          const dp = 14 + rnd() * 3.5, z1 = P - 3 - rnd() * 1.6, b = y + S;
          const c = new THREE.Color(run.c).offsetHSL((rnd() - 0.5) * 0.03, 0, (rnd() - 0.5) * 0.07);
          tinted(k.p(x, z1 - dp, x + run.w - 0.15, z1, b, b + run.h, M.vivid, true), c);
          // pagine e fregi sul dorso
          tinted(k.p(x + 0.25, z1 - dp + 0.2, x + run.w - 0.4, z1 - 0.4, b + run.h, b + run.h + 0.12, M.vivid), 0xe9e1cf);
          const f = c.getHSL({}).l > 0.6 ? 0x3a3a3a : rnd() < 0.4 ? 0xd8b458 : 0xe9e6df;
          const t = b + run.h * (0.55 + rnd() * 0.25);
          tinted(k.p(x + 0.45, z1, x + run.w - 0.6, z1 + 0.06, t, t + 1.4 + rnd() * 3.4, M.vivid), f);
          tinted(k.p(x + 0.3, z1, x + run.w - 0.45, z1 + 0.05, b + 2, b + 2.5, M.vivid), f);
          x += run.w;
        }
      }
    }
  }
  // due statuine in cima
  for (const [x, c] of [[22, 0x5a2f22], [29, 0x3a3028]]) {
    tinted(k.c(x, 13, 1.6, 1.1, H, H + 4, M.vivid, 12), c);
    tinted(k.e(x, H + 5.4, 13, 1.9, 1.9, 1.9, M.vivid, 12), 0xd9ab86);
    tinted(k.e(x, H + 6.2, 12.6, 2, 1.7, 2, M.vivid, 12), c);
  }
}
function panca(k, M) {
  // panca contenitore in bouclé con le estremità smussate, coperchio, cane di peluche e vestiti
  const w = 43, d = 46, pts = [], c = 15;
  for (const [x, z] of [[-w + c, 1], [w - c, 1], [w, 1 + c * 0.8], [w, d - c * 0.8], [w - c, d], [-w + c, d], [-w, d - c * 0.8], [-w, 1 + c * 0.8]]) pts.push([x, z]);
  k.plan(pts, 1, 33, M.boucle, 1.4);
  k.plan(pts, 33.6, 42, M.boucle, 2.2);
  const g = k.sub(23, 24, 0.35, 42); // cane, dal lato della cassettiera (sinistra di chi guarda)
  g.g.position.x = cm(-22);
  g.e(0, 17, 0, 14, 18, 12, M.plush, 24);
  g.e(0, 15, 7, 9.5, 13, 7, M.plushWhite, 20);
  g.e(0, 40, 3, 12.5, 12, 12, M.plush, 24);
  g.e(0, 41, 9, 3.6, 10.5, 7, M.plushWhite, 18);
  g.e(0, 36, 13, 6.4, 5, 6, M.plushWhite, 18);
  g.e(0, 38.6, 18.4, 2.2, 1.7, 1.6, M.plastic, 12);
  for (const s of [-1, 1]) {
    g.e(s * 5, 43.5, 13, 1.3, 1.5, 1, M.glassBlack, 10);
    const ear = g.sub(s * 12, 3, 0, 38, 0, s * 0.22);
    ear.e(0, -1, 0, 3.4, 11, 6.5, M.plushDark, 18);
    const arm = g.sub(s * 13, 6, 0, 22, -0.5, s * 0.35);
    arm.e(0, -5, 0, 4.6, 11, 4.6, M.plush, 16);
    g.e(s * 14.5, 10, 13.5, 4.8, 4.4, 5, M.plushWhite, 14);
    g.e(s * 10, 5, 15, 6, 6, 12, M.plush, 18);
    g.e(s * 10.5, 5.5, 25, 5.2, 6, 3.6, M.plushWhite, 16);
  }
  // felpa verde e pantaloni neri buttati sopra
  const heap = (x, z, sx, sz, h, mat, ph, drop) => k.sheet((u, v) => {
    const a = u * 2 - 1, b = v * 2 - 1, r = Math.min(1, Math.hypot(a, b));
    const zz = z + b * sz + 2 * Math.sin(u * 9 + ph), over = Math.max(0, zz - d);
    return [x + a * sx * (1 + 0.1 * Math.sin(v * 11 + ph)), Math.max(43, 43 + h * (1 - r * r) + 2.4 * Math.sin(u * 13 + ph) * Math.sin(v * 9) * (1 - r)) - Math.min(drop, over * 4), Math.min(zz, d + 2)];
  }, 28, 28, 40, 40, mat);
  heap(17, 22, 19, 17, 21, M.olive, 0, 0);
  heap(24, 38, 13, 18, 9, M.black, 2, 26);
}

// ───────────────────────── ingresso ─────────────────────────
function scarpiera(card, k, M, f) {
  // a ribalta, stile classico: cappello sporgente, 2 cassettini, 2 ante grandi, pomelli, gambe
  const w = 44.5, d = 30, H = 127;
  k.b(-w - 2.5, 0, w + 2.5, d + 2, H - 2.6, H, M.shoeGrey);
  for (const s of [-1, 1]) {
    k.b(s * (w - 2.2) - 2.2, d - 4.6, s * (w - 2.2) + 2.2, d, 0, H - 2.6, M.shoeGrey);
    k.b(s * (w - 2.2) - 2.2, 0, s * (w - 2.2) + 2.2, 4, 0, H - 2.6, M.shoeGrey);
    k.b(s * (w - 1.1) - 0.9, 3, s * (w - 1.1) + 0.9, d - 3, 20, H - 2.6, M.shoeGrey);
  }
  k.p(-w + 2, 1, w - 2, d - 3.2, 21, H - 3, M.groove);
  const rail = (y, h) => k.p(-w + 4.2, d - 2.6, w - 4.2, d - 0.4, y, y + h, M.shoeGrey, true);
  rail(18, 4); rail(62, 1.6); rail(106, 1.8); rail(H - 4.8, 2.2);
  const face = (x0, x1, y0, y1, knobs) => {
    k.b(x0, d - 2, x1, d - 0.2, y0, y1, M.shoeGrey);
    for (const [x, y] of knobs) { k.disc(x, y, d - 0.3, 0.8, 1.6, M.knob, 12); k.e(x, y, d + 2, 1.9, 1.9, 1.3, M.knob, 14); }
  };
  face(-w + 4.8, -1.2, 108.4, H - 5.4, [[-21, 115]]);
  face(1.2, w - 4.8, 108.4, H - 5.4, [[21, 115]]);
  k.p(-1, d - 2.4, 1, d - 0.4, 107, H - 4, M.shoeGrey);
  face(-w + 4.8, w - 4.8, 64.2, 105.4, [[-21, 95], [21, 95]]);
  face(-w + 4.8, w - 4.8, 22.6, 61.4, [[-21, 52], [21, 52]]);
  // sopra: scatola bianca col nastro dorato e scatola blu illustrata
  const a = k.sub(-29, 15, 0.18, H);
  tinted(a.b(-9, -7, 9, 7, 0, 38, M.vivid), 0xeeece6);
  tinted(a.p(-0.15, 7, 0.15, 7.1, 0, 38, M.vivid), 0xb8b4aa);
  tinted(a.p(-9.2, -7.2, 9.2, 7.25, 15, 16.8, M.vivid), 0xb08a3c);
  for (const s of [-1, 1]) {
    tinted(a.tube([[0, 16, 7.6], [s * 4, 19, 9], [s * 5.5, 15.6, 8.6], [0, 16, 7.8]], 0.55, M.vivid), 0xb08a3c);
    tinted(a.tube([[0, 16, 7.6], [s * 2, 10, 8.2], [s * 3, 3, 7.8]], 0.5, M.vivid), 0xb08a3c);
  }
  const b = k.sub(18, 15, -0.12, H), rnd = rng(63);
  tinted(b.b(-17, -9, 17, 9, 0, 32, M.vivid), 0x232a63);
  tinted(b.p(-0.12, 9, 0.12, 9.1, 0, 32, M.vivid), 0x0f1436);
  for (let i = 0; i < 60; i++) {
    const c = [0xd6457a, 0x4bb3d0, 0xf0e6d6, 0xe8934a, 0x7a5cc0, 0x3a66c8][Math.floor(rnd() * 6)];
    tinted(b.disc(-15.5 + rnd() * 31, 1.6 + rnd() * 28.8, 9, 0.4 + rnd() * 1.3, 0.08, M.vivid, 5 + Math.floor(rnd() * 6)), c);
  }
  // cappellino nero appeso al fianco destro
  k.rod([w + 0.2, 116, 20], [w + 4, 116.6, 20], 0.5, M.satin);
  k.sub(w + 4.2, 20, 0, 104, 0, 0.12).e(0, 0, 0, 3.6, 10, 8.5, M.black, 18);
  k.sub(w + 5, 21, 0, 94, 0, 0.1).e(0, 0, 0, 1, 7, 7.5, M.black, 14);
  // sneakers bianche e nere per terra
  for (const [x, z, r] of [[-7, 47, 0.5], [6, 52, 0.62]]) {
    const s = k.sub(x, z, r, 0.4);
    s.soft(-5.2, -14, 5.2, 15, 0, 3.8, 1.8, M.white);
    s.e(0, 5, 7, 4.8, 4, 8, M.white, 16);
    s.e(0, 6.4, -6, 4.5, 6, 7.4, M.white, 16);
    s.e(0, 8.4, -5, 3, 4.6, 5.4, M.black, 14);
    s.soft(-2.6, 0, 2.6, 10, 6, 8.6, 1, M.black);
  }
}
function portaIngresso(card, k, M, f) {
  const h = hung(card, k, f), w = 46;
  for (const s of [-1, 1]) h.b(s * (w + 2.5) - 2.5, -1, s * (w + 2.5) + 2.5, 3, 0, 213, M.black);
  h.b(-w - 5, -1, w + 5, 3, 208, 213, M.black);
  h.b(-w, -1, w, 1.8, 0.5, 208, M.door);
  // maniglia e serrature satinate, dal lato del videocitofono
  h.disc(w - 7, 104, 1.8, 2.7, 1, M.satin);
  h.rod([w - 7, 104, 2], [w - 7, 104, 6.4], 0.9, M.satin);
  h.rod([w - 7, 104, 6.4], [w - 18, 104, 6.4], 0.85, M.satin);
  for (const y of [94, 122]) { h.disc(w - 7, y, 1.8, 2.7, 1.6, M.satin); h.p(w - 7.3, 3.4, w - 6.7, 3.6, y - 1, y + 1, M.groove); }
  h.disc(0, 150, 1.8, 1.3, 0.6, M.satin, 14);
  // videocitofono, interruttori e presa fra la porta e l'angolo (a destra di chi guarda)
  const x = w + 24;
  h.b(x - 8, -1, x + 8, 1.8, 138, 157, M.insert);
  h.p(x - 5.6, 1.7, x + 5.6, 2, 145.5, 154.5, M.glassBlack);
  for (let i = 0; i < 4; i++) h.disc(x - 4.5 + i * 3, 141.5, 1.7, 0.5, 0.25, M.plasticGrey, 10);
  h.b(x - 6, -1, x + 6, 0.6, 104, 112, M.insert);
  for (let i = -1; i <= 1; i++) h.p(x + i * 2.4 - 1.05, 0.5, x + i * 2.4 + 1.05, 1, 105.8, 110.2, M.white);
  h.b(x - 6, -1, x + 6, 0.6, 28, 36, M.insert);
  h.disc(x, 32, 0.5, 2, 0.3, M.white);
}
function gamingChair(k, M) {
  // poltrona nera da gioco: base a 5 razze, scocca con spalle larghe, corni sul poggiatesta
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.3, r = k.sub(0, 0, a, 0);
    r.front([[0, 8.5], [30, 6.2], [31, 8.4], [4, 13.5], [0, 13.5]], -2.6, 2.6, M.plastic, 0.6);
    for (const s of [-1.6, 1.6]) { const w = r.add(new THREE.CylinderGeometry(cm(3), cm(3), cm(2), 18), M.plastic, 30, 3.4, s); w.rotation.x = Math.PI / 2; }
    r.e(30, 5.6, 0, 3, 2.2, 2.6, M.plasticGrey, 12);
  }
  k.c(0, 0, 3.4, 3.4, 8, 24, M.plastic);
  k.c(0, 0, 2.2, 2.2, 24, 40, M.steelDark);
  k.b(-16, -14, 16, 14, 38, 42, M.plastic);
  // seduta con i fianchi rialzati
  k.soft(-25, -24, 25, 28, 41, 51, 5, M.leather);
  for (const s of [-1, 1]) k.sub(s * 23.5, 2, 0, 47, 0, s * -0.28).soft(-4.4, -25, 4.4, 24, -5, 7.5, 4, M.leather);
  // schienale inclinato, sagoma con le "ali"
  const b = k.sub(0, -22, 0, 46, -0.16);
  const half = [[17, 0], [23, 8], [22, 24], [25, 38], [28, 52], [27, 60], [18, 66], [15, 74], [13, 84], [8, 88]];
  b.front([...half, ...half.map(([x, y]) => [-x, y]).reverse()], -6, 6, M.leather, 3);
  for (const s of [-1, 1]) {
    b.front([[s * 17, 6], [s * 24, 14], [s * 23.5, 28], [s * 27.5, 46], [s * 26.5, 56], [s * 20, 52], [s * 16, 30]], 4, 11, M.leatherSoft, 2.4);
    b.tube([[s * 12, 6, 6.6], [s * 13, 24, 6.6], [s * 9, 38, 6.6], [s * 13, 50, 6.6], [s * 12, 60, 6.6]], 0.22, M.satin, true, 40, 5);
    b.tube([[s * 5, 26, 6.6], [s * 7, 40, 6.6], [s * 4, 52, 6.6]], 0.18, M.satin, true, 24, 5);
    // corni
    b.horn([[s * 10, 74, 2], [s * 15.5, 82, 3], [s * 16, 92, 4.5], [s * 10.5, 101, 6]], 4.4, 0.7, M.leather);
  }
  b.soft(-14, 3, 14, 13, 62, 80, 5, M.leatherSoft); // poggiatesta
  b.disc(0, 71, 12.9, 2.2, 0.3, M.white, 24);
  b.disc(0, 71, 13.05, 1.5, 0.3, M.leatherSoft, 24);
  b.soft(-17, 5, 17, 15, 6, 25, 5, M.leatherSoft); // cuscino lombare
  b.p(-15, 14.9, 15, 15.1, 15.2, 15.6, M.plasticGrey);
  for (const s of [-1, 1]) {
    k.b(s * 29 - 2.4, -4, s * 29 + 2.4, 4, 40, 63, M.plastic);
    k.b(Math.min(s * 14, s * 31), -3, Math.max(s * 14, s * 31), 3, 38, 41, M.plastic);
    k.soft(s * 29 - 5, -13, s * 29 + 5, 13, 63, 66.6, 1.7, M.plasticGrey);
  }
  // telo azzurro sulla seduta, che scende davanti
  k.sheet((u, v) => {
    const a = u * 2 - 1, z = -14 + v * 58, over = Math.max(0, z - 27);
    return [a * (23 - 2 * v) + 1.5 * Math.sin(v * 7), 52.4 + 0.5 * Math.sin(u * 15 + v * 6) + 3 * Math.max(0, Math.abs(a) - 0.78) * 4 - over * 0.96, Math.min(z, 28.8 + 1.2 * Math.sin(u * 12))];
  }, 34, 40, 46, 58, M.clothTeal);
}
function scrivania(card, k, M, f) {
  const w = 70, d = 70, H = 74;
  k.b(-w, 2, w, d, H - 2.6, H, M.deskWhite);
  // gambe bianche a T, traversa
  k.p(-w + 14, 32, w - 14, 37, H - 7, H - 2.6, M.deskLeg, true);
  for (const s of [-1, 1]) {
    const x = s * (w - 17);
    k.b(x - 4, 31, x + 4, 38, 30, H - 2.6, M.deskLeg);
    k.b(x - 3.2, 31.8, x + 3.2, 37.2, 2, 34, M.deskLeg);
    k.b(x - 4, 5, x + 4, d - 4, 0.5, 4, M.deskLeg);
    k.p(x - 3, 8, x + 3, d - 8, H - 5, H - 2.6, M.deskLeg);
  }
  k.b(-44, 22, 40, d - 2, H, H + 0.3, M.white); // tappetino chiaro
  // monitor di sinistra: curvo, su braccio nero, foto d'azzurro
  const mon = (x, z, ry, mw, mh, y, tex, k0) => {
    const m = k.sub(x, z, ry, y);
    m.b(-mw / 2, -2.4, mw / 2, 0, 0, mh, M.plastic);
    m.soft(-mw / 5, -5, mw / 5, -1.6, mh * 0.25, mh * 0.75, 1.5, M.plastic);
    const g = new THREE.PlaneGeometry(cm(mw - 1.4), cm(mh - 1.8));
    g.userData.wuv = true;
    m.add(g, std(0x07090c, 0.2, 0, { emissive: new THREE.Color(0xffffff), emissiveMap: tex, emissiveIntensity: k0 }), 0, mh / 2 + 0.2, 0.08, false);
    return m;
  };
  mon(-35, 20, 0.2, 61, 36, H + 18, glowScreen(['#0d5f96', '#2a9ad2', '#46b4e4', '#2386bd']), 0.5);
  mon(29, 20, -0.16, 60, 34, H + 14, glowScreen(['#16122e', '#2c2350', '#1c2f55', '#0e1428']), 0.4);
  k.b(-12, 6, -4, 14, H, H + 3, M.plastic);
  k.rod([-8, H + 3, 10], [-8, H + 34, 10], 1.8, M.plastic);
  k.rod([-8, H + 22, 10], [-22, H + 34, 13], 1.7, M.plastic);
  k.rod([-22, H + 34, 13], [-35, H + 36, 17], 1.7, M.plastic);
  k.rod([29, H, 14], [29, H + 20, 15], 2, M.plastic);
  k.b(19, 6, 39, 24, H, H + 1.2, M.plastic);
  k.soft(24, 15, 34, 20, H + 48, H + 51.6, 1.4, M.white); // webcam
  k.disc(29, H + 49.8, 20, 1.2, 0.3, M.glassBlack, 16);
  // tastiera con i tasti illuminati, mouse
  const kb = k.sub(-6, 50, 0.1, H + 0.3);
  kb.b(-22, -7, 22, 7, 0, 1.8, M.plastic);
  const hues = [0xff3b4a, 0xff9a2e, 0x56e07a, 0x3fb6ff, 0x7a5cff, 0xd65cff].map((c) => std(0x111114, 0.6, 0, { emissive: new THREE.Color(c), emissiveIntensity: 0.55 }));
  for (let r = 0; r < 5; r++) for (let i = 0; i < 17; i++) kb.p(-20.8 + i * 2.46, -5.6 + r * 2.3, -18.8 + i * 2.46, -3.8 + r * 2.3, 1.8, 2.5, hues[Math.floor((i + r * 0.6) / 3.1) % 6]);
  k.e(25, H + 1.6, 50, 3.2, 2.2, 5.6, M.plastic, 18);
  k.p(24.8, 45.4, 25.2, 48, H + 3.2, H + 3.7, M.ledBlue);
  // paperella rosa, statuina, NAS grigio scuro
  tinted(k.e(12, H + 3, 32, 3.4, 2.8, 4, M.vivid, 16), 0xe58a9a);
  tinted(k.e(12, H + 7.2, 33.6, 2.4, 2.4, 2.4, M.vivid, 14), 0xe58a9a);
  tinted(k.e(12, H + 6.8, 36.2, 1.1, 0.6, 1.3, M.vivid, 10), 0xe8a03a);
  tinted(k.c(-18, 30, 2, 1.6, H, H + 4, M.vivid, 12), 0x5a4a38);
  tinted(k.e(-18, H + 6.4, 30, 2.6, 2.6, 2.6, M.vivid, 14), 0xe3d6c2);
  k.b(53, 12, 69, 34, H, H + 17.5, M.plasticGrey);
  for (let i = 0; i < 4; i++) k.b(54 + i * 3.6, 33.6, 57.2 + i * 3.6, 34.5, H + 2.5, H + 16, M.plastic);
  k.disc(55, H + 1.3, 34, 0.35, 0.25, M.ledBlue, 8);
  // cavi sotto il piano
  for (const [x, s] of [[-30, 1], [-6, -1], [16, 1]]) k.tube([[x, H - 4, 12], [x + 5 * s, 46, 10], [x - 6 * s, 26, 13], [x + 12 * s, 8, 9], [x + 24 * s, 3, 8]], 0.45, M.plastic, true, 30, 6);
  // PC con fianco in vetro e luci viola
  const pc = k.sub(47, 34, 0, 0.5);
  for (const [a, b, c, e, y0, y1] of [[-11, -24, 11, 22, 0, 4], [-11, -24, 11, 22, 45, 48], [-11, -24, 11, -22, 4, 45], [10, -22, 11, 22, 4, 45]]) pc.b(a, b, c, e, y0, y1, M.plastic);
  pc.b(-11, 20.6, 11, 22, 4, 45, M.plastic);
  pc.b(-9, -20, 9, 18, 5, 14, M.plasticGrey);
  pc.p(8.6, -20, 9.6, 18, 15, 44, M.plasticGrey);
  pc.p(-6, -10, 8, 14, 22, 27, M.white);
  pc.p(-6.2, -10, -6, 14, 23.6, 25, M.ledViolet);
  for (const y of [14, 28, 40]) { const t = new THREE.TorusGeometry(cm(5), cm(0.6), 8, 28); pc.add(t, M.ledViolet, 0, y - 2, 22.1, false); }
  pc.p(-11.1, -21, -10.9, 20, 4.5, 44.5, M.glass);
  pc.p(-9, -21.4, 9, -21, 40, 43, M.ledViolet);
  gamingChair(k.sub(-4, 104, Math.PI - 0.55), M);
}
function mobiletto(card, k, M, f, room) {
  // mobile bianco stretto: antina in vetro in alto, cassetti sotto, router in cima
  const w = 19, d = 45, H = 118;
  k.b(-w, 0, w, d - 2, 4, H, M.white);
  k.p(-w + 1, 2, w - 1, d - 4, 0.5, 4, M.groove);
  for (let i = 0; i < 4; i++) {
    k.b(-w + 0.3, d - 2, w - 0.3, d, 4.4 + i * 17.6, 21.4 + i * 17.6, M.white);
    k.disc(0, 13 + i * 17.6, d, 1.1, 1.6, M.satin, 14);
  }
  for (const [a, b, y0, y1] of [[-w + 0.3, -w + 5, 75, H - 0.5], [w - 5, w - 0.3, 75, H - 0.5], [-w + 5, w - 5, 75, 80], [-w + 5, w - 5, H - 5.5, H - 0.5]]) k.b(a, d - 2, b, d, y0, y1, M.white);
  k.p(-w + 4.6, d - 1.6, w - 4.6, d - 1.2, 79.6, H - 5, M.plasticGrey);
  k.p(-w + 5, d - 1, w - 5, d - 0.6, 80, H - 5.5, M.glass);
  k.disc(w - 2.6, 96, d, 0.9, 1.6, M.satin, 14);
  const r = k.sub(-2, 20, 0.2, H, -0.12); // router bianco inclinato
  r.soft(-12, -2, 12, 3, 0.5, 21, 1.6, M.white);
  r.b(-9, -5, 9, 6, 0, 1.6, M.white);
  for (let i = 0; i < 3; i++) r.disc(-3 + i * 3, 3.4, 2.95, 0.4, 0.15, M.ledBlue, 8);
  // quadro di rete aperto sul muro della porta, coi cavi, e il suo coperchio appeso accanto
  if (!room) return;
  const minX = Math.min(...room.poly.map((p) => p[0]));
  const q = new Kit();
  q.g.position.set(minX + T2, 0, f.rect[1] - cm(18));
  q.g.rotation.y = Math.PI / 2;
  k.world = [q.g];
  const h = hung(card, q, f);
  const rnd = rng(71);
  h.p(-15, -0.5, 15, 0.2, 112, 160, M.plastic);
  for (const [a, b, y0, y1] of [[-15, -13.6, 112, 160], [13.6, 15, 112, 160], [-15, 15, 112, 113.4], [-15, 15, 158.6, 160]]) h.p(a, -0.5, b, 1.4, y0, y1, M.steelDark);
  for (const [a, b, y0, y1, m] of [[-11, -1, 148, 157, M.white], [-11, 10, 135, 145, M.plasticGrey], [-11, -2, 118, 128, M.white], [2, 11, 147, 156, M.plastic]]) h.p(a, 0.1, b, 2.6, y0, y1, m);
  for (let i = 0; i < 4; i++) {
    const R = 5 + i * 0.7;
    const t = new THREE.TorusGeometry(cm(R), cm(0.28), 6, 30);
    tinted(h.add(t, M.vivid, 5, 124, 1.6 + i * 0.35, false), 0xe0a81e);
  }
  for (let i = 0; i < 7; i++) {
    const x = -10 + rnd() * 20, y = 130 + rnd() * 24;
    tinted(h.tube([[x, y, 1.5], [x + 4, y - 6, 4], [x - 5 + rnd() * 10, y - 13, 3.4], [rnd() * 8, 116 + rnd() * 5, 2.4]], 0.3, M.vivid, true, 20, 6), [0x2f6fb8, 0xdedede, 0xe0a81e, 0x2f6fb8][i % 4]);
  }
  for (const [c, dy] of [[0x2f6fb8, 0], [0xe0a81e, 4]]) tinted(h.tube([[-13, 118 + dy, 1.6], [-22, 114 + dy, 5], [-34, 117 + dy, 12], [-42, 119, 20]], 0.35, M.vivid, true, 26, 6), c);
  h.b(17, -0.5, 52, 0.7, 108, 158, M.insert);
  h.b(8, -0.5, 40, 0.7, 34, 50, M.insert);
}

// ───────────────────────── bagno ─────────────────────────
function sanitario(k, M) {
  // corpo sospeso: guscio che si stringe verso il muro, bordo e catino in un'unica pelle
  return (sections) => k.loft(D, sections, M.sanit);
}
function wc(card, k, M, f) {
  const shell = sanitario(k, M);
  shell([[9, 0.55, 0.5, 6], [11, 0.66, 0.62, 5], [18, 0.82, 0.8, 3], [28, 0.95, 0.95, 1], [38, 1, 1, 0], [41, 0.99, 0.99, 0], [41.4, 0.96, 0.97, 1],
    [41, 0.66, 0.62, 33], [36, 0.6, 0.57, 33], [27, 0.44, 0.42, 30], [20, 0.26, 0.26, 26], [18, 0.02, 0.02, 24]]);
  k.c(0, 25, 4.6, 4.6, 20.2, 20.6, M.water, 20, false);
  // sedile e coperchio aperto contro il muro
  k.loft(D, [[41.6, 0.97, 0.96, 4], [43.6, 0.99, 0.98, 4], [44.4, 0.95, 0.95, 5], [44.2, 0.7, 0.68, 33], [42, 0.66, 0.64, 33]], M.sanit);
  const lid = k.sub(0, 9, 0, 43, -0.13);
  const pts = [];
  for (let i = 0; i <= 28; i++) { const a = (i / 28) * Math.PI; pts.push([Math.cos(a) * 17.6, 23 + Math.sin(a) * 23]); }
  pts.push([-17.4, 2], [17.4, 2]);
  lid.front(pts, -1, 1.2, M.sanit, 0.9);
  for (const s of [-1, 1]) { lid.disc(s * 9, 38, 1.1, 1.3, 0.8, M.white, 12); k.c(s * 8, 9, 1.6, 1.6, 41.5, 44.6, M.sanit, 12); }
  // placca di scarico a due tasti tondi
  const h = hung(card, k, f);
  h.b(-12.3, -1, 12.3, 0.9, 96, 112.4, M.insert);
  h.disc(-3.4, 104.2, 0.85, 5.6, 0.25, M.satin, 30); h.disc(-3.4, 104.2, 0.95, 5.3, 0.3, M.insert, 30);
  h.disc(5.4, 104.2, 0.85, 3.9, 0.25, M.satin, 30); h.disc(5.4, 104.2, 0.95, 3.6, 0.3, M.insert, 30);
}
function bidet(card, k, M, f) {
  const shell = sanitario(k, M);
  shell([[9, 0.5, 0.48, 6], [12, 0.64, 0.62, 5], [20, 0.82, 0.82, 2], [32, 0.97, 0.97, 0], [38, 1, 1, 0], [40.4, 0.99, 0.99, 0], [40.8, 0.95, 0.96, 1],
    [40.2, 0.78, 0.66, 38], [36, 0.71, 0.6, 38], [30, 0.52, 0.45, 36], [26.6, 0.2, 0.18, 32], [26.3, 0.02, 0.02, 32]]);
  k.c(0, 31, 2.6, 2.6, 26.4, 27.2, M.chrome, 20);
  k.disc(0, 36, 21, 0.9, 0.4, M.groove, 12);
  // miscelatore cromato
  k.c(0, 10, 2.5, 2.2, 40.6, 48, M.chrome);
  k.tube([[0, 45, 11], [0, 47.5, 16], [0, 45.5, 21], [0, 43.8, 22]], 1.2, M.chrome);
  k.sub(0, 9, 0, 48.6, -0.35).b(-1.5, -1, 1.5, 8, 0, 1.5, M.chrome);
  // sapone rosa e flacone bianco col tappo viola, detersivo rosa dietro
  bottle(k, M, 9, 9, 40.8, 17, 3.4, 0xf3e6e6, 0xe79ab2, 0.75);
  bottle(k, M, -13, 9, 40.8, 14, 2.8, 0xf0eff2, 0x55307a, 0.65);
  // termoarredo a scala sopra il bidet, termostato e asciugamani
  const h = hung(card, k, f);
  for (const s of [-1, 1]) {
    h.soft(s * 24 - 1.8, 6, s * 24 + 1.8, 9.2, 86, 196, 1.4, M.white);
    for (const y of [96, 186]) h.rod([s * 24, y, -1], [s * 24, y, 7], 1, M.white);
  }
  for (const [y0, n] of [[90, 5], [118, 5], [146, 6], [178, 4]]) for (let i = 0; i < n; i++) h.rod([-23, y0 + i * 4.4, 8.6], [23, y0 + i * 4.4, 8.6], 1.05, M.white, 10);
  h.soft(14, 7, 31, 11.4, 78, 85.5, 2, M.white);
  const o = h.disc(25.5, 81.8, 11.3, 2.3, 0.4, M.glassBlack, 24); o.scale.x = 1.35;
  h.disc(18.4, 81.8, 11.3, 1.7, 0.4, M.satin, 20);
  const towel = (x0, x1, top, lf, lb, mat, ph, su) => h.sheet((u, v) => {
    // v: dal fondo dietro, sopra la barra, fino al fondo davanti
    const s = v * (lb + lf + 6), back = s < lb, over = !back && s < lb + 6;
    const y = back ? top - lb + s : over ? top + 1.6 * Math.sin(((s - lb) / 6) * Math.PI) : top - (s - lb - 6);
    const hang = back ? 0 : Math.min(1, (s - lb) / 26);
    const z = (back ? 6.6 : over ? 6.6 + ((s - lb) / 6) * 4.4 : 11) + hang * (1.6 + 1.5 * Math.sin(u * 17 + ph) + 0.8 * Math.sin(u * 31 + ph));
    const w = 1 - 0.22 * hang * (back ? 0 : Math.min(1, (s - lb) / lf));
    const c = (x0 + x1) / 2;
    return [c + (x0 + u * (x1 - x0) - c) * w, y - (back ? 0 : hang * 5 * Math.sin(u * 3 + ph)), z];
  }, 40, 44, su, lf + lb + 6, mat);
  towel(-22, 2, 168, 74, 30, M.roses, 0.5, 34);
  towel(4, 23, 171, 48, 34, M.towelBlue, 2, 32);
  h.sheet((u, v) => [4.6 + u * 17.8, 134 - v * 5.5 - 1.2 * Math.sin(u * 3 + 2), 13.6 + 1.5 * Math.sin(u * 17 * 0.94 + 2.2) + 0.8 * Math.sin(u * 29 + 2)], 40, 2, 30, 6, M.sanitCloth);
}

// ───────────────────────── soggiorno ─────────────────────────
function mobileSospeso(card, k, M, room, f) {
  // base antracite sospesa a due ante lisce, TV sottile al muro, console e oggetti sopra
  const w = 71, d = 40, y0 = 27, y1 = 65;
  k.b(-w, 0, w, d - 2, y0, y1, M.anthracite);
  k.p(-w + 0.4, d - 2.1, w - 0.4, d - 1.6, y0 + 0.4, y1 - 2.3, M.groove);
  for (const s of [0, 1]) k.b(-w + s * w + (s ? 0.2 : 0), d - 2, s * w - (s ? 0 : 0.2), d, y0, y1 - 2.2, M.anthracite);
  k.soft(-34, 14, -18, 30, y1, y1 + 7.4, 3.6, M.plastic); // altoparlante tondo basso
  k.e(-26, y1 + 5.4, 22, 8.6, 4.4, 8.6, M.plasticGrey, 24);
  const x = k.sub(2, 20, 0.05, y1);
  x.b(-15, -12, 15, 12, 0, 6, M.plastic);
  x.p(-15.1, 11.6, 15.1, 12.15, 2.9, 3.2, M.groove);
  x.p(-13, 12, -5, 12.2, 1.4, 1.9, M.glassBlack);
  x.disc(12.4, 4.4, 12, 0.7, 0.2, M.white, 14);
  const pad = (kk, a, m, m2) => {
    const p = kk.sub(a[0], a[1], a[2], a[3]);
    p.soft(-7, -3, 7, 3.4, 1, 4.4, 1.5, m);
    for (const s of [-1, 1]) { p.sub(s * 5.8, 3.6, s * 0.35, 1).e(0, 1, 0, 2.5, 2.1, 4.6, m2, 14); p.c(s * 2.7, 1.4, 1, 1, 4.2, 5.4, M.plastic, 12); }
    p.c(-5, -1, 1, 1, 4.2, 5.2, M.plastic, 12);
    for (const [q, r] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) p.c(5 + q, -0.8 + r, 0.4, 0.4, 4.2, 4.9, M.white, 8);
  };
  pad(x, [-6, 0, 0.3, 6], M.plastic, M.plastic);
  pad(x, [8, -1, -0.25, 6], M.white, M.towelBlue);
  k.b(33, 17, 41, 25, y1, y1 + 3, M.plastic);
  k.e(37, y1 + 7, 21, 4.4, 4.6, 4.2, M.plastic, 16);
  k.disc(37, y1 + 7, 24.8, 2, 0.4, M.glassBlack, 16);
  const h = hung(card, k, f);
  const top = tvPanel(h, M, room, 123, 86, 3);
  h.p(-20, -0.5, 20, 3, 100, 140, M.plastic);
  h.soft(-6, 1.5, 6, 6.5, top, top + 3.4, 1.2, M.plasticGrey);
  h.disc(0, top + 1.8, 6.3, 1, 0.3, M.glassBlack, 14);
  h.tube([[-4, 87, 2.6], [-2, 82, 3], [-9, 76, 4], [-6, y1 + 6, 10]], 0.4, M.plastic);
  // cronotermostato e interruttore, in alto a sinistra della TV
  h.b(-70, -1, -58, 0.8, 159, 167, M.insert);
  h.disc(-61.5, 163, 0.8, 2, 0.6, M.white, 20);
  h.p(-68.4, 0.7, -65, 1.1, 160.6, 165.4, M.white);
}
function clima(card, k, M, f) {
  const h = hung(card, k, f), w = 42;
  h.soft(-w, 0, w, 20, 226, 255, 3.5, M.insert);
  h.p(-w + 2, 19.7, w - 2, 20.3, 233.6, 234.1, M.groove);
  h.sub(0, 17, 0, 226.4, -0.5).p(-w + 5, -4, w - 5, 4, 0, 0.8, M.white);
  h.p(-w + 5, 8, w - 5, 18.4, 225.4, 226.2, M.groove);
  h.p(w - 13, 20, w - 6, 20.2, 229, 230, M.plasticGrey);
}
function divano(k, M) {
  // angolare: 2 posti verso la TV + penisola lungo il muro; poggiatesta reclinabili, braccioli tondi.
  // Riferimento: schienale lungo z = 0; x cresce allontanandosi dal muro della penisola
  const w = k.W / 2, L = k.D, d = 88, pen = 74, arm = 17;
  const a = -w, b = w;
  for (const [x, z] of [[a + 7, 8], [b - 7, 8], [b - 7, d - 8], [a + 7, L - 8], [a + pen - 6, L - 8]]) k.c(x, z, 1.6, 2.2, 0.4, 9, M.steelDark, 14);
  // struttura
  k.soft(a, 2, b, d - 3, 8, 27, 3, M.fabric);
  k.soft(a, 4, a + pen, L - 1, 8, 27, 3, M.fabric);
  // sedute
  const s0 = a + pen, s1 = b - arm, n = 2;
  k.soft(a + 13, 18, s0 - 0.4, L, 25, 45, 6, M.fabric);
  for (let i = 0; i < n; i++) k.soft(s0 + ((s1 - s0) * i) / n + 0.3, 18, s0 + ((s1 - s0) * (i + 1)) / n - 0.3, d, 25, 45, 6, M.fabric);
  // cuciture
  k.p(a + 14, L - 1.2, s0 - 2, L - 0.4, 26.2, 26.6, M.seam);
  k.p(s0 + 2, d - 1.2, s1 - 2, d - 0.4, 26.2, 26.6, M.seam);
  // schienali e poggiatesta, uno per posto
  const seat = (x0, x1) => {
    const q = k.sub((x0 + x1) / 2, 10, 0, 40, -0.1), h = (x1 - x0) / 2 - 0.4;
    q.soft(-h, -9, h, 11, 0, 37, 6, M.fabric);
    q.p(-h + 5, 10.8, h - 5, 11.15, 18, 18.35, M.seam);
    const t = q.sub(0, -3, 0, 35, 0.16);
    t.soft(-h + 1, -6.5, h - 1, 7.5, 0, 20, 6, M.fabric);
    t.p(-h + 5, 7.2, h - 5, 7.6, 9.6, 9.9, M.seam);
  };
  k.soft(a, 0, b, 13, 14, 62, 5, M.fabricDark);
  seat(a + 14, s0);
  for (let i = 0; i < n; i++) seat(s0 + ((s1 - s0) * i) / n, s0 + ((s1 - s0) * (i + 1)) / n);
  // braccioli
  k.soft(b - arm, 1, b, d - 1, 9, 61, 7, M.fabric);
  k.soft(a, 1, a + 14, L * 0.62, 9, 58, 6, M.fabric);
  k.p(b - arm - 0.1, 20, b - arm + 0.2, d - 8, 44, 44.4, M.seam);
  // cuscino grigio scuro vicino al bracciolo
  k.pillow(s1 - 21, 65, 30, 42, 42, 15, M.cushion, -0.12, 1.25, 0.08);
  // plaid maculato con le fasce marroni, steso sulla penisola e giù davanti
  const drop = (s, edge, y) => (s < edge ? [s, y] : [edge + 1.2, y - (s - edge)]);
  const throwOn = (x0, x1, z0, len, edge, mat, su, up, ph) => k.sheet((u, v) => {
    const s = z0 + v * len, [z, y] = drop(s, edge, 45.4 + up), wv = Math.sin(u * 11 + ph) * Math.sin(v * 9 + ph);
    return [x0 + u * (x1 - x0) + 2.2 * Math.sin(v * 6 + ph), y + (s < edge ? 1 + 0.9 * wv : 0), z + (s < edge ? 0 : 0.7 + 0.9 * Math.sin(u * 19 + ph))];
  }, 44, 60, su, len, mat);
  throwOn(a + 15, s0 - 3, L - 104, 124, L, M.giraffe, 62, 0.4, 0);
  for (const s of [L - 88, L - 14]) k.sheet((u, v) => {
    const z = s + v * 9;
    return [a + 15 + u * (s0 - 18 - a) + 2.2 * Math.sin(((z - L + 104) / 124) * 6), 47.2 + 0.9 * Math.sin(u * 11) * Math.sin(((z - L + 104) / 124) * 9), z];
  }, 44, 6, 60, 9, M.stripe);
  // plaid rosso di Natale, buttato sul posto accanto
  k.sheet((u, v) => {
    const s = 26 + v * 88, [z, y] = drop(s, d, 46.4);
    const x = s0 - 12 + u * 66 + 5 * Math.sin(v * 5);
    return [x, y + (s < d ? 1.7 * Math.sin(u * 8 + v * 5) * Math.sin(v * 11) + 1.4 : 0), z + (s < d ? 0 : 1.4 + 1.3 * Math.sin(u * 16))];
  }, 48, 56, 72, 88, M.xmas);
}

function sediaPranzo(k, M) {
  // sedia a pozzetto: guscio imbottito che avvolge, seduta tonda, gambe nere sottili
  k.soft(-24, -23, 24, 24, 41, 50, 4.4, M.tubChair);
  const A = 1.95;
  k.sheet((u, v) => {
    const a = (u * 2 - 1) * A, t = v * Math.PI * 2, e = Math.abs(u * 2 - 1);
    const end = Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, e - 0.93) / 0.07, 2)));
    const topY = 81 - 13 * Math.pow(e, 2.2), low = 47 + 4 * Math.pow(e, 2), mid = (topY + low) / 2, h = ((topY - low) / 2) * (0.75 + 0.25 * end);
    const R = 27 + 2.6 * Math.cos(t) * end + 2.2 * Math.max(0, Math.sin(t)) * (1 - e);
    return [Math.sin(a) * R, mid + h * Math.sign(Math.sin(t)) * Math.pow(Math.abs(Math.sin(t)), 0.6), -Math.cos(a) * R];
  }, 48, 18, 110, 70, M.tubChair);
  k.p(-24, -1, 24, 1, 39.6, 41.4, M.black);
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) k.rod([x * 19, 42, z * 18], [x * 25, 0.4, z * 24], 1.05, M.black, 8);
}
function tavolo(k, M) {
  // tavolo ovale con la tovaglia a quadretti blu che ricade a pieghe, quattro sedie
  const a = k.W / 2, b = k.D / 2, H = 76;
  k.c(0, b, 26, 26, 0.4, 2.4, M.black, 36);
  k.c(0, b, 4.5, 4.5, 2.4, H - 3, M.black, 24);
  const cloth = k.sheet((u, v) => {
    const t = -u * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
    if (v <= 0.6) { const r = v / 0.6; return [c * a * r, H + 0.2 - 0.5 * Math.pow(r, 14), b + s * b * r]; }
    const q = (v - 0.6) / 0.4, f = q * (1.6 + 1.5 * Math.sin(u * Math.PI * 2 * 17) + 0.7 * Math.sin(u * Math.PI * 2 * 29 + 1));
    return [c * (a + 0.6 + f), H - 0.3 - q * (19 + 1.4 * Math.sin(u * Math.PI * 2 * 6)), b + s * (b + 0.6 + f)];
  }, 170, 25, 1, 1, M.cloth, true);
  // quadretti dritti sul piano, che proseguono sulla ricaduta
  const p = cloth.geometry.attributes.position, uv = cloth.geometry.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i) - cm(b), d = Math.max(0, cm(H) - p.getY(i)), l = Math.hypot(x, z) || 1;
    uv.setXY(i, x + (x / l) * d, z + (z / l) * d);
  }
  for (const x of [-a * 0.46, a * 0.46]) {
    sediaPranzo(k.sub(x, -17, 0), M);
    sediaPranzo(k.sub(x, k.D + 17, Math.PI), M);
  }
}

// ───────────────────────── cucina ─────────────────────────
function cucina(card, k, M, f) {
  // da sinistra (finestra) a destra (ingresso): mobile grigio con top marmo, lavello, lavastoviglie,
  // forno con piano a induzione, cassetti, colonna alta. Moduli distribuiti sulla larghezza vera.
  const D0 = k.D, r = k.W / 420, X = (v) => -k.W / 2 + v * r;
  const H = 90, front = D0, hm = 60 * r;
  const door = (a, b, y0, y1, m = M.kitchen) => k.b(X(a) + 0.2, front - 2, X(b) - 0.2, front, y0, y1, m);
  const bar = (x, y, len = 16) => { k.b(x - len / 2, front + 2.2, x + len / 2, front + 3.3, y - 0.7, y + 0.7, M.satin); for (const s of [-1, 1]) k.p(x + s * (len / 2 - 0.7) - 0.7, front, x + s * (len / 2 - 0.7) + 0.7, front + 2.6, y - 0.7, y + 0.7, M.satin); };

  // ── mobile grigio scuro con top effetto marmo
  const a0 = X(0) + 2, a1 = X(120) - 0.6, am = (a0 + a1) / 2;
  for (const [x, z] of [[a0 + 1.5, front - 5], [a1 - 1.5, front - 5], [a0 + 1.5, 4], [a1 - 1.5, 4]]) k.p(x - 1.5, z - 2, x + 1.5, z + 2, 0.4, 9, M.white);
  k.p(a0 + 3, 3, a1 - 3, front - 8, 0.5, 8.4, M.groove);
  k.b(a0, 0, a1, front - 2, 8, 85.6, M.white);
  k.b(a0 + 0.3, front - 2, am - 0.2, front, 8, 85, M.knox);
  k.b(am + 0.2, front - 2, a1 - 0.3, front, 70.6, 85, M.knox);
  k.b(am + 0.2, front - 2, a1 - 0.3, front, 8, 70, M.knox);
  k.b(a0 - 1, 0, a1 + 0.4, front + 2, 85.8, 89.4, M.marble);
  k.pull(am - 5, 60, front, 15, M.satin, true);
  k.pull(am + 5, 57, front, 15, M.satin, true);
  k.pull(am + hm * 0.42, 78, front, 15, M.satin);
  const T = 89.4;
  // microonde argento e nero con trofeo e altoparlante bianco
  const mw = k.sub(a0 + 30, 17, 0.06, T);
  mw.b(-25, -16, 25, 14, 1, 30, M.plasticGrey);
  mw.b(-25, 13.6, 25, 15.4, 1, 30, M.plastic);
  mw.p(-25, 15.2, 25, 15.9, 26, 30, M.satin);
  mw.p(-23, 15.3, 10, 15.7, 3, 25, M.glassBlack);
  mw.p(12, 15.3, 24, 15.7, 3, 25, M.glassBlack);
  mw.p(16, 15.7, 21, 15.8, 21.6, 23.4, M.ledBlue);
  for (let i = 0; i < 9; i++) mw.p(13.6 + (i % 3) * 3.3, 15.7, 15.6 + (i % 3) * 3.3, 15.78, 11 + Math.floor(i / 3) * 2.8, 12.4 + Math.floor(i / 3) * 2.8, M.plasticGrey);
  mw.disc(18, 6.4, 15.6, 2, 1.4, M.steelDark, 20);
  const tr = mw.sub(0, -3, 0, 30); // trofeo in bronzo: omino con la palla per testa
  tr.c(0, 0, 5, 4.6, 0, 2, M.bronze, 28); tr.c(0, 0, 4.2, 3.4, 2, 4, M.bronze, 28);
  for (const s of [-1, 1]) { tr.rod([s * 1.4, 4, 0], [s * 1.2, 9, 0], 1, M.bronze); tr.rod([s * 2.2, 13, 0], [s * 4.6, 10 + (s > 0 ? 4 : 0), 2], 0.75, M.bronze); }
  tr.e(0, 11.6, 0, 2.7, 3.6, 2.2, M.bronze); tr.e(0, 16.6, 0.4, 3, 2.7, 2.8, M.bronze); tr.e(0, 20.4, 0, 5.4, 5.2, 5.4, M.bronze, 14);
  mw.c(16, 2, 4.4, 4.6, 30, 33.8, M.white, 28);
  // robot da cucina bianco: base con schermo inclinato, boccale in acciaio
  const rb = k.sub(a0 + 74, 16, -0.12, T);
  rb.front([[-17, 0], [17, 0], [15, 11], [13, 18], [-13, 18], [-15, 11]], -15, 2.5, M.white, 1.4);
  const face = rb.sub(0, 13.5, 0, 0.4, -0.62);
  face.b(-15.5, -7, 15.5, 0, 0, 20.5, M.white);
  face.p(-10.5, -0.1, 8.5, 0.3, 6.4, 17.6, M.glassBlack);
  face.disc(0, 3, 0, 2.2, 1.6, M.satin, 20);
  tinted(face.disc(7, 3, 0, 0.8, 0.3, M.vivid, 14), 0xc8202c);
  rb.c(0, -4, 8.4, 9.6, 18, 31, M.steel, 32); rb.c(0, -4, 10.6, 10.2, 31, 34, M.plastic, 32); rb.c(0, -4, 4, 3.6, 34, 36.6, M.plasticGrey, 24);
  rb.tube([[-9, 31, 1], [-15, 31.5, 4], [-15.6, 25, 4.4], [-13, 20.6, 3], [-8.6, 20.4, 0]], 1.5, M.plastic, true, 30, 10);
  // macchina da caffè nera: becco cromato, vaschetta a griglia, contenitore dei chicchi
  const co = k.sub(a0 + 113, 18, 0.05, T);
  co.b(-12.5, -17, 12.5, 6, 0, 36, M.plastic);
  co.b(-12.5, 6, 12.5, 15, 23, 36, M.plastic);
  co.b(-12.5, 6, -10.5, 14, 0, 24, M.plastic); co.b(10.5, 6, 12.5, 14, 0, 24, M.plastic);
  co.p(-10.5, 6, 10.5, 6.3, 4, 23, M.glassBlack);
  co.b(-12, 6, 12, 21, 0, 4, M.plastic);
  for (let i = 0; i < 9; i++) co.p(-10 + i * 2.35, 8, -8.9 + i * 2.35, 20, 4, 4.4, M.steelDark);
  co.soft(-4.2, 9, 4.2, 17, 13, 26, 1.4, M.chrome);
  for (const s of [-1, 1]) co.c(s * 1.7, 14, 0.8, 0.7, 10.6, 13.2, M.plastic, 10);
  co.sub(0, 12.6, 0, 35.6, -0.95).p(-11, -3.8, 11, 3.4, 0, 0.8, M.glassBlack);
  co.sub(0, 13, 0, 36, -0.95).p(-3, -2, 3, 1.4, 0.3, 0.9, M.ledBlue);
  co.b(-11, -16, 11, 2, 36, 39, M.plasticGrey);
  for (let i = 0; i < 5; i++) co.p(-10, 2.4 + i * 1.3, 10, 3 + i * 1.3, 36, 36.4, M.plasticGrey);
  for (let i = 0; i < 6; i++) co.p(12.4, -12 + i * 2.4, 12.7, -10.8 + i * 2.4, 22, 32, M.groove);

  // ── basi chiare
  const c0 = X(120), c1 = X(360);
  k.p(c0 + 1, 3, X(420) - 1, front - 5, 0.5, 9, M.kitchen);
  k.b(c0 + 0.2, 0, c1, front - 2.2, 9, 70, M.kitchen);
  k.p(c0 + 0.4, front - 2.3, c1, front - 1.9, 9, 86, M.groove);
  door(120, 180, 9.4, 85.4); bar(X(150) - 8, 78);
  door(180, 240, 9.4, 80); bar(X(210), 72);
  k.p(X(180) + 0.4, front - 1.6, X(240) - 0.4, front - 0.6, 80.4, 85.6, M.glassBlack);
  for (let i = 0; i < 8; i++) k.disc(X(192) + i * 4.6, 83.2, front - 0.6, 0.6, 0.1, M.plasticGrey, 10);
  // forno in acciaio e vetro nero
  const o0 = X(240) + 0.3, o1 = X(300) - 0.3, om = (o0 + o1) / 2;
  k.b(o0, front - 2, o1, front, 9.4, 21, M.kitchen);
  k.b(o0, front - 2, o1, front + 0.6, 72, 85.4, M.steel);
  k.b(o0, front - 2, o1, front + 1.4, 21.6, 71.4, M.glassBlack);
  k.p(o0 + 8, front + 1.3, o1 - 8, front + 1.6, 29, 58, M.ovenGlass);
  for (let i = 0; i < 3; i++) k.p(o0 + 9, front + 1.55, o1 - 9, front + 1.7, 36 + i * 7, 36.3 + i * 7, M.steelDark);
  k.p(om - 11, front + 0.5, om + 11, front + 0.9, 75, 82.4, M.glassBlack);
  k.p(om - 4, front + 0.9, om + 4, front + 1, 78, 80.4, M.ledBlue);
  for (const s of [-1, 1]) { k.disc(om + s * hm * 0.36, 78.7, front + 0.5, 3, 0.5, M.satin, 28); k.disc(om + s * hm * 0.36, 78.7, front + 1, 2.2, 2.4, M.steel, 24); k.p(om + s * hm * 0.36 - 0.25, front + 3.3, om + s * hm * 0.36 + 0.25, front + 3.6, 78.7, 80.8, M.groove); }
  k.tube([[o0 + 5, 66.4, front + 1.2], [o0 + 7, 66.2, front + 4], [om, 64.6, front + 6], [o1 - 7, 66.2, front + 4], [o1 - 5, 66.4, front + 1.2]], 1.15, M.steel, true, 40, 10);
  // tre cassetti
  for (let i = 0; i < 3; i++) { door(300, 360, 9.4 + i * 25.4, 34.4 + i * 25.4); bar(X(330), 28 + i * 25.4, 18); }

  // ── top antracite con il lavello incassato
  const s0 = X(130), s1 = s0 + 46, z0 = 4, z1 = front - 5, by = 72;
  const top = (a, b, c, e) => k.b(a, b, c, e, H - 4, H, M.stoneTop);
  top(c0, 0, s0, front + 1.6); top(s1, 0, c1 + 0.3, front + 1.6); top(s0 - 0.5, 0, s1 + 0.5, z0); top(s0 - 0.5, z1, s1 + 0.5, front + 1.6);
  k.p(c0, 0, c1, 1, H, H + 2.6, M.steelDark);
  for (const [a, b, c, e] of [[s0 - 1.4, z0 - 1.4, s1 + 1.4, z0 + 1.6], [s0 - 1.4, z1 - 1.6, s1 + 1.4, z1 + 1.4], [s0 - 1.4, z0, s0 + 1.6, z1], [s1 - 1.6, z0, s1 + 1.4, z1]]) k.b(a, b, c, e, H - 0.4, H + 0.6, M.inox);
  k.p(s0, z0, s1, z1, by, by + 0.8, M.inox);
  for (const [a, b, c, e] of [[s0, z0, s1, z0 + 0.8], [s0, z1 - 0.8, s1, z1], [s0, z0, s0 + 0.8, z1], [s1 - 0.8, z0, s1, z1]]) k.p(a, b, c, e, by, H, M.inox);
  k.c(s1 - 13, (z0 + z1) / 2, 4, 4, by + 0.8, by + 1.2, M.satin, 28); k.c(s1 - 13, (z0 + z1) / 2, 2.6, 2.6, by + 1.2, by + 1.5, M.steelDark, 20);
  // rubinetto ad arco con l'asciugamano verde buttato sopra
  const tx = (s0 + s1) / 2 + 2;
  k.c(tx, 3.4, 2.4, 2, H, H + 5, M.chrome);
  k.tube([[tx, H + 4, 3.4], [tx, H + 24, 3.4], [tx, H + 32, 7], [tx, H + 32, 14], [tx, H + 24, 17.4], [tx, H + 20, 17.4]], 1.15, M.chrome, true, 40, 10);
  k.rod([tx, H + 3.4, 4], [tx + 6.4, H + 7, 5], 0.8, M.chrome);
  k.sheet((u, v) => {
    const a = (v - 0.5) * 2, s = Math.abs(a), b = u * 2 - 1;
    const y = H + 34 - Math.pow(s, 1.25) * 27 - Math.abs(b) * 5 - 1.5 * Math.sin(u * 14);
    return [tx + b * (6 + 5 * s) + 1.1 * Math.sin(v * 9), Math.max(H + 2, y), 10.4 + a * (4.4 + 4.2 * s) + 1.5 * Math.sin(u * 15 + a * 3) * s];
  }, 40, 40, 34, 60, M.towelGreen);
  bottle(k, M, s0 - 8, 9, H, 21, 3.4, 0x3aa23f, 0x5fc93a, 0.65);
  tinted(k.p(s0 - 11, 11.1, s0 - 5, 11.3, H + 3, H + 10, M.vivid), 0xeef0e4);
  tinted(k.soft(s1 - 9, 1.6, s1, 6.4, H + 0.6, H + 2.4, 0.6, M.vivid), 0xe6b63a); tinted(k.p(s1 - 9, 1.6, s1, 6.4, H + 2.4, H + 3.2, M.vivid), 0x2f6b3c);
  // tappetino scolapiatti, spazzole, friggitrice ad aria a due cestelli
  k.b(X(183), 3, X(238), front - 2, H, H + 0.7, M.mat);
  for (const x of [X(188), X(194)]) { tinted(k.rod([x, H + 1.7, 24], [x + 1, H + 2, 12], 0.9, M.vivid), 0x34363a); tinted(k.e(x + 1.2, H + 2.4, 9, 1.7, 1.6, 4, M.vivid, 12), 0xf0dcdc); }
  const af = k.sub(X(222), 17, 0, H + 0.7);
  af.soft(-14.5, -15, 14.5, 13, 0, 39, 4.5, M.plasticGrey);
  af.soft(-13, 9, 13, 16.6, 2, 17, 2.6, M.plastic); af.soft(-13, 9, 13, 16.6, 18, 33, 2.6, M.plastic);
  for (const y of [9.5, 25.5]) { af.rod([0, y - 4.6, 16], [0, y - 5.4, 21.4], 1.1, M.steel); af.rod([0, y + 4.6, 16], [0, y + 4, 21.4], 1.1, M.steel); af.rod([0, y - 6.2, 21.4], [0, y + 5.2, 21.4], 1.5, M.steel); }
  af.p(-11, 13, 11, 13.4, 34, 37.4, M.glassBlack);
  // piano a induzione: vetro nero, zone appena accennate
  const h0 = om - 32, h1 = om + 32;
  k.b(h0, 2.6, h1, front - 2.6, H, H + 0.7, M.hob);
  for (const [x, z, R] of [[-16, 0.3, 8], [-16, 0.72, 6.6], [15, 0.3, 6.6], [15, 0.72, 8]]) { const t = new THREE.RingGeometry(cm(R - 0.18), cm(R), 48); t.rotateX(-Math.PI / 2); k.add(t, M.hobLine, om + x, H + 0.76, 2.6 + z * (front - 5.2), false); }
  for (let i = 0; i < 6; i++) k.p(om - 9 + i * 3.4, front - 5.4, om - 7.6 + i * 3.4, front - 4.8, H + 0.7, H + 0.76, M.hobLine);
  // portatile aperto e una confezione di merendine
  const lp = k.sub(X(339), 22, -0.16, H);
  lp.b(-16, -11, 16, 11, 0, 1.6, M.satin); lp.p(-14, -8, 14, 2, 1.6, 1.8, M.plastic); lp.p(-5, 4, 5, 10, 1.6, 1.72, M.steelDark);
  const ls = lp.sub(0, -11, 0, 1.4, -0.3); ls.b(-16, -0.8, 16, 0, 0, 21, M.satin); ls.p(-15.2, 0, 15.2, 0.2, 1, 20.2, M.laptop);
  const pk = k.sub(X(317), 23, 0.3, H + 0.7);
  tinted(pk.b(-14, -5, 14, 5, 0, 6, M.vivid), 0xf3f0ec); tinted(pk.p(-14.1, 4.2, 4, 5.2, 0.8, 5, M.vivid), 0xc9202b); tinted(pk.p(-13, -4, 2, 3, 6, 6.1, M.vivid), 0xc9202b); tinted(pk.p(5, -3, 12, 3, 6, 6.12, M.vivid), 0x5a3220);

  // ── colonna alta a due ante (frigorifero)
  const k0 = X(360) + 0.6, k1 = X(420), HC = 216;
  k.b(k0, 0, k0 + 1.8, front, 0.5, HC, M.kitchen);
  k.b(k0 + 1.8, 0, k1, front - 2, 9, HC, M.kitchen);
  k.b(k0 + 2, front - 2, k1, front, 9.4, 92, M.kitchen); k.b(k0 + 2, front - 2, k1, front, 92.6, HC, M.kitchen);
  k.p(k0 + 2, front - 2.2, k1, front - 0.8, 91.8, 92.8, M.groove);
  bar((k0 + k1) / 2 + 9, 86); bar((k0 + k1) / 2 + 9, 98.6);

  // ── pensili e cappa (spariscono quando il muro dietro è abbassato)
  const h = hung(card, k, f), pd = 32;
  const cuts = [120, 178, 236, 322];
  for (let i = 0; i < 3; i++) {
    const a = X(cuts[i]), b = X(cuts[i + 1]);
    h.b(a + 0.2, 0, b - 0.2, pd - 2, 144, HC, M.kitchen);
    h.b(a + 0.2, pd - 2, b - 0.2, pd, 143, HC, M.kitchen);
    if (i) h.p(a - 0.2, pd - 2.4, a + 0.2, pd - 0.3, 143, HC, M.groove);
  }
  h.b(om - 30, 2, om + 30, pd - 3, 139, 143.6, M.plastic);
  h.sub(om, pd - 4, 0, 130.5, 0.32).b(-30, -0.6, 30, 0.6, 0, 13, M.glassBlack);
  for (let i = 0; i < 6; i++) h.p(om + 2 + i * 3, pd - 1.5, om + 2.9 + i * 3, pd - 1.1, 138.6, 139.4, M.ledBlue);
  h.p(om - 26, 8, om + 26, 14, 138.7, 139.1, M.hoodLight);
  const e0 = X(322), e1 = X(360) + 0.6;
  for (const y of [144, 178.5, HC - 1.8]) h.b(e0, 0, e1, pd, y, y + 1.8, M.kitchen);
  h.p(e0, 0, e1, 0.8, 144, HC, M.kitchen); h.b(e0, 0, e0 + 1.6, pd, 144, HC, M.kitchen);
  const em = (e0 + e1) / 2;
  tinted(h.soft(em - 14, 8, em + 13, 27, 145.8, 165, 2, M.vivid), 0xb8242b); tinted(h.p(em - 6, 27, em + 6, 27.2, 152, 158, M.vivid), 0xe9b52a);
  h.tube([[em - 9, 163, 18], [em, 171, 18], [em + 9, 163, 18]], 0.8, M.plastic);
  tinted(h.soft(em - 15, 9, em - 2, 21, 180.3, 203, 3, M.vivid), 0x232c55); tinted(h.soft(em + 0, 11, em + 14, 23, 180.3, 201, 3, M.vivid), 0xd2aa45);
}

// ───────────────────────── ingresso della funzione ─────────────────────────
// ───────────────────────── bagno: lavabo, doccia, lavatrice, pilastro ─────────────────────────
function lavabo(card, k, M, f) {
  // mobile grigio sospeso a due cassetti, piano bianco con catino ovale, specchio tondo con la luce attorno
  const a = k.W / 2, D = Math.max(k.D, 38);
  k.b(-a, 0, a, D - 2, 30, 82, M.bathGrey);
  for (const y of [30.5, 56.5]) k.b(-a + 0.3, D - 2, a - 0.3, D, y, y + 25, M.bathGrey);
  k.b(-a - 0.5, 0, a + 0.5, D + 1.5, 82, 86, M.ceramic);
  const oval = (u) => [Math.sin(u * Math.PI * 2) * 25, D / 2 + 2 + Math.cos(u * Math.PI * 2) * 13];
  const z = D / 2 + 2;
  k.loft(oval, [[86, 1, 1, z], [87, 1, 1, z], [87, 0.94, 0.9, z], [83, 0.86, 0.8, z], [79, 0.6, 0.55, z], [78.4, 0.02, 0.02, z]], M.sanit);
  k.c(0, z, 2, 2, 78.5, 79.2, M.chrome);
  k.c(0, 4.5, 2.2, 1.9, 86, 101, M.chrome);
  k.tube([[0, 99, 5], [0, 102, 11], [0, 99, 17]], 1.1, M.chrome);
  k.p(-0.6, 1.5, 0.6, 7, 101, 102.4, M.chrome);
  k.c(-36, 9, 3.2, 3, 86, 99, M.insert); k.c(-36, 9, 0.7, 0.7, 99, 103, M.chrome);
  k.c(37, 9, 3.4, 3.8, 86, 96, M.glassBlack);
  const h = hung(card, k, f);
  h.disc(0, 148, 0, 38, 2.4, M.satin, 56);
  h.disc(0, 148, 2.4, 37, 0.5, M.mirrorLed, 56);
  h.disc(0, 148, 2.9, 33.5, 0.3, M.mirror, 56);
}
function colonnaBagno(card, k, M, f) {
  // colonna sospesa grigio antracite, due ante a spinta (senza maniglie)
  const h = hung(card, k, f), a = k.W / 2, D = k.D;
  h.b(-a, 0, a, D - 2, 38, 188, M.bathAnthracite);
  h.b(-a + 0.3, D - 2, a - 0.3, D, 38.3, 112.6, M.bathAnthracite);
  h.b(-a + 0.3, D - 2, a - 0.3, D, 113.4, 187.7, M.bathAnthracite);
}
function doccia(card, k, M, f) {
  // cabina ad angolo: piatto bianco, profili cromati, due lati in vetro scorrevole
  const a = k.W / 2, D = k.D, H = 198;
  k.b(-a, 0, a, D, 0, 9, M.sanit);
  k.c(0, D / 2, 5.5, 5.5, 9, 9.6, M.chrome);
  const post = (x, z, w = 2.6) => k.b(x - w / 2, z - w / 2, x + w / 2, z + w / 2, 9, H, M.chrome);
  post(a - 1.4, D - 1.4, 3.4); post(-a + 1.4, D - 1.4); post(a - 1.4, 1.4);
  for (const y of [9, H - 3.4]) {
    k.b(-a, D - 3.2, a, D, y, y + 3.4, M.chrome);
    k.b(a - 3.2, 0, a, D, y, y + 3.4, M.chrome);
  }
  const pane = (x0, z0, x1, z1) => k.p(x0, z0, x1, z1, 12, H - 3, M.glass);
  pane(-a + 2, D - 1, 3, D - 0.5); pane(-3, D - 2.4, a - 3, D - 1.9);
  pane(a - 1, 2, a - 0.5, D / 2 + 3); pane(a - 2.4, D / 2 - 3, a - 1.9, D - 3);
  for (const x of [3, -3]) k.p(x - 0.7, D - 2.6, x + 0.7, D - 0.3, 12, H - 3, M.chrome);
  k.p(a - 2.6, D / 2 - 0.7, a - 0.3, D / 2 + 0.7, 12, H - 3, M.chrome);
  // asta, soffione, flessibile e miscelatore
  k.rod([4, 100, 5], [4, 188, 5], 1, M.chrome);
  k.rod([4, 188, 5], [4, 190, 26], 0.9, M.chrome); k.c(4, 27, 9, 7, 187, 189, M.chrome, 28);
  k.soft(-3, 2, 11, 7, 104, 109, 2, M.chrome);
  k.tube([[4, 104, 6], [10, 70, 9], [16, 48, 8], [19, 80, 7], [12, 142, 7]], 0.75, M.satin, true, 36);
  k.rod([12, 142, 6], [14, 160, 11], 1.3, M.chrome); k.disc(14, 161, 10, 4.5, 2, M.chrome);
  // cestello appeso con i flaconi
  const z = D - 8;
  for (const y of [126, 154]) {
    for (const dz of [-6, 0, 6]) k.rod([-a + 7, y, z - 8 + dz], [-a + 29, y, z - 8 + dz], 0.3, M.chrome, 6);
    k.tube([[-a + 7, y + 5, z - 14], [-a + 29, y + 5, z - 14], [-a + 29, y + 5, z - 2], [-a + 7, y + 5, z - 2], [-a + 7, y + 5, z - 14]], 0.35, M.chrome, false, 16, 6);
  }
  for (const x of [-a + 7, -a + 29]) k.rod([x, 126, z - 2], [x, H, z - 2], 0.35, M.chrome, 6);
  for (const [x, y, r, h, c] of [[12, 154, 3.4, 17, 0x34465c], [21, 154, 3.8, 15, 0xe2793a], [11, 126, 3, 18, 0xd23a7c], [18, 126, 3.2, 16, 0xc9b2cc], [25, 126, 2.6, 13, 0xece8e2]]) {
    tinted(k.c(-a + x, z - 8, r, r * 0.9, y + 0.4, y + h, M.vivid, 14), c);
    tinted(k.c(-a + x, z - 8, 1.1, 1.1, y + h, y + h + 3.5, M.vivid, 10), 0xf1f1f1);
  }
  // accappatoio bianco con i bordi rossi e neri, tappetino intrecciato e telo scuro sui profili
  // (le fasce colorate sono tratti della stessa superficie)
  const robe = (v0, v1, mat) => k.sheet((u, q) => {
    const v = v0 + (v1 - v0) * q;
    return [-a - 1 + 17 * u * (1 + 0.12 * v), H - 4 - (H - 66) * v, D + 4 + 2.6 * (0.4 + v) * Math.sin(u * Math.PI * 5) + 1.5 * Math.sin(v * 7)];
  }, 30, Math.max(2, Math.round((v1 - v0) * 18)), 24, (v1 - v0) * 130, mat);
  let v0 = 0;
  for (const [v1, mat] of [[0.77, M.terry], [0.79, M.stripeRed], [0.805, M.terry], [0.82, M.stripeDark], [0.835, M.terry], [0.855, M.stripeRed], [1, M.terry]]) { robe(v0, v1, mat); v0 = v1; }
  const over = (z0, w, front, back, mat, off) => k.sheet((u, v) => {
    const t = v * (front + back + 4), zz = z0 + w * u;
    const y = t < front ? H + 1 - front + t : t < front + 4 ? H + 1 + 0.6 * Math.sin(((t - front) / 4) * Math.PI) : H + 1 - (t - front - 4);
    return [a + (t < front ? 1.2 + off : t < front + 4 ? 1.2 + off - (t - front) * 1.2 : -4 - off) + 0.5 * Math.sin(u * 14 + v * 5), y, zz];
  }, 16, 30, w, front + back + 4, mat);
  over(D - 34, 26, 52, 18, M.woven, 0); over(D - 48, 13, 84, 10, M.towelDark, 0.6);
}
function lavatrice(k, M) {
  const a = Math.min(k.W, 60) / 2, D = Math.max(k.D, 50), H = 85;
  k.b(-a, 1, a, D, 1.5, H - 2.5, M.appliance);
  k.b(-a - 0.2, 0.6, a + 0.2, D + 0.6, H - 2.5, H, M.appliance);
  k.p(-a + 0.6, D, a - 0.6, D + 0.7, H - 14, H - 3.2, M.insert);
  k.p(-a + 2, D + 0.7, -a + 17, D + 1, H - 12.5, H - 4.5, M.appliance);
  k.disc(0, H - 8.6, D + 0.6, 3.6, 2.2, M.satin, 28);
  k.p(8, D + 0.7, 24, D + 1, H - 11.5, H - 5.5, M.glassBlack);
  const T = (r, t, m, z) => { const g = new THREE.TorusGeometry(cm(r), cm(t), 12, 48); k.add(g, m, 0, 41, z); };
  T(20.5, 3, M.chrome, D + 1); T(16.6, 1.8, M.plasticGrey, D + 2.2);
  k.e(0, 41, D - 0.5, 16, 16, 5.2, M.glassBlack, 28);
  k.soft(17.5, D + 1, 21, D + 5, 35, 47, 1.4, M.satin);
  k.p(12, D, 26, D + 0.5, 4, 13, M.insert);
  for (const x of [-a + 5, a - 5]) for (const z of [6, D - 5]) k.c(x, z, 2, 2, 0, 1.6, M.black, 10);
  // straccio e flacone appoggiati sopra
  k.sheet((u, v) => [-22 + 17 * u + 2 * Math.sin(v * 9), H + 0.5 + 2 * Math.abs(Math.sin(u * 5 + v * 4)), D - 24 + 15 * v + Math.sin(u * 8)], 14, 12, 17, 15, M.towelGrey);
  tinted(k.c(20, 14, 3.4, 2.8, H, H + 20, M.vivid, 16), 0xd9582a); tinted(k.c(20, 14, 1.4, 1.2, H + 20, H + 24, M.vivid, 10), 0xf0efe9);
}
function pilastro(card, k, M, f) {
  const h = hung(card, k, f);
  h.b(-k.W / 2, -1, k.W / 2, k.D, 0, 200, M.bathTile);
  h.b(-k.W / 2, -1, k.W / 2, k.D, 200, 259, M.wall);
}

// ───────────────────────── albero di Natale ─────────────────────────
function albero(card, k, M, room, f) {
  const [x0, z0, x1, z1] = f.rect;
  const r = cm(52);
  let cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  if (room) {
    const xs = room.poly.map((q) => q[0]), zs = room.poly.map((q) => q[1]);
    cx = Math.min(Math.max(cx, Math.min(...xs) + r + 4), Math.max(...xs) - r - 4);
    cz = Math.min(Math.max(cz, Math.min(...zs) + r + 4), Math.max(...zs) - r - 4);
  }
  k.g.position.set(cx, 0, cz);
  k.g.rotation.y = 0;
  const rnd = rng(5);
  const Rad = (y) => 3 + 49 * Math.pow(Math.max(0, 1 - (y - 34) / 170), 0.92);
  k.c(0, 0, 15, 18, 0, 24, M.pot, 28);
  k.c(0, 0, 2.6, 2.2, 20, 60, M.trunk);
  // sagoma scura interna: dà corpo ai rami
  k.c(0, 0, 27, 1, 40, 196, M.pineDark, 20);
  // rametto: gambo e aghi (triangoli sottili), lungo 1 lungo x
  const pos = [], nor = [];
  const tri = (a, b, c, n) => { pos.push(...a, ...b, ...c); nor.push(...n, ...n, ...n); };
  tri([0, 0, -0.02], [0, 0, 0.02], [1, 0, 0], [0, 1, 0]);
  for (let i = 0; i < 17; i++) {
    const t = 0.06 + (i / 17) * 0.92, L = 0.3 * (1 - 0.55 * t);
    for (const [dy, dz] of [[0.12, 1], [0.12, -1], [0.85, 0.45], [0.85, -0.45]]) {
      const e = [t + L * 0.62, dy * L * 0.7, dz * L * 0.8];
      tri([t - 0.017, 0, 0], [t + 0.017, 0, 0], e, [0.45, 0.8, dz * 0.35]);
    }
  }
  const bg = new THREE.BufferGeometry();
  bg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  bg.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  bg.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
  const br = [];
  for (let y = 36; y < 200; y += 5.6) {
    const R = Rad(y), n = Math.max(6, Math.round(R * 0.62)), off = rnd() * 6;
    for (let i = 0; i < n; i++) br.push({ y: y + (rnd() - 0.5) * 5, a: off + (i / n) * 6.283 + (rnd() - 0.5) * 0.25, R: R * (0.9 + rnd() * 0.2) });
  }
  const im = new THREE.InstancedMesh(bg, M.pine, br.length);
  const o = new THREE.Object3D(), col = new THREE.Color();
  o.rotation.order = 'YZX';
  br.forEach((b, i) => {
    const L = Math.min(34, b.R * 0.75 + 5), start = Math.max(0, b.R - L);
    o.position.set(cm(Math.cos(b.a) * start), cm(b.y + L * 0.1), cm(-Math.sin(b.a) * start));
    o.rotation.set((rnd() - 0.5) * 0.8, b.a, -0.24 + (b.y - 36) / 420 + (rnd() - 0.5) * 0.2);
    o.scale.setScalar(cm(L));
    o.updateMatrix();
    im.setMatrixAt(i, o.matrix);
    im.setColorAt(i, col.setHSL(0.37 + rnd() * 0.03, 0.34 + rnd() * 0.1, 0.15 + rnd() * 0.08));
  });
  im.castShadow = im.receiveShadow = true;
  k.g.add(im);
  // palline rosa, bianche, oro e argento
  const cols = [0xd9a0a4, 0xefece6, 0xc9a45c, 0xc4c8cc, 0xb8737c];
  for (let i = 0; i < 44; i++) {
    const y = 44 + rnd() * 138, a = i * 2.4, R = Rad(y) * 0.93, s = 2.7 + rnd() * 1.1;
    tinted(k.e(Math.cos(a) * R, y - 3, Math.sin(a) * R, s, s, s, M.bauble, 12), cols[i % cols.length]);
  }
  // stella d'argento
  const st = [];
  for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? 4 : 10; st.push([Math.cos(a) * q, 209 + Math.sin(a) * q]); }
  k.front(st, -1, 1, M.starSilver, 0.5);
  // lucine: cinque gruppi che tremolano
  const spots = [[], [], [], [], []];
  for (let i = 0; i < 120; i++) { const y = 40 + rnd() * 152, a = i * 2.39996, R = Rad(y) * (0.9 + rnd() * 0.08); spots[i % 5].push([Math.cos(a) * R, y, Math.sin(a) * R]); }
  const mt = new THREE.Matrix4();
  [0xffc46b, 0xffd58c, 0xff8a5c, 0x8fd0ff, 0xffc46b].forEach((c, i) => {
    const mat = std(0x111111, 0.4, 0, { emissive: new THREE.Color(c), emissiveIntensity: 1.2 });
    const m = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.72, 1), mat, spots[i].length);
    spots[i].forEach(([x, y, z], j) => m.setMatrixAt(j, mt.makeTranslation(cm(x), cm(y), cm(z))));
    k.g.add(m);
    card._twinkle.push({ mat, phase: i * 1.3 });
  });
  const pl = new THREE.PointLight(0xffb74d, 1, 110, 0);
  pl.position.set(0, cm(120), 0);
  k.g.add(pl);
  const tg = new THREE.Group(); // zona di tocco (invisibile)
  const hit = new THREE.Mesh(new THREE.CylinderGeometry(r, r, cm(210), 10), new THREE.MeshBasicMaterial({ visible: false }));
  hit.position.y = cm(105);
  tg.add(hit);
  k.g.add(tg);
  card._tree = { group: tg, pl };
}

// ───────────────────────── terrazzo ─────────────────────────
function lyra(k, M, sofa) {
  // salotto in alluminio bianco: fianchi ad anello, schienale a listelli, cuscini grigio chiaro
  const w = sofa ? 132 : 68, a = w / 2, D = 70, z0 = 4;
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? -a : a - 5, x1 = x0 + 5;
    k.b(x0, z0, x1, z0 + D, 0, 3, M.alu);
    k.b(x0, z0 + D - 4, x1, z0 + D, 3, 58, M.alu);
    k.b(x0, z0, x1, z0 + 4, 3, 58, M.alu);
    k.b(x0, z0, x1, z0 + D, 58, 61.5, M.alu);
  }
  for (const z of [z0 + 5, z0 + D - 8]) k.b(-a + 5, z, a - 5, z + 3, 26, 31, M.alu);
  k.b(-a + 5, z0 + 5, a - 5, z0 + D - 5, 29, 31, M.alu);
  k.b(-a + 5, z0, a - 5, z0 + 3, 62, 66, M.alu); k.b(-a + 5, z0, a - 5, z0 + 3, 31, 35, M.alu);
  const n = sofa ? 2 : 1, bars = sofa ? 5 : 3;
  for (let i = 0; i < bars; i++) { const x = -a + 5 + ((w - 14) * i) / (bars - 1); k.b(x, z0, x + 4, z0 + 3, 31, 64, M.alu); }
  const cw = (w - 11) / n;
  for (let i = 0; i < n; i++) {
    const x = -a + 5.5 + i * cw;
    k.soft(x + 0.3, z0 + 6, x + cw - 0.3, z0 + D - 2, 31, 43, 3, M.lyra);
    k.sub(x + cw / 2, z0 + 11, 0, 43, -0.2).soft(-cw / 2 + 0.6, -7, cw / 2 - 0.6, 7, -1, 36, 5.5, M.lyra);
  }
}
function tavolinoLyra(k, M) {
  const a = Math.min(k.W, 92) / 2, D = 50, z0 = Math.max(0, (k.D - D) / 2);
  for (const x of [-a, a - 5]) {
    k.b(x, z0, x + 5, z0 + D, 0, 3, M.alu); k.b(x, z0, x + 5, z0 + 4, 3, 36, M.alu); k.b(x, z0 + D - 4, x + 5, z0 + D, 3, 36, M.alu);
  }
  k.b(-a, z0, a, z0 + D, 35, 38.5, M.alu);
  k.b(-a + 1.5, z0 + 1.5, a - 1.5, z0 + D - 1.5, 38.5, 39.3, M.frosted);
}
function sediaPieghevole(k, M) {
  // sdraietta in textilene bianco, telaio grigio con le gambe a X
  k.sheet((u, v) => [(u - 0.5) * 45, 45 - 1.6 * Math.sin(v * Math.PI) - 1.2 * Math.sin(u * Math.PI), -20 + 42 * v], 8, 8, 45, 42, M.sling);
  k.sheet((u, v) => [(u - 0.5) * 45, 52 + 40 * v, -20 - 9 * v - 1.5 * Math.sin(u * Math.PI)], 8, 8, 45, 40, M.sling);
  for (const s of [-1, 1]) {
    const x = s * 23.4;
    k.rod([x, 1, 24], [x, 45, -18], 1.1, M.chairGrey); k.rod([x, 45, -18], [x, 94, -30], 1.1, M.chairGrey);
    k.rod([x - s * 2, 1, -24], [x - s * 2, 45, 22], 1.1, M.chairGrey);
    k.rod([x, 45, -20], [x, 45, 22], 1.1, M.chairGrey);
    k.soft(x - 1.7, -20, x + 1.7, 14, 63, 65.4, 1, M.chairGrey); k.rod([x, 45, 10], [x, 63, 10], 0.9, M.chairGrey);
  }
  for (const [y, z] of [[1, 24], [1, -24], [94, -30], [45, 22]]) k.rod([-23.4, y, z], [23.4, y, z], 1, M.chairGrey);
}
function tavoloTerrazzo(k, M) {
  // tavolo allungabile: quattro lastre in ceramica tortora, telaio marrone scuro
  const a = k.W / 2, D = k.D;
  for (let i = 0; i < 4; i++) k.b(-a + 0.6 + (i * (k.W - 1)) / 4, 0.8, -a + ((i + 1) * (k.W - 1)) / 4 + 0.2, D - 0.8, 73.4, 75.4, M.ceramicTop);
  k.b(-a, 0, a, D, 71.5, 73.6, M.brown);
  k.b(-a + 2, 2, a - 2, D - 2, 63, 71.5, M.brown);
  for (const x of [-a, a - 8]) for (const z of [0, D - 8]) k.b(x, z, x + 8, z + 8, 0, 72, M.brown);
  for (const x of [-a * 0.45, a * 0.42]) {
    sediaPieghevole(k.sub(x, -13, 0), M);
    sediaPieghevole(k.sub(x + 4, D + 13, Math.PI), M);
  }
}
function armadiettoNero(k, M) {
  const a = Math.min(k.W, 44) / 2, D = k.D;
  k.b(-a, 0, a, D, 6, 98, M.black); k.b(-a - 0.4, -0.2, a + 0.4, D + 0.6, 98, 99.6, M.black);
  k.b(-a + 1, D, a - 1, D + 0.9, 8, 96.5, M.black); k.p(-a + 0.6, D + 0.05, a - 0.6, D + 0.2, 7.4, 97, M.groove);
  k.c(a - 4, D + 1.4, 0.9, 0.9, 52, 56, M.satin, 10);
  for (const x of [-a + 1.5, a - 1.5]) for (const z of [2, D - 2]) k.p(x - 1.2, z - 1.2, x + 1.2, z + 1.2, 0, 6, M.black);
}
function condizionatore(k, M) {
  // unità esterna: guscio avorio con le nervature sul coperchio, griglia tonda e griglia laterale
  const a = 40, D = 30, H = 62;
  k.b(-a, 3, a, D + 3, 6, H, M.ivory); k.b(-a - 0.5, 2.5, a + 0.5, D + 3.5, H, H + 2, M.ivory);
  for (let i = 0; i < 5; i++) k.b(-a + 5, 6 + i * 5.4, a - 5, 8 + i * 5.4, H + 1.6, H + 2.8, M.ivory);
  k.disc(-9, 34, D + 3, 25, 0.5, M.groove, 40);
  for (let i = 1; i <= 7; i++) k.add(new THREE.TorusGeometry(cm(i * 3.5), cm(0.28), 5, 40), M.ivory, -9, 34, D + 4);
  for (let i = 0; i < 8; i++) { const t = (i / 8) * Math.PI; k.rod([-9 - Math.cos(t) * 25, 34 - Math.sin(t) * 25, D + 4.1], [-9 + Math.cos(t) * 25, 34 + Math.sin(t) * 25, D + 4.1], 0.3, M.ivory, 5); }
  k.disc(-9, 34, D + 3.6, 4.5, 1, M.ivory);
  for (let i = 0; i < 12; i++) k.p(20, D + 3, 37, D + 3.3, 14 + i * 3.6, 15.6 + i * 3.6, M.groove);
  for (const x of [-30, 26]) k.b(x, 4, x + 5, D + 2, 0, 6, M.black);
}
function fioriera(k, M) {
  // due vasche alte nere con il pannello bianco davanti, appoggiate in piedi al muro
  for (const [x, ry, h] of [[-24, 0.16, 92], [22, -0.1, 84]]) {
    const q = k.sub(x, 17, ry, 0, -0.07);
    q.b(-16, -13, -13.5, 13, 0, h, M.plastic); q.b(13.5, -13, 16, 13, 0, h, M.plastic);
    q.b(-16, -14, 16, -11.5, 0, h, M.plastic); q.b(-14, -12, 14, 12, 0, 6, M.plastic);
    q.b(-15.5, 13, 15.5, 15, 1, h - 6, M.alu);
    for (const s of [-1, 1]) q.b(s * 14.8 - 2, -13.5, s * 14.8 + 2, -9, h, h + 5, M.plastic);
  }
}
function cassapanca(k, M) {
  const a = k.W / 2, D = k.D;
  k.b(-a, 0, a, D, 2, 40, M.rattan); k.b(-a - 1, -0.3, a + 1, D + 1, 40, 45, M.plasticGrey);
  // ciabatta con le prese e lavapavimenti blu
  k.b(-a + 8, 3, -a + 46, 9, 45, 49, M.insert);
  const v = k.sub(a + 20, 22);
  v.soft(-12, -10, 12, 14, 0, 13, 3, M.plastic); v.soft(-7, -6, 7, 6, 13, 52, 4, M.plastic);
  v.c(0, 5, 5.5, 5.5, 24, 46, M.glassBlack, 20);
  v.c(0, 0, 2, 2, 52, 92, M.vacBlue, 16);
  v.tube([[0, 92, 0], [0, 100, -4], [0, 110, -3], [0, 113, 5], [0, 106, 9], [0, 98, 3]], 1.8, M.plastic, true, 26, 10);
}

const DETAILED = {
  letto: (c, k, M) => letto(k, M),
  comodino: (c, k, M, r, f) => comodino(k, M, c._geo.furniture.filter((o) => o.kind === 'comodino').some((o) => o.rect[0] < f.rect[0] - 40)),
  armadio: (c, k, M) => armadio(k, M),
  cassettiera_tv: (c, k, M, r) => cassettiera(k, M, r),
  libreria: (c, k, M) => librerie(k, M),
  panca: (c, k, M) => panca(k, M),
  scarpiera: (c, k, M, r, f) => scarpiera(c, k, M, f),
  porta_ingresso: (c, k, M, r, f) => portaIngresso(c, k, M, f),
  scrivania: (c, k, M, r, f) => scrivania(c, k, M, f),
  mobiletto: (c, k, M, r, f) => mobiletto(c, k, M, f, r),
  wc: (c, k, M, r, f) => wc(c, k, M, f),
  bidet: (c, k, M, r, f) => bidet(c, k, M, f),
  mobile_tv: (c, k, M, r, f) => mobileSospeso(c, k, M, r, f),
  clima: (c, k, M, r, f) => clima(c, k, M, f),
  divano_l: (c, k, M) => divano(k, M),
  tavolo: (c, k, M) => tavolo(k, M),
  cucina: (c, k, M, r, f) => cucina(c, k, M, f),
  lavabo: (c, k, M, r, f) => lavabo(c, k, M, f),
  colonna_bagno: (c, k, M, r, f) => colonnaBagno(c, k, M, f),
  doccia: (c, k, M, r, f) => doccia(c, k, M, f),
  lavatrice: (c, k, M) => lavatrice(k, M),
  pilastro: (c, k, M, r, f) => pilastro(c, k, M, f),
  albero: (c, k, M, r, f) => albero(c, k, M, r, f),
  divano_lyra: (c, k, M) => lyra(k, M, true),
  poltrona_lyra: (c, k, M) => lyra(k, M, false),
  tavolino_lyra: (c, k, M) => tavolinoLyra(k, M),
  tavolo_terrazzo: (c, k, M) => tavoloTerrazzo(k, M),
  armadietto_nero: (c, k, M) => armadiettoNero(k, M),
  condizionatore: (c, k, M) => condizionatore(k, M),
  fioriera: (c, k, M) => fioriera(k, M),
  cassapanca: (c, k, M) => cassapanca(k, M),
};
export function furniture(card, f, room) {
  const make = DETAILED[f.kind];
  if (!make) return new THREE.Group();
  const k = place(f, room, !['divano_l', 'tavolo', 'albero'].includes(f.kind));
  make(card, k, card._M, room, f);
  if (!k.world) return k.g;
  const g = new THREE.Group();
  g.add(k.g, ...k.world);
  return g;
}

