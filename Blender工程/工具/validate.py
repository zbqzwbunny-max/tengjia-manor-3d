import bpy,sys,json,numpy as np,mathutils,time,os
from pathlib import Path
base=Path(__file__).resolve().parents[1]
name=sys.argv[sys.argv.index('--')+1]
path=base/'输出'/('滕家庄园_'+name+'.glb')
vd=base/'验证'
src=json.loads((vd/(name+'-源数据.json')).read_text('utf8'))
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene
s.unit_settings.system='METRIC'
s.unit_settings.scale_length=1
start=time.time()
assert 'FINISHED' in bpy.ops.import_scene.gltf(filepath=str(path),import_pack_images=True,merge_vertices=False)
print('Import done',time.time()-start,flush=True)
bpy.context.view_layer.update()
objs=[o for o in s.objects if o.type=='MESH']
errors=[];bounds={};maxerr=0;verts=faces=uvs=colors=0
for o in objs:
 k=o.name
 if k not in src['parts']:errors.append(('name',k));continue
 ref=src['parts'][k];mesh=o.data
 box=np.array([o.matrix_world@mathutils.Vector(v) for v in o.bound_box])
 lo=box.min(0);hi=box.max(0);bounds[k]=[lo.tolist(),hi.tolist()]
 x,y,z=ref['lo'];a,b,c=ref['hi']
 err=float(np.max(np.abs(np.array([[x,-c,y],[a,-z,b]])-[lo,hi])))
 maxerr=max(err,maxerr)
 if err>0.0001:errors.append(('bounds',k,err))
 verts+=len(mesh.vertices);faces+=len(mesh.polygons)
 if len(mesh.polygons)!=ref['faces'] or len(mesh.vertices)!=ref['vertices']:errors.append(('mesh',k,len(mesh.vertices),len(mesh.polygons)))
 mat=o.active_material
 if not mat or mat.name!=ref['mat']:errors.append(('material',k,mat.name if mat else None,ref['mat']))
 if mesh.color_attributes:colors+=1
 else:errors.append(('color',k))
 if ref['texture']:
  uvs+=1
  images=[n.image for n in mat.node_tree.nodes if n.type=='TEX_IMAGE' and n.image]
  if not mesh.uv_layers or not images or any(not im.packed_file or not min(im.size) for im in images):errors.append(('texture',k))
if len(objs)!=len(src['parts']):errors.append(('count',len(objs)))
def ext(boxes):
 q=np.array(boxes);low=q[:,0,:].min(0);high=q[:,1,:].max(0)
 return dict(lo=low.tolist(),hi=high.tolist(),size=(high-low).tolist())
zones={k:ext([b for a,b in bounds.items() if a.split(' ',1)[1]==k]) for k in set(a.split(' ',1)[1] for a in bounds)}
report=dict(version=bpy.app.version_string,objects=len(objs),vertices=verts,triangles=faces,materials=len(set(o.active_material.name for o in objs)),packed_images=len([im for im in bpy.data.images if im.packed_file]),textured_objects=uvs,colored_objects=colors,max_error=maxerr,extent=ext(list(bounds.values())),errors=errors)
print(str(report)[:1300],flush=True)
report.update(zones=zones,bounds=bounds)
(vd/(name+'-Blender.json')).write_text(json.dumps(report,ensure_ascii=False,indent=1),'utf8')
assert not errors
if '--render' in sys.argv:
 s.render.engine='CYCLES'
 s.cycles.samples=5;s.cycles.use_denoising=True;s.cycles.max_bounces=3
 pref=bpy.context.preferences.addons['cycles'].preferences
 pref.compute_device_type='OPTIX';pref.get_devices()
 for d in pref.devices:d.use=d.type=='OPTIX'
 if any(d.use for d in pref.devices):s.cycles.device='GPU'
 print([(d.name,d.use) for d in pref.devices],flush=True)
 s.world=bpy.data.worlds.new('Daylight');s.world.use_nodes=True
 bg=s.world.node_tree.nodes.get('Background');bg.inputs[0].default_value=(.83,.89,1,1);bg.inputs[1].default_value=.72
 light=bpy.data.lights.new('Sun','SUN');light.energy=3.2;light.angle=.085;light.color=(1,.9,.76)
 sun=bpy.data.objects.new('Sun',light);s.collection.objects.link(sun)
 sun.rotation_euler=mathutils.Vector((.45,.55,-1)).to_track_quat('-Z','Y').to_euler()
 s.render.resolution_x=1600;s.render.resolution_y=1000;s.render.resolution_percentage=100
 cam=bpy.data.cameras.new('Overview');cam.type='ORTHO';cam.ortho_scale=316;cam.clip_end=1500
 ob=bpy.data.objects.new('Overview',cam);s.collection.objects.link(ob);s.camera=ob
 ob.location=(350,-240,290);ob.rotation_euler=(mathutils.Vector((66,-127,0))-ob.location).to_track_quat('-Z','Y').to_euler()
 s.render.filepath=str(vd/(name+'-全园.png'));bpy.ops.render.render(write_still=True)
