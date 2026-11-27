import json, sys

d = json.load(open("docs/zeiss_ocr/blocks.json", encoding="utf-8"))
for p in sys.argv[1:]:
    print("#" * 15, "PAGE", p)
    for r in d[p]:
        print(f"{r['b']} {r['y']:5d} | {r['idx']:12s} | {r['color']:26s} | {r['coat']:40s} | {r['v']}")
