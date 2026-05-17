from PIL import Image
from pathlib import Path

src = Path('assets/images/chakki-removebg-preview.png')
out_png = Path('assets/images/favicon-32.png')
out_ico = Path('assets/images/favicon.ico')

if not src.exists():
    print('Source image not found:', src)
    raise SystemExit(1)

img = Image.open(src)
img = img.convert('RGBA')
img32 = img.resize((32, 32), Image.LANCZOS)
img32.save(out_png, format='PNG')
# Save ICO (Pillow will include requested sizes)
img.save(out_ico, format='ICO', sizes=[(32, 32)])
print('Saved:', out_png, out_ico)
