#!/usr/bin/env python3
"""Genera la piantina interattiva di casa per la dashboard Stile Tablet.

Fonte: mappa del robot Dreame "Cristofferson" (camera.cristofferson_map, letta il 2026-12-21):
  - stanze: contorni tracciati sull'immagine della mappa (px), bounding box confermati dalle
    coordinate in mm dell'attributo `rooms`
  - mobili: attributo `furnitures` (mm, riquadri allineati agli assi)

Produce:
  - www/piantina.svg                         -> /config/www/piantina.svg  (servito come /local/piantina.svg)
  - blocco "piantina" in dashboards/stile-tablet.yaml, tra i marcatori >>> / <<<
    (una picture-elements con un'area cliccabile per stanza + etichetta)

Uso:  python tools/piantina.py      (poi ./deploy-dashboard.sh)
"""
import hashlib
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
SVG_OUT = HERE / "www" / "piantina.svg"
DASH = HERE / "dashboards" / "stile-tablet.yaml"
BEGIN = "      # >>> piantina (generato da tools/piantina.py: non modificare a mano)\n"
END = "      # <<< piantina\n"

# ── conversioni ───────────────────────────────────────────────────────────────
# mm Dreame -> px dell'immagine mappa (scala misurata: ~16.9 mm/px in x, ~16.4 mm/px in y)
def mm2px(x, y):
    return (x + 1150) / 16.9 + 411, 42 + (11150 - y) / 16.4

# px mappa -> coordinate della piantina, ruotata di 90° in senso orario per stare in orizzontale:
# in alto bagno + camera, in basso ingresso + soggiorno.
def view(px, py):
    return 815 - py, px - 185

MM_PER_UNIT = 16.4  # lungo l'asse orizzontale della piantina

# ── stanze (poligoni in px della mappa) ───────────────────────────────────────
ROOMS = {
    "camera": dict(
        name="Camera", icon="mdi:bed-king", entity="light.camera_da_letto_camera_da_letto",
        label=(355, 395),
        poly=[(222, 268), (300, 268), (300, 45), (398, 45), (398, 260), (403, 260), (403, 598),
              (330, 598), (330, 565), (192, 565), (192, 330), (222, 330)]),
    "soggiorno": dict(
        name="Soggiorno", icon="mdi:sofa", entity="light.soggiorno_soggiorno",
        label=(515, 295),
        poly=[(411, 158), (540, 158), (585, 205), (585, 295), (605, 295), (605, 355), (585, 355),
              (585, 668), (411, 668)]),
    "corridoio": dict(
        name="Corridoio", icon="mdi:shoe-print", entity="light.corridoio_corridoio",
        label=(366, 705),
        poly=[(330, 602), (403, 602), (403, 815), (330, 815)]),
    "bagno": dict(
        name="Bagno", icon="mdi:shower", entity="light.bagno_bagno",
        label=(262, 700),
        poly=[(192, 612), (282, 612), (282, 628), (326, 628), (326, 790), (192, 790)]),
    "ingresso": dict(
        name="Ingresso", icon="mdi:door", entity="light.ingresso_ingresso",
        label=(515, 735),
        poly=[(411, 672), (585, 672), (585, 695), (623, 695), (623, 788), (595, 788), (595, 815),
              (411, 815)]),
}

# ── mobili (mm, dall'attributo `furnitures`) ──────────────────────────────────
FURNITURE = [
    ("letto", -4825, 3975, 2000, 1700),
    ("comodino", -4775, 3375, 400, 500),
    ("comodino", -4825, 5725, 400, 500),
    ("wc", -3425, 1175, 600, 400),
    ("divano_l", -1375, 2225, 2300, 1700),
    ("tavolo", -525, 4525, 1200, 800),
    ("scarpiera", -1200, -1725, 250, 1200),
    ("wc", -3625, -925, 300, 500),
    ("wc", -4275, -1200, 400, 550),
]

WALL = "rgba(255,255,255,0.55)"
FLOOR = "rgba(255,255,255,0.05)"
FURN_FILL = "rgba(255,255,255,0.10)"
FURN_LINE = "rgba(255,255,255,0.38)"


def vpoly(poly):
    return [view(*p) for p in poly]


def mm_rect(x0, y0, w, h):
    (ax, ay), (bx, by) = view(*mm2px(x0, y0)), view(*mm2px(x0 + w, y0 + h))
    return min(ax, bx), min(ay, by), max(ax, bx), max(ay, by)


def f(v):
    return f"{v:.1f}"


def rect(x0, y0, x1, y1, rx=3, fill=FURN_FILL, stroke=FURN_LINE, sw=1.2):
    return (f'<rect x="{f(x0)}" y="{f(y0)}" width="{f(x1 - x0)}" height="{f(y1 - y0)}" rx="{rx}" '
            f'fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')


def draw(kind, x0, y0, x1, y1):
    w, h = x1 - x0, y1 - y0
    out = []
    if kind == "letto":  # testiera contro il muro in alto (lato comodini)
        out.append(rect(x0, y0, x1, y1, rx=5))
        ph, gap = h * 0.17, w * 0.06
        pw = (w - 3 * gap) / 2
        for i in range(2):
            px = x0 + gap + i * (pw + gap)
            out.append(rect(px, y0 + 5, px + pw, y0 + 5 + ph, rx=4))
        out.append(f'<line x1="{f(x0)}" y1="{f(y0 + h * 0.36)}" x2="{f(x1)}" y2="{f(y0 + h * 0.36)}" '
                   f'stroke="{FURN_LINE}" stroke-width="1.2"/>')
    elif kind == "comodino":
        out.append(rect(x0, y0, x1, y1))
        out.append(f'<circle cx="{f((x0 + x1) / 2)}" cy="{f((y0 + y1) / 2)}" r="{f(min(w, h) * 0.25)}" '
                   f'fill="none" stroke="{FURN_LINE}" stroke-width="1.2"/>')
    elif kind == "divano_l":  # seduta lunga contro il lato destro, penisola lungo il lato in alto
        x0 = max(x0, view(0, 668)[0] + 2)
        y0 = max(y0, view(413, 0)[1])
        d, b = 34, 9
        pts = [(x0, y0), (x1, y0), (x1, y1), (x1 - d, y1), (x1 - d, y0 + d), (x0, y0 + d)]
        back = [(x0, y0), (x1, y0), (x1, y1), (x1 - b, y1), (x1 - b, y0 + b), (x0, y0 + b)]
        P = lambda ps: " ".join(f"{f(a)},{f(c)}" for a, c in ps)
        out.append(f'<polygon points="{P(pts)}" fill="{FURN_FILL}" stroke="{FURN_LINE}" stroke-width="1.2" '
                   f'stroke-linejoin="round"/>')
        out.append(f'<polygon points="{P(back)}" fill="rgba(255,255,255,0.10)" stroke="none"/>')
        for i in (1, 2):
            yy = y0 + d + (y1 - y0 - d) * i / 3
            out.append(f'<line x1="{f(x1 - d)}" y1="{f(yy)}" x2="{f(x1 - b)}" y2="{f(yy)}" '
                       f'stroke="{FURN_LINE}" stroke-width="1"/>')
        out.append(f'<line x1="{f(x1 - d)}" y1="{f(y0 + d)}" x2="{f(x1 - d)}" y2="{f(y0 + b)}" '
                   f'stroke="{FURN_LINE}" stroke-width="1"/>')
    elif kind == "tavolo":  # sedie sui due lati lunghi
        out.append(rect(x0, y0, x1, y1, rx=4))
        cw, cd = h * 0.2, 9
        for i in range(3):
            cy = y0 + h * (i + 0.5) / 3
            out.append(rect(x0 - cd - 3, cy - cw / 2, x0 - 3, cy + cw / 2, rx=3))
            out.append(rect(x1 + 3, cy - cw / 2, x1 + 3 + cd, cy + cw / 2, rx=3))
    elif kind == "scarpiera":
        out.append(rect(x0, y0, x1, y1, rx=2))
        for i in (1, 2):
            xx = x0 + w * i / 3
            out.append(f'<line x1="{f(xx)}" y1="{f(y0)}" x2="{f(xx)}" y2="{f(y1)}" '
                       f'stroke="{FURN_LINE}" stroke-width="1"/>')
    elif kind == "wc":
        out.append(rect(x0, y0, x1, y1, rx=4))
        out.append(f'<ellipse cx="{f((x0 + x1) / 2)}" cy="{f((y0 + y1) / 2)}" rx="{f(w * 0.3)}" '
                   f'ry="{f(h * 0.3)}" fill="none" stroke="{FURN_LINE}" stroke-width="1"/>')
    return "\n    ".join(out)


def main():
    rooms = {k: {**r, "vpoly": vpoly(r["poly"]), "vlabel": view(*r["label"])} for k, r in ROOMS.items()}
    xs = [x for r in rooms.values() for x, _ in r["vpoly"]]
    ys = [y for r in rooms.values() for _, y in r["vpoly"]]
    pad = 10
    vx, vy = min(xs) - pad, min(ys) - pad
    vw, vh = max(xs) - min(xs) + 2 * pad, max(ys) - min(ys) + 2 * pad

    # ── SVG ──
    parts = []
    for r in rooms.values():
        pts = " ".join(f"{f(x)},{f(y)}" for x, y in r["vpoly"])
        parts.append(f'<polygon points="{pts}" fill="{FLOOR}" stroke="{WALL}" stroke-width="2.5" '
                     f'stroke-linejoin="round"/>')
    for kind, *mm in FURNITURE:
        parts.append(draw(kind, *mm_rect(*mm)))
    one_m = 1000 / MM_PER_UNIT
    sx, sy = vx + vw - pad - one_m - 6, vy + vh - pad - 4
    parts.append(f'<line x1="{f(sx)}" y1="{f(sy)}" x2="{f(sx + one_m)}" y2="{f(sy)}" stroke="{WALL}" '
                 f'stroke-width="2" stroke-linecap="round"/>')
    parts.append(f'<text x="{f(sx + one_m / 2)}" y="{f(sy - 6)}" text-anchor="middle" '
                 f'font-family="sans-serif" font-size="11" fill="{WALL}">1 m</text>')
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{f(vx)} {f(vy)} {f(vw)} {f(vh)}" '
           f'width="{f(vw)}" height="{f(vh)}">\n  <!-- generato da tools/piantina.py -->\n  '
           + "\n  ".join(parts) + "\n</svg>\n")
    SVG_OUT.parent.mkdir(exist_ok=True)
    SVG_OUT.write_text(svg, encoding="utf-8", newline="\n")
    ver = hashlib.sha1(svg.encode()).hexdigest()[:8]

    # ── YAML (picture-elements) ──
    pct_x = lambda x: (x - vx) / vw * 100
    pct_y = lambda y: (y - vy) / vh * 100
    els = []
    for r in rooms.values():
        bx0, by0 = min(x for x, _ in r["vpoly"]), min(y for _, y in r["vpoly"])
        bx1, by1 = max(x for x, _ in r["vpoly"]), max(y for _, y in r["vpoly"])
        clip = ", ".join(f"{(x - bx0) / (bx1 - bx0) * 100:.1f}% {(y - by0) / (by1 - by0) * 100:.1f}%"
                         for x, y in r["vpoly"])
        els.append(
            f"""          - type: custom:button-card
            template: plan_area
            entity: {r['entity']}
            variables:
              clip: "polygon({clip})"
            style:
              left: "{pct_x(bx0):.2f}%"
              top: "{pct_y(by0):.2f}%"
              width: "{pct_x(bx1) - pct_x(bx0):.2f}%"
              min-width: "{pct_x(bx1) - pct_x(bx0):.2f}%"  # button-card impone max-width: fit-content (-> 0)
              height: "{pct_y(by1) - pct_y(by0):.2f}%"
              transform: none
""")
    for r in rooms.values():
        lx, ly = r["vlabel"]
        els.append(
            f"""          - type: custom:button-card
            template: plan_label
            entity: {r['entity']}
            name: {r['name']}
            icon: {r['icon']}
            style:
              left: "{pct_x(lx):.2f}%"
              top: "{pct_y(ly):.2f}%"
""")
    block = (BEGIN + f"""      - type: grid
        title: Piantina
        view_layout:
          grid-area: piantina
        columns: 1
        square: false
        cards:
          - type: picture-elements
            image: /local/piantina.svg?v={ver}
            card_mod:
              style: |
                ha-card {{ background: rgba(115,115,115,0.12); border: none; border-radius: 24px; overflow: hidden; padding: 1.5%; }}
            elements:
""" + "".join(("  " + line if line.strip() else line) for e in els for line in e.splitlines(True)) + END)

    text = DASH.read_text(encoding="utf-8")
    i, j = text.index(BEGIN), text.index(END) + len(END)
    DASH.write_text(text[:i] + block + text[j:], encoding="utf-8", newline="\n")
    print(f"scritti {SVG_OUT.name} (v={ver}, viewBox {vw:.0f}x{vh:.0f}) e il blocco piantina in {DASH.name}")


if __name__ == "__main__":
    main()
