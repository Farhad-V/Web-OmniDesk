"""Build only the offline demo for existing GitHub Pages hosting; no publishing side effects."""
from pathlib import Path
import shutil
import sys

ROOT=Path(__file__).resolve().parents[2]
SOURCE=ROOT/'docs/prototype'

def build(dest):
    if dest.exists() and any(dest.iterdir()):
        raise ValueError('Output directory must be empty')
    dest.mkdir(parents=True,exist_ok=True)
    assets=dest/'assets';assets.mkdir()
    html=(SOURCE/'index.html').read_text().replace('../../frontend/src/index.css','assets/base.css').replace('../../frontend/src/App.css','assets/app.css')
    (dest/'index.html').write_text(html)
    css=(SOURCE/'prototype.css').read_text().replace('../../frontend/public/fonts/SpaceGrotesk.ttf','assets/SpaceGrotesk.ttf')
    (dest/'prototype.css').write_text(css)
    base=(ROOT/'frontend/src/index.css').read_text().replace("/fonts/SpaceGrotesk.ttf","SpaceGrotesk.ttf")
    (assets/'base.css').write_text(base)
    for src,target in [(ROOT/'frontend/src/App.css',assets/'app.css'),(ROOT/'frontend/public/fonts/SpaceGrotesk.ttf',assets/'SpaceGrotesk.ttf'),(ROOT/'frontend/public/fonts/OFL.txt',assets/'OFL.txt'),(SOURCE/'prototype.js',dest/'prototype.js'),(SOURCE/'design-system.svg',dest/'design-system.svg')]:
        shutil.copyfile(src,target)
    for photo in (SOURCE/'assets').glob('*.webp'):
        shutil.copyfile(photo,assets/photo.name)
    (dest/'.nojekyll').touch()

if __name__=='__main__':
    if len(sys.argv)!=2: raise SystemExit('Usage: build_pages.py EMPTY_OUTPUT_DIRECTORY')
    build(Path(sys.argv[1]))
