import json, re, sys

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


def parse(page, anchors, idx_max=470, color_max=960, coat_max=1620, num_min=1620):
    items = json.load(open(f"docs/zeiss_ocr/tbl_p{page:02d}.json", encoding="utf-8"))
    nums = [i for i in items if i["x"] >= num_min and norm(i["t"]) is not None]
    ys = cluster([n["y"] for n in nums], 12)
    idxs = [i for i in items if i["x"] < idx_max]
    colors = [i for i in items if idx_max <= i["x"] < color_max]
    coats = [i for i in items if color_max <= i["x"] < coat_max]

    out = []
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
        if not any(v is not None for v in vals):
            continue

        def near(lst, tol=30):
            c = [i for i in lst if abs(i["y"] - y) <= tol]
            return " ".join(i["t"] for i in sorted(c, key=lambda d: d["y"]))[:70]

        out.append({"y": round(y), "idx": near(idxs), "color": near(colors), "coat": near(coats), "v": vals})
    return out


if __name__ == "__main__":
    page = int(sys.argv[1])
    anchors = [float(a) for a in sys.argv[2].split(",")]
    kw = {}
    if len(sys.argv) > 3:
        for a in sys.argv[3:]:
            k, v = a.split("=")
            kw[k] = int(v)
    for r in parse(page, anchors, **kw):
        print(f'{r["y"]:5d} | {r["idx"]:14s} | {r["color"]:30s} | {r["coat"]:46s} | {r["v"]}')
