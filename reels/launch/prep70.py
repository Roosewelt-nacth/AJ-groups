"""Builds 3D-logo distance textures from the owner's logo kit. usage: python prep70.py <kit folder>"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt as edt
OUT = Path(__file__).parent / 'brand3d'; OUT.mkdir(exist_ok=True); KIT = Path(sys.argv[1])
for src, name, size in (('Secondary logo (beige).png', 'mark', 1200), ('Stacked lock-up (beige).png', 'stack', 1600)):
    m = Image.open(KIT / src).convert('RGBA'); a = m.getchannel('A'); a = a.crop(a.getbbox())
    k = (size * .9) / max(a.size); a = a.resize((round(a.width * k), round(a.height * k)), Image.LANCZOS)
    c = Image.new('L', (size, round(size * (a.height + size * .1) / max(a.width + size * .1, 1)) if a.width >= a.height else size), 0)
    c.paste(a, ((c.width - a.width) // 2, (c.height - a.height) // 2)); x = np.asarray(c) / 255.; b = x > .5
    r = 30.; d = np.clip((edt(b) - edt(~b)) / r, -1, 1) * .5 + .5
    Image.fromarray(np.dstack([(d * 255).astype('uint8'), (x * 255).astype('uint8'), np.zeros_like(b, 'uint8')])).save(OUT / f'{name}.png'); print(name, c.size)
