import io

p = "src/content/zeissPrices.ts"
lines = io.open(p, encoding="utf-8").read().split("\n")
if "<\uff5cbegin" in lines[101]:
    del lines[101]
io.open(p, "w", encoding="utf-8", newline="\n").write("\n".join(lines))
print("ok", ascii(lines[101])[:100])
