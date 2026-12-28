// Photo-based fittings. Keep the revised plan, room boundaries and furniture scale.
// Measurements inside the 28 px/m sketch are provisional.
zone='白顶内景'
{
 const X=xx61,Z=zz61,front=cad56.front,white='#e4dfd3',frame='#54463a'
 // 0915 (inside) and 0922 (outside). Roller, lintel, upper lights and wall control.
 B(60,3.15,front,3.11,.29,.32,'#e2e0d9',0,'panel56')
 for(let j=0;j<4;j++)B(60,2.85+j*.055,front,2.98,.052,.237,'#d9dad6')
 for(let k of [-1,1]){
  B(60+1.476*k,1.66,front,.092,2.49,.247,white)
  B(60+.51*k,3.77,front,.043,.938,.104,frame)
  item('round50',60,3.18,front+k*.144,.112,3.14,.112,white,[0,0,PI/2])
 }
 B(61.68,2.61,front-.141,.114,.177,.072,iron)
 O(61.68,2.642,front-.18,.026,.023,.012,'#ff5942','ball',light)
 // Cast balusters along the window, on the corridor side. Leave both doors free.
 for(let k=0;k<7;k++){
  const x=61.63+k*3.09,w=3.09,z=front-.237
  B(x+w/2,.54,z,w,.21,.27,white,0,'stone50')
  B(x+w/2,1.278,z,w,.109,.26,white,0,'stone50')
  for(let j=0;j<9;j++){
   const u=x+w*(j+.5)/9
   C(u,.928,z,.046,.601,white,'cyl','stone50')
   O(u,.85,z,.093,.169,.085,white,'ball','stone50')
   for(let y of [.685,1.169])C(u,y,z,.081,.081,white,'cyl','stone50')
  }
  B(x, .9,z,.143,.93,.214,white)
  if(k<5)curtain50(x+.13,front-.435,.316,2.71,'#b69770',PI,1.331)
 }
 // 0906–0911. Metal ceiling grid and small downlights, clear of the pendants.
 mode='roof'
 for(let j=0;j<8;j++)B(X(515),4.348,Z(1108+j*18),X(848)-X(181),.088,.057,'#41464a',0,'inox56')
 for(let j=0;j<8;j++){
  const x=X(299+j*71)
  C(x,4.156,Z(1120),.078,.244,'#ccc9bd','cyl','inox56')
  C(x,4.044,Z(1120),.083,.024,'#4b4843','cyl','inox56')
  C(x,4.029,Z(1120),.063,.014,'#fff6dc','cyl',light)
 }
 mode='main'
 // 0704, 0710, 0714. Recessed ceiling with two parallel light channels.
 mode='roof'
 for(let x of [312,384,432,505]){
  B(X(x),3.806,Z(940),.483,.128,Z(1094)-Z(786),white,0,'plaster65')
  for(const side of [-1,1]){
   B(X(x)+side*.249,3.829,Z(940),.016,.015,Z(1094)-Z(786),'#ffebc8',0,light)
  }
  for(let j=0;j<7;j++){
   C(X(x),3.736,Z(805+j*45),.081,.024,'#ac9b82','cyl','inox56')
   C(X(x),3.721,Z(805+j*45),.062,.017,'#fff7e8','cyl',light)
  }
 }
 mode='main'
 // Wide wall piers on the dining/window boundary. Keep their bodies, metal
 // edge trims and gathered curtains in the cutaway. Only the lintel lifts off.
 const fasciaZ=Z(1099)
 for(const [p,q] of cad56.posts){
  const x=X(p),z=Z(q),width=.74
  B(x,2.282,z,width,3.704,.464,'#775235',0,'oak50')
  B(x,.551,z,width+.05,.232,.505,'#533728',0,'oak50')
  for(const side of [-1,1]){
   B(x,2.377,z+side*.236,width-.05,3.445,.023,side<0?'#a77645':'#b69a70',0,'inox56')
   B(x+side*.349,2.335,z,.037,3.53,.509,'#dcbb78',0,'inox56')
   if(!(p===1448&&side===1)){
    curtain50(x+side*.589,z-.209,.432,3.605,'#92603e',0,.474)
   }
  }
  // A small relief on the hall face, below the pale beam.
  for(let j=0;j<12;j++){
   const t=j*tau/12
   O(x+.13*cos(t),3.285+.114*sin(t),z-.273,.053,.051,.039,j%3?'#b18b45':'#644226')
  }
  O(x,3.285,z-.276,.081,.079,.041,'#7a3928')
 }
 mode='roof'
 const left=X(848),right=X(1462),span=right-left
 B((left+right)/2,5.059,fasciaZ,span,1.854,.469,'#ead8b7')
 B((left+right)/2,4.127,fasciaZ-.233,span,.102,.143,'#775136',0,'oak50')
 for(let j=0;j<cad56.posts.length;j++){
  const x=X(cad56.posts[j][0]),start=j?X(cad56.posts[j-1][0]):left
  stick(start,4.105,fasciaZ-.313,x,4.105,fasciaZ-.313,.022,'#b8945d')
  item('cyl',start+.731,4.527,fasciaZ-.248,.091,.038,.091,'#524632',[PI/2,0,0])
 }
 mode='main'
 // Slim framed ink panels on the long wall, no invented signs or portraits.
 for(let i=0;i<4;i++){
  const x=X(292),z=Z(884+28*i)
  B(x,2.18,z,.072,1.38,.903,frame)
  B(x+.042,2.18,z,.024,1.301,.818,'#f1e3ce')
  for(let j=0;j<6;j++){
   const v=z-.276+.1*j
   stick(x+.061,1.756+.036*j,v,x+.061,2.38+.217*sin(i*6+j),z+.067*j,.009,'#4b4b42')
   item('ball',x+.063,2.372+.217*sin(i*6+j),z+.067*j,.009,.112,.065,j%2?'#7d8876':'#4c5c52',[.46*j,0,0])
  }
 }
 // 0742, 0744, 0747, 0758. Timber floors, mirror surrounds, side tables, framed hearths.
 for(const [p,end] of [[529,689],[689,848]]){
  const x=X(end-4),z=Z(971)
  B(x,2.148,z,.088,1.48,4.98,'#664633',0,'oak50')
  B(x-.052,2.148,z,.037,1.364,4.838,'#87999e',0,'inox56')
  B(x-.078,1.383,z,.164,.066,5.12,'#7d593c')
  const u=X(p+12)
  B(u,1.05,z,.72,1.22,1.93,'#a08b74',0,'masonry63')
  B(u+.37,.918,z,.04,.831,1.14,'#463932')
  B(u+.397,.542,z,.18,.16,1.34,'#907759',0,'brick50')
  B(u,1.723,z,.88,.124,2.21,'#bcab93',0,'stone50')
  B(u-.149,2.284,z,.352,1.008,1.167,'#a5927c',0,'masonry63')
  for(let s of [-1,1]){
   B(X(p+5),2.357,z+s*2.61,.115,.895,1.468,'#47342b')
   B(X(p+5)+.063,2.357,z+s*2.61,.023,.81,1.387,'#c4a47a')
  }
  const tx=X(p+92),tz=Z(875)
  B(tx,1.201,tz,1.74,.087,.919,'#5c392a',0,'oak50')
  for(let i of [-1,1])for(let j of [-1,1])B(tx+.751*i,.803,tz+.352*j,.077,.748,.077,walnut)
 }
 // 0731. Wainscot, high window, rails and flush hardware. Counts remain provisional.
 for(let p of [529,689]){
  const x=X(p+32),z=Z(838)
  B(x,1.01,z,X(p+61)-X(p+3),1.142,.074,'#cbb69b',0,'tile53')
  B(x,2.744,z,1.22,.466,.092,'#453c31')
  B(x,2.744,z-.054,1.111,.381,.038,'#97acaa')
  B(x,2.744,z-.079,.041,.385,.029,frame)
  B(x,1.356,z-.102,1.091,.044,.049,'#cda345')
  B(X(p+8),1.069,Z(826),.274,.569,.621,'#f5f1e8')
  for(let k of [-1,1])item('cyl',X(p+22)+k*.19,1.523,Z(789),.028,.201,.028,'#aeb7ba',0,'inox56')
  B(X(p+22),1.622,Z(789),.451,.049,.067,'#aeb7ba',0,'inox56')
 }
 // 0761, 0795, 0809, 0854. Stone reveals, overhead services and a dark kick plate.
 zone='中廊内景'
 for(let [a,b] of [[419,855],[913,1217]]){
  const w=X(b)-X(a),x=X((a+b)/2)
  for(let y of [.59,.974,3.41])B(x,y,Z(722),w,.098,.169,'#ac9372',0,'stone50')
  B(x,.515,Z(721),w,.148,.107,'#574e43')
  for(let j=a+6;j<b;j+=17)B(X(j),.769,Z(722),.014,.301,.055,'#82786e')
 }
 mode='roof'
 for(let j=0;j<19;j++)B(X(221+j*65),3.527,Z(693),.072,.109,2.218,'#7e8586',0,'inox56')
 for(let v of [669,716])stick(X(204),3.484,Z(v),X(1455),3.484,Z(v),.038,'#969fa2')
 mode='main'
 // 0946–0948 and 0890. Gathered curtains stay clear of each opening.
 for(let k of [-1,1]){
  curtain50(X(189),Z(188.5)+k*1.002,.421,3.23,'#ae8075',PI/2,.454)
  curtain50(X(1758),Z(569)+k*1.518,.421,2.82,'#766257',-PI/2,.384)
 }
 B(X(189),3.725,Z(188.5),.163,.191,2.601,'#c7c5bf',0,'inox56')
 B(X(1758),3.322,Z(569),.155,.127,3.666,'#beb6a9',0,'inox56')
 mode='roof'
 for(let j=0;j<17;j++)B(X(1790),3.804,Z(166+j*64),3.325,.161,.094,'#51463b')
 B(X(1807),3.483,Z(618),.411,.278,.114,'#42433f')
 B(X(1807),3.483,Z(616),.369,.216,.067,'#fff8d1',0,light)
 mode='main'
}

zone='白顶内景'
{
 const X=xx61,Z=zz61
 // End of the entry aisle. The store door is on the right looking at the desk.
 at(X(246),0,Z(1187),PI/2,()=>{
  B(0,2.31,0,4.01,3.75,.043,'#1c4532')
  for(let j=0;j<450;j++){
   const x=1.934*sin(13.98*j),y=2.35+1.76*sin(j*.217)
   O(x,y,.039,.068,.084,.032,j%3?'#254835':'#366347')
  }
  // Panelled curved counter, shallow top and lower plinth.
  for(let j=-4;j<=4;j++){
   const v=j*.29
   at(.781*sin(v),0,.18+.747*cos(v),v,()=>{
    B(0,.975,0,.233,1.044,.119,'#6d472b',0,'oak50')
    for(const y of [.782,1.189])B(0,y,.064,.193,.334,.043,'#95653d',0,'oak50')
    for(const y of [.502,1.431])B(0,y,.059,.256,.078,.13,'#53361f')
    B(0,1.535,-.072,.264,.096,.448,'#79462d',0,'oak50')
   })
  }
  B(0,1.529,.449,1.355,.097,.707,walnut)
  B(0,2.049,.484,1.596,.958,.094,'#211f21')
  B(0,2.049,.538,1.471,.804,.028,'#ad2f23')
  textSign('滕家庄园欢迎您',0,2.01,.558,1.204,.187,'#ffedc9')
  for(const [x,y,w,h] of [[-1.29,3.22,.73,.5],[0,3.22,.62,.413],[1.223,3.22,.78,.54],[-1.248,2.476,.71,.467],[0,2.767,.897,.376],[1.2,2.456,.487,.716],[-1.266,1.872,.647,.439]]){
   B(x,y,.095,w+.052,h+.052,.069,'#462e26')
   B(x,y,.136,w,h,.036,'#c6a45c',0,'inox56')
  }
  B(-1.398,1.161,.414,.491,.858,.069,'#852622',[-.12,0,0])
  textSign('欢迎您',-1.398,1.197,.469,.401,.131,'#ffebc6')
  for(let sign of [-1,1])B(-1.398+.16*sign,.682,.435,.044,.469,.062,oak)
 })
 // 0789: basin and towel hooks. Exact location of fittings is approximate.
 for(const [lo,hi] of [[1217,1374],[1374,1462]]){
  rect61(lo+2,hi-2,728,729,.445,1.724,'#cdb188','tile53')
  rect61(hi-4,hi-3,729,810,.445,1.724,'#cdb188','tile53')
 }
 for(let p of [1250,1400]){

  C(X(p),1.483,Z(733),.028,.29,steel)
  B(X(p),1.615,Z(736),.046,.043,.269,steel)
  B(X(p),1.329,Z(735),.151,.051,.286,steel)
  B(X(p),1.582,Z(739),.049,.087,.048,steel)
  for(let j=0;j<4;j++)B(X(p+15+j*3),1.545,Z(730),.025,.063,.086,steel)
 }
 // 0787: timber purlins following the existing roof pitches.
 mode='roof'
 for(let k of [-1,1])for(let j=0;j<25;j++){
  const d=.21+j*.409
  B(X(1153),8.887-.224*d,Z(985.5)+k*d, X(1460)-X(846),.079,.096,'#885637',[k*.22,0,0],'oak50')
 }
 mode='main'
}
