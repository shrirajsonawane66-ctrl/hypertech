from PIL import Image
import csv
im=Image.open(r'C:\Users\ADMIN\Downloads\hypertech\reference\options_crop.png').convert('L')
rows=list(csv.DictReader(open(r'C:\Users\ADMIN\Downloads\hypertech\reference\options600.tsv',encoding='utf-8',errors='replace'),delimiter='\t',quoting=csv.QUOTE_NONE))
# symbol rows: text e/@/-/= at x around 2480-2560 or 3700-3790
syms=[]
for r in rows:
    t=r['text'].strip()
    try: top=int(r['top']); left=int(r['left'])
    except: continue
    if t in ('e','@','=','-','O','o') and 2450<left<2570:
        syms.append((top,t))
print('rows',len(syms))
for top,t in syms:
    for name,cx in [('JM10',2519),('JM20',3751)]:
        crop=im.crop((cx-35,top-12,cx+35,top+55))
        px=list(crop.getdata())
        dark=sum(1 for p in px if p<128)/len(px)
        # bbox of dark
        w,h=crop.size
        xs=[];ys=[]
        for y in range(h):
            for x in range(w):
                if crop.getpixel((x,y))<128: xs.append(x);ys.append(y)
        bb=(max(xs)-min(xs)+1,max(ys)-min(ys)+1) if xs else (0,0)
        print(f"{top:5} {name} dark={dark:.3f} bbox={bb} ocr={t!r}")
