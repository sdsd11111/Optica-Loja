import sys
from PIL import Image

p = sys.argv[1]
x0, y0, x1, y1 = [float(v) for v in sys.argv[2:6]]
out = sys.argv[6]
img = Image.open(f"docs/zeiss_ocr/p{int(p):02d}.png")
W, H = img.size
box = (int(W * x0), int(H * y0), int(W * x1), int(H * y1))
img.crop(box).save(out)
print(out, box)
