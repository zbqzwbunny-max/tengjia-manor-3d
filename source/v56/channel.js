// 0918/0919: recessed channel, high road return, exposed brick and a low bridge coping.
// Level inferred from the visible brick courses. Neither water depth nor levels were surveyed.
const plantState63=prng9,level63=-.63
for(const [a,b] of pondRuns63){
 const m=(a+b)/2,len=b-a
 B(55.12,level63-.05,m,3.62,.1,len,'#234641',0,'water')
 function retaining(x,z,w,d,top,crown){
  const band=top-.30
  B(x,(band-.95)/2,z,w,band+.95,d,'#807c71',0,'masonry63')
  B(x,top-.15,z,w,.302,d,'#a05b40',0,'masonry63')
  B(x,top+.04,z,w+.07,.08,d+.055,crown,0,'stone50')
 }
 retaining(53.31,m,.266,len,.786,'#817b62')
 retaining(56.93,m,.25,len,.236,'#baab90')
 retaining(55.12,a,3.85,.232,a===cad56.pondStart?.786:.236,'#857e69')
 retaining(55.12,b,3.85,.232,.236,'#a8a088')
 if(a===cad56.pondStart){
  // Join the bridge pier and return with a solid, capped seat for the fern.
  retaining(57.366,a,.68,.241,.786,'#857e69')
  B(57.44,.072,(147.69+a)/2,.93,.208,147.69-a,'#b6a384',0,'stone50')
 }
 for(let k=1;k<len;k++){
  B(53.31,.869,a+k,.34,.008,.014,'#5c574a')
  B(56.93,.319,a+k,.32,.008,.014,'#756956')
 }
 for(let j=0;j<34;j++)at(53.79+2.65*r(),level63+.001,a+.46+(len-.92)*r(),r()*tau,()=>{
  const c=pick(['#ec871f','#df5818','#b3451c','#dfd1a2'])
  O(0,0,0,.088,.041,.205,c)
  O(.023,.025,-.046,.06,.018,.081,'#fff1c1')
  for(const k of [-1,1])item('ball',.042*k,0,.213,.043,.024,.092,c,[0,k*.57,0])
 })
 for(let k=0;k<13;k++)for(let j=0;j<4;j++)C(53.66+.53*r(),level63+.014,a+.8+(len-1.6)*(k+.35*r())/13,.135+r()*.079,.017,pick(['#667e41','#758e46','#516d3f']))
 // Dense roadside border, with stems and trailing creepers on the water face.
 B(52.618,.076,m,1.119,.16,len,'#56432d')
 for(let z=a+.73;z<b-.18;z+=.63){
  plant9('box',52.32,.098,z,1.14,.68+.14*r(),1.24)
  plant9('box',53.04,.181,z,1.29,(z<a+1.45?.62:1.035)+.365*r(),1.36)
  if(z>a+1.35&&z<a+7.8){
   plant9('box',53.24,.63,z,1.41,.81+.48*r(),1.61)
   for(let i=0;i<3;i++){
    const h=1.12+.94*r(),x=52.37+1.17*r(),q=z+.33*r()
    stick(53.05,.71,z,x,h,q,.012,'#525929')
    for(let j=0;j<8;j++){
     let t=j*.125
     item('ball',x+(53.05-x)*t,h+(.71-h)*t,q+.08*sin(j*2),.044,.103,.018,pick(shrub),[j,.1,1.2*sin(j*2)])
    }
    for(let k=0;k<3;k++){
     const X=x+.065*cos(k*2),Y=h+.047*sin(k*2)
     item('cyl',X,Y,q,.024,.086,.024,'#ce481e',[0,0,1.03])
     for(let p=0;p<5;p++){
      const a=p*tau/5
      item('ball',X-.042,Y+.024+.026*sin(a),q+.026*cos(a),.019,.021,.018,p%2?'#e35328':'#fe722f',[a,0,.41])
     }
    }
   }
  }
 }
}
function creepers63(x,z,count){
 for(let i=0;i<count;i++){
  const w=.14+.46*r(),h=.38+.86*r(),angle=r()*tau,c=pick(['#715636','#846844','#624e38','#76643e'])
  let X=x,Y=.935,Z=z
  for(let j=1;j<=7;j++){
   const t=j/7,u=x+w*Math.sin(t*2.4)+.06*sin(j+angle),v=.935-h*t*t+.08*sin(t*5),q=z+.61*t*sin(angle)+.086*r()+.13*sin(6*t+angle)
   stick(X,Y,Z,u,v,q,.009-.0008*j,c)
   if(j===3||j===5)stick(u,v,q,u+.031,v-.16,q+.122*sin(angle),.004,c)
   if(j<4&&i%2===0)item('ball',u,v,q,.023,.054,.019,i%4?'#627331':'#756030',[.6,angle,.5])
   X=u;Y=v;Z=q
  }
 }
}
for(const z of [144.11,145.52,146.11,149.1,151.8,155.9,159.4]){
 creepers63(53.37,z,22)
 for(let j=0;j<22;j++)O(53.38+.14*r(),.866+.04*r(),z+.83*r()-.38,.096,.035,.17,pick(['#6b723a','#5a6434','#55522d']))
}
at(56.33,0,cad56.pondStart,-PI/2,()=>creepers63(.13,0,22))
C(56.41,-.425,144.22,.291,.487,'#78614c','pot')
C(56.41,-.18,144.22,.306,.043,'#a68a65')
C(56.41,-.161,144.22,.253,.01,'#3d3123')
for(let j=0;j<13;j++){
 const q=tau*j/13,L=.291+r()*.43
 let x=56.03,y=.838,z=143.62
 for(let i=1;i<=7;i++){
  const t=i/7,X=56.03+L*t*cos(q),Y=.838+.55*sin(t*2.59),Z=143.62+L*t*sin(q)
  stick(x,y,z,X,Y,Z,.009,'#586532')
  for(let k of [-1,1])item('ball',X-k*.054*sin(q),Y,Z+k*.054*cos(q),.023,.012,.111*(1-.58*t),pick(shrub),[.31,-q,-k*.3])
  x=X;y=Y;z=Z
 }
}
prng9=plantState63
