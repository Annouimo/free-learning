"""Fixed 3:4 print master. Requires Playwright and Chromium."""
from pathlib import Path
from zipfile import ZipFile
import base64, shutil
from playwright.sync_api import sync_playwright

out = Path('dist')
out.mkdir(exist_ok=True)
html = Path('index.html').read_text()
for name in ['campus.png','bridge.png','group.png','motion.png']:
    data = base64.b64encode(Path(name).read_bytes()).decode()
    html = html.replace(name, 'data:image/png;base64,' + data)
formula = base64.b64encode(Path('derivative.svg').read_bytes()).decode()
html = html.replace('derivative.svg', 'data:image/svg+xml;base64,' + formula)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    page = browser.new_page(device_scale_factor=2,viewport=dict(width=600,height=800))
    page.set_content(html)
    page.evaluate('document.fonts.ready')
    page.evaluate('Promise.all(Array.from(document.images, img => img.decode()))')
    pages = page.locator('section').all()
    assert len(pages) == 6 and all(s.evaluate('e=>e.scrollHeight===800 && e.scrollWidth===600') for s in pages)
    page.pdf(path=out/'invite-final.pdf', prefer_css_page_size=True, print_background=True)
    page.screenshot(path=out/'invite-final.jpg', full_page=True, quality=94)
    with ZipFile(out/'pages-final.zip','w') as archive:
        for i,s in enumerate(pages,1):
            archive.writestr(f'{i:02}.jpg',s.screenshot(type='jpeg',quality=95))
    browser.close()
