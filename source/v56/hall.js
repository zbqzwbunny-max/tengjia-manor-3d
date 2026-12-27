zone='光伏内景'
const middle=zz61(413.5)
rect61(288,1587,154,661,.41,.434,'#bab9b5','stone50')
rect61(181,288,154,222,.41,.434,'#b1ada5','stone50')
for(const [a,b] of [[288,425],[494,777],[852,1194],[1269,1587]])
 curtain50(xx61((a+b)/2),zz61(159),xx61(b)-xx61(a),6.22,'#cfab7e')
for(const [a,b] of cad56.field)curtain50(xx61((a+b)/2),zz61(159),xx61(b)-xx61(a),2.66,linen,0,3.91)
for(const end of [-1,1]){
 const pale=end===1,X=xx61(pale?1581:294),back=pale?'#c79f72':'#4a3342',scarf=pale?'#ffefd3':'#583c4d'
 const [a,b]=pale?[1477,1587]:[288,377]
 rect61(a,b,222,605,.435,.827,'#4f3a33','oak50')
 rect61(a,b,222,605,.827,.888,pale?'#958780':'#a35f50','oak50')
 at(X,0,middle,-end*PI/2,()=>{
  curtain50(0,0,15.18,6.17,back)
  for(let i=0;i<2;i++)B(0,.537+i*.106,pale?4.37-i*.395:4.32-i*.395,3.16,.21+i*.21,.395,'#957764')
  if(pale)for(let k of [-1,1]){
    B(k*6.12,3.061,.227,2.84,4.276,.13,'#b79c6a')
    B(k*6.12,3.061,.309,2.74,4.16,.045,'#192532')
  }
  for(let k of [-1,1])drape('endSmall50',-4.94+(k+1)*2.31,6.47,.252,5.26,.99,2.83,scarf)
  drape('endLarge50',-4.336,6.44,.397,8.672,1.67,3.08,scarf)
  for(let i of [-1,0,1])for(let n=0;n<98;n++){
   let t=2.4*n,radius=.69*r()**.62
   O(i*3.21+radius*cos(t),i?2.46+.72*radius*sin(t):3.77+.75*radius*sin(t),.56+r()*.36,.079+r()*.062,.075+r()*.062,.088,pick(pale?['#fff1cb','#fdedce','#c7ae81','#9c8d5c']:['#c65926','#732b16','#d99544','#e9c686','#fff2c4']),'ball')
  }
 })
}

rect61(1187,1477,384,455,.436,.823,'#765c4c','oak50')
rect61(1187,1477,384,455,.823,.888,'#dfbe91','fabric50')
for(const p of [386,453])rect61(1187,1477,p-1,p+1,.888,.903,gold)
for(let i=0;i<2;i++)B(xx61(1174+i*8),.537+i*.106,zz61(419.5),.37,.21+i*.21,2.78,'#b59777')
for(const p of [550,933,1385])ac53(xx61(p),zz61(172))
for(const p of [402,718,1093,1465])ac53(xx61(p),zz61(643),PI)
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
  cloth('ceiling50'+i,26,18,(u,v)=>[(v-.5)*5.74,y+tilt*(u-.5)-1.025*4*u*(1-u)-.025*sin(v*78+sin(PI*u)*1.1)-.118*sin(v*PI),pitch56*u],x,0,z,'#fff0d7',0,'fabric50')
 }
 if(j%2===0)for(const v of [2.2,6.3,10.46,14.56])crown(x-2.79,cz56(v),5.47,true)
 else fan50(x,middle,6.06)
 for(const v of [4.2,12.558])shade50(x,cz56(v),5.94)
}
}
mode="main"
