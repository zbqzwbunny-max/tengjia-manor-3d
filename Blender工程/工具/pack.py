from pathlib import Path
import json,base64,struct,sys,io,hashlib
import numpy as np
from PIL import Image
root=Path(__file__).resolve().parents[1]
def raw(s,dtype='<f4'):
 return np.frombuffer(base64.b64decode(s),dtype=dtype)
def pad(b,fill=b'\0'):
 return b+fill*((-len(b))%4)
def write(name):
 src=json.loads((root/'运行环境'/(name+'.json')).read_text('utf8'))
 assert src['before']==(name=='改造前')
 doc=dict(asset=dict(version='2.0',generator='Tengjia local scene exporter'),scene=0,scenes=[dict(nodes=[])],nodes=[],meshes=[],accessors=[],bufferViews=[],materials=[],textures=[],images=[],samplers=[])
 blob=bytearray()
 def view(data):
  v=dict(buffer=0,byteOffset=len(blob),byteLength=len(data))
  doc['bufferViews'].append(v);blob.extend(pad(data))
  return len(doc['bufferViews'])-1
 def acc(arr,typ,code=5126,position=False):
  a=dict(bufferView=view(arr.tobytes()),componentType=code,count=len(arr),type=typ)
  if code==5126:assert np.isfinite(arr).all()
  if code==5121:a['normalized']=True
  if position:a.update(min=arr.min(0).tolist(),max=arr.max(0).tolist())
  doc['accessors'].append(a);return len(doc['accessors'])-1
 def tex(m):
  mime,data=src['images'][m['image']].split(',')
  b=base64.b64decode(data);mime=mime[5:].split(';')[0]
  if m['name'].startswith('garland6') or m['name']=='luck':
   im=Image.open(io.BytesIO(b)).convert('RGBA')
   if m['name']=='luck':
    y,x=np.mgrid[0:im.height,0:im.width]
    im.putalpha(Image.fromarray(np.uint8((abs(x/im.width-.5)+abs(y/im.height-.5)<.491)*255)))
   else:
    y,x=np.mgrid[0:1024,0:256];u=x/255;r=1-abs(2*((1-y/1023)*4%1)-1)
    a,c,h,k=(279,406,371,465) if m['name']=='garland61' else (534,670,550,644)
    xx=((a+(c-a)*u)*(1-r)+(h+(k-h)*u)*r)/1140
    im=Image.fromarray(np.array(im)[np.int32((251+r*247)/855*im.height),np.int32(xx*im.width)])
   stream=io.BytesIO();im.save(stream,'PNG');b=stream.getvalue();mime='image/png'
  with Image.open(io.BytesIO(b)) as im:im.verify()
  i=len(doc['images']);doc['images'].append(dict(name=m['name']+'_'+str(i),mimeType=mime,bufferView=view(b)))
  wrap={1000:10497,1001:33071,1002:33648}
  doc['samplers'].append(dict(wrapS=wrap[m['wrap'][0]],wrapT=wrap[m['wrap'][1]]))
  doc['textures'].append(dict(source=i,sampler=i))
  return i
 for i,m in enumerate(src['materials']):
  pbr=dict(baseColorFactor=[min(1,v) for v in m['color']]+[m['alpha']],roughnessFactor=min(1,m['r']),metallicFactor=min(1,m['metal']))
  if 'image' in m:pbr['baseColorTexture']=dict(index=tex(m))
  mat=dict(name=m['name']+'_'+str(i),pbrMetallicRoughness=pbr,doubleSided=m['side']==2)
  if m['cut'] or m['name']=='luck':mat.update(alphaMode='MASK',alphaCutoff=m['cut'] or .5)
  elif m['alpha']<1 or ('image' in m and m['name']=='MeshBasicMaterial'):mat.update(alphaMode='BLEND')
  if m.get('emit'):mat['emissiveFactor']=np.clip(m['emit'],0,1).tolist()
  doc['materials'].append(mat)
 report={k:v for k,v in src.items() if k not in ('groups','geometry','images','materials')}
 parts=report['parts']={}
 for i,item in enumerate(src['groups']):
  g=src['geometry'][item['g']];m=src['materials'][item['m']]
  data=raw(item['data']).reshape(-1,19)
  P=raw(g['p']).reshape(-1,3);N=raw(g['n']).reshape(-1,3)
  idx=raw(g['idx'],'<u4').reshape(-1,3)
  assert idx.max()<len(P)
  uv=None
  if 'image' in m:
   uv=raw(g['uv']).reshape(-1,2)
   tm=np.array(m['matrix'],dtype='f').reshape(3,3)
   uv=uv@tm[:2,:2]+tm[2,:2]
   if m['flip']:uv[:,1]=1-uv[:,1]
  colors=raw(g['c']).reshape(-1,3) if m['vc'] and 'c' in g else np.ones_like(P)
  # Blender drops vertices unreferenced by triangles. Compact all attributes together.
  used=np.unique(idx)
  if len(used)!=len(P):
   idx=np.searchsorted(used,idx).astype('<u4')
   P,N,colors=P[used],N[used],colors[used]
   if uv is not None:uv=uv[used]
  limit=max(1,350000//len(P))
  for j in range(0,len(data),limit):
   sub=data[j:j+limit];T=sub[:,:16].reshape(-1,4,4)
   R=T[:,:3,:3];pos=(P@R+T[:,3:4,:3]).reshape(-1,3)
   norm=(N@np.linalg.inv(R).transpose(0,2,1)).reshape(-1,3)
   lengths=np.linalg.norm(norm,axis=1)
   norm/=np.maximum(lengths[:,None],1e-20);norm[lengths<1e-16]=[0,1,0]
   co=np.ones((len(sub),len(P),4),dtype='u1')*255
   co[:,:,:3]=np.rint(255*np.clip(colors[None]*sub[:,None,16:],0,1))
   ind=idx[None]+(np.arange(len(sub),dtype='<u4')*len(P))[:,None,None]
   flip=(np.linalg.det(R)<0)^(m['side']==1)
   ind[flip]=ind[flip,:,::-1]
   if m['side']==1:norm*=-1
   title=f'{i:04d}-{j//limit:02d} '+item['name']
   attrs=dict(POSITION=acc(pos,'VEC3',position=True),NORMAL=acc(norm,'VEC3'),COLOR_0=acc(co.reshape(-1,4),'VEC4',5121))
   if uv is not None:attrs['TEXCOORD_0']=acc(np.tile(uv,(len(sub),1)),'VEC2')
   prim=dict(attributes=attrs,indices=acc(ind.reshape(-1),'SCALAR',5125),material=item['m'])
   mi=len(doc['meshes']);doc['meshes'].append(dict(name=title,primitives=[prim]))
   doc['scenes'][0]['nodes'].append(mi);doc['nodes'].append(dict(name=title,mesh=mi))
   parts[title]=dict(vertices=len(pos),faces=ind.size//3,instances=len(sub),mat=doc['materials'][item['m']]['name'],lo=pos.min(0).tolist(),hi=pos.max(0).tolist(),texture=uv is not None)
 doc['buffers']=[dict(byteLength=len(blob))]
 meta=pad(json.dumps(doc,ensure_ascii=False,separators=(',',':')).encode(),b' ')
 dest=root/'输出'/('滕家庄园_'+name+'.glb')
 with dest.open('wb') as f:
  f.write(struct.pack('<4s4I',b'glTF',2,28+len(meta)+len(blob),len(meta),0x4e4f534a));f.write(meta);f.write(struct.pack('<II',len(blob),0x004e4942));f.write(blob)
 report.update(materials=len(doc['materials']),textures=len(doc['textures']),bytes=dest.stat().st_size)
 with dest.open('rb') as f:report['sha256']=hashlib.file_digest(f,'sha256').hexdigest()
 (root/'验证'/(name+'-源数据.json')).write_text(json.dumps(report,ensure_ascii=False,indent=1),'utf8')
 print(name,report['bytes'],len(parts),sum(p['faces'] for p in parts.values()),flush=True)
if __name__=='__main__':
 for name in sys.argv[1:] or ['改造前','改造后']:write(name)
