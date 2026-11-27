import json, re, sys

def norm(t):
    t = t.strip()
    if not re.fullmatch(r"[\d.,\-+]+", t):
        return None
    s = t.replace("+", "")
    # thousands separator style 1.006
    if re.fullmatch(r"\d{1,3}\.\d{3}", s):
        s = s.replace(".", "")
    s = s.replace(",", ".")
    # trailing .0
    if re.fullmatch(r"\d+\.0", s):
        s = s.split(".")[0]
    try:
        return int(s)
    except Exception:
        try:
            return float(s)
        except Exception:
            return None


def group_rows(items, ytol=16):
    items = sorted(items, key=lambda d: d["y"])
    rows = []
    for it in items:
        for r in rows:
            if abs(r["y"] - it["y"]) <= ytol:
                r["items"].append(it)
                break
        else:
            rows.append({"y": it["y"], "items": [it]})
    for r in rows:
        r["items"].sort(key=lambda d: d["x"])
    rows.sort(key=lambda r: r["y"])
    return rows


def parse(page, anchors, idx_max=470, color_max=960, coat_max=1620):
    items = json.load(open(f"docs/zeiss_ocr/tbl_p{page:02d}.json", encoding="utf-8"))
    rows = group_rows(items)
    out = []
    idx = mat = None
    for r in rows:
        idxs = [i for i in r["items"] if i["x"] < idx_max]
        colors = [i for i in r["items"] if idx_max <= i["x"] < color_max]
        coats = [i for i in r["items"] if color_max <= i["x"] < coat_max]
        prices = [i for i in r["items"] if i["x"] >= coat_max]

        for i in idxs:
            t = i["t"].strip()
            if re.fullmatch(r"1\.\d{2}", t):
                idx = t
            elif re.fullmatch(r"(MR\d+|CR39|Policarbonato)", t, re.I):
                mat = t
            elif t.lower().startswith("uv protect"):
                pass

        vals = [None] * len(anchors)
        for p in prices:
            v = norm(p["t"])
            if v is None:
                continue
            best, bd = None, 1e9
            for k, a in enumerate(anchors):
                d = abs(p["x"] + p["w"] / 2 - a)
                if d < bd:
                    bd, best = d, k
            if bd < 160:
                vals[best] = v
        if not any(v is not None for v in vals):
            continue
        color = " ".join(c["t"] for c in colors).strip()
        coat = " ".join(c["t"] for c in coats).strip()
        out.append({"idx": idx, "mat": mat, "color": color, "coat": coat, "v": vals, "y": round(r["y"])})
    return out


if __name__ == "__main__":
    page = int(sys.argv[1])
    anchors = [float(a) for a in sys.argv[2].split(",")]
    for row in parse(page, anchors):
        print(f'{row["y"]:5d} {row["idx"]} {row["mat"]} | {row["color"]} | {row["coat"]} | {row["v"]}')
