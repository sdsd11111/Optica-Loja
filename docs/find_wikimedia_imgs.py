import urllib.request
import json
import os

os.makedirs('public/images/diagnostico', exist_ok=True)

# Search Wikimedia Commons API for images
headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}

queries = {
    'pentacam': 'Corneal topography Pentacam',
    'oct': 'Optical coherence tomography macula retina',
    'campimetria': 'Humphrey visual field test',
    'retinografia': 'Fundus photography retina',
    'biometria': 'Intraocular lens cataract surgery',
    'yag_laser': 'Nd:YAG laser capsulotomy ophthalmology'
}

for key, q in queries.items():
    url = f"https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch={urllib.parse.quote(q)}&srnamespace=6&format=json"
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            data = json.loads(resp.read().decode())
            results = data.get('query', {}).get('search', [])
            print(f"=== {key} ({q}) ===")
            for r in results[:3]:
                print(r.get('title'))
    except Exception as e:
        print(f"Error {key}: {e}")
