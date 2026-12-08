"""Generate abstract gradient placeholder photos for the portfolio.

Regenerate with:  python tools/gen-placeholders.py   (needs Pillow)
Replace every file in public/photos/ with real work before launch —
see PLACEHOLDERS.md for the exact list.
"""

from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
import random
import os

os.chdir(os.path.join(os.path.dirname(__file__), ".."))
os.makedirs("public/photos", exist_ok=True)


def make(name, w, h, base, accent, seed):
    rng = random.Random(seed)
    img = Image.new("RGB", (w, h))
    d = ImageDraw.Draw(img)
    # vertical gradient
    for y in range(h):
        t = y / h
        col = tuple(int(base[i] * (1 - t) + accent[i] * t) for i in range(3))
        d.line([(0, y), (w, y)], fill=col)
    # soft light blobs
    mask = Image.new("L", (w, h), 0)
    md = ImageDraw.Draw(mask)
    for _ in range(6):
        x, y = rng.randint(0, w), rng.randint(0, h)
        rw, rh = rng.randint(w // 4, int(w * 0.7)), rng.randint(h // 6, h // 2)
        md.ellipse([x - rw, y - rh, x + rw, y + rh], fill=rng.randint(30, 90))
    mask = mask.filter(ImageFilter.GaussianBlur(min(w, h) // 8))
    light = Image.new("RGB", (w, h), (250, 248, 244))
    img = Image.composite(light, img, mask)
    # faint horizon band
    hy = int(h * rng.uniform(0.5, 0.72))
    hh = max(2, h // 300)
    band = Image.new("RGB", (w, hh), (72, 70, 66))
    bmask = Image.new("L", (w, hh), 140)
    img.paste(band, (0, hy), bmask)
    img = ImageEnhance.Contrast(img).enhance(1.02)
    img.save(f"public/photos/{name}.jpg", quality=80)
    print(name, w, h, round(os.path.getsize(f"public/photos/{name}.jpg") / 1024), "KB")


PALETTES = [
    ((214, 206, 196), (120, 110, 100)),
    ((180, 186, 192), (90, 98, 108)),
    ((222, 210, 198), (140, 116, 96)),
    ((196, 200, 190), (104, 112, 98)),
    ((208, 198, 204), (110, 98, 108)),
    ((190, 196, 204), (120, 124, 130)),
]
GRIDS = [(1200, 1500), (1500, 1000), (1200, 1200), (1500, 1100)]

for i in range(9):
    p = PALETTES[i % len(PALETTES)]
    g = GRIDS[i % len(GRIDS)]
    make(f"work-{i + 1}", g[0], g[1], p[0], p[1], i * 7 + 3)
make("portrait", 1000, 1250, (204, 196, 188), (120, 110, 100), 99)
