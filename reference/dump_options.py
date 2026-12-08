from PIL import Image
import subprocess

im = Image.open(r"C:\Users\ADMIN\Downloads\hypertech\reference\options_crop.png").convert("L")
rows = {
    "ATC 6-6": (447, 540),
    "ATC 10-12": (540, 620),
    "Check nozzle base": (640, 715),
    "C-ATC": (740, 815),
    "Rear side operation unit": (835, 905),
    "Conveyor extension 150mm": (925, 1000),
    "Conveyor extension 250mm": (1020, 1095),
    "Conveyor guide 100mm": (1110, 1185),
    "Three-color signal light": (1205, 1280),
    "Vacuum pump": (1295, 1370),
    "Main line filter": (1390, 1455),
    "Circuit breaker": (1480, 1550),
    "Conveyor height 950mm": (1575, 1650),
    "Placement Force Control": (1668, 1735),
    "Long board support": (1758, 1835),
    "Vision 54mm": (1855, 1930),
    "Vision 27mm": (1948, 2022),
    "SMT feeder version bank": (2040, 2115),
    "SMT connector bracket": (2132, 2200),
    "MI Line Optimizer": (2218, 2300),
    "Residual number control": (2320, 2395),
}
cols = {"A": (2050, 2950), "C": (3550, 4420)}

tess = r"C:\Program Files\Tesseract-OCR\tesseract.exe"
for name, (y0, y1) in rows.items():
    out = []
    for c, (x0, x1) in cols.items():
        cell = im.crop((x0, y0, x1, y1))
        # ink coverage
        px = cell.load()
        dark = sum(1 for y in range(cell.height) for x in range(cell.width) if px[x, y] < 140)
        ratio = dark / (cell.width * cell.height)
        up = cell.resize((cell.width * 2, cell.height * 2), Image.LANCZOS)
        p = rf"C:\Users\ADMIN\Downloads\hypertech\reference\opt_{name.replace(' ','_')}_{c}.png"
        up.save(p)
        res = subprocess.run([tess, p, "stdout", "--psm", "6"], capture_output=True)
        txt = res.stdout.decode("utf-8", "replace").strip().replace("\n", " ")
        out.append(f"{c}=[{txt}] ink={ratio:.3f}")
    print(f"{name:28s} | " + " | ".join(out))
