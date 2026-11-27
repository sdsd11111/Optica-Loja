import os
import glob
from pathlib import Path

docs_dir = Path("d:/Abel paginas/Optica Loja/optica-loja-web/docs")
print("=== FILES IN DOCS ===")
for p in docs_dir.glob("*"):
    print(p.name, p.stat().st_size)

print("\n=== ANY RECENT TEXT / TRANSCRIPT / NOTE FILES IN WORKSPACE ===")
for p in Path("d:/Abel paginas/Optica Loja/optica-loja-web").glob("**/*.*"):
    if p.suffix.lower() in [".txt", ".md", ".json"] and not any(part.startswith(".") for part in p.parts) and "node_modules" not in str(p):
        print(p.relative_to("d:/Abel paginas/Optica Loja/optica-loja-web"))
