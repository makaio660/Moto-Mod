from __future__ import annotations

import hashlib
import random
import re
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter


ROOT = Path(__file__).resolve().parents[1]
APP_JS = ROOT / "app.js"
OUT_DIR = ROOT / "assets" / "catalog"
WIDTH = 1536
HEIGHT = 1024
SCALE = 2


BRAND_COLORS = {
    "Aprilia": [(204, 22, 39), (37, 37, 37), (235, 235, 235)],
    "BMW": [(238, 240, 244), (32, 111, 189), (22, 26, 32)],
    "Ducati": [(214, 30, 34), (25, 25, 25), (238, 238, 238)],
    "Harley-Davidson": [(28, 30, 34), (224, 92, 28), (188, 190, 194)],
    "Honda": [(218, 28, 32), (245, 245, 245), (22, 24, 28)],
    "Husqvarna": [(238, 238, 238), (34, 66, 145), (247, 198, 36)],
    "Indian": [(124, 20, 24), (25, 25, 25), (224, 214, 199)],
    "Kawasaki": [(91, 177, 49), (20, 22, 24), (235, 235, 235)],
    "KTM": [(242, 101, 34), (26, 28, 32), (238, 238, 238)],
    "Suzuki": [(28, 82, 171), (240, 240, 244), (243, 198, 34)],
    "Triumph": [(37, 78, 57), (34, 37, 42), (219, 218, 210)],
    "Yamaha": [(36, 96, 214), (17, 20, 26), (235, 236, 240)],
}


def slug(value: str) -> str:
    value = value.lower().replace("&", "and")
    value = re.sub(r"[^a-z0-9]+", "-", value)
    return value.strip("-")


def catalog_entries() -> list[dict[str, str]]:
    entries: list[dict[str, str]] = []
    current_make = ""
    make_re = re.compile(r'^\s{2}("?[\w -]+"?): \[$')
    entry_re = re.compile(
        r'\{ model: "([^"]+)", trims: \[[^\]]*\], category: "([^"]+)", engine: "([^"]+)"'
    )

    for line in APP_JS.read_text().splitlines():
        make_match = make_re.match(line)
        if make_match:
            current_make = make_match.group(1).strip('"')
            continue
        if current_make and line.startswith("  ],"):
            current_make = ""
            continue
        if not current_make:
            continue
        entry_match = entry_re.search(line)
        if entry_match:
            model, category, engine = entry_match.groups()
            entries.append(
                {
                    "make": current_make,
                    "model": model,
                    "category": category,
                    "engine": engine,
                    "slug": slug(f"{current_make} {model}"),
                }
            )
    return entries


def seeded_rng(make: str, model: str) -> random.Random:
    seed = int(hashlib.sha256(f"{make} {model}".encode()).hexdigest()[:16], 16)
    return random.Random(seed)


def shade(color: tuple[int, int, int], amount: float) -> tuple[int, int, int]:
    if amount >= 0:
        return tuple(round(channel + (255 - channel) * amount) for channel in color)
    return tuple(round(channel * (1 + amount)) for channel in color)


def lerp(a: float, b: float, t: float) -> float:
    return a + (b - a) * t


def oval(draw: ImageDraw.ImageDraw, box, fill, outline=None, width=1):
    draw.ellipse(tuple(round(v) for v in box), fill=fill, outline=outline, width=width)


def rounded(draw: ImageDraw.ImageDraw, box, radius, fill, outline=None, width=1):
    draw.rounded_rectangle(tuple(round(v) for v in box), radius=round(radius), fill=fill, outline=outline, width=width)


def line(draw: ImageDraw.ImageDraw, points, fill, width=1):
    draw.line([(round(x), round(y)) for x, y in points], fill=fill, width=round(width), joint="curve")


def poly(draw: ImageDraw.ImageDraw, points, fill, outline=None):
    draw.polygon([(round(x), round(y)) for x, y in points], fill=fill, outline=outline)


def gradient_background(width: int, height: int, rng: random.Random) -> Image.Image:
    strip = Image.new("RGB", (1, height), (248, 250, 252))
    warm = rng.choice([(255, 252, 247), (247, 250, 255), (249, 251, 248)])
    cool = rng.choice([(232, 236, 242), (236, 241, 247), (238, 239, 236)])
    for y in range(height):
        t = y / max(1, height - 1)
        strip.putpixel((0, y), tuple(round(lerp(warm[i], cool[i], t)) for i in range(3)))
    return strip.resize((width, height))


def draw_wheel(draw: ImageDraw.ImageDraw, cx, cy, r, rng, accent, spoked=False):
    tire = (18, 21, 25)
    rim = shade(accent, 0.15) if rng.random() < 0.42 else (91, 102, 116)
    hub = (101, 112, 126)
    oval(draw, (cx - r, cy - r, cx + r, cy + r), tire)
    oval(draw, (cx - r * 0.78, cy - r * 0.78, cx + r * 0.78, cy + r * 0.78), rim)
    oval(draw, (cx - r * 0.58, cy - r * 0.58, cx + r * 0.58, cy + r * 0.58), (238, 241, 245))
    oval(draw, (cx - r * 0.28, cy - r * 0.28, cx + r * 0.28, cy + r * 0.28), tire)
    for index in range(12 if spoked else 6):
        angle = (index / (12 if spoked else 6)) * 6.283 + rng.random() * 0.05
        x1 = cx + r * 0.18 * __import__("math").cos(angle)
        y1 = cy + r * 0.18 * __import__("math").sin(angle)
        x2 = cx + r * 0.72 * __import__("math").cos(angle)
        y2 = cy + r * 0.72 * __import__("math").sin(angle)
        line(draw, [(x1, y1), (x2, y2)], (132, 142, 155), width=3 if spoked else 6)
    oval(draw, (cx - r * 0.14, cy - r * 0.14, cx + r * 0.14, cy + r * 0.14), hub)


def layout_for(category: str, model: str):
    name = f"{category} {model}".lower()
    if any(token in name for token in ["grom", "monkey", "cub", "mini", "scooter"]):
        return "mini"
    if any(token in name for token in ["sportbike", "track", "r1", "r7", "r3", "cbr", "ninja", "panigale", "gsx-r", "rs ", "s 1000", "zx-", "daytona", "hayabusa"]):
        return "sport"
    if any(token in name for token in ["adv", "adventure", "tiger", "tenere", "africa", "transalp", "v-strom", "gs", "tuareg", "norden", "pan america", "desertx"]):
        return "adv"
    if any(token in name for token in ["touring", "glide", "roadmaster", "chieftain", "tracer", "versys", "xr", "gt+"]):
        return "touring"
    if any(token in name for token in ["cruiser", "rebel", "sportster", "nightster", "low rider", "street bob", "fat boy", "scout", "chief", "bonneville", "rocket", "bolt"]):
        return "cruiser"
    if any(token in name for token in ["dual", "dirt", "crf", "wr", "klr", "enduro", "supermoto", "smc", "dr-z", "701", "tw200"]):
        return "dual"
    return "naked"


def draw_motorcycle(entry: dict[str, str]) -> Image.Image:
    rng = seeded_rng(entry["make"], entry["model"])
    base_palette = BRAND_COLORS.get(entry["make"], [(54, 91, 166), (30, 35, 42), (232, 232, 232)])
    accent = rng.choice(base_palette)
    dark = shade(accent, -0.68)
    light = shade(accent, 0.36)
    metal = (130, 142, 154)
    layout = layout_for(entry["category"], entry["model"])

    img = gradient_background(WIDTH * SCALE, HEIGHT * SCALE, rng).convert("RGBA")
    draw = ImageDraw.Draw(img, "RGBA")
    s = SCALE

    def S(value):
        return value * s

    # Soft studio floor and contact shadow.
    shadow = Image.new("RGBA", img.size, (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow, "RGBA")
    sd.ellipse((S(360), S(700), S(1190), S(835)), fill=(20, 24, 30, 34))
    shadow = shadow.filter(ImageFilter.GaussianBlur(S(34)))
    img.alpha_composite(shadow)

    if layout == "mini":
        rear_x, front_x, wheel_y, wheel_r = 500, 1010, 705, 108
        tank = [(595, 522), (790, 500), (898, 552), (832, 625), (598, 612)]
        tail = [(466, 548), (620, 528), (654, 584), (485, 620)]
        fairing = [(905, 535), (1028, 560), (1012, 650), (878, 650)]
        seat = (470, 494, 736, 546)
        bar_y = 462
    elif layout == "cruiser":
        rear_x, front_x, wheel_y, wheel_r = 430, 1090, 735, 128
        tank = [(630, 510), (860, 490), (960, 560), (875, 638), (630, 625)]
        tail = [(382, 552), (620, 535), (664, 610), (397, 625)]
        fairing = [(982, 525), (1080, 550), (1064, 628), (945, 630)]
        seat = (395, 492, 720, 548)
        bar_y = 430
    elif layout == "adv":
        rear_x, front_x, wheel_y, wheel_r = 420, 1100, 730, 145
        tank = [(586, 455), (842, 430), (996, 515), (915, 622), (600, 610)]
        tail = [(375, 480), (602, 468), (665, 556), (410, 585)]
        fairing = [(955, 430), (1120, 475), (1105, 640), (915, 628)]
        seat = (390, 425, 705, 482)
        bar_y = 362
    elif layout == "touring":
        rear_x, front_x, wheel_y, wheel_r = 430, 1085, 725, 132
        tank = [(585, 470), (830, 455), (965, 530), (890, 628), (602, 610)]
        tail = [(355, 480), (610, 478), (675, 570), (380, 600)]
        fairing = [(950, 430), (1140, 470), (1135, 650), (922, 635)]
        seat = (385, 428, 748, 492)
        bar_y = 374
    elif layout == "dual":
        rear_x, front_x, wheel_y, wheel_r = 445, 1085, 720, 140
        tank = [(590, 470), (800, 452), (910, 520), (846, 612), (602, 602)]
        tail = [(350, 470), (600, 465), (630, 540), (365, 565)]
        fairing = [(915, 474), (1032, 500), (1014, 600), (895, 600)]
        seat = (370, 422, 705, 482)
        bar_y = 375
    elif layout == "sport":
        rear_x, front_x, wheel_y, wheel_r = 430, 1085, 720, 128
        tank = [(590, 485), (820, 458), (1010, 540), (900, 620), (590, 610)]
        tail = [(355, 500), (610, 480), (665, 555), (385, 600)]
        fairing = [(850, 490), (1140, 528), (1115, 665), (820, 642)]
        seat = (392, 448, 725, 502)
        bar_y = 438
    else:
        rear_x, front_x, wheel_y, wheel_r = 420, 1085, 715, 128
        tank = [(575, 482), (820, 455), (970, 540), (880, 626), (585, 610)]
        tail = [(360, 500), (595, 485), (650, 560), (382, 600)]
        fairing = [(920, 506), (1060, 535), (1035, 642), (900, 633)]
        seat = (385, 448, 715, 502)
        bar_y = 408

    # Small model-specific geometry offsets.
    rake = rng.randint(-18, 22)
    rear_x += rng.randint(-18, 16)
    front_x += rng.randint(-15, 20)
    wheel_r += rng.randint(-7, 8)
    spoked = layout in {"adv", "dual"} or rng.random() < 0.2

    draw_wheel(draw, S(rear_x), S(wheel_y), S(wheel_r), rng, accent, spoked)
    draw_wheel(draw, S(front_x), S(wheel_y), S(wheel_r), rng, accent, spoked)

    # Chassis, suspension, swingarm.
    line(draw, [(S(rear_x + 52), S(wheel_y - 25)), (S(725), S(615)), (S(front_x - 88), S(wheel_y - 28))], (58, 66, 76), width=S(18))
    line(draw, [(S(rear_x + 60), S(wheel_y - 25)), (S(805), S(655))], (88, 98, 110), width=S(20))
    line(draw, [(S(front_x - 70), S(wheel_y - 35)), (S(front_x - 150 + rake), S(480))], metal, width=S(18))
    line(draw, [(S(front_x - 38), S(wheel_y - 42)), (S(front_x - 122 + rake), S(480))], shade(metal, 0.25), width=S(14))

    rounded(draw, (S(650), S(585), S(840), S(720)), S(24), fill=(34, 40, 48, 255), outline=(80, 88, 99, 255), width=S(4))
    line(draw, [(S(585), S(625)), (S(875), S(625)), (S(735), S(510)), (S(585), S(625))], (104, 114, 125), width=S(10))

    # Paint surfaces.
    poly(draw, [(S(x), S(y)) for x, y in tail], fill=(*shade(accent, -0.04), 255))
    poly(draw, [(S(x), S(y)) for x, y in tank], fill=(*accent, 255))
    poly(draw, [(S(x), S(y)) for x, y in fairing], fill=(*shade(accent, -0.02), 255))

    # Highlights and accent cuts.
    tank_high = [(tank[0][0] + 22, tank[0][1] + 8), (tank[1][0] - 25, tank[1][1] + 8), (tank[2][0] - 86, tank[2][1] + 34), (tank[4][0] + 38, tank[4][1] - 16)]
    poly(draw, [(S(x), S(y)) for x, y in tank_high], fill=(*light, 130))
    cut_color = rng.choice([shade(accent, -0.45), (245, 247, 250), (22, 25, 30)])
    poly(draw, [(S(tail[0][0] + 28), S(tail[0][1] + 18)), (S(tail[1][0] - 28), S(tail[1][1] + 13)), (S(tail[2][0] - 35), S(tail[2][1] - 8)), (S(tail[3][0] + 22), S(tail[3][1] - 10))], fill=(*cut_color, 190))

    # Seat, cockpit, lighting.
    rounded(draw, tuple(S(v) for v in seat), S(36), fill=(18, 21, 25, 255))
    line(draw, [(S(seat[0] + 28), S(seat[1] + 12)), (S(seat[2] - 28), S(seat[1] + 18))], (54, 60, 68), width=S(4))
    line(draw, [(S(front_x - 120 + rake), S(472)), (S(front_x - 20), S(bar_y))], (50, 57, 66), width=S(12))
    line(draw, [(S(front_x - 20), S(bar_y)), (S(front_x + 85), S(bar_y - 18))], (37, 42, 49), width=S(10))
    oval(draw, (S(front_x + 82), S(bar_y - 36), S(front_x + 132), S(bar_y + 12)), fill=(24, 27, 32))

    if layout in {"adv", "touring"}:
        poly(draw, [(S(1000), S(330)), (S(1115), S(360)), (S(1088), S(485)), (S(970), S(455))], fill=(178, 194, 210, 92), outline=(142, 154, 168, 150))
        rounded(draw, (S(285), S(555), S(440), S(690)), S(22), fill=(38, 43, 50, 255), outline=(103, 112, 123, 255), width=S(4))
        rounded(draw, (S(1030), S(568), S(1188), S(705)), S(22), fill=(42, 47, 54, 245), outline=(105, 114, 124, 255), width=S(4))
        line(draw, [(S(334), S(548)), (S(616), S(548)), (S(1030), S(568))], (89, 99, 109), width=S(8))
    elif layout == "sport":
        poly(draw, [(S(1018), S(560)), (S(1135), S(585)), (S(1088), S(638))], fill=(238, 243, 248, 160))
        rounded(draw, (S(905), S(545), S(965), S(586)), S(14), fill=(*shade(accent, -0.5), 205))
    elif layout == "cruiser":
        line(draw, [(S(700), S(720)), (S(1050), S(665))], shade(metal, 0.45), width=S(30))
        oval(draw, (S(1028), S(638), S(1138), S(706)), fill=shade(metal, 0.55))
    elif layout == "dual":
        poly(draw, [(S(front_x - 150), S(535)), (S(front_x + 60), S(515)), (S(front_x + 78), S(555)), (S(front_x - 128), S(582))], fill=(*accent, 245))

    # Front fender and rear hugger.
    poly(draw, [(S(rear_x - wheel_r * 0.72), S(wheel_y - wheel_r * 0.6)), (S(rear_x + wheel_r * 0.72), S(wheel_y - wheel_r * 0.72)), (S(rear_x + wheel_r * 0.82), S(wheel_y - wheel_r * 0.48)), (S(rear_x - wheel_r * 0.52), S(wheel_y - wheel_r * 0.38))], fill=(*dark, 230))
    poly(draw, [(S(front_x - wheel_r * 0.62), S(wheel_y - wheel_r * 0.68)), (S(front_x + wheel_r * 0.72), S(wheel_y - wheel_r * 0.66)), (S(front_x + wheel_r * 0.82), S(wheel_y - wheel_r * 0.46)), (S(front_x - wheel_r * 0.45), S(wheel_y - wheel_r * 0.44))], fill=(*accent, 245))

    # Tiny variation details.
    if rng.random() < 0.55:
        line(draw, [(S(850), S(710)), (S(1030), S(678))], shade(metal, 0.5), width=S(18))
    if rng.random() < 0.5:
        rounded(draw, (S(520), S(642), S(605), S(695)), S(12), fill=(28, 32, 38, 230), outline=(82, 91, 101, 160), width=S(3))

    # Downsample for anti-aliasing.
    img = img.convert("RGB").resize((WIDTH, HEIGHT), Image.Resampling.LANCZOS)
    return img


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    entries = catalog_entries()
    if not entries:
        raise SystemExit("No motorcycle catalog entries found in app.js")

    for entry in entries:
        image = draw_motorcycle(entry)
        image.save(OUT_DIR / f"{entry['slug']}.png", optimize=True)

    print(f"Generated {len(entries)} catalog images in {OUT_DIR.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
