// Pioggia e neve intorno alla casa (sul terrazzo e fuori dai muri, mai dentro le stanze).
//
// Si disegna su un canvas 2D sopra la scena: il 3D non va ricalcolato a ogni goccia, quindi resta
// leggero anche sui tablet. Le gocce hanno però una posizione vera nella scena: seguono la telecamera
// e spariscono dietro ai muri.

import { cm } from './util.js';

// condizione meteo di Home Assistant -> quanta pioggia, quanta neve, quanto sole passa, testo
export const METEO = {
  rainy: { pioggia: 0.6, sole: 0.6, testo: 'piove' },
  pouring: { pioggia: 1, sole: 0.45, testo: 'piove forte' },
  'lightning-rainy': { pioggia: 0.9, sole: 0.45, testo: 'temporale' },
  lightning: { sole: 0.6, testo: 'temporale' },
  hail: { pioggia: 0.7, sole: 0.5, testo: 'grandina' },
  snowy: { neve: 1, sole: 0.75, testo: 'nevica' },
  'snowy-rainy': { pioggia: 0.35, neve: 0.6, sole: 0.6, testo: 'nevischio' },
  fog: { sole: 0.65, testo: 'nebbia' },
  cloudy: { sole: 0.82 },
};

const PASSO = 8; // maglia della griglia "qui c'è la casa", in unità

export class Meteo {
  constructor(canvas, { bounds, stanze, terrazzo, dentro, centro, raggio }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.centro = centro;
    this.raggio = raggio;
    this.pioggia = 0;
    this.neve = 0;
    this.fermo = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const [bx, bz, bw, bh] = bounds, M = cm(170);
    this.gx = bx - M; this.gz = bz - M;
    this.nx = Math.ceil((bw + 2 * M) / PASSO); this.nz = Math.ceil((bh + 2 * M) / PASSO);
    this.casa = new Uint8Array(this.nx * this.nz);
    for (let j = 0; j < this.nz; j++) for (let i = 0; i < this.nx; i++) {
      const x = this.gx + (i + 0.5) * PASSO, z = this.gz + (j + 0.5) * PASSO;
      if (stanze.some((p) => dentro(x, z, p))) this.casa[j * this.nx + i] = 1;
    }
    // gocce sparse a caso; più rade allontanandosi dalla casa
    this.gocce = [];
    for (let n = 0; this.gocce.length < 620 && n < 6000; n++) {
      const x = this.gx + Math.random() * this.nx * PASSO, z = this.gz + Math.random() * this.nz * PASSO;
      if (this._casa(x, z) || this._casa(x + 6, z) || this._casa(x - 6, z)) continue;
      const via = Math.max(bx - x, x - bx - bw, bz - z, z - bz - bh, 0) / M;
      if (Math.random() < via * 0.8) continue;
      this.gocce.push({ x, z, via, fase: Math.random(), v: 0.8 + Math.random() * 0.4, r: Math.random(), terra: dentro(x, z, terrazzo), min: -1e9 });
    }
    // sul terrazzo più fitte: è lì che si vede piovere
    const tx = terrazzo.map((p) => p[0]), tz = terrazzo.map((p) => p[1]), a = Math.min(...tx), b = Math.min(...tz);
    for (let n = 0; n < 260; n++) {
      const x = a + 4 + Math.random() * (Math.max(...tx) - a - 8), z = b + 4 + Math.random() * (Math.max(...tz) - b - 8);
      this.gocce.push({ x, z, via: 0, fase: Math.random(), v: 0.8 + Math.random() * 0.4, r: Math.random(), terra: true, min: -1e9 });
    }
    for (let n = this.gocce.length - 1; n > 0; n--) { // mescolate: con pioggia leggera restano ben distribuite
      const k = Math.floor(Math.random() * (n + 1));
      [this.gocce[n], this.gocce[k]] = [this.gocce[k], this.gocce[n]];
    }
  }

  _casa(x, z) {
    const i = Math.floor((x - this.gx) / PASSO), j = Math.floor((z - this.gz) / PASSO);
    return i >= 0 && j >= 0 && i < this.nx && j < this.nz && this.casa[j * this.nx + i] === 1;
  }

  // sotto quale altezza ogni goccia è coperta dai muri, guardando dalla telecamera
  _copertura(cam) {
    const { x: cx, y: cy, z: cz } = cam.position;
    const dx = cx - this.centro.x, dz = cz - this.centro.z, dl = Math.hypot(dx, dz) || 1;
    const max = Math.hypot(this.nx, this.nz) * PASSO;
    for (const g of this.gocce) {
      g.min = -1e9;
      const vx = cx - g.x, vz = cz - g.z, l = Math.hypot(vx, vz) || 1;
      for (let s = PASSO; s < Math.min(l, max); s += PASSO) {
        const t = s / l, x = g.x + vx * t, z = g.z + vz * t;
        if (!this._casa(x, z)) continue;
        // stessi muri "a spaccato" della scena: interi sul fondo, bassi davanti
        const k = ((x - this.centro.x) * dx + (z - this.centro.z) * dz) / dl / this.raggio;
        const q = Math.min(1, Math.max(0, (k + 0.42) / 0.37)), H = cm(260 - 185 * q * q * (3 - 2 * q));
        g.min = (H - t * cy) / (1 - t);
        break;
      }
    }
  }

  // true se c'è qualcosa da disegnare
  get attivo() { return !this.fermo && (this.pioggia > 0.01 || this.neve > 0.01); }

  disegna(now, cam, w, h) {
    const c = this.ctx, cv = this.canvas;
    if (!this.attivo) {
      if (this.pieno) { c.clearRect(0, 0, cv.width, cv.height); this.pieno = false; }
      return;
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5), W = Math.round(w * dpr), H = Math.round(h * dpr);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    c.clearRect(0, 0, W, H);
    this.pieno = true;
    // matrice telecamera: lungo la verticale la proiezione è lineare, basta un vettore per goccia
    const m = cam.projectionMatrix.clone().multiply(cam.matrixWorldInverse).elements;
    const firma = `${m[0].toFixed(4)},${m[5].toFixed(4)},${m[12].toFixed(1)},${m[13].toFixed(1)},${m[8].toFixed(4)}`;
    if (firma !== this.firma) { this.firma = firma; this._copertura(cam); }
    const P = (x, y, z) => {
      const q = m[3] * x + m[7] * y + m[11] * z + m[15];
      return q <= 0 ? null : [((m[0] * x + m[4] * y + m[8] * z + m[12]) / q * 0.5 + 0.5) * W, (0.5 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / q * 0.5) * H, cam.projectionMatrix.elements[5] / q * H / 2];
    };
    const T = now / 1000, ALT = cm(400);
    c.lineCap = 'round';
    if (this.pioggia > 0.01) {
      const linee = [new Path2D(), new Path2D(), new Path2D()], cerchi = [new Path2D(), new Path2D()];
      const n = Math.round(this.gocce.length * Math.min(1, 0.25 + 0.75 * this.pioggia)), VEL = cm(780), OBL = 0.05;
      let px = 1;
      for (let i = 0; i < n; i++) {
        const g = this.gocce[i], giro = ALT * 1.16, y = ALT - ((g.fase * giro + T * VEL * g.v) % giro);
        if (y < 0) { // appena caduta sul terrazzo: cerchietto che si allarga
          if (!g.terra || g.min > 0) continue;
          const a = P(g.x, 0, g.z), k = -y / (ALT * 0.16);
          if (a) { const r = cm(2 + 9 * k) * a[2]; cerchi[k < 0.5 ? 0 : 1].moveTo(a[0] + r, a[1]); cerchi[k < 0.5 ? 0 : 1].ellipse(a[0], a[1], r, r * 0.62, 0, 0, 7); }
          continue;
        }
        if (y < g.min) continue;
        const y1 = y + cm(24 + 20 * g.r), a = P(g.x + y * OBL, y, g.z), b = P(g.x + y1 * OBL, y1, g.z);
        if (!a || !b) continue;
        px = a[2];
        const tenue = g.via > 0.35 || y > ALT * 0.8 || (!g.terra && y < cm(45));
        const l = linee[tenue ? 0 : g.r < 0.55 ? 1 : 2];
        l.moveTo(a[0], a[1]); l.lineTo(b[0], b[1]);
      }
      c.lineWidth = Math.min(2.2, Math.max(1, cm(1.3) * px)) * Math.min(dpr, 1.3);
      [0.14, 0.3, 0.48].forEach((o, i) => { c.strokeStyle = `rgba(190,212,235,${o * Math.min(1, this.pioggia * 2)})`; c.stroke(linee[i]); });
      c.lineWidth = dpr;
      [0.5, 0.2].forEach((o, i) => { c.strokeStyle = `rgba(200,220,240,${o * Math.min(1, this.pioggia * 2)})`; c.stroke(cerchi[i]); });
    }
    if (this.neve > 0.01) {
      const punti = [new Path2D(), new Path2D()], n = Math.round(this.gocce.length * this.neve * 0.9), VEL = cm(75);
      for (let i = this.gocce.length - n; i < this.gocce.length; i++) {
        const g = this.gocce[i], y = ALT - ((g.fase * ALT + T * VEL * g.v) % ALT);
        if (y < g.min) continue;
        const a = P(g.x + Math.sin(T * 0.9 + g.fase * 40) * cm(9), y, g.z + Math.cos(T * 0.7 + g.r * 40) * cm(9));
        if (!a) continue;
        const r = Math.min(4.5, Math.max(0.9, cm(1.5 + 1.6 * g.r) * a[2] * 0.75)) * Math.min(dpr, 1.3);
        const p = punti[g.via > 0.35 || y > ALT * 0.85 || (!g.terra && y < cm(45)) ? 0 : 1];
        p.moveTo(a[0] + r, a[1]); p.arc(a[0], a[1], r, 0, 7);
      }
      [0.32, 0.8].forEach((o, i) => { c.fillStyle = `rgba(240,245,252,${o * Math.min(1, this.neve * 1.5)})`; c.fill(punti[i]); });
    }
  }
}
