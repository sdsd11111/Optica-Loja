import json, sys
import pymupdf
from rapidocr_onnxruntime import RapidOCR
from PIL import Image
import io

PDF = r"docs\Lista de precios Ecuador PVP - Junio 2025 (1).pdf"
doc = pymupdf.open(PDF)
ocr = RapidOCR()

# pages with price tables (1-based)
PAGES = [12, 13, 14, 15, 16]

for pno in PAGES:
    page = doc[pno - 1]
    pix = page.get_pixmap(dpi=400)
    img = Image.open(io.BytesIO(pix.tobytes("png")))
    W, H = img.size
    # table occupies right half of the spread
    crop = img.crop((int(W * 0.49), 0, W, H))
    tmp = f"docs/zeiss_ocr/tbl_p{pno:02d}.png"
    crop.save(tmp)
    res, _ = ocr(tmp)
    out = []
    for item in res or []:
        box, txt, score = item[0], item[1], item[2]
        try:
            score = float(score)
        except Exception:
            score = 0.0
        xs = [p[0] for p in box]
        ys = [p[1] for p in box]
        out.append({
            "x": round(min(xs)), "y": round(min(ys)),
            "w": round(max(xs) - min(xs)), "h": round(max(ys) - min(ys)),
            "t": txt, "s": round(score, 2),
        })
    out.sort(key=lambda d: (d["y"], d["x"]))
    json.dump(out, open(f"docs/zeiss_ocr/tbl_p{pno:02d}.json", "w", encoding="utf-8"),
              ensure_ascii=False, indent=0)
    print(pno, "crop", crop.size, "items", len(out))
