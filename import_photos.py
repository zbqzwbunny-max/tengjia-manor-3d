import sys,shutil,hashlib,json,csv
from pathlib import Path
src=Path(sys.argv[1] if len(sys.argv)>1 else r'E:\2_Workspace\1_设计项目\滕家庄园\滕家庄园照片').resolve()
out=Path(__file__).resolve().parent/'dist'/'photos'
if not src.is_dir() or src==out or src in out.parents:sys.exit('Check photo folder: '+str(src))
out.mkdir(exist_ok=True)
items=[]
for f in sorted(src.rglob('*')):
 if f.suffix.lower() not in ('.jpg','.jpeg','.webp','.png','.gif','.avif','.bmp') or not f.is_file() or f.is_symlink():continue
 rel=f.relative_to(src).as_posix()
 name=hashlib.sha256(rel.encode()).hexdigest()[:24]+f.suffix.lower()
 shutil.copyfile(f,out/name)
 items.append([name,rel])
if not items:sys.exit('No supported images found')
(out.parent/'album.js').write_text('window.album='+json.dumps(items),encoding='utf8')
with open(out.parent/'photo-index.csv','w',newline='',encoding='utf-8-sig') as fp:
 w=csv.writer(fp);w.writerow(['filename','original']);w.writerows((a,"'"+b) for a,b in items)
print('Copied',len(items),'photos to dist/photos. Open dist/album.html')
