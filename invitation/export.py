"""Run with Python, Playwright and Chromium from this folder."""
from pathlib import Path
import base64, shutil
from playwright.sync_api import sync_playwright
out = Path('dist')
out.mkdir(exist_ok=True)
html = Path('index.html').read_text()
data = base64.b64encode(Path('campus.png').read_bytes()).decode()
file = out / 'invite-v2.html'
file.write_text(html.replace('campus.png', 'data:image/png;base64,' + data))
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    page = browser.new_page(device_scale_factor=2)
    page.set_content(file.read_text())
    for width in [320, 360, 430, 1280, 390]:
        page.set_viewport_size(dict(width=width, height=844))
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth && document.images[0].naturalWidth > 0')
    page.screenshot(path=out/'invite-v2.jpg', full_page=True, quality=93)
    page.set_viewport_size(dict(width=480,height=850))
    page.pdf(path=out/'invite-v2.pdf', prefer_css_page_size=True, print_background=True)
    browser.close()
