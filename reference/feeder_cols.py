from PIL import Image
import subprocess

im = Image.open(r"C:\Users\ADMIN\Downloads\hypertech\reference\p2_600.png").convert("L")
x0, x1 = 5400, 9560
y0, y1 = 3650, 3960
crop = im.crop((x0, y0, x1, y1))
w, h = crop.size
px = crop.load()

counts = []
for x in range(w):
    dark = 0
    for y in range(h):
        if px[x, y] < 140:
            dark += 1
    counts.append(dark)

# vertical separators: columns with a high dark count across the header height
lines = []
for x, c in enumerate(counts):
    if c > h * 0.55:
        lines.append(x + x0)

# merge adjacent
merged = []
for x in lines:
    if merged and x - merged[-1] <= 6:
        merged[-1] = x
    else:
        merged.append(x)
print("column lines:", merged)

tess = r"C:\Program Files\Tesseract-OCR\tesseract.exe"
for i in range(len(merged) - 1):
    cx0, cx1 = merged[i] + 4, merged[i + 1] - 4
    if cx1 - cx0 < 40:
        continue
    cell = im.crop((cx0, 3380, cx1, 3960))
    cell = cell.resize((cell.width * 2, cell.height * 2), Image.LANCZOS)
    p = rf"C:\Users\ADMIN\Downloads\hypertech\reference\fcol_{i}.png"
    cell.save(p)
    out = subprocess.run(
        [tess, p, "stdout", "--psm", "6"], capture_output=True, text=True
    )
    txt = " / ".join(l.strip() for l in out.stdout.splitlines() if l.strip())
    print(f"col {i} [{cx0}-{cx1}]: {txt}")
