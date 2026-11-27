import re
import html

with open('D:/Abel paginas/Optica Loja/optica-loja-web/docs/optimasloja_home.html', 'r', encoding='utf-8') as f:
    raw_html = f.read()

print('=== TITLE ===')
m = re.search(r'<title>(.*?)</title>', raw_html, re.IGNORECASE | re.DOTALL)
print(m.group(1).strip() if m else 'No title')

print('\n=== HEADINGS ===')
for tag, text in re.findall(r'<(h[1-4])[^>]*>(.*?)</\1>', raw_html, re.IGNORECASE | re.DOTALL):
    clean = re.sub(r'<[^>]+>', '', text).strip()
    clean = html.unescape(clean)
    clean = ' '.join(clean.split())
    if clean:
        print(f'<{tag}> {clean}')

print('\n=== NAV / MENU ITEMS ===')
anchors = re.findall(r'<a\s+[^>]*href=["\']([^"\']+)["\'][^>]*>(.*?)</a>', raw_html, re.IGNORECASE | re.DOTALL)
seen = set()
for href, inner in anchors:
    clean = re.sub(r'<[^>]+>', '', inner).strip()
    clean = html.unescape(clean)
    clean = ' '.join(clean.split())
    if clean and len(clean) < 60 and (clean, href) not in seen:
        seen.add((clean, href))
        if any(w in href.lower() or w in clean.lower() for w in ['optom', 'terapia', 'lente', 'contact', 'cita', 'agenda', 'servic', 'nosotr', 'vision', 'oftalm', 'diagnost', 'catalogo', 'tienda']):
            print(f'- {clean} => {href}')
