from pathlib import Path
import json,bpy,mathutils,numpy as np,sys,collections
p=Path(bpy.data.filepath);root=p.parents[1];n=p.stem.split('_')[-1]
vd=root/'验证';load=lambda suffix:json.loads((vd/(n+suffix+'.json')).read_text('utf8'))
src=load('-源数据');ref=load('-工程清单');s=bpy.context.scene
objs=[o for o in s.objects if o.type=='MESH'];assert len(objs)==len(ref)
seen=collections.defaultdict(set);stats=collections.Counter();verts=faces=uvs=0;err=0
assert set(o['校验编号'] for o in objs)==set(ref)
for o in objs:
 a=ref[o['校验编号']];r=src['parts'][a['key']];m=o.data
 assert len(o.users_collection)==1 and o.visible_get() and o.is_editable and m.is_editable and not o.hide_select,o.name
 assert len(m.vertices)==a['v'] and len(m.polygons)==a['f'] and m.color_attributes,o.name
 mat=o.active_material;assert mat['源材质']==r['mat'] and mat.node_tree
 seen[mat.name].add(o.users_collection[0].name)
 if r['texture']:
  images=[t.image for t in mat.node_tree.nodes if t.type=='TEX_IMAGE']
  assert images and m.uv_layers and all(im.packed_file and min(im.size)>0 for im in images),o.name
  uvs+=1
 pts=np.array([o.matrix_world@mathutils.Vector(v) for v in o.bound_box])
 x,y,z=a['lo'];X,Y,Z=a['hi']
 err=max(err,float(np.max(abs(np.array([[x,-Z,y],[X,-z,Y]])-[pts.min(0),pts.max(0)]))))
 verts+=len(m.vertices);faces+=len(m.polygons);stats[o['区域']]+=1
assert err<.0001 and len(stats)==8 and all(len(v)==1 for v in seen.values())
assert verts==sum(v['vertices'] for v in src['parts'].values()) and faces==sum(v['faces'] for v in src['parts'].values())
assert s.camera and not s.camera.hide_render and not bpy.data.libraries
assert all(i.packed_file for i in bpy.data.images if i.source=='FILE' and i.users)
duck=next(o for o in objs if '门楼小鸭' in o.name)
bpy.context.view_layer.objects.active=duck;duck.select_set(True)
assert 'FINISHED' in bpy.ops.object.mode_set(mode='EDIT')
assert 'FINISHED' in bpy.ops.object.mode_set(mode='OBJECT')
duck.select_set(False)
summary=dict(file=p.name,bytes=p.stat().st_size,areas=dict(stats),collections=len(bpy.data.collections),objects=len(objs),vertices=verts,triangles=faces,materials=len(seen),images=sum(bool(i.packed_file) for i in bpy.data.images),uvs=uvs,maxError=err,editTest=duck.name)
print('CHECK',summary,flush=True)
(vd/(n+'-工程复核.json')).write_text(json.dumps(summary,ensure_ascii=False,indent=2),'utf8')
s.render.resolution_percentage=55;s.cycles.samples=3;s.cycles.max_bounces=3
pref=bpy.context.preferences.addons['cycles'].preferences;pref.compute_device_type='OPTIX';pref.get_devices()
for d in pref.devices:d.use=d.type=='OPTIX'
if any(d.use for d in pref.devices):s.cycles.device='GPU'
s.render.filepath=str(vd/(n+'-工程预览.png'));bpy.ops.render.render(write_still=True)
