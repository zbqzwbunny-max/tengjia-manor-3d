from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[1]
src=Path(os.getenv('MANOR_SOURCE',base.parent if (base.parent/'source/template.html').is_file() else base.parent/'项目源代码'))
out=base/'输出'
checks=base/'验证'
tmp=base/'运行环境'
html=(src/'dist/index.html').read_text('utf8')
template=(src/'source/template.html').read_text('utf8')
import re
clean=lambda s:re.sub(r'const (swatches|photos)=.*?;|data:image/jpeg;base64,[^\x27]+','',s)
assert clean(template)==clean(html), '模板与构建不同，请先核对版本'
hook='boot()}</script>'
assert html.count(hook)==1
with sync_playwright() as w:
 b=w.chromium.launch(channel='chrome',args=['--enable-gpu'])
 p=b.new_page(viewport={'width':1600,'height':950})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 script=(base/'工具'/'capture.js').read_text('utf8')
 data=html.replace(hook,script+'\n'+hook)
 url='http://127.0.0.1:18779/'
 p.route('**/*',lambda r:r.fulfill(content_type='text/html;charset=utf-8',body=data) if r.request.url==url else r.abort())
 p.goto(url)
 p.wait_for_selector('#raw11:visible')
 p.wait_for_timeout(1800)
 for name,id in [('改造前','raw11'),('改造后','new11')]:
  p.click('#'+id)
  p.wait_for_timeout(600)
  assert p.get_attribute('#'+id,'aria-pressed')=='true'
  if errors:raise RuntimeError(errors)
  info=p.evaluate('()=>window.take()')
  print(name,info,flush=True)
  with (tmp/(name+'.json')).open('w',encoding='utf8') as f:
   for i in range(0,info[0],1500000):f.write(p.evaluate('i=>window.readBlock(i)',i))
 b.close()
