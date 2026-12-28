zone='光伏内景'
const middle=zz61(413.5)
rect61(288,1587,154,661,.41,.434,'#bab9b5','stone50')
rect61(181,288,154,222,.41,.434,'#b1ada5','stone50')
for(const [a,b] of [[288,425],[494,777],[852,1194],[1269,1587]])
 curtain50(xx61((a+b)/2),zz61(159),xx61(b)-xx61(a),6.22,'#cfab7e')
for(const [a,b] of cad56.field)curtain50(xx61((a+b)/2),zz61(159),xx61(b)-xx61(a),2.66,linen,0,3.91)
for(const end of [-1,1]){
 const pale=end===1,X=xx61(pale?1581:294),back=pale?'#c79f72':'#4a3342',scarf=pale?'#ffefd3':'#775468'
 const [a,b]=pale?[1477,1587]:[288,377]
 rect61(a,b,222,605,.435,.827,'#2b292c')
 rect61(a,b,222,605,.827,.888,pale?'#767682':'#55454b','fabric50')
 // 0835/0841. Low platform edges, short stair and a pair of freestanding speakers.
 const lip=xx61(pale?a:b)
 for(let i=-6;i<=6;i++)B(lip,.647,middle+i*1.108,.066,.387,.052,'#74757a',0,'inox56')
 for(const y of [.487,.791])B(lip,y,middle,.075,.044,15.14,'#7a7b82',0,'inox56')
 for(const s of [-1,1]){
  const x=xx61(pale?1535:335),z=middle+s*5.476
  C(x,1.651,z,.033,1.54,'#28282c')
  B(x,2.59,z,.449,.811,.491,'#1e2022')
  for(let i=0;i<3;i++)stick(x,1.32,z,x+.33*sin(i*tau/3),.89,z+.33*cos(i*tau/3),.02,iron)
 }
 at(X,0,middle,-end*PI/2,()=>{
  curtain50(0,0,15.18,6.17,back)
  for(let i=0;i<2;i++)B(0,.537+i*.106,(pale?4.976:3.986)-i*.395,1.743,.21+i*.21,.395,'#544441')
  if(pale)for(let k of [-1,1]){
    B(k*6.12,3.061,.227,2.84,4.276,.13,'#b79c6a')
    B(k*6.12,3.061,.309,2.74,4.16,.045,'#192532')
  }
  // IMG 0815: upper arcs and overlapping lower folds on the plum backdrop.
  if(!pale)for(let j=0;j<4;j++){
   drape('plumFold66',-7.46+j*.263,6.612-j*.078,.178+j*.053,13.869,.334,1.27+.33*j,j%2?'#613f57':'#82586a')
  }
  for(let k of [-1,1])drape('endSmall50',-4.94+(k+1)*2.31,6.47,.252,5.26,.99,2.83,scarf)
  drape('endLarge50',-4.336,6.44,.397,8.672,1.67,3.08,scarf)
  for(let i of [-1,0,1])for(let n=0;n<98;n++){
   let t=2.4*n,radius=.69*r()**.62
   O(i*3.21+radius*cos(t),i?2.46+.72*radius*sin(t):3.77+.75*radius*sin(t),.56+r()*.36,.079+r()*.062,.075+r()*.062,.088,pick(pale?['#fff1cb','#fdedce','#c7ae81','#9c8d5c']:['#c65926','#732b16','#d99544','#e9c686','#fff2c4']),'ball')
  }
 })
}

rect61(1187,1477,384,455,.436,.823,'#242429')
rect61(1187,1477,384,455,.823,.888,'#747989','fabric50')
for(let p of [384,455]){
 for(let j=0;j<9;j++)B(xx61(1187+36*j),.643,zz61(p),.049,.419,.054,'#939597',0,'inox56')
 for(let y of [.503,.784])B(xx61(1332),y,zz61(p),xx61(1477)-xx61(1187),.032,.06,'#94979c',0,'inox56')
}
for(let i=0;i<2;i++)B(xx61(1174+i*8),.537+i*.106,zz61(419.5),.37,.21+i*.21,2.78,'#504847')
// 0811/0819/0829/0833. The metal partition is behind the champagne
// drapery. Keep all five door leaves clear, including the upper valances.
for(const [a,b] of cad56.gateWalls){
 curtain50(xx61((a+b)/2),zz61(655),xx61(b)-xx61(a),6.22,'#d6b281',PI)
}
const curtainBase68=.435+cad56.shutterHead
for(const [a,b] of cad56.gates)
 curtain50(xx61((a+b)/2),zz61(655),xx61(b)-xx61(a),6.654-curtainBase68,'#d6b281',PI,curtainBase68)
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
for(const p of [550,933,1385])cabinet66(p,172,0)
for(const p of [402,718,1093,1465])cabinet66(p,643,PI)
rect61(765,789,319,509,.44,1.23,'#875562','fabric50')
rect61(764,790,318,510,1.23,1.29,'#a47080','fabric50')
for(let j=0;j<8;j++)C(xx61(777),1.32,zz61(331+j*23),.237,.045,ivory)
zone='宴席试排'
const row61=[472,565,658,1006,1100,1200,1303,1401]
for(const [y,xs] of [[244,[565,658,1006,1100,1303,1401]],[331,row61],[507,row61],[592,[472,750,1100,1401]]])
 for(const p of xs)table50(xx61(p),zz61(y),2)
zone='光伏内景'
mode='roof'
{
 const cx56=u=>xx61(1587-u*1299/45.135),cz56=v=>zz61(154+v*507/16.758)
 const middle=zz61(407.5)
const roofY=z=>9.39-2.63*Math.abs(z-middle)/(10.06)
const run56=xx61(1587)-xx61(288),ridge56=cx56(22.5675)
for(let j=0;j<18;j++){
 const z=cz56((j+.5)*16.758/18)
 B(ridge56,roofY(z),z,run56,.057,1.164,j%2?'#354359':'#393f53',[z<middle?-.268:.268,0,0])
 B(ridge56,roofY(z)-.117,z,run56,.068,.045,'#717882')
}
for(let j=0;j<43;j++){
 const x=cx56(.17+j*1.066)
 for(let k of [-1,1]){
  const z=middle+k*5.03
  B(x,roofY(z)-.105,z,.046,.064,10.37,steel,[k*.268,0,0])
 }
}
for(let j=0;j<10;j++){
 const x=cx56(45.135*(j+.5)/10)
 B(x,6.814,middle,.177,.252,(zz61(661)-zz61(154)),steel)
 for(let k of [-1,1]){
  stick(x,6.884,middle+k*9.2,x,9,middle,.104,steel)
  stick(x,6.91,middle+4.4*k,x,9,middle,.076,steel)
 }
 for(let i=0;i<8;i++){
  const pitch56=(zz61(661)-zz61(154))/8,z=cz56(0)+i*pitch56,y=8.76-Math.abs(i-3.5)*.51,tilt=(3.5-i)*.14
  // 0817/0828: narrow separated swags, visible dark grid in the intervals.
  for(let k of [-1,1])cloth('ribbon66_'+i,20,10,(u,v)=>[(v-.5)*1.81,y+tilt*(u-.5)-.896*4*u*(1-u)-.018*sin(v*37+sin(PI*u)*1.1)-.07*sin(v*PI),pitch56*u],x+k*run56/40,0,z,'#efd3a6',0,'fabric50')
 }
 if(j%2===0)for(const v of [2.2,6.3,10.46,14.56])crown(x-2.79,cz56(v),5.47,true)
 else fan50(x,middle,6.06)
 for(const v of [4.2,12.558])shade50(x,cz56(v),5.94)
}
}
mode="main"
