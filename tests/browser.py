"""From repository root, run python tests/browser.py [port] with Playwright and Chrome installed."""
import json,sys,io,os,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
base='http://127.0.0.1:'+str(int(sys.argv[1]) if len(sys.argv)>1 else 8877)+'/'
browser_path=shutil.which('chrome') or os.getenv('MANOR_CHROME',r'C:\Program Files\Google\Chrome\Application\chrome.exe')
assert Path('dist/index.html').is_file()
offline='--in-process' in sys.argv
if offline:
 sys.path.insert(0,str(Path.cwd()))
 from serve import Handler
 def read_local(path):
  h=Handler.__new__(Handler)
  h.path=path
  h.directory=str(Path('dist').resolve())
  h.request_version='HTTP/1.1'
  h.requestline='GET '+path+' HTTP/1.1'
  h.command='GET'
  h.headers={}
  h.wfile=io.BytesIO()
  h.log_request=lambda *args: None
  with h.send_head() as stream:return stream.read()
 if Path('.env.album').exists():
  for n in range(702,951):
   assert read_local('/reference56/%04d.jpg'%n).startswith(b'\xff\xd8')
  print('249 reference previews verified',flush=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=browser_path,headless=True,args=['--disable-background-networking','--enable-unsafe-swiftshader'])
 page=b.new_page(viewport={'width':1240,'height':780})
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('console',lambda m:errors.append(m.text[:650]) if m.type=='error' else None)
 # Test handle added only to this page, never to built output.
 def route(r):
  if r.request.url==base:
   body=read_local('/').decode('utf8') if offline else r.fetch().text()
   hook="""window.audit56={renew64:()=>{old10=false;render10();walk(4);return in10&&!old10},cad56,world,cam,eye,rend,step,roomView50,localXZ,boundary,walkGrid,entrances,floor55,applyBase,rooms50,moveThroughDoors,clearMotion,drive:(k,angle,n)=>{yaw=angle;keys={[k]:1};for(let i=0;i<n;i++)step(1/60);clearMotion()},start:(x,z)=>{eye.set(9.68+x*.8,2,24.9+z*.9);step(0)}};"""
   r.fulfill(content_type='text/html; charset=utf-8',body=body.replace("function link50(){",hook+"function link50(){"))
  elif offline and r.request.url.startswith(base+'reference56/'):
   r.fulfill(content_type='image/jpeg',body=read_local('/'+r.request.url[len(base):]))
  elif offline and (r.request.url==base+'album.js' or r.request.url.startswith(base+'photos/')):
   r.fulfill(content_type='application/javascript' if r.request.url.endswith('.js') else 'image/jpeg',body=read_local('/'+r.request.url[len(base):]))
  elif r.request.url.startswith((base,'data:','blob:')):r.continue_()
  else:r.abort()
 page.route('**/*',route)
 page.goto(base+'#inside',timeout=90000)
 page.wait_for_function("!!window.audit56",timeout=60000)
 out=page.evaluate(Path('tests/walk.js').read_text('utf8'))
 print(json.dumps({**out,'tables':len(out['tables'])},ensure_ascii=False),flush=True)
 assert out['gl'] and not out['points']
 assert all(row[0] and abs(row[2]-1.63)<.02 for row in out['paths'].values())
 assert len(out['probes'])==5 and not any(row[1] for row in out['probes'])
 assert out['tables'] and all(r==[.8,.8] for r in out['tables'])
 assert all(out['solid'])
 assert len(out['tables'])==36 and out['seats70']==360
 print(len(out['paths']),'walks, 10 partitions, 36 tables and 360 seats passed',flush=True)
 def position():
  return page.evaluate('()=>{let a=audit56;return a.localXZ(a.eye.x,a.eye.z)}')
 # Keyboard dispatched by the browser, independent of the deterministic route simulation.
 x0=position()[0]
 print("Key W",flush=True)
 page.keyboard.down('w')
 page.wait_for_function("x=>audit56.localXZ(audit56.eye.x,audit56.eye.z)[0]<x-.10",arg=x0,timeout=20000)
 page.keyboard.up('w')
 print("Key R",flush=True)
 page.keyboard.press('r')
 assert abs(position()[0]-x0)<.01
 # Each dedicated viewpoint must select its own door, including D2 opposite the grille.
 for i in range(1,6):
  page.select_option('#select50','gate'+str(i))
  print('Testing D'+str(i),page.locator('#doorText').text_content(),flush=True)
  page.wait_for_function("i=>document.querySelector('#doorText').textContent.includes('D'+i)",arg=i,timeout=8000)
  for state in [i!=2,i==2]:
   page.keyboard.press('e')
   page.wait_for_function("([i,state])=>audit56.entrances().some(d=>d.gate67===i&&d.lock===state&&d.t===Number(state))",arg=[i,state],timeout=12000)
  page.click('#doorMode')
 print('Five shutter HUD targets, E open/close and automatic reset passed',flush=True)
 page.click('#front68')
 for i in range(1,6):
  page.select_option('#select50','gate'+str(i))
  assert page.evaluate("""i=>{
    const {cad56,eye,cam,localXZ}=audit56
    const [u,v]=localXZ(eye.x,eye.z),g=cad56.gateProfiles[i-1]
    return Math.abs(u-cad56.px(g.axis))<.01&&Math.abs(v-cad56.pz(cad56.passage.front))<.01&&cam.view?.enabled&&
      Math.abs(cam.rotation.x)<.001&&Math.abs(cam.rotation.y)<.001
  }""", i),i
 page.select_option('#select50','corridor')
 assert page.evaluate("!audit56.cam.view?.enabled")
 print('Five level front views and camera reset passed',flush=True)
 for key in ['corridor','passageWest','passageEast','passageEnd','gate4']:
  page.select_option('#select50',key)
  assert not page.locator('#sizes69').is_visible()
  page.click('#measure69')
  assert page.locator('#sizes69 tbody tr').count()==4
  assert '照片估算' in page.locator('#sizes69').inner_text()
  assert 'D4' in page.locator('#sizes69').inner_text()
  page.click('#measure69')
 print('Corridor views and estimated dimensions passed',flush=True)
 for key in ['banquet','hallRoof','hallSteel','hallTable','hallStep','reversehall']:
  page.select_option('#select50',key)
  assert page.locator('#measure69').inner_text()=='宴会厅尺寸'
  page.click('#measure69')
  assert '36 桌' in page.locator('#sizes69').inner_text()
  assert page.locator('#sizes69 tbody tr').count()==3
  page.click('#measure69')
 page.click('#table50')
 assert page.evaluate("audit56.world.children.filter(g=>g.userData.zone==='宴席试排').every(g=>!g.visible)")
 page.click('#table50')
 assert page.evaluate("audit56.world.children.some(g=>g.userData.zone==='宴席试排'&&g.visible)")
 print('Hall, steel inspection, stages, seating and dimensions passed',flush=True)
 for key,expected in [('dining','3 组大窗'),('woodbay','无隔门'),('private2','粉圆桌'),('private3','蓝圆桌'),('private4','左半跨'),('ink4','四联墨画'),('sidehall','柱轴')]:
  page.select_option('#select50',key)
  assert not page.locator('#sizes69').is_visible()
  page.click('#measure69')
  sizes=page.locator('#sizes69')
  assert expected in sizes.inner_text() and '照片估算' in sizes.inner_text()
  assert sizes.evaluate('e=>e.scrollWidth<=e.clientWidth')
  page.click('#measure69')
 print('Left dining hall and four room dimensions passed',flush=True)
 page.select_option('#select50','serviceexit')
 print("E control",page.locator("#doorHud").is_visible(),flush=True)
 page.keyboard.press('e')
 page.wait_for_function("()=>audit56.entrances().some(d=>d.name.includes('后厨')&&d.lock===false)")
 print("E control",page.locator("#doorHud").is_visible(),flush=True)
 page.keyboard.press('e')
 page.wait_for_function("()=>audit56.entrances().some(d=>d.name.includes('后厨')&&d.lock===true)")
 if Path('.env.album').exists() or Path('../实景照片/album.js').is_file():
  page.keyboard.press('p')
  page.wait_for_function("()=>document.querySelector('#ref56 img').naturalWidth>0")
  assert page.locator('#ref56 img').get_attribute('src').endswith('0889.jpg')
  page.keyboard.press('BracketRight')
  assert page.locator('#ref56 img').get_attribute('src').endswith('0890.jpg')
  page.keyboard.press('p')
  assert not page.locator('#ref56').is_visible()
  for key,number in [('roadcorner','8755'),('annexside','2822'),('pondcorner','0918')]:
   page.select_option('#select50',key)
   page.keyboard.press('p')
   page.wait_for_function('''n=>{const img=document.querySelector('#ref56 img')
    return !img.hidden&&img.complete&&img.naturalWidth>0&&document.querySelector('#ref56 span').textContent.includes(n)}''',arg=number,timeout=7000)
   page.keyboard.press('p')
  page.keyboard.press('p')
  page.select_option('#ref56 select','album')
  page.wait_for_function("()=>document.querySelector('#ref56 span').textContent.includes('本机相片') && document.querySelector('#ref56 img').naturalWidth>0")
  page.select_option('#ref56 select','reception')
  page.wait_for_function("()=>document.querySelector('#ref56 img').src.endsWith('0908.jpg') && document.querySelector('#ref56 img').naturalWidth>0")
  page.keyboard.press('p')
 page.locator('#return50').click()
 page.locator('#table50').click()
 assert page.locator('#table50').get_attribute('aria-pressed')=='false'
 page.locator('#table50').click()
 page.locator('#home50').click()
 assert page.evaluate("!document.body.classList.contains('indoor50')")
 page.wait_for_timeout(900)
 assert page.evaluate("audit56.renew64()")
 renewed=page.evaluate("""()=> {
   const {start,drive,localXZ,eye}=audit56
   return [[60,146.46,-Math.PI/2,65],[65,145.53,-Math.PI/2,109],[61,97.65,-Math.PI/2,115],[60,149.12,0,141],[87.46,146,0,141]].map(([x,z,angle,goal])=>{
    start(x,z)
    const axis=angle===0?1:0,d=axis?-1:1
    let i=0
    while((goal-localXZ(eye.x,eye.z)[axis])*d>.08&&i++<300)drive('w',angle,5)
    return i<=300
   })
 }""")
 assert all(renewed),renewed
 print('Renovated scene: 5 routes passed',flush=True)
 assert not errors,errors
 print('Browser input, E toggle, R reset, tables, exit and WebGL passed')
 b.close()
