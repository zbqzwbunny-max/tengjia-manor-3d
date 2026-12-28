from pathlib import Path
import sys,json,base64
repo=Path(__file__).resolve().parent
root=repo.parent
sys.path.insert(0,str(repo))
from serve import album,reference_images,local_links
html=(repo/'dist/index.html').read_text(encoding='utf8')
pics=album/'预览'
if (album/'album.js').exists():
 refs={k:(pics/v).as_uri() for k,v in reference_images(0).items() if v and (pics/v).is_file()}
 import re
 for preview,original in json.loads((album/'album.js').read_text('utf8').removeprefix('window.album=')):
  match=re.search(r'/IMG_(875[45]|282[234])(?:\(1\))?\.jpg$',original,re.I)
  if match and re.fullmatch('[a-f0-9]{64}[.]jpg',preview) and (pics/preview).is_file():
   refs[match[1]]=(pics/preview).as_uri()
 if not refs: print("Local album unavailable")
 # file:// textures cannot use a cross-origin file path in WebGL. Only the
 # local desktop copy gets these three previews. Never write them into dist.
 gate_prints={}
 for key,filename in reference_images(0).items():
  if key in ('0797','0900','0858') and filename and re.fullmatch('[a-f0-9]{64}[.]jpg',filename) and (pics/filename).is_file():
   gate_prints[key]='data:image/jpeg;base64,'+base64.b64encode((pics/filename).read_bytes()).decode('ascii')
 html=html.replace('const gatePrint67={}', 'const gatePrint67='+json.dumps(gate_prints))
 links={k:(pics/Path(v).name).as_uri() for k,v in local_links().items()}
 html=html.replace('const photos={};','const photos='+json.dumps(links)+';')
 a=html.index('function comparePhoto56(){')
 b=html.index(' const button=document.createElement',a)
 html=html[:a]+'function comparePhoto56(){\n const localRefs='+json.dumps(refs)+';\n'+html[b:]
 a=html.index(' const all64=')
 b=html.index(' let request63=',a)
 previews=[(pics/v).as_uri() for v,_ in json.loads((album/'album.js').read_text('utf8').removeprefix('window.album=')) if re.fullmatch('[a-f0-9]{64}[.]jpg',v) and (pics/v).is_file()]
 html=html[:a]+' const all64=async()=>'+json.dumps(previews)+'\n'+html[b:]
 a=html.index(' const daylightPhoto63=async')
 b=html.index(' // Preserve album browsing',a)
 html=html[:a]+' const daylightPhoto63=async n=>localRefs[n]\n'+html[b:]
 html=html.replace("img.src='/reference56/'+n+'.jpg'","if(localRefs[n])img.src=localRefs[n];else img.onerror()")
html=html.replace('<head>','<head><script>if(!location.hash)location.hash="inside";</script>',1)
out=root/'滕家庄园沙盘.html'
tmp=out.with_suffix('.html.tmp')
tmp.write_text(html,encoding='utf8')
tmp.replace(out)
print(out.stat().st_size)
