import zipfile
import re
from pathlib import Path

path = Path(r"C:\Users\ADMIN\Downloads\hypertech\reference\about-us.docx")
with zipfile.ZipFile(path) as z:
    xml = z.read("word/document.xml").decode("utf-8")

# Extract paragraph text
paras = re.findall(r"<w:p[ >].*?</w:p>", xml, flags=re.S)
for p in paras:
    texts = re.findall(r"<w:t[^>]*>(.*?)</w:t>", p, flags=re.S)
    line = "".join(texts)
    line = (
        line.replace("&amp;", "&")
        .replace("&lt;", "<")
        .replace("&gt;", ">")
        .replace("&quot;", '"')
        .replace("&#39;", "'")
    )
    if line.strip():
        print(line)
