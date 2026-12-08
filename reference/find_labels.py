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
for r in rows:
    t = r["text"].strip().lower()
    if t in ("jm-10", "jm-20", "m-10", "im-20") or "jm-1" in t or "jm-2" in t:
        print(r["top"], r["left"], r["width"], r["height"], repr(r["text"]))
