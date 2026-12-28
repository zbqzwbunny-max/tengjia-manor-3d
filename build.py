from pathlib import Path
import base64,json,os,csv
os.chdir(Path(__file__).resolve().parent)
s=Path('source/template.html').read_text('utf8')
for name in ('plan','roadside','channel','shell','gates67','passage','hall','survey66','details','kitchen','covers','finishes','reference'):
 token='/* @v56 '+name+' */'
 assert s.count(token)==1,token
 s=s.replace(token,Path('source/v56',name+'.js').read_text('utf8'))
sw={f.stem:base64.b64encode(f.read_bytes()).decode() for f in sorted(Path('source').glob('*.jpg'))}
pattern=sw.pop('pattern6')
sw={k:sw[k] for k in 'mill meadow cement cross gravel straw board sign luck pointer stone brickskin lemon boards'.split()}
photos={}
with open('photo-map.csv',encoding='utf-8-sig') as inp:
 for row in csv.DictReader(inp):
  if not row['id'].strip():continue
  n=int(row['id'])
  f=(Path('dist/photos')/row['filename']).resolve()
  assert f.parent==Path('dist/photos').resolve() and f.is_file() and n not in photos,row
  photos[n]='photos/'+f.name
s=s.replace('__SWATCHES__',json.dumps(sw)).replace('__PATTERN__',pattern).replace('__PHOTOS__',json.dumps(photos))
Path('dist/index.html').write_text(s,'utf8')
print('Built dist/index.html | photo links:',len(photos))

# Local checkout only. Keep private photo paths outside dist and Git.
local_export = Path(__file__).resolve().with_name('export_desktop.py')
if Path('.desktop-preview').is_file():
 import subprocess, sys
 subprocess.run([sys.executable, '-X', 'utf8', str(local_export)], check=True)
