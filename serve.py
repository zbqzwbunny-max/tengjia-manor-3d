from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import webbrowser,sys,re
from urllib.parse import urlsplit
base=Path(__file__).resolve().parent
album=base.parent/'实景照片'
# Optional private path for an isolated local checkout. Never embedded in dist.
album_hint=base/'.env.album'
if album_hint.is_file():
 candidate=Path(album_hint.read_text('utf-8-sig').strip())
 if candidate.is_absolute() and (candidate/'album.js').is_file():album=candidate
import json,io
from functools import lru_cache

def local_links():
 index=album/'album.js'
 return _links(index.stat().st_mtime_ns) if index.is_file() else {}

@lru_cache(maxsize=1)
def _links(mtime):
 index=album/'album.js'
 if not index.exists():return {}
 rows=json.loads(index.read_text('utf8').removeprefix('window.album='))
 labels={108:'0152',109:'0153',110:'0154',191:'2840',193:'2842',165:'2824',
         204:'2856',208:'2860',210:'2862',611:'9379',609:'9377',613:'9381'}
 links={}
 for point,code in labels.items():
  pattern=rf'dji_fly_.*_{code}_.*' if point<111 else 'IMG_'+code
  matches={fn for fn,name in rows if re.fullmatch(pattern,Path(name).stem,re.I)}
  if len(matches)==1:links[point]='photos/'+matches.pop()
 return links

@lru_cache(maxsize=1)
def reference_images(mtime):
 rows=json.loads((album/'album.js').read_text('utf8').removeprefix('window.album='))
 images={}
 for preview,original in rows:
  name=Path(original)
  match=re.fullmatch(r'IMG_([0-9]{4})(?:\(1\))?\.jpg',name.name,re.I)
  if (match and name.parent.name.upper()=='JPG' and 702<=int(match[1])<=950
      and re.fullmatch(r'[a-f0-9]{64}\.jpg',preview)):
   images[match[1]]=preview if match[1] not in images else None
 return images

class Handler(SimpleHTTPRequestHandler):
 def __init__(self,*a,**k):super().__init__(*a,directory=str(base/'dist'),**k)
 def send_head(self):
  path=urlsplit(self.path).path
  if path in ('/','/index.html','/offline56.js'):
   if path=='/offline56.js':
    data=(base/'offline56.js').read_bytes()
   else:
    page=(base/'dist/index.html').read_text('utf8')
    boot='''<script>
if(location.origin==='http://127.0.0.1:8877' && 'serviceWorker' in navigator){
  (async()=>{
    await navigator.serviceWorker.register('/offline56.js');
    await navigator.serviceWorker.ready;
    const response=await fetch('/index.html',{cache:'no-store'});
    if(response.ok && response.headers.get('X-Manor')==='V56'){
      await (await caches.open('manor-v56-preview')).put('/',response);
    }
  })().catch(()=>{});
}
</script>'''
    page=page.replace('</head>',boot+'</head>',1)
    data=page.replace('\nconst photos={};','\nconst photos='+json.dumps(local_links())+';').encode()
   self.send_response(200)
   self.send_header('X-Manor','V56')
   self.send_header('Content-Type','text/javascript; charset=utf-8' if path=='/offline56.js' else 'text/html; charset=utf-8')
   self.send_header('Content-Length',str(len(data)))
   self.send_header('Cache-Control','no-store')
   self.end_headers()
   return io.BytesIO(data)
  return super().send_head()
 def translate_path(self,url):
  path=urlsplit(url).path
  key=re.fullmatch(r'/reference56/([0-9]{4})\.jpg',path)
  if key and (album/'album.js').is_file():
   preview=reference_images((album/'album.js').stat().st_mtime_ns).get(key[1])
   if preview:return str(album/'预览'/preview)
  if path=='/album.js' and (album/'album.js').is_file():return str(album/'album.js')
  if re.fullmatch('/photos/[a-f0-9]{64}.jpg',path):return str(album/'预览'/path[8:])
  return super().translate_path(url)
if __name__=='__main__':
 with ThreadingHTTPServer(('127.0.0.1',int(sys.argv[1]) if len(sys.argv)>1 else 8765),Handler) as server:
  url='http://127.0.0.1:%d/'%server.server_port
  print(url,url+'album.html',flush=True)
  if '--test' not in sys.argv:webbrowser.open(url+('#inside' if '--inside' in sys.argv else ''))
  try:server.serve_forever()
  except KeyboardInterrupt:pass
