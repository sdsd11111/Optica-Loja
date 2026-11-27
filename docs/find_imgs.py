import glob, re

for f in glob.glob('src/**/*', recursive=True):
    if f.endswith(('.tsx', '.ts')):
        with open(f, 'r', encoding='utf-8') as fl:
            content = fl.read()
            imgs = re.findall(r'["\'](/images/[^"\']+)["\']', content)
            if imgs:
                print(f'{f}: {imgs}')
