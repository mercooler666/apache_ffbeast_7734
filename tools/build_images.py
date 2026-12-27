"""Картинки лендинга: вырезает ручку и базу из фото (отдельными слоями) и сжимает остальное.
python tools/build_images.py <aptimizer_home.png>"""
import pathlib, sys
from PIL import Image, ImageDraw, ImageFilter

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "web/public/assets/images"
OUT = ROOT / "web/public/assets/landing"
OUT.mkdir(parents=True, exist_ok=True)

def points(text):
    return [tuple(map(int, p.split(","))) for p in text.split()]

STICK = points("""331,75 340,60 360,47 385,40 400,42 420,55 437,75 450,105 462,135 464,148 455,160 430,170 410,173
398,183 395,207 384,212 373,205 368,215 366,235 362,258 366,268 373,275 372,290 362,296 358,303 350,305 352,318
355,325 372,323 387,325 385,337 380,343 376,360 381,370 379,382 366,386 346,385 344,381 342,384 357,390 358,402
346,408 343,415 343,424 347,425 347,478 290,478 291,450 289,430 294,424 299,424 299,411 281,403 278,385 292,379
303,378 303,366 282,362 275,355 276,328 282,322 281,290 283,250 288,215 300,185 320,160 338,140 347,122 340,108 332,92""")
BASE = points("""135,490 218,479 266,477 275,474 290,466 350,466 366,481 366,488 412,490 415,480 414,455 420,452
427,455 427,475 434,478 434,490 497,492 497,499 486,503 485,560 482,640 480,680 494,684 515,696 530,720 540,750
541,790 534,826 519,850 521,858 505,875 480,884 462,903 446,906 427,903 378,937 378,960 368,962 357,980 345,983
325,968 228,916 224,908 205,912 187,914 176,904 160,904 150,893 141,874 127,862 110,840 101,806 101,770 105,735
118,711 140,694 167,686 149,680 146,600 145,503 135,498""")

photo = Image.open(SRC / "joystick_rotating.gif").convert("RGB")
w, h = photo.size

def layer(poly):
    mask = Image.new("L", (w * 4, h * 4), 0)
    ImageDraw.Draw(mask).polygon([(x * 4, y * 4) for x, y in poly], fill=255)
    out = photo.copy()
    out.putalpha(mask.resize((w, h), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.5)))
    return out

stick, base = layer(STICK), layer(BASE)
box = Image.alpha_composite(base, stick).getbbox()
stick.crop(box).save(OUT / "stick.webp", quality=92, method=6)
base.crop(box).save(OUT / "base.webp", quality=92, method=6)
bw, bh = box[2] - box[0], box[3] - box[1]
# точка качания ручки в процентах от кадра — нужна в index.css
print(f"кадр {bw}x{bh}, ось {100 * (320 - box[0]) / bw:.1f}% {100 * (500 - box[1]) / bh:.1f}%")

def shrink(path, name, width):
    im = Image.open(path).convert("RGB")
    im.thumbnail((width, width * 3))
    im.save(OUT / name, quality=82, method=6)

shrink(SRC / "joystick_crop.jpg", "metal.webp", 1400)
shrink(SRC / "parts_preview.jpg", "parts.webp", 960)
if len(sys.argv) > 1:
    shrink(sys.argv[1], "aptimizer.webp", 1146)
