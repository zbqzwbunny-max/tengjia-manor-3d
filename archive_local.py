from pathlib import Path
import hashlib,shutil,json,os
from PIL import Image,ImageOps
import pillow_heif
pillow_heif.register_heif_opener()
root=Path(__file__).resolve().parent.parent
album=root/'实景照片'
out=album/'预览'
out.mkdir(parents=True,exist_ok=True)
def sha(p):
 with p.open('rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
rows=[]
with (album/'sha256.txt').open('w',encoding='utf8') as log:
 for name in ['滕家庄园照片','滕家庄园照片2']:
  for p in sorted((root.parent/name).rglob('*')):
   if not p.is_file() or p.is_symlink():continue
   rel=p.relative_to(root.parent)
   dest=album/rel
   dest.parent.mkdir(parents=True,exist_ok=True)
   if not dest.exists():shutil.copy2(p,dest)
   digest=sha(p)
   if sha(dest)!=digest:raise ValueError(rel)
   print(digest,rel,file=log,flush=True)
   if p.suffix.lower() not in ['.jpg','.jpeg','.png','.heic']:continue
   fn=digest+'.jpg'
   if not (out/fn).exists():
    try:
     with Image.open(dest) as im:
      im.draft('RGB',(1280,1280))
      im.thumbnail((1600,1600))
      ImageOps.exif_transpose(im).convert('RGB').save(out/fn,quality=86)
    except Exception as e:print(p.name,e,flush=True);continue
   rows.append([fn,rel.as_posix()])
   if len(rows)%50==0:(album/'album.js').write_text('window.album='+json.dumps(rows),'utf8')
(album/'album.js').write_text('window.album='+json.dumps(rows),'utf8')
print(len(rows))
