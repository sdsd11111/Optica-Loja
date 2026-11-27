import re

with open('d:/Abel paginas/Optica Loja/optica-loja-web/docs/optimasloja_home.html', 'r', encoding='utf-8') as f:
    text = f.read()

m = re.search(r'(<section[^>]*id=["\']citas["\'][^>]*>.*?</section>)', text, re.DOTALL)
if m:
    with open('d:/Abel paginas/Optica Loja/optica-loja-web/docs/citas_full_raw.html', 'w', encoding='utf-8') as out:
        out.write(m.group(1))
    print('Saved, length:', len(m.group(1)))
else:
    print('Not found')
