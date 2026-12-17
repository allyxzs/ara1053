#!/usr/bin/env python3
"""Generate print.png and demo.gif (PIL only, offline, deterministic)."""
import math, os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ACCENT = "#ff5a5a"; ACCENT2 = "#fb923c"; BG = "#170606"; KIND = "matrix"
TITLE = "ARA 1053 · Waste Guardian"; SUB = "Risk matrix · containment first"
def font(size, bold=False):
    p = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    return ImageFont.truetype(p, size) if os.path.exists(p) else ImageFont.load_default()
def hx(c): return tuple(int(c[i:i+2], 16) for i in (1, 3, 5))
def frame(t=0.0):
    W, H = 1200, 750
    img = Image.new("RGB", (W, H), hx(BG)); d = ImageDraw.Draw(img, "RGBA")
    base = hx(BG)
    for y in range(H):
        d.line([(0, y), (W, y)], fill=tuple(min(255, int(c + 14 * y / H)) for c in base))
    d.ellipse([-200, -240, 440, 300], fill=hx(ACCENT) + (52,))
    d.ellipse([840, 430, 1380, 920], fill=hx(ACCENT2) + (42,))
    d.rounded_rectangle([48, 36, 580, 92], 28, fill=(255,255,255,18), outline=(255,255,255,45))
    d.text((72, 50), TITLE, font=font(26, True), fill=(240,248,255))
    for i, lab in enumerate(["EN", "PT", "ES"]):
        x = 930 + i * 72
        d.rounded_rectangle([x, 36, x + 60, 92], 28, fill=hx(ACCENT) if i == 0 else (255,255,255,20))
        d.text((x + 16, 52), lab, font=font(20, True), fill=(10,14,10) if i == 0 else (220,235,245))
    d.text((52, 118), SUB, font=font(30, True), fill=(242,250,255))
    d.rounded_rectangle([48, 180, 760, 692], 32, fill=(255,255,255,15), outline=(255,255,255,48), width=2)
    if KIND == "tree":
        nodes = [(404, 250), (220, 400), (588, 400), (140, 560), (320, 560), (500, 560), (660, 560)]
        edges = [(0,1),(0,2),(1,3),(1,4),(2,5),(2,6)]
        for i, j in edges:
            d.line([nodes[i], nodes[j]], fill=hx(ACCENT) + (190,), width=6)
        for i, (x, y) in enumerate(nodes):
            r = 44 if i == 0 else 36
            hot = (i == int(t * 7) % 7)
            d.ellipse([x-r, y-r, x+r, y+r], fill=hx(ACCENT) if hot else (255,255,255,28), outline=(255,255,255,200), width=3)
        d.text((330, 620), "RECYCLE  ·  COMPOST  ·  HAZARD", font=font(21, True), fill=hx(ACCENT))
    elif KIND == "map":
        for gx in range(110, 730, 78): d.line([(gx, 215), (gx, 655)], fill=(255,255,255,26), width=2)
        for gy in range(235, 660, 70): d.line([(85, gy), (725, gy)], fill=(255,255,255,26), width=2)
        pts = [(170,560),(300,430),(430,500),(540,330),(640,450),(360,280),(620,590)]
        d.line(pts[:5], fill=hx(ACCENT) + (150,), width=7, joint="curve")
        for i, (x, y) in enumerate(pts):
            r = 24 + (8 if i == int(t * 7) % 7 else 0)
            d.ellipse([x-r, y-r, x+r, y+r], fill=hx(ACCENT) if i % 2 == 0 else hx(ACCENT2), outline=(255,255,255), width=3)
            d.text((x - 8, y - 13), str(i + 1), font=font(22, True), fill=(8,16,22))
        d.ellipse([392, 462, 468, 538], outline=(255,255,255,220), width=4)
        d.text((404, 486), "YOU", font=font(19, True), fill=(255,255,255))
    elif KIND == "matrix":
        rows = ["BATTERIES", "SOLVENTS", "MEDICAL", "PAINT", "OIL"]
        vals = [[9,3,1],[8,9,0],[6,2,9],[7,6,1],[6,7,2]]
        for i, row in enumerate(rows):
            y = 232 + i * 88
            d.text((86, y + 16), row, font=font(21, True), fill=(235,242,248))
            for j, v in enumerate(vals[i]):
                x = 300 + j * 140
                col = (239,68,68) if v >= 7 else (245,158,11) if v >= 4 else (34,197,94)
                hot = (i == int(t * 5) % 5)
                d.rounded_rectangle([x, y, x + 118, y + 64], 16, fill=col + (235 if hot else 165,))
                d.text((x + 42, y + 12), str(v), font=font(30, True), fill=(12,10,10))
    else:  # sliders
        labs = ["GENERATION", "RECYCLING", "COMPOST", "REUSE"]
        frac = [0.62, 0.45 + 0.3 * t, 0.35 + 0.2 * t, 0.22]
        for i, lab in enumerate(labs):
            y = 245 + i * 78
            d.text((86, y - 8), lab, font=font(20, True), fill=(235,242,248))
            d.rounded_rectangle([300, y, 690, y + 18], 9, fill=(255,255,255,40))
            d.rounded_rectangle([300, y, 300 + 390 * frac[i], y + 18], 9, fill=hx(ACCENT))
            kx = 300 + 390 * frac[i]
            d.ellipse([kx - 17, y - 8, kx + 17, y + 26], fill=(255,255,255), outline=hx(ACCENT), width=4)
        for i in range(10):
            x = 100 + i * 64; h = 34 + i * 9 + int(26 * t)
            d.rounded_rectangle([x, 665 - h, x + 42, 665], 8, fill=hx(ACCENT2) + (210,))
    # side KPI cards
    kpis = [('6.7', 'highest severity'), ('5', 'stores watched'), ('5', 'high / critical stores')]
    for i, (big, small) in enumerate(kpis):
        y = 180 + i * 172
        d.rounded_rectangle([792, y, 1152, y + 150], 28, fill=(255,255,255,16), outline=(255,255,255,45), width=2)
        d.text((824, y + 24), big, font=font(46, True), fill=hx(ACCENT))
        d.text((824, y + 88), small, font=font(21), fill=(215,228,238))
    return img
def main():
    assets = os.path.join(ROOT, "assets"); os.makedirs(assets, exist_ok=True)
    frame(0.35).save(os.path.join(assets, "print.png"))
    frames = [frame(i / 11) for i in range(12)]
    frames[0].save(os.path.join(assets, "demo.gif"), save_all=True, append_images=frames[1:], duration=140, loop=0)
    print("wrote assets/print.png and assets/demo.gif")
if __name__ == "__main__":
    main()
