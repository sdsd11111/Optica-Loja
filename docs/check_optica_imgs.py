import glob, os

files = glob.glob('public/images/optica-*.jpg')
for f in files:
    print(f, os.path.getsize(f))
