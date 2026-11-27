import json, re
from PIL import Image
from rapidocr_onnxruntime import RapidOCR

ocr = RapidOCR()

BLOCKS = {
    12: [(500, 740), (740, 1545), (1545, 2515), (2515, 3440), (3440, 3900)],
    13: [(470, 745), (745, 1530), (1530, 2500), (2500, 3400), (3400, 3860)],
    14: [(600, 1350), (1350, 2120), (2120, 2800), (2800, 3320)],
}
ANCHORS = {
    12: [1685, 1963, 2241, 2501, 2805, 3115, 3410, 3686, 3962],
    13: [1685, 1952, 2230, 2490, 2802, 3135, 3440, 3855],
    14: [1765, 2207, 2624, 3036, 3437, 3821],
}


def norm(t):
    t = t.strip()
    if not re.fullmatch(r"[\d.,\-+]+", t):
        return None
    s = t.replace("+", "")
    if re.fullmatch(r"\d{1,3}\.\d{3}", s):
        s = s.replace(".", "")
    s = s.replace(",", ".")
    if re.fullmatch(r"\d+\.0", s):
        s = s.split(".")[0]
    try:
        return int(float(s))
    except Exception:
        return None


def cluster(vals, tol=12):
    vals = sorted(vals)
    out = []
    for v in vals:
        if out and v - out[-1][-1] <= tol:
            out[-1].append(v)
        else:
            out.append([v])
    return [sum(g) / len(g) for g in out]


result = {}
for page, blocks in BLOCKS.items():
    img = Image.open(f"docs/zeiss_ocr/tbl_p{page:02d}.png")
    W, H = img.size
    anchors = ANCHORS[page]
    rows_all = []
    for bi, (y0, y1) in enumerate(blocks):
        items = []
        for half, (hx0, hx1) in enumerate([(0, 2350), (2350, W)]):
            crop = img.crop((hx0, y0, hx1, y1))
            crop = crop.resize((int(crop.width * 1.4), int(crop.height * 1.4)), Image.LANCZOS)
            tmp = f"docs/zeiss_ocr/blk_p{page}_{bi}_{half}.png"
            crop.save(tmp)
            res, _ = ocr(tmp)
            for box, txt, sc in res or []:
                xs = [p[0] for p in box]
                ys = [p[1] for p in box]
                items.append({"x": min(xs) / 1.4 + hx0, "y": min(ys) / 1.4 + y0,
                              "w": (max(xs) - min(xs)) / 1.4, "t": txt})
        nums = [i for i in items if i["x"] >= 1620 and norm(i["t"]) is not None]
        ys = cluster([n["y"] for n in nums], 12)
        for y in ys:
            vals = [None] * len(anchors)
            for n in nums:
                if abs(n["y"] - y) > 12:
                    continue
                v = norm(n["t"])
                best, bd = None, 1e9
                for k, a in enumerate(anchors):
                    d = abs(n["x"] + n["w"] / 2 - a)
                    if d < bd:
                        bd, best = d, k
                if bd < 170:
                    vals[best] = v
            if any(v is not None for v in vals):
                def near(lo, hi, tol=26):
                    c = [i for i in items if lo <= i["x"] < hi and abs(i["y"] - y) <= tol]
                    c.sort(key=lambda d: (d["y"], d["x"]))
                    return " ".join(i["t"] for i in c)[:60]
                rows_all.append({"b": bi, "y": round(y), "idx": near(0, 470),
                                 "color": near(470, 960), "coat": near(960, 1620), "v": vals})
    result[page] = rows_all
    print("PAGE", page, "rows", len(rows_all))

json.dump(result, open("docs/zeiss_ocr/blocks.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
