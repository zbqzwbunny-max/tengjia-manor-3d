zone='白顶内景'
// Open working aisle from the cross passage to the washing bay. No separate wash-up room.
v61(1587,154,661,[],...stone61)
h61(418,1587,1752,[[1647,1687,'冰库','timber',2.34]],...stone61)
// IMG 0867/0868. Interior serving window above a solid sill. No new doorway.
h61(1070,1462,1584,[[1462,1502,'厨房 · 冷菜前室']],...stone61)
h61(1070,1728,1752,[],...stone61)
glass61(1584,1728,1070,1.42,3.033,'#474b4f')
mode='roof';rect61(1584,1728,1067,1073,3.033,7,'#a5adab','panel56');mode='main'
v61(1545,1070,1246,[[1072,1116,'冷菜保鲜区']])
v61(1462,725,1246,[],...stone61)
rect61(1587,1752,154,418,.41,.444,'#b1c8cd','panel56')
rect61(1587,1752,418,661,.41,.444,'#a5b6b0','stone50')
rect61(1462,1752,661,1070,.41,.444,'#b4b5aa','stone50')
rect61(1462,1752,1070,1246,.41,.444,'#a3b4ad','tile53')
board50('冰库',xx61(1667),zz61(422),1.57,0,3.1)
board50('冷菜保鲜区',xx61(1541),zz61(1094),1.98,-PI/2,3)
{
  const inox='#9fa9ab',rim='#dce1df',dark='#495054',iron='#22272c',blue='#2863a1',ivory='#fff9e7'
 const bench=(x,z,w,d,cap=1.31)=>{
  S(x,z,w*1.2,d*1.12,.454)
  for(const i of [-1,1])for(const j of [-1,1]){
   const a=x+i*(w/2-.08),b=z+j*(d/2-.08)
   C(a,(cap+.45)/2,b,.034,cap-.45,inox)
   C(a,.497,b,.04,.09,dark)
  }
  B(x,.663,z,w-.07,.05,d-.07,inox)
  B(x,cap-.055,z,w,.081,d,inox)
  B(x,cap-.009,z,w+.022,.018,d+.025,rim)
 }
 const dishes=(x,y,z,n)=>{
  for(let i=0;i<n;i++)C(x,y+.014+i*.035,z,.161,.027,ivory,'round50')
 }
 const basket=(x,y,z)=>{
  B(x,y+.144,z,.56,.282,.68,blue)
  B(x,y+.288,z,.594,.039,.712,'#428acd')
  B(x,y+.309,z,.496,.011,.61,'#153658')
  for(const s of [-1,1])for(let j=-2;j<=2;j++)B(x+s*.281,y+.159,z+j*.117,.01,.154,.066,'#1a426e')
 }

 at(xx61(1743)-119.51,0,zz61(897)-128.1,0,()=>{
   // Long hood, hanging carbon-steel woks and stainless cookline
 B(119.51,2.01,128.10,.082,3.08,6.8,inox)
 B(119.39,2.649,128.10,.063,.054,6.77,dark)
 B(117.874,.455,128.10,.335,.009,6.8,dark)
 for(let j=0;j<54;j++)B(117.874,.462,124.67+j*.125,.313,.008,.095,inox)
 for(let i=0;i<5;i++){
  const z=125.36+i*1.36,r=i%3===0?.31:.377
  bench(118.84,z,1.18,1.327)
  B(118.84,1.06,z,1.153,.397,1.318,'#899396')
  B(118.242,1.091,z,.039,.245,1.314,'#c0c7c5')
  for(let s of [-1,1])item('round50',118.193,1.099,z+s*.207,.057,.08,.061,iron,[0,0,PI/2])
  C(118.83,1.335,z,.382,.05,dark,'round50')
  C(118.83,1.361,z,.297,.009,iron,'round50')
  for(let j=0;j<4;j++)B(118.83+.31*Math.cos(j*PI/2),1.391,z+.31*Math.sin(j*PI/2),.166,.057,.057,iron,-j*PI/2)
  stick(119.365,2.656,z,119.295,2.181,z,.027,iron)
  O(119.254,2.151,z,.18,r,r*1.11,iron)
  item('round50',119.313,2.151,z,r,.046,r*1.11,'#15191d',[0,0,PI/2])
  if(i%3===1){
   C(118.83,1.593,z,.257,.35,inox,'round50')
   C(118.83,1.78,z,.271,.028,rim,'round50')
   C(118.83,1.804,z,.06,.049,dark)
   for(let s of [-1,1])B(118.83,1.689,z+s*.293,.191,.053,.091,dark)
  }
 }
   mode='roof'
 B(118.788,3.104,128.10,1.482,.454,6.8,inox)
 B(118.788,2.883,128.10,1.523,.066,6.84,rim)
 B(118.843,2.839,128.10,.774,.03,6.79,dark)
 B(119.012,3.564,128.10,.916,.489,6.78,'#8d9999')
 mode='main'
 })

 for(let j=0;j<3;j++){
  const x=xx61(1532+j*47),z=zz61(905)
  bench(x,z,1.97,1.36);dishes(x,1.31,z,5);basket(x+.54,1.31,z)
 }
 // IMG 0865, 0868, 0876, 0881. Steam cabinets, lower trays and serving shelves.
 for(let j=0;j<2;j++){
  const x=xx61(1731),z=zz61(999+j*31)
  B(x,1.356,z,1.191,1.716,1.156,inox,0,'inox56')
  B(x-.614,1.363,z,.052,1.573,1.061,'#b3b6b4',0,'inox56')
  for(let y of [.918,1.852]){
   B(x-.676,y,z+.306,.11,.082,.231,iron)
   B(x-.647,y,z-.475,.083,.061,.112,dark)
  }
  for(let k=0;k<7;k++)B(x-.645,1.267+.041*k,z-.431,.023,.014,.164,dark)
 }
 for(let j=0;j<3;j++){
  const x=xx61(1608+j*48),z=zz61(1050)
  bench(x,z,2.126,1.255)
  for(let k=0;k<3;k++){
   const u=x-.632+k*.634
   for(let q=0;q<4;q++)B(u,.713+.059*q,z,.566,.039,.832,'#747d7f',0,'inox56')
   dishes(u,1.31,z-.249,2+k)
   O(u,1.381,z+.216,.202,.099,.201,rim,'ball','inox56')
   C(u,1.442,z+.216,.175,.014,['#b38147','#80883d','#ca8353'][k])
  }
  const h=zz61(1080) // Keep the continuous cold-room working aisle at 1094 free.
  for(let y of [1.268,1.751,2.22]){
   B(x,y,h,2.129,.059,.503,inox,0,'inox56')
   for(let k=-1;k<=1;k++)dishes(x+k*.56,y+.031,h,j+2)
  }
  for(let k of [-1,1])B(x+k*.947,1.363,h,.072,1.845,.068,inox)
 }
 for(let j=0;j<5;j++){
  const z=zz61(897)-2.74+j*1.36
  for(let k of [-1,1])dishes(xx61(1743)-.861,.697,z+k*.266,6)
 }
 for(const u of [1609,1730])for(let j=0;j<3;j++){
  const x=xx61(u),z=zz61(211+65*j)
  for(let i=0;i<4;i++)B(x,.69+i*.51,z,1.27,.067,2.56,inox,0,'inox56')
  for(const a of [-1,1])for(const b of [-1,1])B(x+a*.57,1.51,z+b*1.21,.061,2.18,.061,dark)
  basket(x,.73,z);basket(x,1.24,z+.41)
 }
 for(const p of [461,494,527,560,593]){
  const x=xx61(1607),z=zz61(p)
  bench(x,z,1.13,1.27)
  B(x,1.334,z,.91,.04,1.02,dark,0,'inox56')
  B(x,1.354,z,.78,.011,.902,'#697b81',0,'inox56')
  for(let s of [-1,1]){
   B(x+s*.43,1.376,z,.061,.08,1.087,rim,0,'inox56')
   B(x,1.376,z+s*.51,.846,.079,.064,rim,0,'inox56')
  }
  C(x,1.361,z,.044,.012,dark)
  C(x-.121,1.668,z,.028,.122,rim)
  C(x-.43,1.51,z,.035,.39,rim)
  B(x-.28,1.71,z,.33,.054,.058,rim)
 }
 for(const p of [1583,1632,1681,1730]){
  bench(xx61(p),zz61(1221),2.13,1.22);dishes(xx61(p),1.31,zz61(1221),4)
 }
 for(const p of [767,807,847,887,927,967]){
  bench(xx61(1483),zz61(p),1.17,1.55)
  basket(xx61(1483),1.31,zz61(p))
 }
}
mode='roof'
for(let j=0;j<6;j++){
 const z=zz61(695+j*65)
 B(xx61(1607),3.712,z,12.64,.128,.09,'#828e95',0,'inox56')
}
for(let u of [1503,1605,1707])B(xx61(u),3.651,zz61(865),.102,.161,15.74,'#899597',0,'inox56')
for(const [a,b,c,d] of [[1587,1752,154,661],[1462,1752,661,1246]]){
 rect61(a,b,c,d,3.89,4.02,'#d4dbda','panel56')
 for(let x=a+52;x<b;x+=95)for(let y=c+59;y<d;y+=92)
  B(xx61(x),3.83,zz61(y),.31,.072,1.41,'#fffbed',0,light)
}
mode='main'
