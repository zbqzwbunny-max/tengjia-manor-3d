zone='光伏内景'
// 0814–21, 0825, 0828 and 0843. Curtains hide most columns. Keep the
// openings and the passage wall fixed. The curtain line defines usable size.
const H70=cad56.hall,base70=H70.floor,crest70=base70+H70.drape
const middle=zz61(H70.mid)
rect61(288,1587,154,661,.41,base70,'#b5b5b1','stone50')
rect61(181,288,154,222,.41,base70,'#b1ada5','stone50')
for(const side of [-1,1]){
 const z=side<0?H70.near:H70.far,yaw70=side<0?0:PI
 const doors=side<0?cad56.field:cad56.gates
 const cuts=doors.flat().concat(H70.frames).sort((a,b)=>a-b)
 for(let j=1;j<cuts.length;j++){
  const a=cuts[j-1],b=cuts[j],open=doors.some(([l,r])=>a>=l&&b<=r)
  const y=open?(side<0?3.91:.435+cad56.shutterHead):base70
  const l=a+(H70.frames.includes(a)?1:0),r=b-(H70.frames.includes(b)?1:0)
  curtain50(xx61((l+r)/2),zz61(z),xx61(r)-xx61(l),crest70-y,'#d6b281',yaw70,y)
  if(open){
   rect61(a-1,b+1,z-.92,z+.92,y,y+.068,'#b3885b')
   if(side>0){
    const x=xx61((a+b)/2)
    B(x,y+.32,zz61(z-3.2),.283,.121,.061,'#eaddc9')
    for(const s of [-1,1])C(x+s*.089,y+.416,zz61(z-3.2),.036,.081,ivory)
   }
  }
 }
}
// Modular stages. Thin deck plates with a visible tubular underframe.
// Keep the walking surface on the actual upper face, including the stairs.
function deck70(a,b,width,color,pitch){
 const top=base70+H70.platform,lo=H70.mid-width*14,hi=H70.mid+width*14
 rect61(a,b,lo,hi,top-.054,top,color,'fabric50')
 const n=Math.round((b-a)/28/pitch),m=Math.round(width/1.2)
 for(let j=0;j<=n;j++){
  const x=xx61(a+(b-a)*j/n)
  for(let k=0;k<=m;k++){
   const z=zz61(lo+(hi-lo)*k/m)
   C(x,base70+.198,z,.024,.396,'#919598','cyl','inox56')
   C(x,base70+.015,z,.052,.03,'#49494c')
  }
  for(const y of [top-.073,base70+.132])
   B(x,y,middle,.046,.037,zz61(hi)-zz61(lo),'#aaa9a5',0,'inox56')
  if(color==='#a45343'&&j>0&&j<n)B(x,top+.002,middle,.012,.004,zz61(hi)-zz61(lo),'#dc9c83')
 }
 for(let k=0;k<=m;k++){
  const z=zz61(lo+(hi-lo)*k/m)
  for(const y of [top-.073,base70+.132])
   B(xx61((a+b)/2),y,z,xx61(b)-xx61(a),.038,.05,'#949597',0,'inox56')
  if(color==='#a45343'&&k>0&&k<m)B(xx61((a+b)/2),top+.002,z,xx61(b)-xx61(a),.004,.011,'#d58e78')
 }
}
function steps70(p,q,angle,width){
 level8(xx61(p),zz61(q),angle,()=>{
  for(let j=0;j<2;j++){
   const y=base70+(j+1)*H70.platform/3
   B(0,y-.024,.51-.34*j,width,.048,.34,'#784e42')
   B(0,y-.044,.662-.34*j,width,.048,.025,'#b7b9b6',0,'inox56')
  }
  for(const s of [-1,1])stick(s*(width/2-.017),base70,.69,s*(width/2-.017),base70+.44,0,.026,steel)
 },1)
}
const redLip70=H70.redBack+H70.red[1]*28
deck70(H70.redBack,redLip70,H70.red[0],'#a45343',1.2)
deck70(H70.lip,H70.mainBack,H70.main[0],'#777c91',1.4)
deck70(H70.toe,H70.lip,H70.run[0],'#777c91',1.2)
steps70(H70.toe,H70.mid,-PI/2,H70.run[0])
steps70(redLip70,H70.mid,PI/2,1.2)
for(const s of [-1,1]){
 for(const [x,w] of [[H70.redBack+48,H70.red[0]],[H70.lip+52,H70.main[0]]])
  steps70(x,H70.mid+s*w*14,s>0?0:PI,1.22)
}
// 0815–16 and 0835–42. Plum folds at the low stage, pale swags,
// two square screens and floor-mounted spotlights at the opposite end.
for(const end of [-1,1]){
 const pale=end>0,x=xx61(pale?H70.east:H70.west)
 level8(x,middle,-end*PI/2,()=>{
  const y=crest70,back=pale?'#caa373':'#482b39'
  if(pale)curtain50(0,0,H70.width,H70.drape,back,0,base70)
  else{
   // Leave the stage-side road exit and its aisle open along the north wall.
   const cut=(222-H70.near)/28
   curtain50(-cut/2,0,H70.width-cut,H70.drape,back,0,base70)
   curtain50(H70.width/2-cut/2,0,cut,H70.drape-3.24,back,0,base70+3.24)
  }
  if(pale)for(const k of [-1,1]){
   B(5.86*k,3.27,.16,H70.screen+.065,H70.screen+.065,.103,'#493933')
   B(5.86*k,3.27,.22,H70.screen,H70.screen,.038,'#191b28')
   for(let j=-1;j<=1;j++)B(5.86*k+j*.75,3.27,.242,.007,3,.004,'#292a35')
   for(const j of [0,1]){
    B(k*(3.13+j*.81),.96,.943,.363,.142,.254,'#202126')
    item('cyl',k*(3.13+j*.81),1.135,.939,.12,.27,.12,'#313139',[.48,0,0])
   }
   const u=k*4.03
   C(u,1.61,.485,.03,2.34,'#222327')
   B(u,2.185,.485,.416,.796,.418,'#151619')
   for(let j=0;j<3;j++)stick(u,.99,.485,u+.33*sin(j*tau/3),base70,.485+.33*cos(j*tau/3),.022,iron)
  }
  const color=pale?'#f8e1be':'#754659'
  for(let j=0;j<3;j++){
   const w=pale?[5.22,5.53,7.59][j]:[7.9,7.44,11.25][j]
   const start=pale?[-4.32,-1.26,-3.27][j]:[-6.08,-1.62,-5.58][j]
   for(let n=0;n<5;n++)drape('pleat70_'+end+'_'+j+'_'+n,start,y-.045,.19+.085*j+.014*n,w,.29,(j===2?2.83:1.94)+.157*n,n%2?color:(pale?'#efd2aa':'#63384a'))
  }
  for(let i of [-1,0,1])for(let n=0;n<98;n++){
   const t=2.4*n,radius=.61*r()**.62
   const u=i*(pale?2.56:3.35)+radius*cos(t),v=(i?2.52-i*.35:3.52)+.72*radius*sin(t)
   const z=.54+r()*.29,w=.047+r()*.058,h=.045+r()*.051
   const c=pick(pale?['#fff1cb','#fdedce','#c7ae81','#9c8d5c']:['#c65926','#732b16','#d99544','#e9c686','#fff2c4'])
   if(n%4===0){
    stick(u,v,z,u+.33*cos(t),v+.39*sin(t),z+.11,.009,'#716541')
    item('ball',u+.28*cos(t),v+.33*sin(t),z+.09,.044,.164,.019,pale?'#c9b179':'#b56a33',[.12,0,t-PI/2])
   }else{
    O(u,v,z,w,h,.065,c,'ball')
    for(let k=0;k<4;k++)item('ball',u+w*.84*cos(k*PI/2),v+h*.84*sin(k*PI/2),z+.018,w*.68,h*.62,.039,c,[.48,t,k])
   }
  }
 },1)
}
// 0819/0823. Commercial floor units, wide black top outlet and twin returns.
function cabinet66(p,z,angle){
 at(xx61(p),.439,zz61(z),angle,()=>{
  B(0,.936,0,1.316,1.866,.54,'#f3eee4')
  B(0,1.603,.28,1.273,.439,.041,'#25272a')
  for(let j=0;j<6;j++)B(0,1.431+j*.061,.31,1.231,.014,.019,'#454547')
  for(const y of [.031,.934])B(0,y,.292,1.316,.069,.048,'#222327')
  for(let k of [-1,1]){
   B(k*.317,.488,.282,.572,.766,.026,'#959596')
   for(let j=0;j<14;j++)B(k*.317,.14+j*.052,.306,.569,.026,.026,'#f8f8f2')
  }
  B(.391,1.203,.289,.238,.048,.021,iron)
 })
}
for(const p of [550,910,1385])cabinet66(p,172,0)
for(const p of [429,705,1068,1465])cabinet66(p,643,PI)
rect61(765,789,319,509,.44,1.23,'#875562','fabric50')
rect61(764,790,318,510,1.23,1.29,'#a47080','fabric50')
for(let j=0;j<8;j++)C(xx61(777),1.32,zz61(331+j*23),.237,.045,ivory)
// 0818–21, 0843 and 0944. Columns mostly behind the curtain line.
// Leave the floor open through the centre, with the partition bunched at its ends.
for(const p of H70.frames)for(const s of [-1,1]){
 const q=H70.mid+s*H70.width*14
 const x=xx61(p),z=zz61(q)
 rect61(p-3,p+3,q-2.6,q+2.6,base70,base70+H70.eave,'#636670','inox56')
 for(const k of [-1,1])
  rect61(p-3.5,p+3.5,q+k*2.6-.34,q+k*2.6+.34,base70,base70+H70.eave,'#555960')
 if(p!==H70.divide&&p!==404&&p!==1283)curtain50(x,z-.145*s,.416,H70.drape,'#cba778',s<0?0:PI,base70)
 else for(const y of [.7,2.55,3.08,4.08])B(x,base70+y,z-.121*s,.27,.047,.041,'#adb2b0')
}
for(const s of [-1,1]){
 const edge=s<0?H70.near:H70.far
 const q=edge-s*31
 rect61(H70.divide-2,H70.divide+2,q-31,q+31,base70,crest70,'#bea47e')
 for(const k of [-1,1])curtain50(xx61(H70.divide+4*k),zz61(q),62/25.2,H70.drape,'#d9b583',k<0?-PI/2:PI/2,base70)
 B(xx61(H70.divide),base70+2.7,zz61(q-s*31),.43,5.4,.17,'#cfa378',0,'fabric50')
}
zone='宴席试排'
for(const [p,q] of H70.tables)table50(xx61(p),zz61(q),2)
zone='光伏内景'
mode='roof'
{
 // Steel coordinates are in true metres. Outer roof and underside share
 // the same pitch, allowing for the short overhang and the panel depth.
 const h=H70,L=h.length,D=h.width/2,mid=(h.east+h.west)/2,halfRoof=(.9*(zz61(661)-zz61(154)+.9))/2
 const slope=h.rise/halfRoof,angle=Math.atan(slope)
 const under=z=>base70+h.eave+slope*(D-Math.abs(z))
 const chord=z=>under(z)-.54
 const frame='#494d55',web70='#66696d',rail='#73777a'
 level8(xx61(mid),middle,0,()=>{
  // 0817. A dark modular grid, with continuous longitudinal purlins.
  for(const s of [-1,1]){
   B(0,under(D/2),s*D/2,L,.056,Math.hypot(D,D*slope),'#253047',[s*angle,0,0])
   B(0,(crest70+under(D))/2,s*D,L,under(D)-crest70,.061,'#aaa69e',0,'panel56')
   for(let j=1;j<=32;j++){
    const z=s*j*D/32,main=j%4===0
    B(0,under(z)-(main?.088:.037),z,L,main?.116:.014,main?.077:.014,main?rail:'#535e70')
   }
   for(let i=0;i<=88;i++)B((i/88-.5)*L,under(D/2)-.039,s*D/2,.016,.016,Math.hypot(D,D*slope),'#556175',[s*angle,0,0])
   // Gable cap above the end drapery.
   for(let j=0;j<40;j++){
    const z=(j/40-.4875)*2*D,top=under(z)
    B(s*(L/2+.06),(top+crest70)/2,z,.09,top-crest70,D/20+.004,'#b7b1a7')
   }
  }
  for(const p of h.frames){
   const x=(p-mid)/28
   for(const s of [-1,1]){
    const length=Math.hypot(D,D*slope)
    for(const offset of [.19,.54])B(x,under(D/2)-offset,s*D/2,.128,.086,length,frame,[s*angle,0,0])
    for(let j=0;j<10;j++){
     const a=s*D*j/10,b=s*D*(j+1)/10
     stick(x,chord(a),a,x,under(a)-.19,a,.024,web70)
     stick(x,chord(a)+(j%2?.35:0),a,x,chord(b)+(j%2?0:.35),b,.031,web70)
    }
    stick(x,base70+h.knee,s*D,x,chord(D-1.35),s*(D-1.35),.069,frame)
   }
   if(p===h.west||p===h.east){
    B(x,crest70+.052,0,.11,.099,2*D,frame)
    for(let j=0;j<18;j++){
     const z=(j/18-.5)*2*D,z2=z+D/9
     stick(x,crest70,z,x,chord(z),z,.043,frame)
     stick(x,crest70,z,x,chord(z2),z2,.039,frame)
    }
   }
  }
  // 0821 / 0843. The two faces of the low hanging separator have
  // different finishes. Do not insert columns down the runway.
  const dx=(h.divide-mid)/28,lintel=base70+3.62
  B(dx,(lintel+crest70)/2,0,.116,crest70-lintel,2*D,'#484853',0,'panel56')
  B(dx+.072,(lintel+crest70)/2,0,.027,crest70-lintel,2*D,'#b3b6b8',0,'panel56')
  B(dx,lintel,0,.154,.069,2*D,frame)
  for(const z of [-6,-2,2,6])stick(dx,crest70,z,dx,chord(z),z,.031,steel)
  // 0812 / 0828 / 0831. Each hanging band sags across the span.
  // Leave a bare steel bay over the red stage and strips of visible panels.
  for(let j=0;j<8;j++){
   const z=(j-4)*2.08,y=chord(z)-.15,dy=chord(z+2.08)-chord(z)
   for(let k=0;k<16;k++){
    const step=(L-3.8)/16,x=-L/2+3.8+(k+.5)*step
    cloth(j<4?'swag70L':'swag70R',24,12,(u,v)=>[(v-.5)*1.64,dy*u-.71*4*u*(1-u)-.018*sin(v*37+2*u)-.054*sin(v*PI),u*2.08],x,y,z,'#efd6ad',0,'fabric50')
   }
  }
  for(let j=0;j<9;j++){
   const x=-L/2+3.8+j*(L-3.8)/8
   B(x,5.94,0,.058,.064,2*D,steel)
   for(const z of [-6.24,-2.08,2.08,6.24])stick(x,5.94,z,x,under(z)-.1,z,.017,rail)
   if(j%2===0)for(const z of [-6.24,-2.08,2.08,6.24])crown(x,z,4.86,true,.93)
   else fan50(x,0,5.07)
   for(const z of [-4.16,4.16])shade50(x,z,5.04)
  }
 },1)
}
mode="main"
