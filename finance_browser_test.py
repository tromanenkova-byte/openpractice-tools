"""Finance UI regression tests. No real data, messages, or network access."""
from pathlib import Path
from tempfile import TemporaryDirectory
from datetime import datetime, timezone
import json,re
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent
PHRASE='fictional finance test passphrase 2027'
with TemporaryDirectory() as tmp,sync_playwright() as pw:
    browser=pw.chromium.launch()
    for lang in ['ru','en']:
        context=browser.new_context(locale='ru-RU' if lang=='ru' else 'en-GB',timezone_id='Europe/Moscow')
        page=context.new_page()
        page.clock.set_fixed_time(datetime(2027,1,7,12,tzinfo=timezone.utc))
        errors=[]
        page.on('pageerror',lambda e: errors.append(str(e)))
        for scheme in ['http://**/*','https://**/*']:
            page.route(scheme,lambda route:(errors.append(route.request.url),route.abort()))
        page.goto((ROOT/'diary/Practice_Diary_Prototype.html').as_uri())
        page.select_option('#language',lang)
        page.fill('#pass',PHRASE);page.fill('#pass2',PHRASE);page.click('#new')
        page.wait_for_selector('#add-client')
        page.on('dialog',lambda d:d.accept('SYNTHETIC-DEMO') if d.type=='prompt' else d.accept())
        page.click('#add-client')
        page.fill('[name=packageSize]','3')
        page.locator('#client-form button[type=submit]').click()
        def create_session(date,billed,received,currency='RUB',status='completed',redeem='no',due=''):
            page.click('#add-session')
            page.fill('[name=date]',date);page.select_option('#session-fields [name=status]',status)
            page.fill('[name=billed]',billed);page.fill('[name=received]',received)
            page.select_option('[name=currency]',currency);page.select_option('[name=redeem]',redeem)
            page.fill('[name=due]',due)
            page.fill('[name=material]','SYNTHETIC_PRIVATE_NOTE')
            page.select_option('#language','en' if lang=='ru' else 'ru')
            page.select_option('#language',lang)
            assert page.input_value('[name=billed]')==billed
            assert page.input_value('[name=received]')==received
            assert page.input_value('[name=currency]')==currency
            assert page.input_value('[name=redeem]')==redeem
            assert page.input_value('[name=material]')=='SYNTHETIC_PRIVATE_NOTE'
            page.locator('#session-form button[type=submit]').click()
            assert page.is_hidden('#session-form')
        create_session('2027-01-03','100,50','40,25',redeem='yes',due='2027-01-06')
        create_session('2027-01-04','20.10','20.10',currency='EUR')
        create_session('2027-01-05','30','0',status='cancelled',due='2027-01-07')
        rub=page.locator('.finance-currency').filter(has_text='RUB')
        eur=page.locator('.finance-currency').filter(has_text='EUR')
        assert rub.count()==1 and eur.count()==1
        def values(section):
            return section.locator('.finance-metric strong').all_text_contents()
        def currency_digits(value): return ''.join(x for x in value if x.isdigit())
        assert list(map(currency_digits,values(rub)[:5]))==['13050','4025','9025','6025','000'],values(rub)
        assert list(map(currency_digits,values(eur)[:5]))==['2010','2010','000','000','000'],values(eur)
        assert values(rub)[5:]==['0','1','1']
        assert values(eur)[5:]==['1','0','0']
        assert ('Осталось: 2' if lang=='ru' else 'Remaining: 2') in page.inner_text('#finance-results')
        page.fill('#finance-from','2027-01-04')
        assert list(map(currency_digits,values(rub)[:4]))==['3000','000','3000','000']
        page.fill('#finance-from','2027-01-01')
        for width in [320,375,430,900]:
            page.set_viewport_size(dict(width=width,height=850))
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(lang,width,page.evaluate('document.documentElement.scrollWidth'))
        with page.expect_download() as e:page.click('#aggregate')
        path=Path(tmp)/'totals.json';e.value.save_as(path)
        ag=path.read_text();assert 'SYNTHETIC' not in ag and 'RUB' not in ag and 'billed' not in ag
        with page.expect_download() as e:page.click('#save')
        path=Path(tmp)/('vault-'+lang+'.json');e.value.save_as(path)
        raw=path.read_text();assert json.loads(raw)['format']=='openpractice-diary-v2'
        assert 'SYNTHETIC' not in raw and '100.50' not in raw
        page.click('#lock');assert page.inner_text('#finance-results')=='' and page.input_value('#finance-from')==''
        page.fill('#pass',PHRASE+'bad');page.set_input_files('#file',path)
        page.locator('#locked-msg').filter(has_text=re.compile('.+')).wait_for()
        assert page.is_hidden('#workspace')
        page.fill('#pass',PHRASE);page.set_input_files('#file',path)
        page.wait_for_selector('#finance-results')
        assert 'SYNTHETIC-DEMO' in page.inner_text('#finance-results')
        assert list(map(currency_digits,values(rub)[:5]))==['13050','4025','9025','6025','000']
        assert page.is_visible('#sessions')
        assert not errors,errors
        print(lang,'finance UI, locale draft preservation, 4 widths, encrypted restore PASS')
        context.close()
    browser.close()
