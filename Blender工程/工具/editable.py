import sys,tempfile,json,bpy,mathutils,numpy as np
from pathlib import Path
here=Path(__file__).resolve().parent
sys.path.insert(0,str(here))
from partition import split,regions
root=here.parent
name=sys.argv[sys.argv.index('--')+1]
src=json.loads((root/'验证'/(name+'-源数据.json')).read_text('utf8'))
dest=root/'可编辑工程'/('滕家庄园_'+name+'.blend')
if dest.exists():raise FileExistsError(dest)
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene;s.name='滕家庄园 · '+name;s.unit_settings.system='METRIC';s.unit_settings.scale_length=1
with tempfile.TemporaryDirectory(dir=root/'运行环境') as t:
 tmp=Path(t)/'model.glb'
 info=split(root/'输出'/('滕家庄园_'+name+'.glb'),src,tmp)
 assert 'FINISHED' in bpy.ops.import_scene.gltf(filepath=str(tmp),import_pack_images=True,merge_vertices=False)
objs=list(s.objects)
assert len(objs)==len(info)
def collection(parent,title,c):
 col=bpy.data.collections.new(title);parent.children.link(col);col.color_tag='COLOR_%02d'%c;return col
areas=[collection(s.collection,x,i+1) for i,x in enumerate(regions)]
groups={};mats={}
roles={'main':'主体','pane':'玻璃','glass50':'室内玻璃','shade':'投影','silk':'丝绸','garland60':'装饰带A','garland61':'装饰带B','fabric50':'布艺','oak50':'木饰面','bulb50':'灯泡','brick50':'墙砖','stone50':'室内石材','tile53':'瓷砖','lamp':'灯具','floret':'花饰','water':'水面','board':'木板','straw':'草编','brickskin':'砖饰面','cement':'水泥','meadow':'草地','turf':'草坪','gravel':'砾石','stone':'石材','sand46':'沙地','sign':'招牌','pointer':'指示牌','mill':'风车','rootVolume':'根部','cross':'装饰','MeshBasicMaterial':'图牌','MeshStandardMaterial':'表面','luck':'福字'}
def getgroup(r,b,sub):
 key=(r,b,sub)
 if key not in groups:
  if not sub:groups[key]=collection(areas[r],f'{r+1:02d} · {b}',r+1)
  else:groups[key]=collection(getgroup(r,b,''),f'{r+1:02d} · {b} · {sub}',r+1)
 return groups[key]
for o in objs:
 token=o.name;q=info[token];r=q['region'];b=q['bucket'];label=q['label']
 mat=o.active_material;kind,ix=mat.name.rsplit('_',1)
 role=roles.get(kind,kind)
 if b in ('绿化','花境'):role='植被'
 if kind=='MeshBasicMaterial' and b=='马匹与骑手':role='细节'
 if label in ('白顶内景','光伏内景','中廊内景'):
  sub='内景 · '+('灯光与图牌' if role in ('灯泡','灯具','图牌') else '软装' if role in ('布艺','丝绸') else '建筑与装修')
 elif label in ('宴会厅白顶','深色网格屋面'):sub='屋顶'
 elif b in ('绿化','花境'):sub=label
 elif b=='入口门楼':sub=label
 elif b=='停车场':sub=label
 else:sub=''
 target=getgroup(r,b,sub)
 for c in list(o.users_collection):c.objects.unlink(o)
 target.objects.link(o)
 mk=(r,b,sub,mat.name)
 if mk not in mats:
  new=mat.copy();new.name=f'{r+1:02d} {b} {sub} {role} {ix}'.replace('  ',' ')
  new['源材质']=mat.name;mats[mk]=new
 o.material_slots[0].material=mats[mk]
 o.name=f'{r+1:02d} {label} · {role} {token[1:]}'
 o.data.name=o.name
 o['源批次']=q['key'];o['实例数']=q['n'];o['区域']=regions[r];o['分类']=b;o['校验编号']=token
 center=sum((mathutils.Vector(x) for x in o.bound_box),mathutils.Vector())/8
 o.data.transform(mathutils.Matrix.Translation(-center));o.location=center;o.data.update()
 o.select_set(False)
for m in list(bpy.data.materials):
 if not m.users:bpy.data.materials.remove(m)
for c in list(bpy.data.collections):
 if not c.objects and not c.children:bpy.data.collections.remove(c)
s.view_layers[0].objects.active=None
rig=collection(s.collection,'09 预览相机与日光',5)
cam=bpy.data.cameras.new('全园正交相机');cam.type='ORTHO';cam.ortho_scale=330;cam.clip_end=1600
ob=bpy.data.objects.new('全园预览',cam);rig.objects.link(ob);s.camera=ob
focus=mathutils.Vector((66,-127,0));ob.location=(350,-240,290);ob.rotation_euler=(focus-ob.location).to_track_quat('-Z','Y').to_euler()
l=bpy.data.lights.new('午后日光','SUN');l.energy=3.2;l.angle=.085;l.color=(1,.9,.76)
sun=bpy.data.objects.new('日光',l);rig.objects.link(sun);sun.rotation_euler=mathutils.Vector((.45,.55,-1)).to_track_quat('-Z','Y').to_euler()
for o in [sun,ob]:o.hide_set(True)
s.world=bpy.data.worlds.new('自然天光');s.world.use_nodes=True
bg=s.world.node_tree.nodes.get('Background');bg.inputs[0].default_value=(.83,.89,1,1);bg.inputs[1].default_value=.72
s.render.engine='CYCLES';s.cycles.samples=32;s.cycles.use_denoising=True
s.render.resolution_x=1600;s.render.resolution_y=1000;s.render.resolution_percentage=100
for screen in bpy.data.screens:
 for area in screen.areas:
  if area.type=='VIEW_3D':
   v=area.spaces.active;v.clip_start=.03;v.clip_end=2000
   rv=v.region_3d;rv.view_distance=340;rv.view_location=focus;rv.view_rotation=ob.rotation_euler.to_quaternion();rv.view_perspective='ORTHO'
   v.shading.type='SOLID';v.shading.color_type='VERTEX';v.overlay.show_floor=False;v.overlay.show_axis_x=False;v.overlay.show_axis_y=False
   v.overlay.show_extras=False
s['版本']=name;s['来源']=src['sha256']
bpy.data.texts.new('00 编辑说明').write('滕家庄园 · '+name+'\n按区域展开集合。白顶、光伏厅屋顶可分开隐藏。选中对象后用小键盘句点聚焦，Tab 编辑，悬停按 L 选择相连网格。\n不同分类的材质已独立，同分类内可能共用。编辑位图前请另存副本。颜色来自顶点属性，材质预览可查看纹理。\n绿化、花境和新增设施按实例中心分区，边界为编辑分区。原始世界坐标保留，单位米。\n小键盘 0 查看全园相机；预览相机与太阳在视图中隐藏，渲染可用。')
bpy.context.view_layer.update()
(root/'验证'/(name+'-工程清单.json')).write_text(json.dumps(info,ensure_ascii=False),'utf8')
assert 'FINISHED' in bpy.ops.wm.save_as_mainfile(filepath=str(dest),compress=True)
print('SAVED',dest,len(objs),len(mats),len(groups),flush=True)
