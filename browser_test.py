"""Run with Python + Playwright Chromium. Temporary, synthetic data only."""
from pathlib import Path
from tempfile import TemporaryDirectory
import re,secrets
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
with TemporaryDirectory() as temp,sync_playwright() as pw:
    browser=pw.chromium.launch()
    for lang in ['ru','en']:
        page=browser.new_page(locale='en-GB' if lang=='en' else 'ru-RU')
        page.set_default_timeout(5000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('request',lambda r:errors.append('external request') if r.url.startswith(('http:','https:')) else None)
        def check():
            assert not errors,errors
            assert page.locator('html').get_attribute('lang')==lang
            if lang=='en':
                text=page.locator('body').inner_text().replace('Русский','')
                assert not re.search('[А-Яа-я]',text),re.findall('.*[А-Яа-я].*',text)
        def download(selector,file):
            with page.expect_download() as evt: page.click(selector)
            path=Path(temp)/file
            evt.value.save_as(path)
            return path
        page.goto((root/'booking/OpenPractice_Booking.html').as_uri())
        page.select_option('#language',lang)
        check()
        page.click('#export')
        assert page.inner_text('#editor-msg')
        check()
        page.fill('#pro-name','Example Studio')
        page.select_option('#language','ru' if lang=='en' else 'en')
        page.select_option('#language',lang)
        assert page.input_value('#pro-name')=='Example Studio'
        page.fill('#email','demo@example.org')
        client=download('#export','client.html')
        page.goto(client.as_uri())
        check()
        assert page.is_hidden('#editor')
        page.select_option('#service',index=1)
        # Pick a later date with multiple slots, independent of today's weekday.
        for i in range(1,page.locator('#date option').count()):
            page.select_option('#date',index=i)
            if page.locator('#time option').count()>1:
                break
        page.select_option('#time',index=1)
        fields=['#service','#date','#time']
        chosen=[page.input_value(s) for s in fields]
        page.select_option('#language','ru' if lang=='en' else 'en')
        assert [page.input_value(s) for s in fields]==chosen
        page.select_option('#language',lang)
        assert [page.input_value(s) for s in fields]==chosen
        page.locator('#booking-form button').press('Enter')
        assert page.locator('#draft-title:focus-visible').count()==1
        page.keyboard.press('Shift+Tab')
        assert page.locator('#booking-form button:focus').count()==1
        page.keyboard.press('Enter')
        page.keyboard.press('Tab')
        assert page.locator('#mail-link:focus').count()==1
        check()
        assert ('Hello' if lang=='en' else 'Здравствуйте') in page.inner_text('#preview')
        assert 'Europe/Moscow' in page.inner_text('#preview')
        page.goto((root/'diary/Practice_Diary_Prototype.html').as_uri())
        page.select_option('#language',lang)
        check()
        phrase=secrets.token_hex(16)
        for el in ['#pass','#pass2']: page.fill(el,phrase)
        page.click('#new')
        page.wait_for_selector('#add-client')
        page.on('dialog',lambda d:d.accept('DEMO-01') if d.type=='prompt' else d.accept())
        page.click('#add-client')
        check()
        page.click('#add-session')
        page.fill('[name=material]','SYNTHETIC_ONLY')
        page.select_option('#language','ru' if lang=='en' else 'en')
        page.select_option('#language',lang)
        assert page.input_value('[name=material]')=='SYNTHETIC_ONLY'
        page.locator('#session-form button').first.click()
        check()
        page.click('#add-supervision')
        check()
        page.locator('#supervision-form button').first.click()
        check()
        vault=download('#save','vault.json')
        assert 'SYNTHETIC_ONLY' not in vault.read_text()
        page.click('#lock')
        page.fill('#pass',phrase+'x')
        page.set_input_files('#file',vault)
        page.locator("#locked-msg").filter(has_text=re.compile(".+")).wait_for()
        check()
        page.fill('#pass',phrase)
        page.set_input_files('#file',vault)
        page.wait_for_selector('#add-client')
        assert 'SYNTHETIC_ONLY' in page.inner_text('#sessions')
        check()
        page.set_viewport_size(dict(width=375,height=800))
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        page.close()
        print(lang,'PASS')
    browser.close()
