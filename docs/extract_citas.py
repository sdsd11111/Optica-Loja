import re

with open('d:/Abel paginas/Optica Loja/optica-loja-web/docs/optimasloja_home.html', 'r', encoding='utf-8') as f:
    text = f.read()

m = re.search(r'<section[^>]*id=["\']citas["\'][^>]*>(.*?)</section>', text, re.DOTALL)
if m:
    print(m.group(1)[:2000])
else:
    print('Not found')
