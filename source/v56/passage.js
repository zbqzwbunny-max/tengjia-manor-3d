zone='中廊内景'
rect61(181,1462,661,725,.41,.433,'#b4b4af','stone50')
h61(661,181,288,[[221,262,'女厕']],...metal61)
h61(661,288,1587,cad56.gates.map(([a,b],i)=>[a,b,'宴会厅 D'+(i+1),'roll',cad56.shutterHead]),...metal61)
h61(725,181,419,[[221,262,'男厕']],...stone61)
h61(725,1217,1462,[],...stone61)
// IMG 0717, 0761, 0795, 0809, 0854: fixed lights on a stone base, single lattice entrance.
for(const [a,b] of cad56.grilleWindows)glass61(a,b,725,.99,3.46,oak)
const [gl68,gr68]=cad56.grille,lintel68=.435+cad56.grilleHead
portal('格栅门 · 左侧大厅',cad56.center,.435,zz61(725),xx61(gr68)-xx61(gl68),cad56.grilleHead,'glass',PI)
// 0761 / 0826. Three transom lights above the lattice doorway. Bronze
// framed returns take the two leaves when folded against the hall wall.
for(const [a,b] of [[gl68-27,gl68],[gl68,gr68],[gr68,gr68+27]]){
 rect61(a,b,724,726,lintel68+.09,3.46,'#af9b7d','glass50')
 for(const p of [a,b])rect61(p-.88,p+.88,723,727,lintel68+.04,3.46,'#735033','oak50')
 for(let k=a+2;k<b-2;k+=3.4)for(let s of [-1,1])
  stick(xx61(k),lintel68+.09,zz61(725),xx61(k+s*2),3.428,zz61(725),.009,'#ba985d')
 rect61(a,b,723,727,lintel68-.01,lintel68+.1,'#714729','oak50')
 rect61(a,b,723,727,3.421,3.46,'#714729','oak50')
}
mode='roof'
rect61(419,1217,722,728,3.46,7,'#ded7ca')
rect61(181,1462,661,725,3.62,3.75,'#e0e1dc')
for(let p=221;p<1462;p+=78){
 C(xx61(p),3.522,zz61(693),.052,.177,ivory)
 O(xx61(p),3.401,zz61(693),.105,.123,.1,'#fff8e5','ball',light)
}
mode='main'
// Corridor side: graphite ribbed metal over a continuous grey skirting.
// Numeric labels belong to the plan overlay only.
for(const [a,b] of cad56.gateWalls){
 for(let i=a+6;i<b-4;i+=9)B(xx61(i),2.344,zz61(664.2),.021,2.66,.024,'#61656b')
 rect61(a,b,664,664.6,.44,1.033,'#8e8985')
 rect61(a,b,664.6,665,.44,.494,'#645f5c')
}
// 0795, 0810, 0856, 0901. Circular wall placards between shutters.
for(const [p,label,garden] of [[687,'千人宴会厅',false],[781,'户外草坪婚礼',true],[(cad56.gates[1][1]+cad56.gates[2][0])*.5,'户外草坪婚礼',true],[1085,'团建',true],[1150,'千人宴会厅',false]]){
 roundSign67(xx61(p),zz61(665.1),label,garden)
}
// Exposed vertical drain and service conduit at the D3 jamb (0854, 0899).
const drain68=cad56.gates[2][1]+4
C(xx61(drain68),2.005,zz61(667),.061,3.144,'#dedbd2')
stick(xx61(drain68),3.364,zz61(667),xx61(drain68),3.364,zz61(717),.055,'#dedbd2')
for(const [p,q] of [[drain68-30,677],[drain68+19,705]]){
 const z=zz61(q)
 B(xx61(p),.435,z,.502,.006,.47,'#77746d',0,'inox56')
 for(let j=0;j<10;j++)B(xx61(p),.44,z-.203+j*.045,.471,.004,.009,'#aaa69c')
}
board50('女卫生间',xx61(241),zz61(666),1.64,0,2.98)
board50('男卫生间',xx61(241),zz61(720),1.64,PI,2.98)
// 0857–59. The kitchen sign spans the passage, it is not attached to a gate.
at(xx61(1408),2.976,zz61(693),-PI/2,()=>{
 B(0,0,0,2.276,.529,.049,'#4d2325')
 textSign('厨房重地',.229,.113,.031,1.464,.214)
 textSign('闲人免进',.229,-.126,.031,1.464,.214)
 item('cyl',-.811,0,.046,.209,.028,.209,'#aa3528',[PI/2,0,0])
 item('cyl',-.811,0,.064,.166,.023,.166,'#ede7d7',[PI/2,0,0])
 B(-.811,0,.087,.392,.039,.021,'#aa3528',[0,0,-.77])
})
v61(288,222,661,[],...metal61)
// IMG 0805. Line the washroom face without changing the stage-side metal wall.
rect61(284,284.95,225,658,.433,3.534,'#e0e2df','panel56')
B(xx61(283.62),1.998,zz61(441.5),.072,.081,zz61(658)-zz61(225),'#a6aaab',0,'inox56')
h61(222,181,288,[],...metal61)
v61(288,725,1099)
for(const [lo,hi,sign] of [[222,661,-1],[725,1099,1]]){
 rect61(181,288,lo,hi,.41,.432,'#9ca9a5','stone50')
 // 0799–0806. Preserve provisional stall count, keep the entrance aisle clear.
 const base=sign<0?hi-76:lo+76
 for(let j=0;j<6;j++){
  const y=base+sign*j*41
  h61(y,181,228,[],'#bd875e',2.73,'masonry63',4)
  B(xx61(230),1.589,zz61(y),.213,2.277,.215,'#bf9165',0,'masonry63')
  if(j===5)break
  const m=y+sign*20.5
  v61(228,m-20.5,m+20.5,[[m-12,m+12,'厕位 '+(sign<0?'女':'男')+(j+1),'timber',1.94]],'#56453a',2.55,'panel56',2)
  C(xx61(199),.64,zz61(m),.31,.42,ivory)
  B(xx61(189),1.03,zz61(m),.31,.65,.57,ivory)
 }
 // A single white vanity sits in the recess before the first brick return.
 {
  const x=xx61(204),z=zz61(base-sign*14)
  B(x,.841,z,1.013,.812,.639,'#eeeae3')
  B(x,1.267,z,1.048,.066,.674,ivory,0,'stone50')
  basin64(x,1.301,z,.261)
  for(const k of [-1,1])B(x+k*.054,1.059,z-sign*.332,.022,.183,.037,'#353a36')
  C(x-.325,1.438,z+sign*.167,.026,.291,steel)
  B(x-.247,1.577,z+sign*.167,.186,.042,.046,steel)
  B(x,2.029,zz61(base-sign*2.9),.985,1.257,.035,'#b2bfbf',0,'inox56')
  B(xx61(189),.69,z,.325,.476,.327,'#3b4549')
 }
 if(sign>0)for(let j=0;j<4;j++){
  const x=xx61(280),z=zz61(base+36+j*34)
  B(x,1.06,z,.231,.873,.48,'#fbfaf6')
  O(x-.128,.839,z,.281,.176,.241,ivory)
  O(x-.181,.932,z,.189,.071,.175,'#b3b6ac')
  C(x,1.562,z,.022,.204,steel)
  B(xx61(284),1.827,z,.067,.223,.308,'#685b4b')
  B(xx61(283),1.821,z,.042,.161,.25,'#dad2bd')
 }
 // IMG 0799: exposed brick returns, dark stall doors, closely spaced timber battens.
 for(let j=0;j<6;j++){
  const x=xx61(239+j*7),z=zz61(base+sign*224)
  at(x,0,z,j%2?.33:-.33,()=>{
   B(0,1.535,0,.334,2.19,.058,'#dbbe8b')
   for(let k of [-1,1]){
    B(.16*k,1.535,0,.023,2.247,.083,walnut)
    B(0,1.535+k*.888,0,.338,.33,.072,'#80563b',0,'oak50')
   }
  })
 }
 B(xx61(216),1.57,zz61(base-sign*3),.33,.281,.128,'#62605a')
 mode='roof'
 rect61(181,288,lo,hi,3.62,3.77,'#f0eada')
 if(sign>0){
  for(let j=lo+3;j<hi;j+=4)B(xx61(235),3.512,zz61(j),4.56,.107,.078,'#926541',0,'oak50')
  for(let x of [211,264])B(xx61(x),3.448,zz61((lo+hi)/2),.071,.033,zz61(hi)-zz61(lo),'#ffebbb',0,light)
 }else{
  rect61(184,285,lo,hi,3.53,3.61,'#a6a9a6','panel56')
  for(let j=lo+9;j<hi;j+=44)B(xx61(235),3.454,zz61(j),4.56,.131,.064,'#666d73',0,'inox56')
  for(let j=lo+33;j<hi;j+=73)B(xx61(251),3.393,zz61(j),.09,.054,1.438,'#eff7fc',0,light)
 }
 mode='main'
}
