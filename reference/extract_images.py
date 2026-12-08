import pymupdf
from pathlib import Path

src = Path(r"C:\Users\ADMIN\Downloads\hypertech\reference")
out = src / "pdf_images"
out.mkdir(exist_ok=True)
d = pymupdf.open(src / "CATALOGUE_JM20.pdf")
for pno, page in enumerate(d, start=1):
    for img in page.get_images(full=True):
        xref = img[0]
        try:
            data = d.extract_image(xref)
        except Exception as exc:
            print("fail", xref, exc)
            continue
        ext = data["ext"]
        path = out / f"p{pno}_x{xref}.{ext}"
        path.write_bytes(data["image"])
        print(path.name, data["width"], data["height"], len(data["image"]))
