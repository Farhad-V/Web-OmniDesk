"""Optional local prototype smoke checks: python -m pip install playwright pillow; playwright install chromium."""
from pathlib import Path
from io import BytesIO
from PIL import Image
import os
from playwright.sync_api import sync_playwright, expect
ROOT = Path(__file__).parent
def capture(page, name):
    image = Image.open(BytesIO(page.screenshot(full_page=True))).convert('RGB')
    image.thumbnail((1400, 2400))
    image.save(ROOT / (name + '.webp'), quality=78, method=6)

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE'), args=['--no-sandbox', '--disable-dev-shm-usage'])
    page = browser.new_page(viewport={'width':1400,'height':1000}, device_scale_factor=1)
    errors=[]; requests=[]
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda r: requests.append(r.url))
    page.goto((ROOT/'index.html').as_uri())
    page.evaluate('document.fonts.ready')
    assert page.locator('#gmailCount').inner_text() == '4'
    assert page.locator('#gmailDetail').inner_text().find('Sprint review')>=0
    capture(page, 'gmail-light')
    page.locator('#readFilter').select_option('unread')
    assert page.locator('#gmailCount').inner_text()=='2'
    page.locator('#gmailSearch').fill('not found');page.locator('#gmailFilters').get_by_role('button',name='Search').click()
    assert page.get_by_text('No conversations found').is_visible()
    page.locator('#reset').click();page.locator('.conversation-item').nth(1).click()
    assert 'Updated API design notes' in page.locator('#gmailDetail').inner_text()
    page.locator('#sync').click();assert 'Simulation complete' in page.locator('#syncStatus').inner_text()
    page.locator('[data-provider=telegram]').click();assert page.locator('#chatCount').inner_text()=='3'
    page.locator('#theme').click();capture(page, 'telegram-dark')
    page.get_by_role('button',name='Load older messages').click();assert 'initial draft' in page.locator('#chatDetail').inner_text()
    page.locator('#chatSearch').fill('Design review');page.locator('#chatFilters').get_by_role('button',name='Search').click();assert page.locator('#chatCount').inner_text()=='1'
    assert page.get_by_role('textbox',name='Message sending unavailable').is_disabled()
    page.set_viewport_size({'width':390,'height':844});page.locator('#reset').click()
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    page.locator('#filterToggle').click();assert page.locator('#readFilter').is_visible()
    page.locator('#chartToggle').click();assert page.locator('.telemetry-chart').is_visible()
    capture(page, 'mobile-dark')
    page.set_viewport_size({'width':320,'height':700});assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    page.emulate_media(reduced_motion='reduce');expect(page.locator('#motion')).to_be_disabled()
    assert not errors,errors
    assert all(url.startswith('file:') for url in requests),requests
    print('PASS: Gmail search/filter/select/empty state, simulated sync, Telegram selection/search/history, read-only control, theme, reduced motion, mobile disclosures, 320/390px no overflow; no network requests or page errors.')
    browser.close()
