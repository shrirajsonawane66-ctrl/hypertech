import pymupdf

d = pymupdf.open(r"C:\Users\ADMIN\Downloads\hypertech\reference\CATALOGUE_JM20.pdf")
for i, p in enumerate(d):
    print("PAGE", i + 1)
    for img in p.get_images(full=True):
        xref = img[0]
        try:
            rects = p.get_image_rects(xref)
        except Exception:
            rects = []
        print(xref, img[2], img[3], [tuple(round(v, 1) for v in r) for r in rects])
