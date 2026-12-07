"""Portrait, graded card photos for House of Fovo and Clothing Brand, from the site's own venture photos."""
from pathlib import Path
from PIL import Image, ImageEnhance, ImageFilter
ROOT = Path(__file__).resolve().parents[2]; OUT = Path(__file__).parent / 'cards'; OUT.mkdir(exist_ok=True)
for name, x in (('fovo', 95), ('fashion', 190)):
    m = Image.open(ROOT / 'assets/ventures' / f'{name}.webp').convert('RGB')
    w = round(m.height * 820 / 1170); m = m.crop((x, 0, x + w, m.height)).resize((1230, 1755), Image.LANCZOS)
    m = m.filter(ImageFilter.UnsharpMask(radius=5, percent=70, threshold=2))
    m = ImageEnhance.Contrast(m).enhance(1.1); m = ImageEnhance.Color(m).enhance(.86)
    warm = Image.new('RGB', m.size, (178, 128, 74)); m = Image.blend(m, warm, .07)
    m.save(OUT / f'{name}.jpg', quality=92)
