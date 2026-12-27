const {px:xx61,pz:zz61}=cad56
function rect61(a,b,c,d,y,h,col,mat='main'){
 if(!(a<b&&c<d&&y<h))throw Error('Invalid plan span '+[a,b,c,d,y,h])
 B(xx61((a+b)/2),(y+h)/2,zz61((c+d)/2),xx61(b)-xx61(a),h-y,zz61(d)-zz61(c),col,0,mat)
}
// Openings are explicit. Line ends and gaps in the hand drawing are never doors.
function wall61(vertical,line,start,end,openings=[],color='#f8ead5',height=3.85,mat='brick50',t=5){
 const station=vertical?zz61:xx61
 const span=(a,b,y,h)=>vertical?rect61(line-t/2,line+t/2,a,b,y,h,color,mat):rect61(a,b,line-t/2,line+t/2,y,h,color,mat)
 let last=start
 for(const [a,b,label,kind='timber',dh=2.26] of openings){
  if(a<last||b>end||b<=a)throw Error('Invalid door '+label)
  if(last<a)span(last,a,.41,height)
  const x=xx61(vertical?line:(a+b)/2),z=zz61(vertical?(a+b)/2:line)
  portal(label,x,.435,z,station(b)-station(a),dh,kind,vertical?PI/2:0)
  mode='roof';span(a,b,.435+dh,height);mode='main'
  last=b
 }
 if(last<end)span(last,end,.41,height)
}
const h61=(...p)=>wall61(false,...p),v61=(...p)=>wall61(true,...p)
function glass61(a,b,line,sill,top,col){
 const n=Math.ceil((b-a)/59),low='#a99e8b'
 rect61(a,b,line-2.5,line+2.5,.41,sill,low,'stone50')
 rect61(a,b,line-.52,line+.52,sill,top,'#accacb','glass50')
 for(let j=0;j<=n;j++){
  const p=a+j*(b-a)/n
  rect61(p-1.26,p+1.26,line-2.4,line+2.4,sill,top,col,'oak50')
 }
 for(const y of [sill,top-.08])rect61(a,b,line-2.4,line+2.4,y,y+.08,col,'oak50')
}
const metal61=['#51565c',7,'panel56',6],stone61=['#dedbd0',7,'brick50',6]
mode='main'
rect61(181,1752,154,1246,.01,.41,'#c9bca7')
h61(154,178,1587,cad56.field.map(([a,b],i)=>[a,b,'花田侧门 '+(i+1),'roll',3.28]),...metal61)
h61(154,1587,1755,[],...metal61)
v61(181,154,661,[[168,209,'深色舞台 · 主路出口','roll',3.08]],...metal61)
v61(181,661,1246,[],...stone61)
v61(1752,154,1246,[[533,605,'后厨洗菜区 · 河侧门','roll',2.74]],...stone61)
for(const [a,b] of cad56.field)B(xx61((a+b)/2),.238,zz61(133),xx61(b)-xx61(a),.07,1.68,stone,[-.21,0,0])
B(xx61(161),.244,zz61(188.5),1.82,.07,zz61(209)-zz61(168),stone,[0,0,.19])
B(xx61(1772),.244,zz61(569),1.82,.07,zz61(605)-zz61(533),stone,[0,0,-.19])
h61(1246,178,243,[],...stone61)
h61(1246,1462,1755,[],...stone61)
for(const [a,b] of [[243,247],[311,862],[926,1462]])glass61(a,b,1246,.68,4.23,'#744c34')
for(const [a,b,label] of [[247,311,'廊桥 · 室内入口'],[862,926,'白顶楼 · 草坪侧门']])
 portal(label,xx61((a+b)/2),.435,zz61(1246),xx61(b)-xx61(a),a===247?2.38:3.2,a===247?'roll':'glass')
mode='roof'
rect61(243,1462,1243,1249,4.23,7,'#e5ded1')
for(const [a,b] of [[247,311],[862,926]])rect61(a,b,1244,1248,a===247?2.82:3.64,4.23,'#7d908c','glass50')
rect61(1752,1832,154,1246,3.81,3.95,'#a1a9a7','panel56')
mode='main'
for(let p=177;p<1246;p+=78)if(p<515||p>622)B(xx61(1817),1.95,zz61(p),.16,3.79,.17,'#526062')
