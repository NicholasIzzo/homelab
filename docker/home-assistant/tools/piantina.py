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
  - www/casa3d.json: la stessa geometria (stanze, porte, mobili) per la card 3D (casa3d/)

Uso:  python tools/piantina.py      (poi ./deploy-dashboard.sh)
      python tools/piantina.py --griglia out.svg   (in più: versione con griglia da 50 cm, A1..,
                                                    per indicare dove mettere mobili/confini)
"""
import hashlib
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
SVG_OUT = HERE / "www" / "piantina.svg"
JSON_OUT = HERE / "www" / "casa3d.json"
REC = []  # mobili come disegnati (rettangolo finale in coordinate piantina), per la vista 3D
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


def robot_affine():
    # ricavata da mm2px + view (sono lineari): per la card 3D, che mostra il robot dal vivo
    o = view(*mm2px(0, 0))
    ex = view(*mm2px(1000, 0))
    ey = view(*mm2px(0, 1000))
    r = lambda v: round(v, 6)
    return dict(x=[r((ex[0] - o[0]) / 1000), r((ey[0] - o[0]) / 1000), r(o[0])],
                z=[r((ex[1] - o[1]) / 1000), r((ey[1] - o[1]) / 1000), r(o[1])])

# ── stanze (poligoni in px della mappa) ───────────────────────────────────────
ROOMS = {
    # camera e soggiorno: il robot ci aveva incluso il terrazzo; tagliati sulla colonna R della griglia
    "camera": dict(
        name="Camera", icon="mdi:bed-king", entity="light.camera_da_letto_camera_da_letto",
        label=(355, 395),
        poly=[(222, 307), (403, 307), (403, 598), (330, 598), (330, 565), (192, 565), (192, 330),
              (222, 330)]),
    "soggiorno": dict(
        name="Soggiorno", icon="mdi:sofa", entity="light.soggiorno_soggiorno",
        label=(535, 375),
        poly=[(411, 307), (605, 307), (605, 355), (585, 355), (585, 668), (411, 668)]),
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
        # rettangolare: le due rientranze della mappa erano scrivania e mobiletto (il robot non ci passa)
        poly=[(411, 672), (623, 672), (623, 815), (411, 815)]),
}

# terrazzo: unico, dalla colonna R in poi (parte della camera + parte del soggiorno). Niente luci: non cliccabile.
TERRACE = dict(
    name="Terrazzo", label=(350, 175),
    poly=[(222, 307), (222, 268), (300, 268), (300, 45), (398, 45), (398, 158), (540, 158), (585, 205),
          (585, 295), (605, 295), (605, 307)])

# mobili indicati a mano sulla griglia da 50 cm (python tools/piantina.py --griglia):
#   (tipo, stanza, cella iniziale, cella finale[, opzioni])
#   opzioni: "muro=sx|dx|su|giu" = appoggiato al muro più vicino da quel lato (lì va anche la TV);
#            "prof=NN" = profondità in cm misurata dal muro; "largh=NN" = larghezza vera in cm (centrata
#            sulle celle); "lato=" = verso dello schienale senza appoggiarlo al muro; "spost=NN" = spostamento in cm lungo il muro (+ = destra / giù sulla piantina)
EXTRA = [
    ("doccia", "bagno", "G1", "G2", "muro=dx", "prof=72"),
    ("lavabo", "bagno", "C1", "D1", "muro=su", "prof=42"),
    ("pilastro", "bagno", "E1", "E1", "muro=su", "prof=22", "largh=54", "spost=8"),
    ("lavatrice", "bagno", "F5", "F5", "muro=dx", "prof=55", "largh=60", "spost=-14"),  # nell'angolo, lontana dalla doccia
    ("colonna_bagno", "bagno", "B1", "B1", "muro=su", "prof=30", "largh=35", "spost=1"),  # sospesa, a sinistra del lavandino
    ("scrivania", "ingresso", "C14", "E14", "muro=giu", "prof=70"),
    ("mobiletto", "ingresso", "A14", "A14", "muro=giu", "prof=45", "largh=38", "spost=7"),
    ("cucina", "soggiorno", "G13", "P13", "muro=giu", "prof=40"),
    ("albero", "soggiorno", "Q9", "Q9"),
    # misure e posizioni lungo il muro ricavate dalle foto (mobile sospeso contro l'angolo, poi il varco)
    ("mobile_tv", "soggiorno", "F10", "F11", "muro=sx", "prof=40", "largh=142", "spost=-45"),
    ("clima", "soggiorno", "F12", "F12", "muro=sx", "prof=20", "largh=84"),
    ("porta_ingresso", "ingresso", "A10", "A11", "muro=sx", "prof=6", "largh=100", "spost=-18"),
    ("armadio", "camera", "I1", "I4", "muro=sx", "prof=60"),
    ("cassettiera_tv", "camera", "M7", "N7", "muro=giu", "prof=46", "largh=120", "spost=8"),
    ("libreria", "camera", "P7", "Q7", "muro=giu", "prof=24", "largh=120", "spost=-14"),  # 2 Rebecca da 60 cm
    ("panca", "camera", "K7", "L7", "muro=giu", "prof=46", "largh=86", "spost=-2"),
    # terrazzo, dalle foto: salotto verso il muro in alto, tavolo in basso, clima e armadietto lungo la casa
    ("poltrona_lyra", "terrazzo", "S2", "T3", "lato=sx"),
    ("poltrona_lyra", "terrazzo", "S4", "T5", "lato=sx"),
    ("divano_lyra", "terrazzo", "U6", "W7", "lato=giu"),
    ("tavolino_lyra", "terrazzo", "V3", "V4", "lato=sx", "spost=20"),
    ("fioriera", "terrazzo", "U2", "V2", "muro=su", "prof=36"),
    ("condizionatore", "terrazzo", "R7", "R7", "muro=sx", "prof=36", "largh=84", "spost=-4"),
    ("armadietto_nero", "terrazzo", "R8", "R8", "muro=sx", "prof=42", "largh=46", "spost=18"),
    ("tavolo_terrazzo", "terrazzo", "V9", "W12", "lato=sx"),
    ("cassapanca", "terrazzo", "S14", "T14", "muro=giu", "prof=44"),
]

# porte: (cella, cella, verso di apertura su|giu|sx|dx, larghezza cm[, "fine"=cerniera in basso/a destra]
#         [, "varco"=apertura senza porta | "vetrata"=portafinestra a tre ante]).
# Il muro viene cercato vicino alle celle indicate; la porta è centrata sul tratto indicato.
PORTE = [
    ("D8", "E8", "su", 80),   # corridoio <-> ingresso
    ("H6", "H7", "dx", 80),   # corridoio <-> camera (a metà tra 6 e 7)
    ("Q4", "Q5", "dx", 230, "vetrata"),    # camera <-> terrazzo
    ("Q10", "Q12", "dx", 230, "vetrata"),  # soggiorno <-> terrazzo
    ("F12", "F12", "dx", 80, "varco"),  # ingresso <-> soggiorno: passaggio aperto, senza anta (foto)
]

# ── mobili (mm, dall'attributo `furnitures`) ──────────────────────────────────
FURNITURE = [  # ultimo valore: lato del muro a cui è appoggiato
    ("letto", -4825, 3975, 2000, 1700, "su"),
    ("comodino", -4775, 3375, 400, 500, "su"),
    ("comodino", -4825, 5725, 400, 500, "su"),
    ("divano_l", -1375, 2225, 2300, 1700, "dx"),
    ("tavolo", -525, 4525, 1200, 800, "sx"),
    ("scarpiera", -1100, -1500, 250, 1150, "su"),  # robot: -1200, -1725, 250x1200 (finiva sul muro)
    # il robot segna 3 "wc": i due affiancati sulla parete sono wc e bidet (foto); il terzo,
    # da solo vicino alla porta (-3425, 1175, 600x400), non corrisponde a nessun sanitario
    ("wc", -3625, -925, 300, 500, "sx"),
    ("bidet", -4275, -1200, 400, 550, "sx"),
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


def draw(kind, x0, y0, x1, y1, lato="sx"):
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
    elif kind == "doccia":  # piatto doccia: diagonali + piletta
        out.append(rect(x0, y0, x1, y1, rx=2))
        out.append(f'<path d="M{f(x0)},{f(y0)} L{f(x1)},{f(y1)} M{f(x1)},{f(y0)} L{f(x0)},{f(y1)}" '
                   f'stroke="{FURN_LINE}" stroke-width="0.8"/>')
        out.append(f'<circle cx="{f((x0 + x1) / 2)}" cy="{f((y0 + y1) / 2)}" r="3" fill="none" '
                   f'stroke="{FURN_LINE}" stroke-width="1"/>')
    elif kind == "lavabo":  # mobile con lavandino
        out.append(rect(x0, y0, x1, y1, rx=2))
        out.append(f'<ellipse cx="{f((x0 + x1) / 2)}" cy="{f((y0 + y1) / 2)}" rx="{f(w * 0.28)}" '
                   f'ry="{f(h * 0.3)}" fill="none" stroke="{FURN_LINE}" stroke-width="1"/>')
    elif kind == "scrivania":  # piano + monitor verso il muro in basso + sedia gaming dal lato stanza
        out.append(rect(x0, y0, x1, y1, rx=2))
        out.append(rect(x0 + w * 0.25, y1 - 6, x1 - w * 0.25, y1 - 3, rx=1, fill=FURN_LINE, sw=0))
        cx = (x0 + x1) / 2
        out.append(rect(cx - 10, y0 - 20, cx + 10, y0 - 3, rx=6))
        out.append(rect(cx - 10, y0 - 20, cx + 10, y0 - 15, rx=3, fill="rgba(255,255,255,0.18)", sw=0))
    elif kind == "mobiletto":
        out.append(rect(x0, y0, x1, y1, rx=2))
        out.append(f'<line x1="{f(x0)}" y1="{f((y0 + y1) / 2)}" x2="{f(x1)}" y2="{f((y0 + y1) / 2)}" '
                   f'stroke="{FURN_LINE}" stroke-width="1"/>')
    elif kind == "cucina":  # piano di lavoro a moduli da 60 cm
        out.append(rect(x0, y0, x1, y1, rx=2))
        mod = 600 / MM_PER_UNIT
        xx = x0 + mod
        while xx < x1 - 4:
            out.append(f'<line x1="{f(xx)}" y1="{f(y0)}" x2="{f(xx)}" y2="{f(y1)}" '
                       f'stroke="{FURN_LINE}" stroke-width="0.8"/>')
            xx += mod
        out.append(f'<text x="{f((x0 + x1) / 2)}" y="{f((y0 + y1) / 2 + 4)}" text-anchor="middle" '
                   f'font-family="sans-serif" font-size="10" fill="rgba(255,255,255,0.45)">cucina</text>')
    elif kind == "albero":  # albero di Natale visto dall'alto
        cx, cy, r = (x0 + x1) / 2, (y0 + y1) / 2, min(w, h) / 2 - 1
        pts = []
        import math
        for i in range(16):
            rr = r if i % 2 == 0 else r * 0.62
            a = math.pi * i / 8
            pts.append(f"{f(cx + rr * math.cos(a))},{f(cy + rr * math.sin(a))}")
        out.append(f'<polygon points="{" ".join(pts)}" fill="rgba(76,175,80,0.45)" '
                   f'stroke="rgba(129,199,132,0.8)" stroke-width="1"/>')
        out.append(f'<circle cx="{f(cx)}" cy="{f(cy)}" r="3.2" fill="#ffd54f"/>')
    elif kind in ("mobile_tv", "cassettiera_tv"):  # mobile basso + TV appesa al muro (sul lato `lato`), larga al massimo ~125 cm
        out.append(rect(x0, y0, x1, y1, rx=2))
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        tv = 'fill="rgba(255,255,255,0.75)"'
        lab = 'text-anchor="middle" font-family="sans-serif" font-size="8" fill="rgba(255,255,255,0.5)"'
        if lato in ("sx", "dx"):
            half = min(1250 / MM_PER_UNIT, h - 4) / 2
            bx = x0 if lato == "sx" else x1
            out.append(rect(bx - 2, cy - half, bx + 2, cy + half, rx=1, fill="rgba(255,255,255,0.75)", sw=0))
            out.append(f'<text x="{f(cx + 1)}" y="{f(cy + 3)}" {lab} transform="rotate(-90 {f(cx + 1)} {f(cy)})">TV</text>')
        else:
            half = min(1250 / MM_PER_UNIT, w - 4) / 2
            by = y0 if lato == "su" else y1
            out.append(rect(cx - half, by - 2, cx + half, by + 2, rx=1, fill="rgba(255,255,255,0.75)", sw=0))
            out.append(f'<text x="{f(cx)}" y="{f(cy + 3)}" {lab}>TV</text>')
    elif kind == "armadio":  # ante + asta appendiabiti tratteggiata lungo il lato lungo
        out.append(rect(x0, y0, x1, y1, rx=2))
        if h >= w:
            out.append(f'<line x1="{f(x0)}" y1="{f(cy := (y0 + y1) / 2)}" x2="{f(x1)}" y2="{f(cy)}" stroke="{FURN_LINE}" stroke-width="1"/>')
            out.append(f'<line x1="{f((x0 + x1) / 2)}" y1="{f(y0 + 4)}" x2="{f((x0 + x1) / 2)}" y2="{f(y1 - 4)}" '
                       f'stroke="{FURN_LINE}" stroke-width="1" stroke-dasharray="4 3"/>')
        else:
            out.append(f'<line x1="{f(cx := (x0 + x1) / 2)}" y1="{f(y0)}" x2="{f(cx)}" y2="{f(y1)}" stroke="{FURN_LINE}" stroke-width="1"/>')
            out.append(f'<line x1="{f(x0 + 4)}" y1="{f((y0 + y1) / 2)}" x2="{f(x1 - 4)}" y2="{f((y0 + y1) / 2)}" '
                       f'stroke="{FURN_LINE}" stroke-width="1" stroke-dasharray="4 3"/>')
    elif kind == "libreria":  # ripiani con dorsi dei libri
        out.append(rect(x0, y0, x1, y1, rx=2))
        long_x = w >= h
        n = int((w if long_x else h) // 5)
        for i in range(1, n):
            t = i / n
            k = 0.25 + 0.5 * ((i * 7) % 5) / 4  # altezze diverse dei libri
            if long_x:
                xx = x0 + w * t
                out.append(f'<line x1="{f(xx)}" y1="{f(y1 - 1.5)}" x2="{f(xx)}" y2="{f(y1 - 1.5 - (h - 3) * k)}" '
                           f'stroke="{FURN_LINE}" stroke-width="0.8"/>')
            else:
                yy = y0 + h * t
                out.append(f'<line x1="{f(x0 + 1.5)}" y1="{f(yy)}" x2="{f(x0 + 1.5 + (w - 3) * k)}" y2="{f(yy)}" '
                           f'stroke="{FURN_LINE}" stroke-width="0.8"/>')
    elif kind == "tavolo_terrazzo":  # tavolo allungabile + due sedie per lato lungo
        out.append(rect(x0, y0, x1, y1, rx=2))
        for t in (0.28, 0.72):
            cy = y0 + h * t
            out.append(rect(x0 - 17, cy - 13, x0 - 3, cy + 13, rx=3))
            out.append(rect(x1 + 3, cy - 13, x1 + 17, cy + 13, rx=3))
    elif kind in ("divano_lyra", "poltrona_lyra"):  # telaio bianco + cuscini, schienale dal lato `lato`
        out.append(rect(x0, y0, x1, y1, rx=3))
        if lato in ("su", "giu"):
            t = 4 if lato == "giu" else h * 0.3
            for i in range(2):
                a = x0 + 4 + i * (w - 8) / 2
                out.append(rect(a + 1, y0 + t, a + (w - 8) / 2 - 1, y0 + t + h * 0.6, rx=3))
        else:
            out.append(rect(x0 + w * 0.3, y0 + 5, x1 - 4, y1 - 5, rx=3))
    elif kind in ("tavolino_lyra", "armadietto_nero", "condizionatore", "pilastro", "fioriera", "cassapanca", "colonna_bagno"):
        out.append(rect(x0, y0, x1, y1, rx=2))
    elif kind == "lavatrice":
        out.append(rect(x0, y0, x1, y1, rx=2))
        out.append(f'<circle cx="{f((x0 + x1) / 2)}" cy="{f((y0 + y1) / 2)}" r="{f(min(w, h) * 0.3)}" fill="none" '
                   f'stroke="{FURN_LINE}" stroke-width="1"/>')
    elif kind == "panca":  # panca contenitore con le estremità smussate
        out.append(rect(x0, y0, x1, y1, rx=9))
    elif kind == "clima":  # split in alto sul muro: solo tratteggiato
        out.append(f'<rect x="{f(x0)}" y="{f(y0)}" width="{f(w)}" height="{f(h)}" rx="2" fill="none" '
                   f'stroke="{FURN_LINE}" stroke-width="1" stroke-dasharray="3 3"/>')
    elif kind == "porta_ingresso":  # porta blindata, chiusa
        out.append(rect(x0, y0, x1, y1, rx=1, fill="rgba(255,255,255,0.35)"))
    elif kind in ("wc", "bidet"):
        out.append(rect(x0, y0, x1, y1, rx=4))
        out.append(f'<ellipse cx="{f((x0 + x1) / 2)}" cy="{f((y0 + y1) / 2)}" rx="{f(w * 0.3)}" '
                   f'ry="{f(h * 0.3)}" fill="none" stroke="{FURN_LINE}" stroke-width="1"/>')
    REC.append(dict(kind=kind, rect=[round(v, 1) for v in (x0, y0, x1, y1)], lato=lato))
    return "\n    ".join(out)


def main():
    rooms = {k: {**r, "vpoly": vpoly(r["poly"]), "vlabel": view(*r["label"])} for k, r in ROOMS.items()}
    terrace = {**TERRACE, "vpoly": vpoly(TERRACE["poly"]), "vlabel": view(*TERRACE["label"])}
    allpolys = [r["vpoly"] for r in rooms.values()] + [terrace["vpoly"]]
    xs = [x for p in allpolys for x, _ in p]
    ys = [y for p in allpolys for _, y in p]
    pad = 10
    vx, vy = min(xs) - pad, min(ys) - pad
    vw, vh = max(xs) - min(xs) + 2 * pad, max(ys) - min(ys) + 2 * pad
    step = 500 / MM_PER_UNIT  # quadretto della griglia (50 cm)

    # il terrazzo reale è un rettangolo: dal muro di camera/soggiorno fino a tutta la colonna Z della griglia
    # (la mappa del robot ne vede solo un pezzo)
    tvp = terrace["vpoly"]
    tx0, ty0, ty1 = min(x for x, _ in tvp), min(y for _, y in tvp), max(y for _, y in tvp)
    tx1 = vx + 26 * step
    terrace["vpoly"] = [(tx0, ty0), (tx1, ty0), (tx1, ty1), (tx0, ty1)]
    terrace["vlabel"] = ((tx0 + tx1) / 2, (ty0 + ty1) / 2)
    vw = tx1 + pad - vx

    def cell(c):
        col, row = ord(c[0].upper()) - 65, int(c[1:]) - 1
        return vx + col * step, vy + row * step, vx + (col + 1) * step, vy + (row + 1) * step

    # ── SVG ──
    pts = " ".join(f"{f(x)},{f(y)}" for x, y in terrace["vpoly"])
    parts = [f'<polygon points="{pts}" fill="rgba(129,199,132,0.06)" stroke="rgba(255,255,255,0.35)" '
             f'stroke-width="2" stroke-dasharray="6 4" stroke-linejoin="round"/>']
    # porte: il muro viene "bucato" con una maschera, poi si disegnano anta e arco di apertura
    doors, holes, leaves, windows = [], [], [], []
    edges = [(poly[i], poly[(i + 1) % len(poly)]) for poly in allpolys for i in range(len(poly))]
    def walls_near(horizontal, lo, hi, a0, a1):
        """muri (coordinata) paralleli alla porta, nella fascia lo..hi e sovrapposti al tratto a0..a1"""
        if horizontal:
            return [p[1] for p, q in edges if p[1] == q[1] and lo <= p[1] <= hi
                    and min(p[0], q[0]) < a1 and max(p[0], q[0]) > a0]
        return [p[0] for p, q in edges if p[0] == q[0] and lo <= p[0] <= hi
                and min(p[1], q[1]) < a1 and max(p[1], q[1]) > a0]

    for c0, c1, verso, larg, *cern in PORTE:
        fine, varco = "fine" in cern, "varco" in cern
        a, b = cell(c0), cell(c1)
        w = larg * 10 / MM_PER_UNIT
        arc = f'fill="none" stroke="{FURN_LINE}" stroke-width="1" stroke-dasharray="3 3"'
        if verso in ("su", "giu"):  # muro orizzontale
            mid = (a[0] + b[2]) / 2
            x0, x1 = mid - w / 2, mid + w / 2
            ws = walls_near(True, a[1] - step / 2, b[3] + step / 2, x0, x1)
            assert ws, f"porta {c0}-{c1}: nessun muro orizzontale vicino"
            wy, gap = (min(ws) + max(ws)) / 2, (max(ws) - min(ws)) / 2 + 5
            holes.append((x0, wy - gap, x1, wy + gap))
            if varco:
                continue
            sg = 1 if verso == "giu" else -1
            yb = wy + sg * gap
            hx, fx = (x1, x0) if fine else (x0, x1)
            sw_ = 1 if (fx - hx) * sg > 0 else 0
            leaves.append((hx, yb, hx, yb + sg * w))
            doors.append(f'<line x1="{f(hx)}" y1="{f(yb)}" x2="{f(hx)}" y2="{f(yb + sg * w)}" stroke="{WALL}" stroke-width="2"/>'
                         f'<path d="M{f(fx)},{f(yb)} A{f(w)},{f(w)} 0 0 {sw_} {f(hx)},{f(yb + sg * w)}" {arc}/>')
        else:  # muro verticale
            mid = (a[1] + b[3]) / 2
            y0, y1 = mid - w / 2, mid + w / 2
            ws = walls_near(False, a[0] - step / 2, b[2] + step / 2, y0, y1)
            assert ws, f"porta {c0}-{c1}: nessun muro verticale vicino"
            wx, gap = (min(ws) + max(ws)) / 2, (max(ws) - min(ws)) / 2 + 5
            holes.append((wx - gap, y0, wx + gap, y1))
            if "vetrata" in cern:
                windows.append(holes[-1])
                doors.append("".join(f'<line x1="{f(wx + d)}" y1="{f(y0)}" x2="{f(wx + d)}" y2="{f(y1)}" stroke="{WALL}" stroke-width="1"/>'
                                     for d in (-2, 2)))
                continue
            if varco:
                continue
            sg = 1 if verso == "dx" else -1
            xb = wx + sg * gap
            hy, fy = (y1, y0) if fine else (y0, y1)
            sw_ = 1 if (fy - hy) * sg < 0 else 0
            leaves.append((xb, hy, xb + sg * w, hy))
            doors.append(f'<line x1="{f(xb)}" y1="{f(hy)}" x2="{f(xb + sg * w)}" y2="{f(hy)}" stroke="{WALL}" stroke-width="2"/>'
                         f'<path d="M{f(xb)},{f(fy)} A{f(w)},{f(w)} 0 0 {sw_} {f(xb + sg * w)},{f(hy)}" {arc}/>')
    big = f'x="{f(vx - 50)}" y="{f(vy - 50)}" width="{f(vw + 100)}" height="{f(vh + 100)}"'
    parts.append('<defs><mask id="porte" maskUnits="userSpaceOnUse">'
                 f'<rect {big} fill="white"/>'
                 + "".join(f'<rect x="{f(a)}" y="{f(b)}" width="{f(c - a)}" height="{f(d - b)}" fill="black"/>'
                           for a, b, c, d in holes)
                 + '</mask></defs>')
    room_polys = []
    for r in rooms.values():
        pts = " ".join(f"{f(x)},{f(y)}" for x, y in r["vpoly"])
        room_polys.append(f'<polygon points="{pts}" fill="{FLOOR}" stroke="{WALL}" stroke-width="2.5" '
                          f'stroke-linejoin="round"/>')
    parts.append('<g mask="url(#porte)">' + "".join(room_polys) + "</g>")
    parts += [f'<rect x="{f(a)}" y="{f(b)}" width="{f(c - a)}" height="{f(d - b)}" fill="{FLOOR}"/>'
              for a, b, c, d in holes]
    n_floors = len(parts)
    parts += doors
    tx, ty = terrace["vlabel"]
    parts.append(f'<text x="{f(tx)}" y="{f(ty)}" text-anchor="middle" font-family="sans-serif" font-size="14" '
                 f'letter-spacing="2" fill="rgba(255,255,255,0.35)">TERRAZZO</text>')
    for kind, *mm, lato in FURNITURE:
        parts.append(draw(kind, *mm_rect(*mm), lato))
    for kind, room, c0, c1, *opt in EXTRA:
        rp = (rooms[room] if room in rooms else terrace)["vpoly"]
        rx0, ry0 = min(x for x, _ in rp) + 3, min(y for _, y in rp) + 3
        rx1, ry1 = max(x for x, _ in rp) - 3, max(y for _, y in rp) - 3
        a, b = cell(c0), cell(c1)
        x0, y0, x1, y1 = max(a[0], rx0), max(a[1], ry0), min(b[2], rx1), min(b[3], ry1)
        opts = dict(o.split("=") for o in opt)
        lato = opts.get("muro", opts.get("lato", "sx"))
        prof = int(opts["prof"]) * 10 / MM_PER_UNIT if "prof" in opts else None
        redges = [(rp[i], rp[(i + 1) % len(rp)]) for i in range(len(rp))]
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        if lato in ("su", "giu"):
            hs = [p[1] for p, q in redges if p[1] == q[1] and min(p[0], q[0]) < x1 and max(p[0], q[0]) > x0]
            if lato == "giu" and "muro" in opts:
                y1 = min(y for y in hs if y >= y0) - 3
                y0 = y1 - prof if prof else y0
            elif "muro" in opts:
                y0 = max(y for y in hs if y <= y1) + 3
                y1 = y0 + prof if prof else y1
        elif "muro" in opts:
            vs = [p[0] for p, q in redges if p[0] == q[0] and min(p[1], q[1]) < y1 and max(p[1], q[1]) > y0]
            if lato == "sx":
                x0 = max(x for x in vs if x <= x1) + 3
                x1 = x0 + prof if prof else x1
            else:
                x1 = min(x for x in vs if x >= x0) - 3
                x0 = x1 - prof if prof else x0
        oriz = lato in ("su", "giu")
        spost = int(opts.get("spost", 0)) * 10 / MM_PER_UNIT
        half = int(opts["largh"]) * 5 / MM_PER_UNIT + 1 if "largh" in opts else None
        if oriz:
            x0, x1 = (cx + spost - half, cx + spost + half) if half else (x0 + spost, x1 + spost)
        else:
            y0, y1 = (cy + spost - half, cy + spost + half) if half else (y0 + spost, y1 + spost)
        parts.append(draw(kind, x0 + 1, y0 + 1, x1 - 1, y1 - 1, lato))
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

    # ── geometria per la card 3D ──
    R = lambda pts: [[round(x, 1), round(y, 1)] for x, y in pts]
    geo = dict(
        mm_per_unit=MM_PER_UNIT,
        bounds=[round(v, 1) for v in (vx, vy, vw, vh)],
        rooms=[dict(key=k, name=r["name"], icon=r["icon"], entity=r["entity"], poly=R(r["vpoly"]),
                    label=R([r["vlabel"]])[0]) for k, r in rooms.items()],
        terrace=dict(name=terrace["name"], poly=R(terrace["vpoly"]), label=R([terrace["vlabel"]])[0]),
        holes=[[round(v, 1) for v in h_] for h_ in holes],
        leaves=[[round(v, 1) for v in l_] for l_ in leaves],
        windows=[[round(v, 1) for v in w_] for w_ in windows],
        furniture=REC,
        # mm del robot (vacuum_position / charger_position) -> piantina: X = a*x + b*y + c, Z = d*x + e*y + f
        robot=robot_affine(),
    )
    JSON_OUT.write_text(json.dumps(geo, ensure_ascii=False, separators=(",", ":")), encoding="utf-8", newline="\n")

    # ── versione con griglia da 50 cm (solo per indicare posizioni: --griglia <file.svg>) ──
    if "--griglia" in sys.argv:
        out = Path(sys.argv[sys.argv.index("--griglia") + 1])
        m = 22  # margine per le etichette
        g = [f'<rect x="{f(vx - m)}" y="{f(vy - m)}" width="{f(vw + 2 * m)}" height="{f(vh + 2 * m)}" fill="#1b1e20"/>']
        cols = min(26, int(vw // step) + 1)
        rows = int(vh // step) + 1
        for c in range(cols + 1):
            x = vx + c * step
            g.append(f'<line x1="{f(x)}" y1="{f(vy)}" x2="{f(x)}" y2="{f(vy + rows * step)}" '
                     f'stroke="rgba(120,200,255,0.25)" stroke-width="0.8"/>')
        for r_ in range(rows + 1):
            y = vy + r_ * step
            g.append(f'<line x1="{f(vx)}" y1="{f(y)}" x2="{f(vx + cols * step)}" y2="{f(y)}" '
                     f'stroke="rgba(120,200,255,0.25)" stroke-width="0.8"/>')
        lab = 'font-family="sans-serif" font-size="11" font-weight="bold" fill="#78c8ff" text-anchor="middle"'
        for c in range(cols):
            x = vx + (c + 0.5) * step
            g.append(f'<text x="{f(x)}" y="{f(vy - 7)}" {lab}>{chr(65 + c)}</text>')
        for r_ in range(rows):
            y = vy + (r_ + 0.5) * step + 4
            g.append(f'<text x="{f(vx - 11)}" y="{f(y)}" {lab}>{r_ + 1}</text>')
        names = 'font-family="sans-serif" font-size="13" font-weight="bold" fill="rgba(255,255,255,0.8)" text-anchor="middle"'
        for r in rooms.values():
            g.append(f'<text x="{f(r["vlabel"][0])}" y="{f(r["vlabel"][1] + 4)}" {names}>{r["name"]}</text>')
        gsvg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{f(vx - m)} {f(vy - m)} {f(vw + 2 * m)} '
                f'{f(vh + 2 * m)}" width="{f((vw + 2 * m) * 1.6)}" height="{f((vh + 2 * m) * 1.6)}">\n  '
                # sfondo, pavimenti/muri, griglia + etichette, mobili e scala
                + "\n  ".join(g[:1] + parts[:n_floors] + g[1:] + parts[n_floors:])
                + "\n</svg>\n")
        out.write_text(gsvg, encoding="utf-8", newline="\n")
        print(f"griglia: {out} ({cols} colonne A-{chr(64 + cols)}, {rows} righe 1-{rows}, quadretti da 50 cm)")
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
