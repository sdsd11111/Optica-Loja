from PIL import Image
import os, glob

for p in glob.glob('public/images/*.jpg'):
    try:
        with Image.open(p) as img:
            print(f"{os.path.basename(p)}: {img.size} ({img.format})")
    except Exception as e:
        print(f"{p}: {e}")
