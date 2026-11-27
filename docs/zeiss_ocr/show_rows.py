import json, sys, itertools

def rows(path, ytol=14):
    items = json.load(open(path, encoding="utf-8"))
    items.sort(key=lambda d: d["y"])
    out = []
    for it in items:
        placed = False
        for r in out:
            if abs(r["y"] - it["y"]) <= ytol:
                r["items"].append(it)
                r["y"] = (r["y"] * (len(r["items"]) - 1) + it["y"]) / len(r["items"])
                placed = True
                break
        if not placed:
            out.append({"y": it["y"], "items": [it]})
    for r in out:
        r["items"].sort(key=lambda d: d["x"])
    out.sort(key=lambda r: r["y"])
    return out

for p in sys.argv[1:]:
    print("#" * 20, "PAGE", p)
    for r in rows(f"docs/zeiss_ocr/tbl_p{int(p):02d}.json"):
        line = " | ".join(f'{i["t"]}@{i["x"]}' for i in r["items"])
        print(f'{round(r["y"]):5d}  {line}')
