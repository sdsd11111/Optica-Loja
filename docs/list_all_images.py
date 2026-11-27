import os

# Check if there are other images in the repository
for root, dirs, files in os.walk('.'):
    for f in files:
        if f.lower().endswith(('.jpg', '.jpeg', '.png', '.webp', '.svg')):
            if not '.next' in root and not 'node_modules' in root:
                p = os.path.join(root, f)
                print(f"{p} ({os.path.getsize(p)} bytes)")
