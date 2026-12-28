"""Exercise the generated offline file in a fresh, isolated headless test context."""
import sys, re, json, os, shutil
from pathlib import Path
from urllib.parse import unquote,urlsplit
from playwright.sync_api import sync_playwright
repo=Path(__file__).resolve().parents[1]
html=repo.parent/'滕家庄园沙盘.html'
out=Path(sys.argv[1]).resolve()
out.mkdir(exist_ok=True, parents=True)
text=html.read_text('utf8')
refs=json.JSONDecoder().raw_decode(text.split('const localRefs=',1)[1])[0]
for number,url in refs.items():
    parts=urlsplit(url)
    assert parts.scheme=='file' and not parts.netloc
    with Path(unquote(parts.path).lstrip('/')).open('rb') as f:
        assert f.read(3)==b'\xff\xd8\xff',number
print('Offline JPEGs:',len(refs),flush=True)
shots=sys.argv[2:] or ['bridgewalk','arrivalhall','reception','publicWC','privateWC','ladiesWC','iceRoom','coldRoom','washStation','roadcorner','pondcorner','gate1','gate2','gate3','gate4','gate5','gateInside','gateRow','mainentry','corridor','private4','landscape4','private3','hearth3','private2','hearth2','woodbay','windowPiers','dining','sidehall','kitchen','washprep','stageoutside','riverside','riverEave','annexside','banquet','reversehall','privatelane','inside']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=shutil.which('chrome') or os.getenv('MANOR_CHROME',r'C:\Program Files\Google\Chrome\Application\chrome.exe'),headless=True,args=['--enable-unsafe-swiftshader','--disable-background-networking'])
    page=b.new_page(viewport={'width':1240,'height':800})
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('console',lambda m:errors.append(m.text[:420]) if m.type=='error' else None)
    page.route(re.compile('^https?://'),lambda r:r.abort())
    page.goto(html.as_uri()+'#inside',timeout=90000)
    page.wait_for_selector('#select50',timeout=60000)
    for key in shots:
        page.select_option('#select50',key)
        page.wait_for_function('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true))))')
        page.wait_for_timeout(550)
        page.screenshot(path=str(out/(key+'.jpg')),quality=90,timeout=60000)
        if re.fullmatch('gate[1-5]',key):
            page.click('#front68')
            page.wait_for_function("()=>document.querySelector('#front68').getAttribute('aria-pressed')==='true'")
            page.wait_for_function('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true))))')
            page.screenshot(path=str(out/(key+'-front.jpg')),quality=93,timeout=60000)
            page.click('#front68')
            assert page.locator('#front68').get_attribute('aria-pressed')=='false'
        if key in ['dining','woodbay','private2','private3','private4','privatelane','sidehall']:
            page.click('#measure69')
            assert '照片估算' in page.locator('#sizes69').inner_text()
            page.screenshot(path=str(out/('sizes-'+key+'.jpg')),quality=93)
            page.click('#measure69')
        if key in ['passageEast','banquet']:
            page.click('#measure69')
            page.screenshot(path=str(out/('sizes70.jpg' if key=='banquet' else 'sizes69.jpg')),quality=93)
            page.click('#measure69')
        if key.startswith(('gate','passage','hall','banquet','reversehall')) or key in ['dining','woodbay','private2','private4','mainentry','privatelane','sidehall','ink4','suite4door','lounge1','green71','rafters71','bridgewalk','windowPiers','private3','landscape4','hearth3','hearth2','reception','publicWC','ladiesWC','roadcorner','pondcorner','corridor','kitchen','riverside','riverEave']:
            page.keyboard.press('p')
            page.wait_for_function("()=>{let i=document.querySelector('#ref56 img');return i.complete&&i.naturalWidth>0&&!i.hidden}",timeout=15000)
            print(key,page.locator('#ref56 span').text_content(),flush=True)
            if key=='bridgewalk':
                page.select_option('#ref56 select','album')
                page.wait_for_function("()=>document.querySelector('#ref56 span').textContent.includes('本机相片') && document.querySelector('#ref56 img').naturalWidth>0")
                print(page.locator('#ref56 span').text_content())
            page.keyboard.press('p')
        else:print(key,flush=True)
        assert not errors,errors
    b.close()
print('Offline capture passed')
