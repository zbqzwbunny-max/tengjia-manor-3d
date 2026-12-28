// IMG 0797, 0796, 0900, 0857–58. Five independent shutters on the hall wall.
// The lattice doorway on the opposite wall is a separate portal. Units before
// normalizeSite8 are plan units in X/Z and metres in Y.
const gatePrint67={}
const gateMaps67=new Map()
function gatePhoto67(id){
 if(gateMaps67.has(id))return gateMaps67.get(id)
 const src=gatePrint67[id]||(/^https?:$/.test(location.protocol)&&['localhost','127.0.0.1'].includes(location.hostname)?'/reference56/'+id+'.jpg':null)
 if(!src)return null
 const map=new T.TextureLoader().load(src,()=>{dirty=true},undefined,()=>{
  // A checkout without the local album still has the shutter and lettering.
  for(const m of map.faces67){m.map=null;m.color.set('#913e33');m.needsUpdate=true}
  delete map.faces67;dirty=true
 })
 map.colorSpace=T.SRGBColorSpace
 map.faces67=[]
 gateMaps67.set(id,map)
 return map
}
// Only the legible headings are redrawn. Phone numbers and portraits are
// deliberately omitted. No photo is read for these corridor decals.
function roundSign67(x,z,title,garden){
 if(!web)return
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512
 const g=canvas.getContext('2d'),fill=g.createLinearGradient(0,0,0,512)
 fill.addColorStop(0,garden?'#486c99':'#5d402c');fill.addColorStop(.47,garden?'#486333':'#3a251b');fill.addColorStop(1,'#17271f')
 g.fillStyle=fill;g.fillRect(0,0,512,512)
 for(let j=0;j<114;j++){
  g.fillStyle=garden?['#65854e','#718338','#314a28'][j%3]:['#b1824a','#f8ca78','#866b4e'][j%3]
  g.globalAlpha=.42;g.beginPath();g.arc((j*131)%512,36+(j*67)%178,garden?9+j%27:1+j%5,0,tau);g.fill()
 }
 g.globalAlpha=1;g.strokeStyle='#ded4b9';g.lineWidth=5;g.beginPath();g.arc(256,256,253,0,tau);g.stroke()
 g.textAlign='center';g.fillStyle='#ffe6b2';g.font='bold 34px SimSun';g.fillText('滕家庄园',256,159)
 g.fillStyle='#fff';g.font='bold 75px Microsoft YaHei';g.fillText(title,256,289,457)
 g.fillStyle='#d1a56e';g.fillRect(71,319,370,19)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 const m=new T.Mesh(new T.CircleGeometry(1,64),new T.MeshBasicMaterial({map}))
 m.scale.set(.526,.421,1);m.position.set(x,2.094,z);m.applyMatrix4(local)
 m.userData={zone,mode};world.add(m)
}
function hallGate67(frame,x,y,z,w,h,index){
 const open=index===2,iv='#eeeae1',trim='#acaaa2',shadow='#534f48'
 const mat=new T.MeshStandardMaterial({color:iv,roughness:.58,metalness:.11,side:T.DoubleSide})
 const parts=[]
 // Move the ridges vertically and clip them at the drum. Scaling the whole
 // sheet would squeeze the printed photograph and the pitch of the strips.
 function sheet(name,geo,material){
  const m=new T.Mesh(geo,material)
  m.name=name;m.castShadow=true;m.receiveShadow=true;frame.add(m)
  m.frustumCulled=false
  parts.push([m,geo.attributes.position.array.slice()])
  return m
 }
 at(x,y,z,0,()=>{
  for(let s of [-1,1]){
   B(s*(w/2+.029),h/2,.135,.073,h,.106,iv,0,'inox56')
   B(s*(w/2-.005),h/2,.163,.015,h,.022,shadow)
   B(s*(w/2+.016),h/2,-.011,.047,h,.226,trim)
   B(s*(w/2+.104),h+.141,.171,.052,.295,.284,'#969892',0,'inox56')
   for(let i=-1;i<=1;i++)B(s*(w/2+.131),h+.139+i*.071,.183,.012,.014,.187,shadow)
  }
  item('cyl',0,h+.142,.167,.133,w+.189,.133,'#e1dfd5',[0,0,PI/2],'inox56')
  B(0,h+.018,.235,w+.15,.069,.125,iv)
  B(0,h-.021,.276,w+.137,.014,.037,trim)
  for(let k of [-1,1])B(k*w*.288,h+.168,.298,.076,.059,.024,'#c4c2ba')
  // D2 has no raised timber threshold. Its alarm light faces the banquet room.
  if(open){
   B(0,h+.645,-.34,.255,.143,.076,iv)
   for(let s of [-1,1])item('cyl',s*.087,h+.757,-.34,.049,.073,.049,iv,[PI/2,0,0])
  }
 })
 const n=Math.round(h/.058),geo=new T.PlaneGeometry(w,1,1,n*3)
 for(let i=0;i<=n*3;i++)for(let k=0;k<2;k++){
  geo.attributes.position.setXYZ(2*i+k,(k-.5)*w,h*(1-i/(3*n)),[.113,.131,.13][i%3])
 }
 geo.computeVertexNormals()
 sheet('白色横向卷片',geo,mat)
 const rail=new T.Mesh(new T.BoxGeometry(w,.049,.086),new T.MeshStandardMaterial({color:trim}))
 rail.name='卷帘底梁';rail.position.set(0,.026,.141);frame.add(rail)
 // UV projection of the *printed panel only*, using the local preview. No
 // private image is put in dist. D4 has no confirmed artwork. D2 is raised.
 if(web&&[1,3,5].includes(index)){
  const kitchen=index===5,id=kitchen?'0858':index===1?'0797':'0900'
  const tex=gatePhoto67(id),width=w*(index===1?.72:.91)
  const top=h*(kitchen?.948:index===1?.79:.821),bottom=h*(kitchen?.284:index===1?.294:.181)
  const panel=new T.PlaneGeometry(width,top-bottom,24,32)
  panel.translate(0,(top+bottom)/2,.137)
  // Four corners in the 724 x 543 preview coordinate system. Projective
  // interpolation keeps the ceiling and tables aligned across the oblique view.
  const [a,b,c,d]=index===1?[[414,222],[497,184],[492,378],[415,304]]:kitchen?[[8,151],[431,232],[453,474],[9,538]]:[[205,89],[535,46],[475,534],[204,364]]
  const dx=b[0]-c[0],dy=b[1]-c[1],ex=d[0]-c[0],ey=d[1]-c[1]
  const sx=a[0]-b[0]+c[0]-d[0],sy=a[1]-b[1]+c[1]-d[1],det=dx*ey-dy*ex
  const q=(sx*ey-sy*ex)/det,r=(dx*sy-dy*sx)/det
  const uv=panel.attributes.uv
  for(let i=0;i<uv.count;i++){
   const u=uv.getX(i),v=1-uv.getY(i)
   const atUV=j=>(a[j]*(1-u-v)+u*b[j]*(1+q)+v*d[j]*(1+r))/(1+q*u+r*v)
   uv.setXY(i,atUV(0)/724,1-atUV(1)/543)
  }
  const ink=new T.MeshBasicMaterial({map:tex,color:tex?'#fffaf5':'#913e33'})
  if(tex)tex.faces67.push(ink)
  sheet('宴会厅画面',panel,ink)
  const lettering=(str,Y,W,H,color)=>{
   const canvas=document.createElement('canvas');canvas.width=768;canvas.height=160
   const ctx=canvas.getContext('2d')
   ctx.font='bold 125px SimSun,serif';ctx.textAlign='center';ctx.textBaseline='middle'
   ctx.fillStyle=color;ctx.fillText(str,384,86,746)
   const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
   const label=new T.PlaneGeometry(W,H,1,12);label.translate(0,Y,.145)
   sheet('卷帘印字',label,new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}))
  }
  if(!kitchen||!tex)lettering('千人宴会大厅',h*(index===1?.853:.884),width*.92,.214,'#9c3024')
  if(!tex&&!kitchen)lettering('滕家庄园',h*.249,width*.54,.151,'#9c3024')
 }
 // 0826 and 0833. The hall sees pleated curtains, never bare wooden doors.
 const curtains=[]
 for(let s of [-1,1]){
  const folds=16,cloth=new T.PlaneGeometry(1,h,folds*4,1)
  for(let i=0;i<cloth.attributes.position.count;i++){
   const u=cloth.attributes.uv.getX(i)
   cloth.attributes.position.setXYZ(i,s*u,h*cloth.attributes.uv.getY(i),-.229+.035*sin(tau*u*folds))
  }
  cloth.computeVertexNormals()
  const curtain=new T.Mesh(cloth,new T.MeshStandardMaterial({color:'#d6b281',side:T.DoubleSide,roughness:1}))
  curtain.name='厅内金色布帘';curtain.position.x=-s*(w*.5+.132)
  curtain.receiveShadow=true;curtain.castShadow=true;frame.add(curtain);curtains.push(curtain)
 }
 frame.setLift67=f=>{
  const lift=f*(h-.042)
  rail.position.y=lift+.026
  frame.clearance68=rail.position.y-rail.geometry.parameters.height*.5
  for(const [mesh,src] of parts){
   const attr=mesh.geometry.attributes.position
   for(let j=1;j<src.length;j+=3)attr.array[j]=Math.min(h,src[j]+lift)
   attr.needsUpdate=true
   mesh.visible=lift+src[src.length-2]<h
  }
  for(const c of curtains)c.scale.x=.132+w*.5*(1-f)
 }
 frame.setLift67(open?1:0)
}
