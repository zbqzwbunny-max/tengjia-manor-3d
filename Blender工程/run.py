"""Local-only pipeline. Each export runs in a separate directory."""
import os,shutil,sys,subprocess,datetime,hashlib
from pathlib import Path
base=Path(__file__).resolve().parent
source=base.parent if (base.parent/'source/template.html').is_file() else base.parent/'项目源代码'
blender=Path(os.getenv('BLENDER_EXE') or shutil.which('blender') or r'D:\1_Apps\steam\steamapps\common\Blender\blender.exe')
if not blender.is_file():raise FileNotFoundError(blender)
env=os.environ.copy()
env['MANOR_SOURCE']=str(source)
env['PYTHONPATH']=str(source.parent/'历史版本备份'/'testlib')+os.pathsep+env.get('PYTHONPATH','')
env['OPENBLAS_NUM_THREADS']='1'
def hashes():
 return [hashlib.sha256((source/f).read_bytes()).hexdigest() for f in ('source/template.html','dist/index.html')]
before=hashes()
def run(*args):
 print(' '.join(map(str,args)),flush=True)
 subprocess.run(args,env=env,cwd=work,check=True)
def py(f):
 run(sys.executable,'-X','utf8',work/'工具'/f)
if sys.argv[1:]==['--check']:
 work=base
 py('audit.py')
elif not sys.argv[1:]:
 work=base/'再次导出'/datetime.datetime.now().strftime('%Y%m%d_%H%M%S')
 work.mkdir(parents=True,exist_ok=False)
 for d in ['输出','运行环境','验证']:(work/d).mkdir()
 shutil.copytree(base/'工具',work/'工具',ignore=shutil.ignore_patterns('__pycache__'))
 py('export.py')
 py('pack.py')
 for state in ['改造前','改造后']:
  run(blender,'--background','--factory-startup','--python-exit-code','1','-P',work/'工具'/'validate.py','--',state,'--render')
 py('audit.py')
else:raise SystemExit('run.py [--check]')
assert before==hashes(),'导出期间源文件发生变化，请核对'
print('OK',work/'输出')
