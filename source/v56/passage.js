zone='中廊内景'
rect61(181,1462,661,725,.41,cad56.passage.floor,'#aeafae','stone50')
h61(661,181,288,[[221,262,'女厕']],...metal61)
h61(661,288,1587,cad56.gates.map(([a,b],i)=>[a,b,'宴会厅 D'+(i+1),'roll',cad56.shutterHead]),...metal61)
h61(725,181,419,[[221,262,'男厕']],...stone61)
h61(725,1217,1462,[],...stone61)
// 0795, 0808–10, 0854, 0856. Large recessed panes, stone returns and
// dark piers. Extend the finished face into the passage, keeping hall axes.
const P69=cad56.passage,F69=P69.floor,R69=P69.right,T69=F69+P69.ceiling
const sill69=F69+P69.sill,head69=F69+P69.windowTop
const jamb69='#cfb18a',grey69='#535559'
for(const [a,b] of [[181,221],[262,419],[1217,1462]]){
 rect61(a,b,R69,722.1,F69,T69,grey69)
 rect61(a,b,R69-.22,R69,F69,F69+.065,'#8b8984')
}
for(const [j,[a,b]] of cad56.grilleWindows.entries()){
 // Keep solid reveals beside the bronze grille. Panel divisions are estimates.
 const lo=j?a+27:a,hi=j?b:b-27
 const strip=(l,r)=>rect61(l,r,R69,727.5,F69,T69,grey69)
 // IMG 0767: three large lights between the grille sidelight and WC.
 const count=j?cad56.dining.windows:4,margin=j?6.5:4
 for(let i=0;i<count;i++){
  const l=lo+i*(hi-lo)/count,r=lo+(i+1)*(hi-lo)/count
  if(j&&i){
   rect61(l-margin,l+margin,727.5,731,F69,3.80,'#c59858','inox56')
   for(const s of [-1,1]){
    const edge=l+s*(margin-.55)
    rect61(edge-.46,edge+.46,731,731.7,F69,3.80,'#f4d294','inox56')
    curtain50(xx61(l+s*10.6),zz61(730),.36,2.91,'#987147',0,.46)
   }
  }
  const u=l+margin,v=r-margin
  strip(l,u);strip(v,r)
  rect61(u,v,R69,727.5,F69,sill69-.079,grey69)
  rect61(u,v,R69,727.5,head69+.079,T69,grey69)
  rect61(u,v,724.6,725.4,sill69,head69,'#b6c7c8','glass50')
  for(const y of [sill69-.079,head69])rect61(u,v,R69-.27,727.6,y,y+.079,jamb69,'stone50')
  for(const x of [u,v-2.2])rect61(x,x+2.2,R69-.27,727.6,sill69,head69,jamb69,'stone50')
  for(const y of [sill69,head69-.03])rect61(u+2.2,v-2.2,724,726,y,y+.03,'#675e4d')
 }
 rect61(lo,hi,R69-.22,R69,F69,F69+.065,'#888787')
 const [u,v]=j?[a,lo]:[hi,b]
 glass61(u,v,725,sill69,.435+cad56.grilleHead,oak)
 rect61(u,v,R69,722.6,F69,sill69,grey69)
 const x=j?lo:hi-2.5
 rect61(x,x+2.5,R69-.27,727.6,F69,T69,jamb69,'stone50')
}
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
rect61(181,1462,661,725,T69,3.75,'#d3d5d2','panel56')
// 0796, 0809 and 0854. Ribbed sandwich panels, transverse channels,
// conduit, surface bulbs. Match the underside, not the exterior roof.
for(let q=666;q<R69;q+=3.4)rect61(181,1462,q,q+.31,T69-.009,T69,'#bbbdbd')
for(let p=203;p<1462;p+=38){
 rect61(p-1.2,p+1.2,664,R69+.2,F69+P69.beam,T69,'#747b80','inox56')
 rect61(p-1.58,p+1.58,664,R69+.2,F69+P69.beam,F69+P69.beam+.017,'#555c61')
}
for(const v of [666,R69-1]){
 rect61(181,1462,v-.7,v+.7,T69-.136,T69,'#55585c')
 stick(xx61(181),T69-.179,zz61(v),xx61(1462),T69-.179,zz61(v),.018,'#d9d8d1')
}
for(let p=222;p<1462;p+=76){
 const x=xx61(p),z=zz61(P69.middle)
 stick(x,T69-.179,zz61(666),x,T69-.025,zz61(668),.011,ivory)
 stick(x,T69-.025,zz61(668),x,T69-.025,z,.011,ivory)
 C(x,T69-.043,z,.085,.06,'#878781')
 C(x,T69-.114,z,.044,.092,ivory)
 O(x,T69-.181,z,.082,.103,.08,'#fffdf7','ball',light)
}
mode='main'
// 0795, 0810, 0856. Folded metal above a grey painted base with a
// narrow plinth. Leave every gate opening and both guide tracks free.
for(const [a,b] of cad56.gateWalls){
 const top=F69+P69.dado
 rect61(a,b,664,665,F69,top,'#89817e')
 rect61(a,b,664.98,665.24,F69,F69+.062,'#605c59')
 rect61(a,b,664,665,top,T69,'#404349','panel56')
 for(let p=a+3;p<b-.4;p+=6.7){
  rect61(p,p+.38,665,665.26,top,T69,'#54575b')
  if(p+1<b)B(xx61(p+.8),top+.042,zz61(665.1),.016,.014,.012,'#afaea9')
 }
}
for(const [i,signs] of [
 [1,['团建','千人宴会厅','户外草坪婚礼']],[2,['户外草坪婚礼']],
 [3,['团建','千人宴会厅']],[4,['户外草坪婚礼']]
]){
 const [a,b]=cad56.gateWalls[i]
 signs.forEach((label,j)=>roundSign67(xx61(a+(b-a)*(j+1)/(signs.length+1)),zz61(665.5),label,label!=='千人宴会厅'))
}
const [d1End69,d2Start69]=cad56.gateWalls[1]
at(xx61(d2Start69-10),F69+.68,zz61(665.6),0,()=>{
 B(0,0,0,.65,.197,.018,'#e3d1b6')
 B(0,-.081,.013,.65,.034,.009,'#342e28')
 textSign('公共卫生间',0,.017,.015,.54,.139,'#312821')
 textSign('←',-.23,-.078,.021,.116,.045)
})
// The two vertical white services are visible beside D3 and beyond the chairs.
const drain69=cad56.gates[2][1]+4.6
for(const p of [d1End69+92,drain69]){
 const x=xx61(p),z=zz61(667)
 C(x,(T69+F69)/2,z,.062,P69.ceiling,'#dedbd2')
 for(const h of [.24,2.48])C(x,F69+h,z,.068,.042,'#c5c3b8')
 mode='roof'
 const y=F69+P69.pipe+.06
 stick(x,y,z,x,y,zz61(712),.06,'#e6e3d9')
 C(x,(T69+y)/2,zz61(712),.061,T69-y,'#e6e3d9')
 mode='main'
}
// 0896–99. Flush square inspection covers, with a border and crosshatch.
for(const [p,q] of [[drain69+8,676],[drain69+56,701],[d1End69+44,692]]){
 const x=xx61(p),z=zz61(q)
 B(x,F69+.003,z,.65,.006,.58,'#716f69',0,'inox56')
 B(x,F69+.007,z,.608,.004,.54,'#878580')
 for(let j=-6;j<=6;j++){
  B(x,F69+.011,z+j*.041,.58,.003,.006,'#a09e98')
  B(x+j*.046,F69+.011,z,.006,.003,.513,'#a09e98')
 }
}
board50('女卫生间',xx61(241),zz61(666),1.64,0,2.98)
board50('男卫生间',xx61(241),zz61(720),1.64,PI,2.98)
// 0857–59. The kitchen sign spans the passage, it is not attached to a gate.
// 0857–59. Recess, metal guards and the white header above the sign.
for(const q of [667,R69-2]){
 const z=zz61(q)
 for(let j=0;j<6;j++)B(xx61(1368+j*4.8),F69+.42,z,.036,.84,.039,'#c1c1bd',0,'inox56')
 B(xx61(1380),F69+.84,z,xx61(1393)-xx61(1367),.044,.042,'#babcb9',0,'inox56')
}
at(xx61(1422),F69+1.61,zz61(R69-.12),PI,()=>{
 B(0,0,0,.67,.64,.019,'#302d2a')
 B(0,0,.014,.571,.551,.012,'#615742',0,'glass50')
 B(0,-.306,.026,.684,.037,.082,'#c6b291')
 item('cyl',-.524,.578,.019,.113,.039,.113,'#c1a76b',[PI/2,0,0])
 item('cyl',-.524,.578,.04,.085,.016,.085,'#392e24',[PI/2,0,0])
})
at(xx61(1408),F69+2.42,zz61(P69.middle),-PI/2,()=>{
 B(0,.388,0,2.118,.25,.073,'#dddcd6')
 B(0,0,0,2.05,.529,.049,'#4d2325')
 textSign('厨房重地',.229,.113,.031,1.464,.214)
 textSign('闲人免进',.229,-.126,.031,1.464,.214)
 item('cyl',-.746,0,.046,.207,.028,.207,'#aa3528',[PI/2,0,0])
 item('cyl',-.746,0,.064,.165,.023,.165,'#dad4c6',[PI/2,0,0])
 for(const x of [-.795,-.686]){
  item('cyl',x,.095,.08,.023,.016,.023,'#342e2b',[PI/2,0,0])
  B(x,.024,.083,.054,.091,.014,'#342e2b')
  for(const s of [-1,1])B(x+.017*s,-.058,.083,.015,.085,.015,'#342e2b')
 }
 B(-.746,0,.097,.392,.039,.021,'#aa3528',[0,0,-.77])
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
