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
 for(let p of [810.5,653.5])B(X(p),.446,Z(780),X(826)-X(795),.017,.259,'#834430',0,'stone50')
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
   B(x,2.377,z+side*.236,width-.05,3.445,.023,side<0?'#94643e':'#a57e54',0,'stone50')
   B(x+side*.349,2.335,z,.037,3.53,.509,'#dcbb78',0,'inox56')
   if(!(p===1448&&side===1)){
    curtain50(x+side*.589,z-.209,.432,3.605,'#92603e',0,.474)
   }
  }
  // IMG 0772. Only the pier opposite the timber bay shows the pale lattice
  // under a red medallion. Do not repeat this finish on the other four piers.
  if(p===1358){
   B(x,3.314,z-.255,.674,1.543,.017,'#e5c799',0,'stone50')
   B(x,1.726,z-.252,.589,1.838,.015,'#eeddb6',0,'stone50')
   for(let y of [.799,2.682,2.898])B(x,y,z-.267,.686,.044,.038,'#af663b')
   for(let k of [-1,1])B(x+k*.301,1.726,z-.268,.036,1.868,.026,'#633e2c')
  }
  // A small relief on the hall face, below the pale beam.
  for(let j=0;j<12;j++){
   const t=j*tau/12
   O(x+.13*cos(t),3.285+.114*sin(t),z-.273,.053,.051,.039,p===1358?'#a92e20':j%3?'#b18b45':'#644226')
  }
  O(x,3.285,z-.276,.081,.079,.041,'#7a3928')
  for(let j=0;j<5;j++){
   const y=.839+j*.421
   for(let k of [-1,1])stick(x+k*.29,y,z-.262,x-k*.29,y+.422,z-.262,.011,p===1358?'#7d512d':'#cda467')
  }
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
 // 0705–0716: paired walls, four vertical ink mounts opposite the landscape.
 const longZ=Z(926)
 B(X(525),2.256,longZ,.078,1.456,3.839,'#4a342b')
 art66(X(525)-.043,2.256,longZ,3.738,1.358,-PI/2,'ink')
 for(let s of [-1,1]){
  knot66(X(524),2.64,longZ+s*3.014,-PI/2)
  knot66(X(293),2.64,longZ+s*3.014,PI/2)
 }
 for(const z of [784.7,1094.7]){
  B(X(408),2.096,Z(z),.36,3.31,.16,'#fff5e7',0,'plaster65')
  knot66(X(408),2.61,Z(z)+(z<900?.111:-.111),z<900?0:PI)
 }
 B(X(322),.902,Z(794),1.591,.9,.618,'#644d38',0,'oak50')
 ac53(X(511),Z(796))
 for(const z of [877,968]){
  B(X(509),1.124,Z(z),1.17,.118,1.17,'#aa7037',0,'oak50')
  for(let i of [-1,1])for(let j of [-1,1])B(X(509)+.471*i,.748,Z(z)+.471*j,.074,.61,.074,walnut)
 }
 // Decorative strips and vents. The central dropped beam lines up with the pier.
 mode='roof'
 rect61(403,413,781,1099,3.578,3.882,'#f9f3e5','plaster65')
 for(const p of [349,462])for(const q of [851,1037]){
  B(X(p),3.85,Z(q),.39,.042,.39,'#d7d0c2')
  for(let i=-3;i<=3;i++)B(X(p)+.038*i,3.824,Z(q),.017,.016,.289,'#716963')
 }
 mode='main'
 suites66()
 // 0744, 0747, 0758. Retain the corrected wall assignment. Build the
 // recessed hearth out of jambs, head and back instead of a solid block.
 for(const [p,end] of [[529,689],[689,848]]){
  const x=X(end-3.5),z=Z(967),brick='#a07966'
  B(x,2.107,z,.067,1.663,7.64,'#513321',0,'oak50')
  B(x-.042,2.107,z,.027,1.534,7.541,'#796352',0,'mirror66')
  B(x-.084,1.267,z,.158,.061,7.795,'#795536')
  at(X(p+3.1),0,z,PI/2,()=>{
   B(0,1.149,.065,2.526,1.397,.113,'#674337',0,'hearth66')
   for(let s of [-1,1])B(s*.902,1.05,.333,.718,1.197,.643,brick,0,'hearth66')
   B(0,1.468,.328,1.097,.356,.649,brick,0,'hearth66')
   B(0,1.746,.324,2.526,.205,.638,brick,0,'hearth66')
   B(0,1.913,.351,2.586,.129,.723,'#b87b63',0,'hearth66')
   B(0,2.598,.137,1.494,1.27,.273,brick,0,'hearth66')
   for(let s of [-1,1])B(s*.778,2.512,.259,.088,1.348,.085,'#962b21')
   for(let k=0;k<2;k++){
    drape('hearthRibbon66',-.804+k*.804,3.288,.354,.804,.086,.142,'#8f261e')
   }
   B(0,2.625,.363,.075,.369,.208,'#382d27')
   B(0,2.516,.505,.176,.26,.153,'#fbdfaa')
   for(let s of [-1,1]){
    B(s*.092,2.514,.602,.023,.294,.018,iron)
    B(0,2.516+s*.148,.511,.222,.032,.218,iron)
   }
   C(0,2.731,.51,.162,.144,iron,'cone')
   for(let s of [-1,1]){
    B(s*2.833,2.166,.023,1.762,1.335,.045,'#634633')
    const style=p===529?(s<0?'field':'gold'):s>0?'grove':'field'
    art66(s*2.833,2.166,.052,1.734,1.307,0,style)
   }
  })
 }
 // 0731. Wainscot, high window, rails and flush hardware. Counts remain provisional.
 for(let p of [529,689]){
  const x=X(p+32),z=Z(838)
  B(x,1.01,z,X(p+61)-X(p+3),1.142,.074,'#cbb69b',0,'tile53')
  B(x,2.744,z,1.22,.466,.092,'#453c31')
  B(x,2.744,z-.054,1.111,.381,.038,'#97acaa')
  B(x,2.744,z-.079,.041,.385,.029,frame)
  B(x,1.356,z-.102,1.091,.044,.049,'#cda345')
  B(X(p+4),1.361,Z(811),.076,.059,.832,'#d3a341')
  for(let k of [-1,1])item('cyl',X(p+22)+k*.19,1.523,Z(789),.028,.201,.028,'#aeb7ba',0,'inox56')
  B(X(p+22),1.622,Z(789),.451,.049,.067,'#aeb7ba',0,'inox56')
 }
 // 0761, 0795, 0809, 0854. Stone reveals, overhead services and a dark kick plate.
 zone='中廊内景'
 // Corridor reveals, light fittings and service rails are built in passage.js.
 // 0946–0948 and 0890. Gathered curtains stay clear of each opening.
 for(let k of [-1,1]){
  curtain50(X(189),Z(188.5)+k*1.002,.421,3.23,'#ae8075',PI/2,.454)
  curtain50(X(1758),Z(569)+k*1.518,.421,2.82,'#766257',-PI/2,.384)
 }
 B(X(189),3.725,Z(188.5),.163,.191,2.601,'#c7c5bf',0,'inox56')
 B(X(1758),3.322,Z(569),.155,.127,3.666,'#beb6a9',0,'inox56')
 mode='roof'
 // 0890, 0929–31. The roll-up doorway interrupts the translucent fascia.
 for(const [a,b] of [[418,533],[605,1070]]){
  rect61(1754.7,1755.5,a,b,2.968,3.78,'#98b5ac','inox56')
  for(let y of [3,3.19,3.38,3.57,3.76])B(X(1756),y,Z((a+b)/2),.032,.023,Z(b)-Z(a),'#637974')
  for(let k=a;k<=b;k+=52)B(X(1756),3.37,Z(k),.04,.808,.048,'#50605d')
 }
 for(let j=0;j<16;j++)B(X(1754.5+j*5),3.788,Z(744),.214,.042,Z(1070)-Z(418),j%2?'#86644d':'#79573f',0,'oak50')
 for(let j=0;j<17;j++)B(X(1790),3.804,Z(166+j*64),3.325,.161,.094,'#51463b')
 B(X(1807),3.483,Z(618),.411,.278,.114,'#42433f')
 B(X(1807),3.483,Z(616),.369,.216,.067,'#fff8d1',0,light)
 mode='main'
}

zone='白顶内景'
{
 const X=xx61,Z=zz61,front=cad56.front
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
// 0782–0784 and 0789–0793: corner washstand, tile band, wall tank,
 // squat pan and a separate urinal. Keep the route from the door unobstructed.
 for(const [lo,hi] of [[1217,1374],[1374,1462]]){
  const small=lo===1374,mat=small?'tile53':'mosaic66'
  rect61(lo+3,hi-3,727.68,728.52,.435,1.842,'#e2c7a6',mat)
  rect61(lo+3,small?1420:hi-3,811.48,812.32,.435,1.842,'#e2c7a6',mat)
  if(small)rect61(1450,hi-3,811.48,812.32,.435,1.842,'#e2c7a6',mat)
  rect61(hi-3.7,hi-2.7,729,811,.435,1.845,'#dec3a1',mat)
  if(small)rect61(lo+2.7,lo+3.7,729,811,.435,1.845,'#dec3a1','tile53')
  const p=small?1396:1250,x=X(p),z=Z(742)
  B(x,.847,z,.938,.811,.682,'#cead7d',0,'stone50')
  B(x,1.263,z,.984,.062,.734,'#e3c28b',0,'stone50')
  B(x,.888,z+.346,.622,.437,.02,'#655440')
  basin64(x,1.294,z,.288)
  B(x,2.164,Z(729.6),.93,1.218,.037,'#bcc0b9',0,'inox56')
  C(x-.26,1.474,z-.198,.026,.351,steel)
  B(x-.171,1.643,z-.198,.201,.039,.042,steel)
  const toilet=hi-34
  B(X(toilet),1.482,Z(731),.412,.469,.174,ivory)
  C(X(toilet),.886,Z(733),.029,.798,'#ece6d6')
  B(X(toilet),.452,Z(744),.594,.039,.754,ivory)
  B(X(toilet),.477,Z(744),.277,.019,.517,'#938d80')
  for(let k of [-1,1])B(X(toilet)+k*.215,.484,Z(744),.118,.038,.612,'#f9f6ee')
  B(X(hi-5),1.047,Z(748),.069,.057,.674,'#efb51d')
  for(let k of [-1,1])B(X(hi-4),1.047,Z(748)+k*.299,.15,.057,.064,'#efb51d')
  const ux=X(hi-7),uz=Z(780)
  B(ux,1.099,uz,.23,.738,.454,'#faf7e9')
  O(ux-.102,.843,uz,.224,.166,.223,ivory)
  O(ux-.143,.94,uz,.147,.05,.164,'#bcb3a2')
  C(ux,1.558,uz,.028,.193,steel)
  B(X(hi-4),2.706,Z(768),.078,.543,1.524,iron)
  B(X(hi-5),2.706,Z(768),.066,.466,1.421,'#73939e')
  B(X(hi-6),2.706,Z(768),.061,.479,.041,iron)
  mode='roof'
  rect61(lo,hi,725,815,3.286,3.42,'#ac8054','oak50')
  for(let q=730;q<815;q+=6)B(X((lo+hi)/2),3.281,Z(q),X(hi)-X(lo),.017,.015,'#71432a')
  mode='main'
 }
 // 0765/0768/0771. The foliage inset is edged with masonry, and the
 // timber truss continues across the open transition to the wooden floor.
 const face=X(856),cz=Z(950)
 for(let y of [1.206,3.556])B(face,y,cz,.12,.139,8.49,'#b48260',0,'hearth66')
 for(let s of [-1,1])B(face,2.374,cz+s*4.177,.12,2.33,.153,'#bb8a67',0,'hearth66')
 B(face,3.879,cz,.211,.349,5.451,'#432a1d',0,'oak50')
 B(X(866),.926,Z(855),.769,.958,1.077,'#5b3d27',0,'oak50')
 B(X(866),1.536,Z(855),.594,.235,.519,'#272226')
 mode='roof'
 // The original partition stopped at 3.85, leaving the truss open to room 2.
 rect61(846,850,782,1099,3.846,6.104,'#f2e7d3','brick50')
 rect61(1459,1461,816,1099,3.825,6.049,'#f3e4ce','brick50')
 rect61(1216,1462,812,817,3.838,5.663,'#f9ecd5','brick50')
 for(const p of [852,1217,1459]){
  const x=X(p),zp=Z(956)
  B(x,4.916,zp,.154,.178,11.51,'#52301c',0,'oak50')
  for(let k of [-1,1]){
   stick(x,4.986,zp+k*5.72,x,6.608,zp,.078,walnut)
   stick(x,4.979,zp+2.857*k,x,5.79,zp+2.857*k,.047,walnut)
   stick(x,4.98,zp+2.86*k,x,6.57,zp,.054,walnut)
  }
  stick(x,4.971,zp,x,6.55,zp,.068,walnut)
 }
 for(let z of [875,955,1035])shade50(X(1362),Z(z),4.19)
 mode='main'
 // 0773/0776/0785. Preserve the end wall; floral and tree panels flank the screen.
 for(let k of [-1,1]){
  const z=Z(958)+4.364*k
  art66(X(1458),2.739,z,1.457,2.726,-PI/2,k<0?'blossom':'grove')
 }
 // Low brick backing to the white screen, kept behind the console.
 B(X(1458),1.541,Z(958),.101,2.192,3.17,'#a47a5b',0,'hearth66')
 // 0772/0903/0904: gathered blinds, knots, fascias and a hanging red banner.
 for(const p of [988,1105,1224,1343]){
  knot66(X(p),3.074,front-.45,PI)
 }
 B(X(894),3.817,front-.146,3.516,.397,.096,'#9d261b')
 textSign('滕家庄园欢迎您',X(894),3.816,front-.205,3.185,.307,'#f9cf86',PI)
 // IMG 0925, 0928. The stone strips run across the two lobby doorways.
 B(X(884),.442,Z(728),X(cad56.grille[1])-X(cad56.grille[0]),.012,.283,'#934e32',0,'stone50')
 B(X(848),.442,Z(753),.299,.012,Z(781)-Z(725),'#934e32',0,'stone50')
 // 0717 and 0753–0760: high bathroom lights, fan-shaped plaques on the aisle.
 for(let p of [529,689]){
  B(X(p+32),2.476,Z(777.4),1.022,.55,.048,'#392d24')
  B(X(p+32),2.476,Z(776.6),.938,.467,.034,'#67747c')
  B(X(p+32),2.476,Z(775.9),.034,.515,.033,'#47372b')
 }
 for(const [p,t] of [[518,'仁'],[590,'礼'],[712,'信']]){
  at(X(p),1.853,Z(776),PI,()=>{
   for(let i=0;i<14;i++){
    const a=(i-7)*.112,b=a+.112
    for(const rr of [.418,1.011])
     stick(rr*sin(a),rr*cos(a)-.704,0,rr*sin(b),rr*cos(b)-.704,0,.018,'#7e251c')
    B(.717*sin(a+.056),.717*cos(a+.056)-.704,0,.09,.588,.019,'#f4e6c9',[0,0,-a-.056])
   }
   textSign(t,0,.011,.021,.401,.401,'#221e19')
  })
 }
 // 0924: red ornament centered between panes with a green exit light.
 for(const p of [553,708]){
  B(X(p),2.105,Z(729),.581,2.942,.114,'#ede3d3')
  knot66(X(p),2.292,Z(731),0)
  B(X(p),.741,Z(731),.429,.152,.056,leaf)
  textSign('←',X(p),.746,Z(732),.23,.126,'#ddffe8')
 }
 // 0795, 0809, 0810: freestanding high chairs, two timber and two
 // yellow shells. The group is movable and the count is approximate.
 zone='中廊内景'
 for(let j=0;j<4;j++){
  const wood=j<2,c=wood?'#a46b3b':'#efc675',leg=wood?'#87522e':'#888986'
  at(X(681+j*16),.435,Z(674),-PI/2,()=>{
   B(0,.562,0,.494,.052,.434,c)
   B(0,.706,-.187,.464,.282,.054,c,[-.12,0,0])
   if(!wood)O(0,.819,-.213,.231,.11,.038,c,'ball')
   for(const s of [-1,1]){
    B(.227*s,.661,0,.038,.184,.443,c)
    for(const t of [-1,1])stick(.265*s,.014,t*.285,.193*s,.55,t*.129,wood?.03:.016,leg)
   }
   B(0,.735,.191,.51,.048,.181,c)
   B(0,.317,.223,.461,.033,.062,leg)
  })
 }
 // 0796 / 0901. A cylinder beside the bronze grille, outside the leaf sweep.
 const bin69=X(cad56.grille[0]-32)
 C(bin69,.791,Z(713),.16,.708,'#484848', 'cyl','inox56')
 C(bin69,1.151,Z(713),.158,.023,'#242423')
 C(bin69,.689,Z(709),.073,.492,'#9b2b1b')
 B(bin69,.969,Z(709),.155,.06,.074,'#312c2b')
 zone='白顶内景'
 // 0787: timber purlins following the existing roof pitches.
 mode='roof'
 for(let k of [-1,1])for(let j=0;j<25;j++){
  const d=.21+j*.409
  B(X(1153),8.887-.224*d,Z(985.5)+k*d, X(1460)-X(846),.079,.096,'#885637',[k*.22,0,0],'oak50')
 }
 mode='main'
}
