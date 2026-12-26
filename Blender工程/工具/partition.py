"""Partition a local export by whole instances. The original binary is read-only."""
from pathlib import Path
import json,struct,hashlib,numpy as np
regions=['01 入口与停车','02 婚礼草坪与藤廊','03 宴会建筑群','04 风车花谷','05 马场与花田','06 后园与办公','07 滨河后勤','08 地形与道路']
zones=[
 '门楼 门楼小鸭 进场路 停车区 车辆',
 '婚礼草坪 藤廊 藤廊前场 草坪侧栏 喜庆灯笼',
 '宴会厅外墙 路侧附房 白顶内景 中廊内景 光伏内景 宴会厅白顶 深色网格屋面 厅外通道',
 '风车草坪 草坪长棚 踏石草地',
 '花田',
 '水车花园 后园办公区 后场活动棚',
 '河岸后勤通道 河边动物棚 沿河附房',
 '河岸与地形 岸线 主路']
building={'白顶内景':'千人宴会厅','宴会厅白顶':'千人宴会厅','深色网格屋面':'光伏厅','光伏内景':'光伏厅','中廊内景':'中廊','宴会厅外墙':'共用外墙','门楼小鸭':'入口门楼','门楼':'入口门楼','停车区':'停车场','车辆':'停车场','草坪侧栏':'婚礼草坪','喜庆灯笼':'婚礼草坪','藤廊前场':'藤廊','岸线':'河岸与地形'}
def region(x,z):
 if z>=223:return 0
 if x>=106 and 10<z<148:return 6
 if z>=152:return 0 if x<48 and z>=164 else 3 if x<48 else 1
 if x<48:return 3 if z>15 else 5
 if z>=110:return 2
 if z>=57:return 4
 return 5
def split(file,src,tmp):
 with file.open('rb') as f:assert hashlib.file_digest(f,'sha256').hexdigest()==src['sha256']
 with file.open('rb') as f:
  f.seek(12);n,_=struct.unpack('<II',f.read(8));old=json.loads(f.read(n));f.read(8);raw=f.read()
 doc={**old,'nodes':[],'meshes':[],'accessors':[],'bufferViews':[],'scenes':[{'nodes':[]}]}
 buf=bytearray()
 def store(b):
  i=len(doc['bufferViews']);doc['bufferViews'].append(dict(buffer=0,byteOffset=len(buf),byteLength=len(b)))
  buf.extend(b);buf.extend(b'\0'*((-len(buf))%4));return i
 def get(i):
  v=old['bufferViews'][i];start=v['byteOffset'];return memoryview(raw)[start:start+v['byteLength']]
 for im in doc['images']:im['bufferView']=store(get(im['bufferView']))
 def read(i):
  a=old['accessors'][i];return np.frombuffer(get(a['bufferView']),{5126:'<f4',5121:'u1',5125:'<u4'}[a['componentType']]).reshape(a['count'],-1)
 def put(i,a):
  spec=dict(old['accessors'][i],bufferView=store(a.tobytes()),count=len(a))
  if 'min' in spec:spec.update(min=a.min(0).tolist(),max=a.max(0).tolist())
  doc['accessors'].append(spec);return len(doc['accessors'])-1
 info={}
 for mesh in old['meshes']:
  key=mesh['name'];zone=key.split(' ',1)[1];ref=src['parts'][key];n=ref['instances']
  prim=mesh['primitives'][0];attrs=prim['attributes'];pos=read(attrs['POSITION']).reshape(n,-1,3)
  ind=read(prim['indices']).reshape(n,-1);nv=pos.shape[1]
  dynamic=zone.startswith(('改造_','花境_','绿化_'))
  if dynamic:
   centers=(pos.min(1)+pos.max(1))/2
   ids=np.array([region(x,z) for x,y,z in centers])
   bucket='改造构件' if zone.startswith('改造') else ('花境' if zone.startswith('花境') else '绿化')
   label=zone.split('_')[1] if bucket!='改造构件' else '新增设施'
  else:
   if zone.startswith('马场'):zone='马匹与骑手';r=4
   else:r=next(i for i,t in enumerate(zones) if zone in t.split())
   ids=np.full(n,r);bucket=building.get(zone,zone);label=zone
  for r in np.unique(ids):
   rows=np.where(ids==r)[0];num=len(rows)
   idx=ind[rows].astype(np.int64)-rows[:,None]*nv
   assert idx.min()>=0 and idx.max()<nv
   idx=(idx+np.arange(num)[:,None]*nv).astype('<u4').reshape(-1,1)
   out={}
   for semantic,i in attrs.items():
    arr=read(i);a=arr.reshape(n,nv,-1)[rows].reshape(num*nv,-1)
    out[semantic]=put(i,a)
   ip=put(prim['indices'],idx);title='M%04d'%len(info)
   xyz=pos[rows].reshape(-1,3)
   info[title]=dict(region=int(r),bucket=bucket,label=label,key=key,n=num,lo=xyz.min(0).tolist(),hi=xyz.max(0).tolist(),v=len(xyz),f=len(idx)//3)
   mi=len(doc['meshes']);doc['meshes'].append(dict(name=title,primitives=[dict(attributes=out,indices=ip,material=prim['material'])]))
   doc['nodes'].append(dict(name=title,mesh=mi));doc['scenes'][0]['nodes'].append(mi)
 doc['buffers']=[dict(byteLength=len(buf))]
 data=json.dumps(doc,ensure_ascii=False,separators=(',',':')).encode();data+=b' '*((-len(data))%4)
 with tmp.open('wb') as f:
  f.write(struct.pack('<4s4I',b'glTF',2,28+len(data)+len(buf),len(data),0x4e4f534a));f.write(data);f.write(struct.pack('<II',len(buf),0x004e4942));f.write(buf)
 return info
