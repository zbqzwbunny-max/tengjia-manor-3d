zone='中廊内景'
rect61(181,1462,661,725,.41,.433,'#b4b4af','stone50')
h61(661,181,288,[[221,262,'女厕']],...metal61)
h61(661,288,1587,cad56.gates.map(([a,b],i)=>[a,b,'宴会厅 D'+(i+1),i===1?'glass':'timber',2.45]),...metal61)
h61(725,181,419,[[221,262,'男厕']],...stone61)
h61(725,1217,1462,[],...stone61)
// IMG 0717, 0761, 0795, 0809, 0854: fixed lights on a stone base, single lattice entrance.
for(const [a,b] of [[419,855],[913,1217]])glass61(a,b,725,.99,3.46,oak)
portal('格栅门 · 左侧大厅',xx61(884),.435,zz61(725),xx61(913)-xx61(855),2.8,'glass',PI)
mode='roof'
rect61(855,913,723,727,3.24,3.46,walnut,'oak50')
rect61(419,1217,722,728,3.46,7,'#ded7ca')
rect61(181,1462,661,725,3.62,3.75,'#e0e1dc')
for(let p=221;p<1462;p+=78)B(xx61(p),3.59,zz61(693),1.28,.06,.24,'#fff3df',0,light)
mode='main'
for(const [i,[a,b]] of cad56.gates.entries()){
 board50('D'+(i+1),xx61((a+b)/2),zz61(666),1.04,0,3.15)
 for(const u of [a-5,b+5])B(xx61(u),1.68,zz61(665),.12,2.49,.08,oak,0,'oak50')
}
for(const [a,b] of [[288,588],[621,848],[921,989],[1023,1188],[1221,1335],[1368,1587]]){
 for(let i=a+7;i<b-5;i+=12)B(xx61(i),2.07,zz61(664.5),.032,3.31,.047,'#727373')
 rect61(a,b,664,665,.44,.59,walnut,'oak50')
}
board50('千人宴会厅',xx61(1110),zz61(666),2.38,0,2.14)
board50('女卫生间',xx61(241),zz61(666),1.64,0,2.98)
board50('男卫生间',xx61(241),zz61(720),1.64,PI,2.98)
board50('厨房重地',xx61(1517),zz61(667),2.1,0,2.67)
v61(288,222,661,[],...metal61)
h61(222,181,288,[],...metal61)
v61(288,725,1099)
for(const [lo,hi,sign] of [[222,661,-1],[725,1099,1]]){
 rect61(181,288,lo,hi,.41,.432,'#9ca9a5','stone50')
 // Stall fittings are schematic. Keep the door side free for basins.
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
 for(let j=0;j<3;j++){
  const z=zz61(base+sign*(j*31+16))
  B(xx61(276),.89,z,.74,.92,1.2,'#e3e0d9')
  B(xx61(276),1.316,z,.79,.061,1.22,ivory,0,'stone50')
  C(xx61(282),1.471,z,.028,.326,steel)
  B(xx61(279),1.637,z,.277,.046,.046,steel)
  basin64(xx61(276),1.349,z,.291)
  B(xx61(284),2.03,z,.052,.96,1.18,'#b7c4c5',0,'inox56')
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
 for(let j=lo+3;j<hi;j+=4)B(xx61(235),3.512,zz61(j),4.56,.107,.078,'#926541',0,'oak50')
 for(let x of [211,264])B(xx61(x),3.579,zz61((lo+hi)/2),.071,.033,zz61(hi)-zz61(lo),'#ffebbb',0,light)
 mode='main'
}
