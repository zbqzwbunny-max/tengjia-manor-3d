from pathlib import Path
import numpy as np, json, hashlib, base64
root=Path(__file__).resolve().parents[1]
def read(path):
 return json.loads(path.read_text('utf8'))
def audit(name):
 vd=root/'验证'
 snap=read(root/'运行环境'/(name+'.json'))
 src=read(vd/(name+'-源数据.json'))
 bl=read(vd/(name+'-Blender.json'))
 assert not bl['errors'] and bl['materials']==src['materials'] and bl['packed_images']==src['textures']
 with (root/'输出'/('滕家庄园_'+name+'.glb')).open('rb') as f:
  assert hashlib.file_digest(f,'sha256').hexdigest()==src['sha256']
 # Independently transform original vertices using double precision and Blender coordinate axes.
 error=0.;cnt=0
 for i,group in enumerate(snap['groups']):
  g=snap['geometry'][group['g']]
  ids=np.unique(np.frombuffer(base64.b64decode(g['idx']),'<u4'))
  xyz=np.frombuffer(base64.b64decode(g['p']),'<f4').reshape(-1,3)[ids]
  xyz=np.column_stack((xyz,np.ones(len(xyz))))
  matrices=np.frombuffer(base64.b64decode(group['data']),'<f4').reshape(-1,19)[:,:16].reshape(-1,4,4).transpose(0,2,1)
  start=0
  for key,ref in src['parts'].items():
   if not key.startswith(f'{i:04d}-'):continue
   n=ref['instances'];mt=matrices[start:start+n]
   coords=np.einsum('nij,vj->nvi',mt[:,[0,2,1]],xyz).reshape(-1,3)
   coords[:,1]*=-1
   err=np.max(np.abs(np.array([coords.min(0),coords.max(0)])-bl['bounds'][key]))
   assert err<.0001,(key,err)
   error=max(float(err),error);start+=n;cnt+=n
  assert start==group['count']
 print(name,cnt,error)
 return dict(sha256=src['sha256'],instances=cnt,max_source_blender_error=error,objects=bl['objects'],triangles=bl['triangles'],materials=bl['materials'],images=bl['packed_images'],extent=bl['extent'],zones=bl['zones'])
if __name__=='__main__':
 a,b=map(audit,['改造前','改造后'])
 keys=['门楼小鸭','宴会厅白顶','深色网格屋面','进场路','河岸与地形']
 for k in keys:assert a['zones'][k]==b['zones'][k],k
 assert '改造_renew' not in a['zones'] and '改造_renew' in b['zones']
 log={'改造前':a,'改造后':b,'unchanged':keys}
 (root/'验证'/'位置复核.json').write_text(json.dumps(log,ensure_ascii=False,indent=1),'utf8')
