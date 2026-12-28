// Interior fittings observed in the room survey. All positions follow the existing
// 28 px/m plan. Patterns are generated locally, without photo URLs or guest imagery.
function art66(x,y,z,w,h,angle,style){
 if(!web)return
 const key='painting66'+style
 if(!materials[key]){
  const canvas=document.createElement('canvas'),g=canvas.getContext('2d')
  canvas.width=512;canvas.height=320
  let seed66=73
  const rand=()=>((seed66=seed66*16807%2147483647)/2147483647)
  const hill=style==='ink',tree=style==='grove',bloom=style==='blossom'
  g.fillStyle=hill?'#f3eee1':tree?'#c9dad1':bloom?'#634739':style==='gold'?'#87b3a8':'#ecd48a';g.fillRect(0,0,512,320)
  if(!bloom)for(let i=0;i<7;i++){
   g.fillStyle=(hill?['#d6d2c5','#c3c1b7','#aeaca3','#918778','#865542','#4c4d47','#383830']:
      tree?['#cbd5ad','#819376','#758763','#575e38','#779573','#446352','#627f68']:
      ['#ecd69a','#b89356','#665238','#3f442e','#c68f3d','#9a5a25','#6e4d2a'])[i]
   g.beginPath();g.moveTo(0,320)
   for(let t=0;t<=512;t+=2)g.lineTo(t,96+i*27+(hill?57:17)*sin(t*.018+i*.9)+(hill?22:7)*sin(t*.051+i)+rand()*11)
   g.lineTo(512,320);g.fill()
  }
  if(style==='field')for(let j=-7;j<8;j++){
   g.fillStyle=['#9a3d22','#d7a339','#4b5b37','#c37b35','#763731'][(j+10)%5]
   g.beginPath();g.moveTo(251+7*j,182);g.lineTo(237+74*j,320)
   g.lineTo(294+74*j,320);g.lineTo(256+7*j,182);g.fill()
  }
  if(tree||bloom||hill)for(let k=0;k<17;k++){
   const x=rand()*540-14,y=bloom?320:tree?196:270
   g.strokeStyle=hill?'#39342a':'#523b26';g.lineWidth=2+rand()*3
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-12,y-39,x+15,y-114);g.stroke()
   for(let j=0;j<125;j++){
    const a=rand()*tau,r=rand()*62
    g.fillStyle=bloom?(j%3?'#e6cbac':'#b2694a'):tree?(j%2?'#4a602a':'#8a9455'):j%3?'#4b4537':'#955635'
    g.globalAlpha=.35+rand()*.45
    g.fillRect(x+13+r*cos(a),y-115+.86*r*sin(a),rand()*7,rand()*6)
   }
  }
  g.globalAlpha=.1
  for(let j=0;j<12500;j++){g.fillStyle=j%2?'#fff':'#302916';g.fillRect(rand()*512,rand()*320,rand()*5,1.6)}
  const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace
  materials[key]=new T.MeshStandardMaterial({map:tex,roughness:.87})
 }
 if(!shapes.print66)shapes.print66=new T.PlaneGeometry()
 item('print66',x,y,z,w,h,1,'#ffffff',angle,key)
}
function knot66(x,y,z,angle){
 at(x,y,z,angle,()=>{
  B(0,0,0,.276,.276,.036,'#a91b18',[0,0,PI/4])
  item('loop50',0,0,.029,.137,.82,.137,'#dc9e39',[PI/2,0,0])
  for(let i=0;i<12;i++)O(.192*cos(i*PI/6),.192*sin(i*PI/6),0,.04,.04,.018,i%2?'#8b1f15':'#bd3123')
  for(let i=-1;i<=1;i++){
   const drop=.039*(1-Math.abs(i))
   C(.086*i,-.227-drop,.012,.008,.21,'#8f1611')
   O(.086*i,-.31-drop,.012,.021,.029,.021,gold)
   C(.086*i,-.44-drop,.012,.022,.219,'#b2261a')
  }
 })
}
function chair66(x,z,a){
 level8(x,z,a,()=>{
  item('pad53',0,.896,0,.226,.077,.218,'#6d4731',0,'damask66')
  for(const s of [-1,1]){
   B(.198*s,.68,-.181,.046,.46,.046,'#442e20')
   B(.193*s,.959,.195,.044,1.011,.043,'#442e20',[-.045,0,0])
  }
  B(0,1.204,.201,.406,.52,.064,'#51331e',[-.05,0,0])
  B(0,1.21,.201,.356,.439,.072,'#9b7350',[-.05,0,0],'damask66')
 },1)
}
function suites66(){
 const X=xx61,Z=zz61
 // 0742–0752 and 0757–0759. Ridge parallel to the table wall.
 for(const [p,end] of [[529,689],[689,848]]){
  const cx=X((p+end)/2),span=X(end)-X(p),mid=Z(940),run=Z(1099)-mid
  mode='roof'
  for(const side of [-1,1]){
   const slope=Math.atan(1.19/run)
   B(cx,4.645,mid+side*run/2,span,.128,Math.hypot(run,1.19)+.025,'#895936',[side*slope,0,0],'oak50')
   for(let j=0;j<10;j++){
    const offset=run*(j+.5)/10
    B(cx,5.146-1.19*offset/run,mid+side*offset,span,.124,.105,'#50301c',0,'oak50')
   }
   for(let j=0;j<10;j++)B(X(p)+span*(j+.5)/10,4.524,mid+side*run/2,.082,.094,Math.hypot(run,1.19),'#674425',[side*slope,0,0],'oak50')
   // Triangular returns close off the space above the two long walls.
   for(let k of [p,end]){
    B(X(k),3.953,mid+side*run/2,.156,.21,run,'#fff4de',0,'brick50')
    cloth('gable66_'+side,1,1,(u,v)=>[0,4.042+v*(1.206-1.19*u),side*u*run],X(k),0,mid,'#fff4de',0,'brick50')
   }
   B(cx,4.032,mid+side*(run-.04),span,.4,.12,'#fbf0db',0,'brick50')
  }
  B(cx,5.055,mid,span,.22,.21,'#513321',0,'oak50')
  rect61(p,p+64,781,842,3.33,3.47,'#ab825b','oak50')
  for(let j=0;j<9;j++)B(X(p+32),3.328,Z(785+6.5*j),2.83,.024,.023,'#71513a')
  // Compact dark ceiling fan between the two ring pendants.
  C(cx,4.619,mid,.023,.84,iron)
  for(let j=0;j<5;j++)at(cx,4.222,mid,j*tau/5,()=>B(.534,0,0,.92,.034,.136,'#433529',[.14,0,0]))
  O(cx,4.146,mid,.178,.102,.178,'#fffbe6','ball',light)
  for(const s of [-1,1])shade50(cx+s*2.03,mid,3.863)
  crown(cx,Z(874),3.471,false,.682)
  C(cx,4.246,Z(874),.018,.72,walnut)
  mode='main'
  // White split air conditioner above the full-height pleated curtain.
  B(cx,3.525,Z(1092),1.52,.334,.258,'#f5efe2')
  B(cx,3.414,Z(1088.6),1.312,.043,.029,'#574637')
  for(let s of [-1,1])item('cyl',cx+s*1.271,3.51,Z(1095),.103,.055,.103,'#433c30',[PI/2,0,0])
  // Face the service table towards the mirror and keep the entrance path clear.
  const u=X(p+40),v=Z(881)
  B(u,1.176,v,1.49,.134,1.119,'#512d20',0,'oak50')
  B(u,1.052,v,1.349,.163,.974,'#49271c',0,'oak50')
  for(let i of [-1,1])for(let j of [-1,1])B(u+.611*i,.751,v+.418*j,.082,.6,.082,'#442b20')
  for(let i of [-1,1]){
   chair66(u+i*1.234,v,i*PI/2)
   chair66(u,v+i*.934,i>0?0:PI)
  }
  B(X(p+12),.852,Z(857),.686,.8,.918,'#66553b',0,'oak50')
  for(let k of [-1,1]){
   B(X(p+20),.84,Z(857)+k*.218,.047,.709,.404,'#756046',0,'oak50')
   O(X(p+21),.98,Z(857)+k*.062,.021,.023,.021,gold)
  }
  // 0743 painting on the outside of the en-suite partition.
  art66(X(p+34),2.202,Z(845.3),.93,1.43,0,'blossom')
 }
}
