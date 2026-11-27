import os, glob

html = "<html><body style='display:flex; flex-wrap:wrap; gap:10px; background:#111; color:#fff;'>"
for f in sorted(glob.glob('public/images/optica-*.jpg')):
    html += f"<div style='margin:10px;'><p>{os.path.basename(f)}</p><img src='../../{f}' style='width:200px; height:auto; border-radius:8px;'/></div>"
for f in sorted(glob.glob('public/images/48*.jpg')):
    html += f"<div style='margin:10px;'><p>{os.path.basename(f)}</p><img src='../../{f}' style='width:200px; height:auto; border-radius:8px;'/></div>"
for f in ['public/servicio-diagnostico.jpg', 'public/images/Home/servicio-oftalmologico.jpg']:
    html += f"<div style='margin:10px;'><p>{os.path.basename(f)}</p><img src='../../{f}' style='width:200px; height:auto; border-radius:8px;'/></div>"
html += "</body></html>"

with open('docs/viewer.html', 'w', encoding='utf-8') as fl:
    fl.write(html)
print("viewer.html created")
