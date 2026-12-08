from pathlib import Path

from PIL import Image, ImageChops, ImageOps

base = Path(r"C:\Users\ADMIN\Downloads\hypertech")
ref = base / "reference"
public = base / "public"


def trim_white(im: Image.Image) -> Image.Image:
    rgb = im.convert("RGB")
    bg = Image.new("RGB", rgb.size, (255, 255, 255))
    diff = ImageChops.difference(rgb, bg)
    diff = ImageOps.grayscale(diff)
    mask = diff.point(lambda p: 255 if p > 12 else 0)
    bbox = mask.getbbox()
    if not bbox:
        return rgb
    pad = 8
    left = max(0, bbox[0] - pad)
    top = max(0, bbox[1] - pad)
    right = min(rgb.width, bbox[2] + pad)
    bottom = min(rgb.height, bbox[3] + pad)
    return rgb.crop((left, top, right, bottom))


def product_canvas(src: Path, dest: Path, bg=(236, 238, 241)) -> None:
    im = trim_white(Image.open(src))
    canvas_w, canvas_h = 1200, 675
    scale = min((canvas_w - 80) / im.width, (canvas_h - 80) / im.height)
    resized = im.resize(
        (max(1, round(im.width * scale)), max(1, round(im.height * scale))),
        Image.LANCZOS,
    )
    canvas = Image.new("RGB", (canvas_w, canvas_h), bg)
    canvas.paste(resized, ((canvas_w - resized.width) // 2, (canvas_h - resized.height) // 2))
    dest.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(dest, "WEBP", quality=88, method=6)
    print(dest.name, canvas.size)


# Stitch temporary facility photography -> WebP
for name, out in [("stitch-1.jpg", "facility-hero.webp"), ("stitch-2.jpg", "facility-floor.webp")]:
    src = public / "placeholders" / name
    im = Image.open(src).convert("RGB")
    im.save(public / "placeholders" / out, "WEBP", quality=85, method=6)
    print(out, im.size)

product_canvas(
    ref / "pdf_images" / "p2_x41.jpeg",
    public / "products" / "juki-jm-10.webp",
)
product_canvas(
    ref / "pdf_images" / "p2_x20.jpeg",
    public / "products" / "juki-jm-20.webp",
)
