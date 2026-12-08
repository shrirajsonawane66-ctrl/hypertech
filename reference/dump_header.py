import csv

rows = list(
    csv.DictReader(
        open(
            r"C:\Users\ADMIN\Downloads\hypertech\reference\p2_600.tsv",
            encoding="utf-8",
            errors="replace",
        ),
        delimiter="\t",
        quoting=csv.QUOTE_NONE,
    )
)
sel = [
    r
    for r in rows
    if r["level"] == "5"
    and 3380 <= int(r["top"]) <= 4010
    and int(r["left"]) >= 5400
]
sel.sort(key=lambda r: (int(r["top"]) // 35, int(r["left"])))
prev = None
for r in sel:
    band = int(r["top"]) // 35
    if prev is not None and band != prev:
        print()
    prev = band
    print(f"{r['left']},{r['top']}:{r['text']}", end="  ")
print()
