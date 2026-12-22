// Funzioni di base della casa 3D: misure, texture generate, primitive, unione delle mesh.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export let MMU = 16.4; // mm per unità
export const setMMU = (v) => { MMU = v; };
export const cm = (v) => (v * 10) / MMU;

// ───────────────────────── texture procedurali ─────────────────────────
export function rng(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
export function canvasTex(draw, size = 512) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
export const woodTex = () =>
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
export const tileTex = (hue, sat, light, grout, kx = 4, ky = kx) =>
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
export function surface({ size = 256, height, tint, strength = 2, seed = 1 }) {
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
export const SURF = {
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
export function worldUV(g, ox = 0, oy = 0, oz = 0, sy = 1) {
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
export const ginghamTex = () =>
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
export const std = (color, roughness = 0.8, metalness = 0, extra = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });

let ROUND = true; // spigoli arrotondati sui mobili (quality: high)
export const setRound = (v) => { ROUND = v; };
export function box(x0, z0, x1, z1, y0, y1, mat, cast = true) {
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
export function cyl(cx, cz, rTop, rBot, y0, y1, mat, seg = 20) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, y1 - y0, seg), mat);
  m.position.set(cx, (y0 + y1) / 2, cz);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

// Unisce le mesh fisse con lo stesso materiale: centinaia di dettagli, poche chiamate di disegno.
// Restano fuori i gruppi con userData.keep (visibilità o tocco propri).
export function mergeStatic(roots, target) {
  const by = new Map();
  const walk = (o) => {
    if (o.userData.keep && !roots.includes(o)) return;
    if (o.isMesh && !o.isInstancedMesh && !Array.isArray(o.material) && o.material.visible !== false) {
      const key = `${o.material.uuid}|${o.castShadow}`;
      if (!by.has(key)) by.set(key, []);
      by.get(key).push(o);
    }
    for (const c of o.children) walk(c);
  };
  for (const r of roots) { r.updateMatrixWorld(true); walk(r); }
  for (const list of by.values()) {
    const vc = list[0].material.vertexColors;
    const geos = list.map((m) => {
      const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
      for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', ...(vc ? ['color'] : [])].includes(k)) g.deleteAttribute(k);
      g.morphAttributes = {};
      g.clearGroups();
      return g.applyMatrix4(m.matrixWorld);
    });
    const g = mergeGeometries(geos, false);
    if (!g) continue; // attributi diversi: lascio le mesh separate
    g.userData.wuv = true;
    const m = new THREE.Mesh(g, list[0].material);
    m.castShadow = list[0].castShadow;
    m.receiveShadow = true;
    for (const o of list) { o.removeFromParent(); o.geometry.dispose(); }
    for (const x of geos) x.dispose();
    target.add(m);
  }
}
