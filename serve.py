from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import webbrowser,sys,re
from urllib.parse import urlsplit
base=Path(__file__).resolve().parent
album=base.parent/'实景照片'
import json,io

def local_links():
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

class Handler(SimpleHTTPRequestHandler):
 def __init__(self,*a,**k):super().__init__(*a,directory=str(base/'dist'),**k)
 def send_head(self):
  if urlsplit(self.path).path in ('/','/index.html'):
   page=(base/'dist/index.html').read_text('utf8')
   data=page.replace('\nconst photos={};','\nconst photos='+json.dumps(local_links())+';').encode()
   self.send_response(200)
   self.send_header('Content-Type','text/html; charset=utf-8')
   self.send_header('Content-Length',str(len(data)))
   self.send_header('Cache-Control','no-store')
   self.end_headers()
   return io.BytesIO(data)
  return super().send_head()
 def translate_path(self,url):
  path=urlsplit(url).path
  if path=='/album.js' and (album/'album.js').is_file():return str(album/'album.js')
  if re.fullmatch('/photos/[a-f0-9]{64}.jpg',path):return str(album/'预览'/path[8:])
  return super().translate_path(url)
if __name__=='__main__':
 with ThreadingHTTPServer(('127.0.0.1',int(sys.argv[1]) if len(sys.argv)>1 else 8765),Handler) as server:
  url='http://127.0.0.1:%d/'%server.server_port
  print(url,url+'album.html',flush=True)
  if '--test' not in sys.argv:webbrowser.open(url)
  try:server.serve_forever()
  except KeyboardInterrupt:pass
