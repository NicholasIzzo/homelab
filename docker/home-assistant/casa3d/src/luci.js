// Lampadari veri (dalle foto) e tenda luminosa del terrazzo.
// Ogni lampada ha un solo diffusore: le lampadine dentro lo illuminano ciascuna dalla sua parte.
import * as THREE from 'three';
import { cm, rng, canvasTex, std } from './util.js';
import { Kit } from './kit.js';

const planar = (geo, R) => {
  // UV viste da sotto: la decorazione del vetro è un unico disegno
  const p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / (2 * R) + 0.5, p.getZ(i) / (2 * R) + 0.5);
  geo.userData.wuv = true;
  return geo;
};
// solido di rotazione da un profilo [raggio, altezza] in cm, dal basso verso l'alto
const lathe = (pts, R) => planar(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(Math.max(cm(r), 0.001), cm(y))), 48), cm(R));
const lens = (R, down, up, pow = 2) => {
  const pts = [];
  for (let i = 0; i <= 14; i++) { const a = (i / 14) * Math.PI / 2; pts.push([R * Math.pow(Math.sin(a), 2 / pow), -down * Math.pow(Math.cos(a), 2 / pow)]); }
  for (let i = 1; i <= 8; i++) { const a = (i / 8) * Math.PI / 2; pts.push([R * Math.pow(Math.cos(a), 2 / pow), up * Math.pow(Math.sin(a), 2 / pow)]); }
  return pts;
};
// vetro satinato con le onde trasparenti
const waves = () => canvasTex((g, n) => {
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, n, n);
  g.fillStyle = '#b9bcbd';
  for (let i = 0; i < 4; i++) {
    const x = n * (0.2 + i * 0.2);
    g.beginPath(); g.moveTo(x - 3, 0);
    g.bezierCurveTo(x + n * 0.05, n * 0.35, x - n * 0.03, n * 0.6, x - n * 0.035, n);
    g.lineTo(x + n * 0.045, n);
    g.bezierCurveTo(x + n * 0.05, n * 0.65, x + n * 0.07, n * 0.4, x + 3, 0);
    g.fill();
  }
});
// vetro quadrato con le grandi foglie incise
const leaves = () => canvasTex((g, n) => {
  g.fillStyle = '#eef6f1'; g.fillRect(0, 0, n, n);
  g.strokeStyle = '#93a79d'; g.lineWidth = 4;
  const leaf = (x, y, a, L, W) => {
    g.save(); g.translate(x, y); g.rotate(a);
    g.fillStyle = 'rgba(205,224,214,.85)';
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L * 0.5, -W, L, 0); g.quadraticCurveTo(L * 0.5, W, 0, 0); g.fill(); g.stroke();
    g.lineWidth = 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(L, 0);
    for (let i = 1; i < 8; i++) { const t = (i / 8) * L, h = W * 0.42 * Math.sin((i / 8) * Math.PI); g.moveTo(t, 0); g.lineTo(t + L * 0.07, -h); g.moveTo(t, 0); g.lineTo(t + L * 0.07, h); }
    g.stroke(); g.lineWidth = 4; g.restore();
  };
  leaf(n * 0.08, n * 0.9, -0.75, n * 1.05, n * 0.34);
  leaf(n * 0.95, n * 0.98, -2.2, n * 0.7, n * 0.24);
  leaf(n * 0.05, n * 0.1, 0.3, n * 0.72, n * 0.2);
});

// Costruisce la lampada attorno all'origine del gruppo; restituisce { y, R, geo, map } del diffusore
const STILI = {
  // plafoniera opalina con tre mollette
  cupola(k, M, Y) {
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.6, c = Math.cos(a), s = Math.sin(a);
      k.tube([[c * 19, Y + 3, s * 19], [c * 21.2, Y + 0.5, s * 21.2], [c * 19.6, Y - 2.6, s * 19.6], [c * 17.6, Y - 2.8, s * 17.6]], 0.45, M.chrome, true, 12, 6);
    }
    k.c(0, 0, 13, 13, Y + 3, Y + 5, M.white, 32);
    return { R: 20, geo: lathe(lens(20, 9, 3), 20), tint: 0xf3f4f1 };
  },
  // vetro bianco con le onde, bordo e due grandi mollette cromate
  onde(k, M, Y) {
    const ring = new THREE.TorusGeometry(cm(19.4), cm(0.35), 6, 56);
    ring.rotateX(Math.PI / 2);
    k.add(ring, M.chrome, 0, Y, 0);
    for (const s of [-1, 1]) {
      k.soft(s * 19 - 2.2, -3, s * 19 + 2.2, 3, Y - 1.6, Y + 1.6, 1, M.chrome);
      k.disc(s * 17.6, Y - 1.8, -0.8, 0.9, 1.6, M.chrome, 12);
    }
    k.c(0, 0, 13, 13, Y + 3, Y + 5, M.white, 32);
    return { R: 19.4, geo: lathe(lens(19.4, 5.5, 3), 19.4), map: waves(), tint: 0xffffff };
  },
  // lastra di vetro quadrata, curva, con foglie incise e quattro borchie
  foglia(k, M, Y) {
    const S = 19;
    const geo = new THREE.PlaneGeometry(cm(2 * S), cm(2 * S), 20, 20);
    geo.rotateX(Math.PI / 2);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) / cm(S), z = p.getZ(i) / cm(S); p.setY(i, cm(-7 + 4.2 * x * x + 4.2 * z * z)); }
    geo.computeVertexNormals();
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) k.c(x * 15, z * 15, 0.8, 0.8, Y - 2.4, Y + 1, M.black, 10);
    k.c(0, 0, 13, 13, Y + 2, Y + 4.5, M.white, 32);
    return { R: S, geo: planar(geo, cm(S)), map: leaves(), tint: 0xeaf3ee };
  },
  // grande globo schiacciato opalino
  globo(k, M, Y) {
    k.c(0, 0, 11, 11, Y + 6.4, Y + 8, M.white, 32);
    return { R: 24, geo: lathe(lens(24, 8, 7, 2.3), 24), tint: 0xf4f3ef };
  },
  // sospensione a disco bombato: rosone, cavo e la matassa di filo in più
  sospensione(k, M, Y) {
    k.c(0, 0, 5, 5, 256, 259.5, M.satin, 24);
    k.rod([0, 256, 0], [0, Y + 4, 0], 0.3, M.insert, 6);
    const pts = [];
    for (let i = 0; i <= 44; i++) { const a = (i / 44) * Math.PI * 6; pts.push([Math.cos(a) * (3.4 + 0.5 * Math.sin(i)), 248 + 4.5 * Math.sin(a), 1.2 * Math.sin(i * 0.7)]); }
    k.tube(pts, 0.28, M.insert, true, 90, 5);
    k.c(0, 0, 2.4, 2.4, Y + 4, Y + 6.5, M.satin, 20);
    return { R: 22, geo: lathe(lens(22, 5, 5, 3.4), 22), tint: 0xf6f5f1 };
  },
};

export function lampada(style, M, Y, n) {
  const k = new Kit();
  const d = (STILI[style] || STILI.cupola)(k, M, Y);
  const map = d.map || null;
  k.add(d.geo, std(d.tint, 0.28, 0, { side: THREE.DoubleSide, map }), 0, Y, 0);
  // luce del vetro: stesso guscio, colore per vertice (aggiornato da accendi)
  const g = d.geo.clone();
  g.userData.wuv = true;
  g.scale(1.008, 1.008, 1.008);
  const N = g.attributes.position.count;
  g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
  const glow = k.add(g, new THREE.MeshBasicMaterial({ vertexColors: true, map, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, side: THREE.DoubleSide }), 0, Y, 0, false);
  glow.receiveShadow = false;
  glow.visible = false;
  glow.userData.keep = true;
  // peso di ogni lampadina su ogni punto del vetro
  const R = cm(d.R), w = new Float32Array(N * n), p = g.attributes.position;
  for (let i = 0; i < N; i++) {
    let tot = 0;
    for (let b = 0; b < n; b++) {
      const a = (b / n) * Math.PI * 2 + 0.4, r = n > 1 ? R * 0.5 : 0;
      const q = Math.hypot(p.getX(i) - Math.cos(a) * r, p.getZ(i) - Math.sin(a) * r) / R;
      tot += w[i * n + b] = Math.exp(-q * q * 2.6);
    }
    for (let b = 0; b < n; b++) w[i * n + b] /= tot;
  }
  // stato: [{ color, k }] per lampadina (k = 0 spenta)
  const accendi = (st) => {
    const c = g.attributes.color;
    glow.visible = st.some((s) => s.k > 0);
    if (!glow.visible) return;
    for (let i = 0; i < N; i++) {
      let r = 0, gg = 0, bl = 0;
      for (let b = 0; b < n; b++) { const q = w[i * n + b] * st[b].k; r += st[b].color.r * q; gg += st[b].color.g * q; bl += st[b].color.b * q; }
      c.setXYZ(i, r, gg, bl);
    }
    c.needsUpdate = true;
  };
  return { group: k.g, glow, R: d.R, accendi };
}

// Tenda di luci "a ghiacciolo" lungo una linea: a, b = [x, z] in unità, y in cm
export function ghiaccioli(a, b, y, mat, cord) {
  const g = new THREE.Group();
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) / cm(1);
  const at = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const sag = (d) => y - 7 * Math.sin(((d % 95) / 95) * Math.PI);
  const r = rng(71), cords = [], leds = [];
  for (let d = 4; d < len; d += 9) {
    const drop = [16, 34, 24, 46][Math.round(d / 9) % 4] + r() * 5;
    const [x, z] = at(d / len), y0 = sag(d);
    cords.push([x, y0 - drop / 2, z, drop]);
    for (let q = 0; q <= drop; q += 8) leds.push([x + (r() - 0.5) * 0.6, y0 - q, z + (r() - 0.5) * 0.6]);
  }
  const m = new THREE.Matrix4();
  const cm1 = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 1, 0.16), cord, cords.length);
  cords.forEach(([x, yy, z, h], i) => cm1.setMatrixAt(i, m.makeScale(1, cm(h), 1).setPosition(x, cm(yy), z)));
  const lm = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.75, 0), mat, leds.length);
  leds.forEach(([x, yy, z], i) => lm.setMatrixAt(i, m.makeTranslation(x, cm(yy), z)));
  g.add(cm1, lm);
  const pts = [];
  for (let d = 0; d <= len; d += 12) { const [x, z] = at(d / len); pts.push(new THREE.Vector3(x, cm(sag(d)), z)); }
  const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 2, 0.22, 5);
  tube.userData.wuv = true;
  g.add(new THREE.Mesh(tube, cord));
  g.userData.keep = true;
  return g;
}
