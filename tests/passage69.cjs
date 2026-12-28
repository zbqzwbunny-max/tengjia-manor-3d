// node tests/passage69.cjs. Perspective measurements are estimates, not a survey.
// Shared 4:3 preview coordinates. ID, width, EXIF equivalent focal length,
// vanishing point, same guide at top and floor, ceiling on that vertical,
// opposite wall/floor seam, further jamb (if visible), and dado seam.
// 0795 D2 floor and ceiling, 0797 ceiling and several hidden seams are
// extrapolated. Rounding and lens distortion limit distant measurements.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const {passage:p,gateProfiles:g,gates,gateHeight,ppm,grille}=vm.runInNewContext(fs.readFileSync('source/v56/plan.js','utf8')+'\ncad56')
const picks=[
 ["0854",1100,24,[561,383],[371,286],[360,681],[382,131],[728,825],[497,490],[366,545]],
 ["0796",750,14,[375,291],[297,255],[294,418],[302,182],[500,560],[200,570],[296,355]],
 ["0797",750,14,[354,240],[547,106],[528,505],[552,-5],[193,562],null,[535,373]],
 ["0901",1100,24,[204,291],[414,239],[395,535],[420,143],[83,584],[274,396],[402,413]],
 ["0795",1100,14,[521,362],[999,115],[954,896],[1000,-179],[355,820],[576,450],[968,619]],
 ["0857",1100,24,[663,522],[473,414],[471,824],[473,248],[842,825],null,null]
]
const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0)
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x]
const unit=a=>a.map(x=>x/Math.hypot(...a))
function measure([id,w,f35,vp,top,foot,ceiling,across,far,skirt]){
 const f=f35*w*1.25/Math.hypot(36,24)
 const ray=([x,y])=>[x-w/2,y-w*.375,f]
 const axis=unit(ray(vp)),vertical=unit(cross(axis,cross(ray(top),ray(foot)))),normal=cross(axis,vertical)
 const coords=p=>[axis,vertical,normal].map(k=>dot(ray(p),k))
 const wall=p=>coords(p).map(x=>x/coords(p)[2])
 const scale=gateHeight/Math.abs(wall(top)[1]-wall(foot)[1])
 const length=(p,q,k)=>Math.abs(wall(p)[k]-wall(q)[k])*scale
 return {id,width:scale*Math.abs(1-wall(foot)[1]/wall(across)[1]),height:length(ceiling,foot,1),gap:far&&length(foot,far,0),skirt:skirt&&length(foot,skirt,1),camera:Math.abs(scale*wall(foot)[1])}
}
const obs=picks.map(measure)
for(const row of obs)console.log(row.id,...['width','height','gap','skirt'].map(k=>k+' '+(row[k]?.toFixed(2)??'-')))
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length
const close=(a,b,eps=1e-6)=>assert(Math.abs(a-b)<eps,a+' vs '+b)
// Agreement of estimates. The tolerances do not quantify site accuracy.
close(p.width,mean(obs.map(o=>o.width)),.06)
close(p.ceiling,mean(obs.map(o=>o.height)),.10)
close(p.dado,mean(obs.filter(o=>o.skirt).map(o=>o.skirt)),.08)
close(p.gaps[0],(obs[3].gap+obs[4].gap)/2,.35)
close(p.gaps[1],obs[1].gap,.2)
close(p.gaps[2]+p.gaps[3]+g[3].width,obs[0].gap,.15)
close(p.gaps[2],p.gaps[3])
close((p.right-p.left)/ppm,p.width)
close((grille[0]+grille[1])/2,g[1].axis)
assert(p.beam<p.ceiling&&p.pipe<p.beam&&p.pipe>gateHeight+.25)
assert(p.windowTop<p.ceiling&&p.sill<p.dado)
for(let i=0;i<4;i++){
 close((g[i+1].axis-g[i].axis)/ppm,p.pitch[i])
 close((gates[i+1][0]-gates[i][1])/ppm+.02,p.gaps[i])
}
console.log('Corridor cross section and all four gate spacings passed')
