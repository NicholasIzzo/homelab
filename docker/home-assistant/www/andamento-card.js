// andamento-card: la pagina "Andamento" della dashboard Stile Tablet, ultime 24 ore o 7 giorni.
// Un file solo, senza build né librerie. Legge lo storico che Home Assistant tiene già (recorder, 10 giorni):
// nessun sensore in più e nessuna scrittura in più sul NAS.
//
// type: custom:andamento-card
// title: Andamento
// back: /dashboard-tablet/casa                       # opzionale: pulsante per tornare
// lights: [{entity: light.x, name: Soggiorno}]
// robot: {vacuum: vacuum.x, area: sensor.x_total_cleaned_area, progress: sensor.x, end: sensor.robot_fine_pulizia}
// lines: [{entity: sensor.x, name: NAS, unit: '°C', decimals: 0, min: 30, max: 60, fill: false}]
// disks: [{entity: sensor.x_temperatura, status: sensor.x_stato, name: sda}]
const VERSION = '1.0.1';
const ORA = 3600e3, GIORNO = 24 * ORA;
const NS = 'http://www.w3.org/2000/svg';

const CSS = `
:host { display: block; container-type: inline-size; color: #eef1f3; --muto: rgba(235,240,245,0.62); --riga: rgba(255,255,255,0.10);
  --ambra: #ffb74d; --azzurro: #64b5f6; --neutro: #d8cdbf; -webkit-tap-highlight-color: transparent; }
* { box-sizing: border-box; }
.testa { display: flex; align-items: center; flex-wrap: wrap; gap: 12px 18px; margin: 0 0 18px; }
h1 { font-size: 28px; font-weight: 500; letter-spacing: -0.02em; margin: 0; }
button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; }
.scelta { display: flex; padding: 4px; border-radius: 999px; background: rgba(255,255,255,0.07); }
.scelta button { min-height: 40px; padding: 0 18px; border-radius: 999px; font-size: 15px; color: var(--muto); }
.scelta button[aria-pressed=true] { background: #f0e2cf; color: #1d1712; font-weight: 500; }
.torna { margin-left: auto; min-height: 48px; padding: 0 18px; border-radius: 999px; font-size: 15px; background: rgba(255,255,255,0.07); }
button:focus-visible, .area:focus-visible { outline: 2px solid #f0e2cf; outline-offset: 2px; }
.griglia { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 14px; transition: opacity .25s; }
.griglia.carica { opacity: .45; }
section { position: relative; grid-column: span 3; padding: 16px 18px 14px; border-radius: 18px; background: rgba(255,255,255,0.055);
  border: 1px solid rgba(255,255,255,0.09); min-width: 0; display: flex; flex-direction: column; }
.luci { grid-column: span 8; } .robot { grid-column: span 4; }
h2 { font-size: 15px; font-weight: 500; margin: 0; color: var(--muto); }
.val { font-size: 30px; font-weight: 500; letter-spacing: -0.02em; line-height: 1.15; margin: 2px 0 8px; }
.val small { font-size: 15px; font-weight: 400; color: var(--muto); letter-spacing: 0; }
.nota { font-size: 13px; color: var(--muto); margin-top: 8px; }
.nota b { color: #eef1f3; font-weight: 500; }
svg { display: block; width: 100%; overflow: visible; }
svg text, .assi { font-size: 12px; fill: var(--muto); color: var(--muto); font-variant-numeric: tabular-nums; }
.area { position: relative; flex: 1; min-height: 0; touch-action: pan-y; border-radius: 6px; }
.stanza { display: grid; grid-template-columns: 92px minmax(0, 1fr) 66px; align-items: center; height: 41px; font-size: 14px; }
.stanza .tot { text-align: right; font-variant-numeric: tabular-nums; }
.stanza .tot.zero { color: var(--muto); }
.pista { position: relative; height: 100%; }
.pista::before { content: ''; position: absolute; left: 0; right: 0; top: 50%; height: 1px; background: var(--riga); }
.pista i { position: absolute; top: 12px; bottom: 12px; min-width: 3px; border-radius: 4px; background: var(--ambra); }
.pista i.scelto { filter: brightness(1.25); }
.pista u { position: absolute; top: 0; bottom: 0; width: 1px; background: var(--riga); }
.assi { position: relative; height: 18px; margin: 2px 66px 0 92px; }
.assi span { position: absolute; transform: translateX(-50%); white-space: nowrap; }
.disco { display: grid; grid-template-columns: 74px minmax(0, 1fr) 46px; gap: 10px; align-items: center; flex: 1; min-height: 44px; font-size: 14px; }
.disco small { display: block; font-size: 12px; color: var(--muto); }
.disco small.guasto { color: #ff9a94; }
.disco .ora { text-align: right; font-size: 16px; font-weight: 500; }
.barra { height: 8px; border-radius: 4px; background: rgba(100,181,246,0.2); margin: 0 0 10px; overflow: hidden; }
.barra i { display: block; height: 100%; border-radius: 4px; background: var(--azzurro); }
.fumetto { position: absolute; z-index: 5; pointer-events: none; padding: 7px 11px; border-radius: 10px; font-size: 13px; line-height: 1.35; white-space: nowrap;
  background: #2c241d; border: 1px solid rgba(255,255,255,0.16); box-shadow: 0 6px 20px rgba(0,0,0,.45); color: var(--muto); }
.fumetto b { display: block; font-size: 15px; font-weight: 500; color: #eef1f3; }
.vuoto { grid-column: 1 / -1; color: var(--muto); font-size: 14px; padding: 12px 0; }
@container (max-width: 1100px) { section { grid-column: span 6; } .luci, .robot { grid-column: 1 / -1; } }
@container (max-width: 560px) { section { grid-column: 1 / -1; } h1 { font-size: 24px; } .torna { margin-left: 0; }
  .stanza { grid-template-columns: 78px minmax(0, 1fr) 58px; } .assi { margin: 2px 58px 0 78px; } }
`;

const el = (tag, cls, testo) => { const e = document.createElement(tag); if (cls) e.className = cls; if (testo != null) e.textContent = testo; return e; };
const svg = (tag, attr) => { const e = document.createElementNS(NS, tag); for (const k in attr) e.setAttribute(k, attr[k]); return e; };
const ore = (t) => new Date(t).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
const giorno = (t) => new Date(t).toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric' });
const durata = (ms) => { const m = Math.round(ms / 6e4); return m < 60 ? `${m} min` : m < 600 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}` : `${Math.round(m / 60)} h`; };
const num = (v, d = 0) => v.toLocaleString('it-IT', { minimumFractionDigits: d, maximumFractionDigits: d });
const mezzanotte = (t, giorni = 0) => { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + giorni); return +d; };

class AndamentoCard extends HTMLElement {
  setConfig(config) {
    this._c = { title: 'Andamento', lights: [], lines: [], disks: [], ...config };
    this._range = 1;
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    this._cornice();
  }

  set hass(h) {
    const prima = this._hass;
    this._hass = h;
    if (!prima) this._leggi();
    // tra una lettura e l'altra si aggiorna solo il riquadro del robot, che cambia mentre pulisce
    const r = this._c.robot;
    if (prima && this._dati && r && [r.vacuum, r.progress, r.end].some((e) => e && prima.states[e] !== h.states[e])) this._robot();
  }

  connectedCallback() {
    this._timer = setInterval(() => document.visibilityState === 'visible' && this._leggi(), 5 * 6e4);
    this._ro = new ResizeObserver(() => { const w = this.clientWidth; if (w && w !== this._w) { this._w = w; this._disegna(); } });
    this._ro.observe(this);
    if (this._dati && Date.now() - this._letto > 6e4) this._leggi();
  }

  disconnectedCallback() { clearInterval(this._timer); this._ro?.disconnect(); }
  getCardSize() { return 12; }

  _cornice() {
    const root = this.shadowRoot;
    root.textContent = '';
    root.append(Object.assign(el('style'), { textContent: CSS }));
    const testa = el('div', 'testa'), scelta = el('div', 'scelta');
    testa.append(el('h1', '', this._c.title), scelta);
    scelta.setAttribute('role', 'group');
    scelta.setAttribute('aria-label', 'Periodo');
    for (const [g, nome] of [[1, '24 ore'], [7, '7 giorni']]) {
      const b = el('button', '', nome);
      b.setAttribute('aria-pressed', g === this._range);
      b.addEventListener('click', () => {
        this._range = g;
        for (const x of scelta.children) x.setAttribute('aria-pressed', x === b);
        this._disegna();
      });
      scelta.append(b);
    }
    if (this._c.back) {
      const b = el('button', 'torna', 'Torna alla casa');
      b.addEventListener('click', () => {
        history.pushState(null, '', this._c.back);
        window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } }));
      });
      testa.append(b);
    }
    this._g = el('div', 'griglia carica');
    this._g.append(el('p', 'vuoto', 'Carico lo storico…'));
    root.append(testa, this._g);
  }

  async _leggi() {
    if (this._occupato || !this._hass) return;
    this._occupato = true;
    const c = this._c, ids = [...c.lights, ...c.lines, ...c.disks].map((x) => x.entity).concat(c.robot?.area || []);
    const da = mezzanotte(Date.now(), -7);
    try {
      const r = await this._hass.callWS({ type: 'history/history_during_period', start_time: new Date(da).toISOString(), entity_ids: ids,
        minimal_response: true, no_attributes: true, significant_changes_only: false });
      this._dati = {};
      for (const id of ids) this._dati[id] = (r[id] || []).map((x) => [(x.lc ?? x.lu) * 1000, x.s]);
      this._letto = Date.now();
      this._disegna();
    } catch (e) {
      if (!this._dati) this._g.replaceChildren(el('p', 'vuoto', `Lo storico non è arrivato: ${e?.message || 'errore sconosciuto'}. Riprovo tra 5 minuti.`));
    }
    this._occupato = false;
  }

  _disegna() {
    if (!this._dati) return;
    this._a = this._letto;
    this._da = this._a - this._range * GIORNO;
    this._g.classList.remove('carica');
    const c = this._c, pezzi = [];
    if (c.lights.length) pezzi.push(this._luci());
    if (c.robot) pezzi.push((this._rb = el('section', 'robot')));
    this._linee = c.lines.map((l) => [l, el('section')]);
    pezzi.push(...this._linee.map(([, s]) => s));
    if (c.disks.length) pezzi.push((this._dk = el('section')));
    this._g.replaceChildren(...pezzi);
    // i grafici si disegnano dopo, quando la larghezza vera è nota
    if (c.robot) this._robot();
    for (const [l, s] of this._linee) this._linea(l, s);
    if (c.disks.length) this._dischi();
  }

  // tacche dell'asse del tempo: ogni 6 ore, oppure le mezzanotti
  _tacche() {
    const t = [], passo = this._range === 1 ? 6 : 24;
    const d = new Date(mezzanotte(this._da));
    while (+d < this._a) {
      if (+d > this._da) t.push([+d, passo === 6 ? ore(+d) : giorno(+d)]);
      d.setHours(d.getHours() + passo);
    }
    return t;
  }

  // tratti [inizio, fine, valore] nella finestra; i valori mancanti lasciano un buco
  _tratti(id, da = this._da, a = this._a) {
    const s = this._dati[id] || [], out = [];
    s.forEach(([t, v], i) => {
      const x = Math.max(t, da), y = Math.min(s[i + 1]?.[0] ?? a, a);
      if (y > x && !['unavailable', 'unknown'].includes(v)) out.push([x, y, v]);
    });
    return out;
  }

  // media pesata nel tempo per intervallo (null = nessun dato)
  _medie(id, n) {
    const passo = (this._a - this._da) / n, som = new Array(n).fill(0), dur = new Array(n).fill(0);
    for (const [x, y, v] of this._tratti(id)) {
      const k = +v;
      if (!Number.isFinite(k)) continue;
      for (let i = Math.floor((x - this._da) / passo); i < n && this._da + i * passo < y; i++) {
        const d = Math.min(y, this._da + (i + 1) * passo) - Math.max(x, this._da + i * passo);
        if (d > 0) { som[i] += k * d; dur[i] += d; }
      }
    }
    return som.map((v, i) => (dur[i] ? v / dur[i] : null));
  }

  _estremi(id) {
    let min = Infinity, max = -Infinity;
    for (const [, , v] of this._tratti(id)) if (Number.isFinite(+v)) { min = Math.min(min, +v); max = Math.max(max, +v); }
    return max < min ? null : [min, max];
  }

  _fumetto(sez, x, y, forte, piano) {
    let f = sez.querySelector('.fumetto');
    if (!forte) return f?.remove();
    if (!f) sez.append((f = el('div', 'fumetto')));
    f.replaceChildren(el('b', '', forte), document.createTextNode(piano));
    const w = f.offsetWidth, h = f.offsetHeight;
    f.style.left = `${Math.max(6, Math.min(sez.clientWidth - w - 6, x - w / 2))}px`;
    f.style.top = `${y - h - 8 < 4 ? y + 18 : y - h - 8}px`;
  }

  _mirino(area, sez, muovi, via) {
    const m = (ev) => { const r = area.getBoundingClientRect(), s = sez.getBoundingClientRect(); muovi((ev.clientX - r.left) / r.width, r.left - s.left, r.top - s.top, r); };
    area.addEventListener('pointermove', m);
    area.addEventListener('pointerdown', m);
    area.addEventListener('pointerleave', () => { this._fumetto(sez); via?.(); });
  }

  // ── luci: una riga per stanza, un tratto per ogni accensione ──
  _luci() {
    const s = el('section', 'luci'), T = this._a - this._da, tacche = this._tacche();
    s.append(el('h2', '', 'Luci accese'));
    const righe = el('div', 'area');
    righe.style.marginTop = '8px';
    for (const l of this._c.lights) {
      const acc = [];
      for (const [x, y, v] of this._tratti(l.entity)) {
        if (v !== 'on') continue;
        const u = acc[acc.length - 1];
        if (u && x - u[1] < T / 700) u[1] = y; else acc.push([x, y]); // spegnimenti di un attimo: un tratto solo
      }
      const tot = acc.reduce((a, [x, y]) => a + y - x, 0);
      const r = el('div', 'stanza'), p = el('div', 'pista');
      for (const [t] of tacche) p.append(Object.assign(el('u'), { style: `left:${((t - this._da) / T) * 100}%` }));
      const segni = acc.map(([x, y]) => { const i = el('i'); i.style.cssText = `left:${((x - this._da) / T) * 100}%;width:${((y - x) / T) * 100}%`; p.append(i); return i; });
      r.append(el('span', '', l.name), p, el('span', tot ? 'tot' : 'tot zero', tot ? durata(tot) : 'mai'));
      p.setAttribute('role', 'img');
      p.setAttribute('aria-label', `${l.name}: accesa ${tot ? durata(tot) : 'mai'}`);
      this._mirino(p, s, (q, sx, sy, box) => {
        const t = this._da + q * T, tol = (16 / box.width) * T;
        let k = -1, m = tol;
        acc.forEach(([x, y], i) => { const d = t < x ? x - t : t > y ? t - y : 0; if (d < m) { m = d; k = i; } });
        segni.forEach((i, j) => i.classList.toggle('scelto', j === k));
        if (k < 0) return this._fumetto(s);
        const [x, y] = acc[k], quando = (z) => (this._range === 1 ? ore(z) : `${giorno(z)}, ${ore(z)}`);
        this._fumetto(s, sx + (((x + y) / 2 - this._da) / T) * box.width, sy, durata(y - x), `${x <= this._da ? 'da prima' : `dalle ${quando(x)}`} ${y >= this._a - 6e4 ? '· ancora accesa' : `alle ${quando(y)}`}`);
      }, () => segni.forEach((i) => i.classList.remove('scelto')));
      righe.append(r);
    }
    const assi = el('div', 'assi'), salta = this._range === 7 && this.clientWidth < 520 ? 2 : 1;
    tacche.forEach(([t, nome], i) => {
      const q = (t - this._da) / T;
      if (i % salta || q < 0.03 || q > 0.97) return;
      const x = el('span', '', nome);
      x.style.left = `${q * 100}%`;
      assi.append(x);
    });
    s.append(righe, assi);
    return s;
  }

  // ── robot: metri quadri al giorno, sempre 7 giorni ──
  _robot() {
    const c = this._c.robot, s = this._rb, st = this._hass.states;
    if (!s) return;
    s.replaceChildren(el('h2', '', 'Robot, metri quadri al giorno'));
    const serie = (this._dati[c.area] || []).filter(([, v]) => Number.isFinite(+v)).map(([t, v]) => [t, +v]);
    const al = (t) => { let v = null; for (const [T, k] of serie) { if (T > t) break; v = k; } return v; };
    const giorni = [];
    for (let i = 6; i >= 0; i--) {
      const x = mezzanotte(this._a, -i), y = Math.min(mezzanotte(this._a, 1 - i), this._a), a = al(x), b = al(y);
      giorni.push([x, b == null ? null : Math.max(0, b - (a ?? serie[0][1]))]);
    }
    const oggi = giorni[6][1] ?? 0, avanz = parseFloat(st[c.progress]?.state), pulisce = st[c.vacuum]?.state === 'cleaning';
    const v = el('div', 'val');
    if (pulisce && Number.isFinite(avanz)) {
      const fine = new Date(st[c.end]?.state);
      v.append(`${num(avanz)}%`, el('small', '', isNaN(fine) ? ' · sta pulendo' : ` · finisce verso le ${ore(fine)}`));
      const b = el('div', 'barra'), i = el('i');
      i.style.width = `${Math.min(100, avanz)}%`;
      b.append(i);
      s.append(v, b);
    } else {
      v.append(`${num(oggi)} m²`, el('small', '', ' oggi'));
      s.append(v);
    }
    const area = el('div', 'area');
    s.append(area);
    const W = area.clientWidth || 300, H = Math.max(120, Math.min(190, area.clientHeight || 150)), base = H - 20, top = 18;
    const max = Math.max(10, ...giorni.map(([, k]) => k || 0)), g = svg('svg', { height: H, viewBox: `0 0 ${W} ${H}`, role: 'img',
      'aria-label': giorni.map(([t, k]) => `${giorno(t)}: ${k == null ? 'nessun dato' : `${num(k)} m²`}`).join(', ') });
    const passo = W / 7, w = Math.min(24, passo * 0.6);
    g.append(svg('line', { x1: 0, x2: W, y1: base, y2: base, stroke: 'rgba(255,255,255,0.10)' }));
    giorni.forEach(([t, k], i) => {
      const cx = passo * (i + 0.5), h = k ? Math.max(3, (k / max) * (base - top)) : 0, r = Math.min(4, h);
      if (h) g.append(svg('path', { d: `M${cx - w / 2} ${base}V${base - h + r}q0 ${-r} ${r} ${-r}H${cx + w / 2 - r}q${r} 0 ${r} ${r}V${base}Z`, fill: 'var(--azzurro)' }));
      const n = svg('text', { x: cx, y: base - h - 6, 'text-anchor': 'middle' });
      n.textContent = k == null ? '–' : num(k);
      if (k) n.style.fill = '#eef1f3';
      const d = svg('text', { x: cx, y: H - 3, 'text-anchor': 'middle' });
      d.textContent = i === 6 ? 'oggi' : W < 330 ? new Date(t).toLocaleDateString('it-IT', { weekday: 'short' }) : giorno(t);
      g.append(n, d);
    });
    area.append(g);
    const tot = giorni.reduce((a, [, k]) => a + (k || 0), 0), nota = el('div', 'nota', 'In 7 giorni ');
    nota.append(el('b', '', `${num(tot)} m²`));
    s.append(nota);
  }

  // curva con mirino; scala [lo, hi] in unità della misura
  _curva(area, sez, id, { H, lo, hi, unit = '', dec = 0, fill, assi = true, colore = 'var(--neutro)' }) {
    const W = area.clientWidth || 240, n = Math.max(24, Math.min(this._range === 1 ? 96 : 84, Math.round(W / 4)));
    const m = this._medie(id, n), base = assi ? H - 18 : H - 4, top = 6, dx = assi ? 30 : 0, T = this._a - this._da;
    const X = (i) => dx + ((i + 0.5) / n) * (W - dx - 5), Y = (v) => base - ((v - lo) / (hi - lo)) * (base - top);
    const g = svg('svg', { height: H, viewBox: `0 0 ${W} ${H}`, 'aria-hidden': 'true' });
    if (assi) {
      for (const v of [lo, (lo + hi) / 2, hi]) {
        g.append(svg('line', { x1: dx, x2: W, y1: Y(v), y2: Y(v), stroke: 'rgba(255,255,255,0.08)' }));
        const t = svg('text', { x: dx - 7, y: Y(v) + 4, 'text-anchor': 'end' });
        t.textContent = num(v);
        g.append(t);
      }
      const tac = this._tacche(), ogni = Math.ceil((tac.length * 52) / (W - dx));
      tac.forEach(([t, nome], i) => {
        const x = dx + ((t - this._da) / T) * (W - dx - 5);
        if (i % ogni || x < dx + 16 || x > W - 16) return;
        const e = svg('text', { x, y: H - 2, 'text-anchor': 'middle' });
        e.textContent = nome;
        g.append(e);
      });
    }
    // un tratto per ogni serie continua: dove mancano i dati la curva si interrompe
    const tratti = [];
    m.forEach((v, i) => { if (v == null) return; if (i && m[i - 1] != null) tratti[tratti.length - 1].push(i); else tratti.push([i]); });
    for (const t of tratti) {
      const d = 'M' + t.map((i) => `${X(i).toFixed(1)} ${Y(m[i]).toFixed(1)}`).join('L');
      if (fill) g.append(svg('path', { d: `${d}V${base}H${X(t[0])}Z`, fill: colore, opacity: 0.1 }));
      g.append(svg('path', { d, fill: 'none', stroke: colore, 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
    }
    const ult = m.reduce((k, v, i) => (v == null ? k : i), -1);
    if (ult >= 0) g.append(svg('circle', { cx: X(ult), cy: Y(m[ult]), r: 4, fill: colore, stroke: '#241c16', 'stroke-width': 2 }));
    const riga = svg('line', { y1: top, y2: base, stroke: 'rgba(255,255,255,0.45)', visibility: 'hidden' });
    g.append(riga);
    area.append(g);
    this._mirino(area, sez, (q, sx, sy) => {
      const i = Math.max(0, Math.min(n - 1, Math.floor(((q * W - dx) / (W - dx - 5)) * n)));
      if (m[i] == null) { riga.setAttribute('visibility', 'hidden'); return this._fumetto(sez); }
      riga.setAttribute('x1', X(i)); riga.setAttribute('x2', X(i)); riga.setAttribute('visibility', 'visible');
      const t = this._da + ((i + 0.5) / n) * T;
      this._fumetto(sez, sx + X(i), sy + Y(m[i]), `${num(m[i], dec)}${unit}`, this._range === 1 ? ore(t) : `${giorno(t)}, ${ore(t)}`);
    }, () => riga.setAttribute('visibility', 'hidden'));
  }

  _linea(l, s) {
    const unit = l.unit === '%' ? '%' : l.unit ? ` ${l.unit}` : '', dec = l.decimals ?? 0, ora = parseFloat(this._hass.states[l.entity]?.state);
    s.append(el('h2', '', l.name), el('div', 'val', Number.isFinite(ora) ? `${num(ora, dec)}${unit}` : 'n.d.'));
    const e = this._estremi(l.entity), area = el('div', 'area');
    s.append(area);
    if (!e) return area.append(el('p', 'vuoto', 'Nessun dato in questo periodo'));
    // la scala indicata si allarga da sola se i valori escono
    const lo = Math.min(l.min ?? e[0], Math.floor(e[0] / 10) * 10), hi = Math.max(l.max ?? e[1], Math.ceil(e[1] / 10) * 10);
    this._curva(area, s, l.entity, { H: 158, lo, hi: hi > lo ? hi : lo + 10, unit, dec, fill: l.fill });
    const n = el('div', 'nota', 'Da ');
    n.append(el('b', '', `${num(e[0], dec)}${unit}`), ' a ', el('b', '', `${num(e[1], dec)}${unit}`));
    s.append(n);
  }

  // ── dischi: stessa scala per tutti, una riga ciascuno (le curve si sovrapporrebbero) ──
  _dischi() {
    const s = this._dk, D = this._c.disks, est = D.map((d) => this._estremi(d.entity)), ok = est.filter(Boolean);
    s.append(el('h2', '', 'Temperatura dei dischi'));
    const lo = Math.min(30, ...ok.map((e) => e[0])), hi = Math.max(45, ...ok.map((e) => e[1]));
    D.forEach((d, i) => {
      const r = el('div', 'disco'), stato = this._hass.states[d.status]?.state, sano = stato === 'OK', nome = el('div', '', d.name), area = el('div', 'area');
      const guasto = /^Guasto/.test(stato || '');
      nome.append(el('small', guasto ? 'guasto' : '', guasto ? '⚠ guasto' : sano ? 'a posto' : 'stato n.d.'));
      const ora = parseFloat(this._hass.states[d.entity]?.state);
      r.append(nome, area, el('div', 'ora', Number.isFinite(ora) ? `${num(ora)}°` : 'n.d.'));
      s.append(r);
      if (est[i]) this._curva(area, s, d.entity, { H: 40, lo, hi, unit: ' °C', assi: false });
    });
    if (ok.length) {
      const n = el('div', 'nota', 'Massimo ');
      const m = Math.max(...ok.map((e) => e[1])), chi = D.filter((d, i) => est[i]?.[1] === m).map((d) => d.name).join(', ');
      n.append(el('b', '', `${num(m)} °C`), ` (${chi})`);
      s.append(n);
    }
  }
}

if (!customElements.get('andamento-card')) {
  customElements.define('andamento-card', AndamentoCard);
  console.info(`%c andamento-card %c ${VERSION} `, 'background:#ffb74d;color:#000', 'background:#263238;color:#fff');
}
