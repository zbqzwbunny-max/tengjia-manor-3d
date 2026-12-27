mode='roof'
zone='宴会厅白顶'
const width61=xx61(1752)-xx61(181)+1.6
roof(xx61(966.5),zz61(985.5),7,width61,zz61(1246)-zz61(725)+.9,2.35,'#f4f3e9','#b2ada0')
zone='深色网格屋面'
{
 const d=zz61(661)-zz61(154)+.9,w=width61,z=zz61(407.5),x=xx61(966.5)
 roof(x,z,7,w,d,2.63,'#48566a','#8496a5')
 for(let i=0;i<32;i++)for(let k of [-1,1])for(let j=0;j<6;j++){
  const u=(j+.5)/6
  B(x-w/2+(i+.5)*w/32,9.81-u*2.63,z+k*u*d/2,w/32-.048,.055,Math.hypot(d/2,2.63)/6-.04,j%2?'#354a61':'#3f5469',[k*Math.atan2(2.63,d/2),0,0])
 }
}

zone='中廊内景'
rect61(181,1752,661,725,3.74,3.83,'#a9b0af','panel56')
mode='main'
