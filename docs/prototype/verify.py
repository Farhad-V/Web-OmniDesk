"""Offline UI smoke suite; screenshots are fictional prototype captures, not runtime evidence."""
from pathlib import Path
from io import BytesIO
from PIL import Image
import os
from playwright.sync_api import sync_playwright, expect
ROOT=Path(__file__).parent

def capture(page,name):
    page.evaluate('document.fonts.ready')
    image=Image.open(BytesIO(page.screenshot(full_page=True))).convert('RGB')
    image.thumbnail((1400,2400));image.save(ROOT/(name+'.webp'),quality=80,method=6)

def login(page):
    page.get_by_text('Complete simulated security check').click()
    page.get_by_role('button',name='Sign in',exact=True).click()
    expect(page.get_by_role('heading',name='Verify your sign-in')).to_be_visible()
    page.get_by_label('Email verification code (fictional)').fill('111111')
    page.get_by_role('button',name='Verify and sign in').click()
    expect(page.get_by_role('alert')).to_contain_text('Incorrect sample code')
    page.get_by_role('button',name='Resend demo code').click()
    page.get_by_label('Email verification code (fictional)').fill('246810')
    page.get_by_role('button',name='Verify and sign in').click()
    expect(page.locator('#workspace')).to_be_visible()

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE'),args=['--no-sandbox','--disable-dev-shm-usage'])
    page=browser.new_page(viewport={'width':1400,'height':1000},device_scale_factor=1)
    errors=[];requests=[];failures=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.on('request',lambda r: requests.append(r.url))
    page.on('requestfailed',lambda r: failures.append((r.url,r.failure)))
    page.goto((ROOT/'index.html').as_uri());expect(page.locator('#auth')).to_be_visible();capture(page,'login-light')
    login(page);expect(page.locator('#welcome')).to_contain_text('Farhad Valizadegan')
    expect(page.locator('#gmailCount')).to_have_text('4');expect(page.locator('#gmailDetail')).to_contain_text('Sprint review')
    capture(page,'gmail-light')
    page.locator('#next').click();expect(page.locator('#gmailDetail')).to_contain_text('Accessibility review handoff');expect(page.locator('#gmailDetail')).to_contain_text('ux-checklist.pdf')
    page.locator('#prev').click();page.locator('#readFilter').select_option('unread');expect(page.locator('#gmailCount')).to_have_text('4')
    page.locator('#statusFilter').select_option('archived');expect(page.get_by_text('No conversations found')).to_be_visible()
    page.locator('#reset').click();page.locator('#labelFilter').select_option('Important');expect(page.locator('#gmailCount')).to_have_text('3')
    page.locator('#gmailSearch').fill('not found');page.locator('#gmailFilters').get_by_role('button',name='Search').click();expect(page.get_by_text('No conversations found')).to_be_visible()
    page.locator('#reset').click();page.locator('.conversation-item').nth(1).click();expect(page.locator('#gmailDetail')).to_contain_text('Updated API design notes')
    page.locator('#sync').click();expect(page.locator('#syncStatus')).to_contain_text('Simulation complete')
    page.locator('#gmailDisconnect').click();expect(page.locator('#gmailInbox')).to_be_hidden();page.locator('#gmailConnect').click();page.locator('#gmailCancel').click();expect(page.locator('#syncStatus')).to_contain_text('cancelled');page.locator('#gmailConnect').click();page.locator('#gmailAllow').click();expect(page.locator('#gmailInbox')).to_be_visible()
    page.locator('[data-provider=telegram]').click();expect(page.locator('#chatCount')).to_have_text('3');page.locator('#theme').click();capture(page,'telegram-dark')
    page.get_by_role('button',name='Load older messages').click();expect(page.locator('#chatDetail')).to_contain_text('initial draft')
    page.locator('#chatSearch').fill('Design review');page.locator('#chatFilters').get_by_role('button',name='Search').click();expect(page.locator('#chatCount')).to_have_text('1');expect(page.get_by_alt_text('Fictional OmniDesk palette preview')).to_be_visible();expect(page.get_by_role('textbox',name='Message sending unavailable')).to_be_disabled()
    page.locator('#telegramDisconnect').click();expect(page.locator('#telegramConnected')).to_be_hidden();page.get_by_role('button',name='Send Telegram code').click();page.get_by_role('button',name='Cancel connection').click();page.get_by_role('button',name='Send Telegram code').click();page.get_by_role('button',name='Continue').click();page.get_by_role('button',name='Connect sample Telegram').click();expect(page.locator('#telegramConnected')).to_be_visible();page.locator('#telegramRefresh').click();expect(page.locator('#telegramStatus')).to_contain_text('refreshed')
    page.set_viewport_size({'width':390,'height':844});page.locator('#reset').click();assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');page.locator('#filterToggle').click();expect(page.locator('#readFilter')).to_be_visible();page.locator('#chartToggle').click();expect(page.locator('.telemetry-chart')).to_be_visible();capture(page,'mobile-dark')
    page.set_viewport_size({'width':320,'height':700});assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    page.emulate_media(reduced_motion='reduce');expect(page.locator('#motion')).to_be_disabled();page.locator('#logout').click();assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    page.locator('#registerTab').click();page.get_by_text('Complete simulated security check').click();page.get_by_role('button',name='Create demo account').click();expect(page.locator('#welcome')).to_contain_text('Maya Chen');expect(page.locator('#gmailInbox')).to_be_hidden();page.locator('[data-provider=telegram]').click();expect(page.locator('#telegramConnected')).to_be_hidden();page.locator('#logout').click();expect(page.locator('#auth')).to_be_visible()
    page.reload();expect(page.get_by_role('heading',name='Sign in to your workspace')).to_be_visible();expect(page.get_by_label('Sample account')).not_to_contain_text('Maya Chen')
    assert not errors,errors
    assert not failures,failures
    assert all(url.startswith('file:') for url in requests),requests
    print('PASS: offline login/verification/resend/error, local registration, sign-out, Gmail consent/connect/disconnect/sync/filter/search/page/attachment, Telegram phone/code/password/cancel/connect/disconnect/refresh/search/history/media and read-only input, theme/reduced motion, 320/390 px no overflow; no network or page errors.')
    browser.close()
