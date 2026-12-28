// IMG_2822–2825 (annex), 8754–55 (end return), 0918–22 (bridge).
// Cladding only. Keep both gables, room walls, door centres and the annex footprint.
zone='路侧附房'
{
 const rng=seed,plants=prng9
 seed=8755
 const west=xx61(181),annexEnd=138.37,end=cad56.pondStart-2.48
 // The vertical metal ribs run all the way up to the sloping verge.
 mode='roof'
 for(const [lo,hi,rise,base] of [[154,661,cad56.hall.rise,7],[725,1246,2.35,3.86]]){
  const mid=zz61((lo+hi)/2),half=(zz61(hi)-zz61(lo)+.9)/2
  const count=Math.ceil(2*half/.222),dz=2*half/count
  for(let j=0;j<count;j++){
   const z=mid-half+dz*(j+.5),top=7+rise*(1-Math.abs(z-mid)/half)
   B(west-.177,(top+base)/2,z,.088,top-base,dz+.003,lo===725?'#e8e7e1':'#384048',0,'panel56')
   B(west-.241,(top+base)/2,z,.062,top-base,.036,lo===725?'#e6e7e5':'#60666a')
  }
  for(const side of [-1,1]){
   B(west-.81,7+rise/2,mid+side*half/2,.1,.24,Math.hypot(half,rise),lo===725?'#e5e6df':'#74808a',[side*Math.atan2(rise,half),0,0])
  }
 }
 mode='main'
 // Profiled dark skin stops either side of the existing stage roll-up door.
 for(let i=0;i<90;i++){
  const z=zz61(154)+(i+.5)*(zz61(661)-zz61(154))/90
  const bottom=z>zz61(168)-.1&&z<zz61(209)+.1?3.64:.25
  B(west-.16,(6.98+bottom)/2,z,.063,6.98-bottom,.034,'#697079')
 }
 for(const edge of [168,209])B(west-.19,1.95,zz61(edge)+(edge===168?-.07:.07),.15,3.44,.119,'#47494d')
 B(west-.23,3.68,zz61(188.5),.34,.24,zz61(209)-zz61(168)+.31,'#777b79')
 // Reversible exterior screen between the annex end and the pond return.
 // Register the seat and coping to one another. No changes to the enclosed plan.
 B(52.655,1.814,(end+annexEnd)/2,.143,3.272,end-annexEnd,'#eee9da',0,'stone50')
 B(54.044,3.362,(end+annexEnd)/2,2.975,.138,end-annexEnd,'#9a9484')
 B(52.548,3.353,(end+annexEnd)/2,.092,.163,end-annexEnd,'#a29f91')
 const timber=['#74503b','#795741','#805a40','#694730']
 function boards(x,z,a,w){
  at(x,0,z,a,()=>{
   for(let j=0;j<28;j++)B(0,.229+.125*j,.045,w,.123,.11,pick(timber),0,'oak50')
  })
 }
 boards(54.065,end,0,3.115)
 boards(west-.14,(end+front62)/2,-PI/2,front62-end+.394)
 boards((west+57.93)/2,front62+.106,0,57.93-west+.51)
 at(54.015,0,end,0,()=>{
  B(0,2.026,.147,2.845,1.64,.123,'#31221f')
  for(const a of [-1,1])for(const b of [-1,1])
   B(a*.68,2.03+b*.385,.219,1.288,.684,.042,'#9a8061',0,'oak50')
  B(0,2.026,.24,.077,1.58,.053,'#302423')
  B(0,2.026,.24,2.78,.092,.055,'#352321')
  for(const k of [-1,1]){
   curtain('endCurtain63',k*.89,1.133,.39,.94,1.785,'#fff9e9',k===1?0:PI,.86)
   B(k*1.223,1.692,.405,.186,.04,.134,'#e5d7b5')
  }
  B(0,2.993,.519,3.15,.106,.979,'#f9f6e9',[.4,0,0])
  B(0,2.816,.96,3.17,.155,.054,'#f6f3e9')
  for(const x of [-.86,.86])B(x,1.168,.281,.031,.095,.232,iron)
  for(let j=0;j<10;j++)B(-.856+j*.19,1.142,.268,.02,.024,.23,dark)
  B(0,1.144,.386,1.79,.023,.027,dark)
  for(let j=0;j<4;j++)B(0,.748+j*.12,.558-.025*j,2.58,.104,.076,'#a96238',[.16,0,0],'oak50')
  for(let j=0;j<4;j++)B(0,.636,.62+j*.122,2.6,.057,.111,'#ab643b',0,'oak50')
  for(const k of [-1,1]){
   for(const z of [.59,1.01])B(k*1.078,.403,z,.075,.425,.078,'#2e2b29')
   B(k*1.078,.567,.802,.081,.082,.589,'#373330')
   B(k*1.078,.875,.449,.059,.574,.052,'#342e2a',[.16,0,0])
  }
  for(const [x,z,h,w] of [[-1.452,.551,.487,.234],[-1.244,1.085,.342,.226],[1.42,.84,.389,.2]]){
   C(x,.208+h/2,z,w,h,'#80553a','pot')
   C(x,.203+h,z,w*1.04,.043,'#946446')
   C(x,.23+h,z,w*.91,.02,'#453622')
   plant9('box',x,.21+h,z,.62,.476,.61)
  }
 })
 // Straw skirt wraps the timber corner and steps down towards the covered bridge.
 function fringe(x,z,a,w,y,h){
  at(x,0,z,a,()=>{
   B(0,y,.02,w,h,.71,'#a17e4b',0,'reed63')
   let n=Math.ceil(w/.016)
   for(let j=0;j<n;j++){
    let u=(j+.5)/n
    const len=.112+.17*r()+.046*sin(9*u)+.038*sin(68*u)
    B(w*(u-.5),y+.031-len/2,.379+.018*r(),w/n+.004,h+len-.074,.026,pick(['#745838','#ad854e','#b38d52','#907047']),[.08,0,(r()-.5)*.038],'reed63')
   }
  })
 }
 fringe(54.062,end+.27,0,3.59,3.548,.83)
 fringe(52.57,end-.347,-PI/2,1.45,3.548,.83)
 fringe(55.28,(end+front62)/2,-PI/2,front62-end+.12,3.145,.793)
 fringe(56.55,front62+.276,0,2.93,3.145,.793)
 // Loose reed ends and a shallow return above the linen shade, IMG 8755.
 for(let j=0;j<164;j++){
  const x=52.3+j*.0214,y=3.11+.039*sin(.47*j)
  stick(x,y,end+.698,x+.046*sin(j),y-.098-.075*cos(j*.84),end+.749,.008,j%2?'#a78656':'#816343')
 }
 for(let i=0;i<13;i++){
  let x=53.16+r()*1.88,h=.13+.37*r()
  for(let j=0;j<8;j++){
   let t=j/8
   item('ball',x+.04*sin(j),3.294-h*t,end+.678+.21*t,.033,.053,.014,pick(shrub),[.35,.15,.85*sin(j)])
  }
 }
 seed=rng;skip9(396);prng9=plants
}
