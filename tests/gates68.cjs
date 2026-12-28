// Run node tests/gates68.cjs. No image files or external packages are required.
// Manual picks on 4:3 preview frames, upper left origin. f35 is from the original
// HEIC EXIF. Only the upper corners and the identifiable floor contact(s) are used.
// A projected position depends on the corridor vanishing point and normalised
// focal length. It cannot determine absolute metric scale or lens distortion.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const model=vm.runInNewContext(fs.readFileSync('source/v56/plan.js','utf8')+'\ncad56')
const picks=[
 // gate, photo, frame width, f35, corridor vanishing point, TL, TR, BR, BL
 [1,'0797',900,14,[425,288],[509,237],[657,128],[636,601],[509,421]],
 [2,'0901',1100,24,[204,291],[414,239],[606,191],[556,742],[395,535]],
 [3,'0854',1100,24,[561,383],[235,223],[368,286],[360,681],null],
 [3,'0796',1100,14,[550,427],[436,375],[473,393],[471,557],[434,611]],
 [5,'0857',1100,24,[663,522],[282,315],[473,414],[471,824],null],
 ['gap','0796',1100,14,[550,427],[295,310],[436,375],[434,611],null]
]
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x]
const unit=a=>a.map(x=>x/Math.hypot(...a))
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0)
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length
function ratio([,,w,f35,vp,tl,tr,br,bl]){
 const f=f35*w*1.25/Math.hypot(36,24)
 const ray=([u,v])=>[u-w/2,v-w*.375,f]
 const axis=unit(ray(vp))
 const sides=[[tr,br],[tl,bl]].filter(([,b])=>b).map(([a,b])=>unit(cross(ray(a),ray(b))))
 const up=unit(cross(axis,[0,1,2].map(j=>mean(sides.map(s=>s[j])))))
 const normal=cross(axis,up)
 function project(p){
  const r=ray(p)
  return [axis,up].map(e=>dot(r,e)/Math.abs(dot(r,normal)))
 }
 const [l,r,b,d]=[tl,tr,br,bl].map(p=>p&&project(p))
 const widths=[Math.abs(l[0]-r[0])],heights=[Math.abs(b[1]-r[1])]
 if(d){
  widths.push(Math.abs(b[0]-d[0]))
  heights.push(Math.abs(d[1]-l[1]))
 }
 return mean(widths)/mean(heights)
}
// 0826 near-normal hall opening, 0833 curtain seam and wall span (990 x 742).
const obs=[[2,'0826',337/265],[3,'0833',178/237],['gap','0833',248/244],
 ...picks.map(row=>[row[0],row[1],ratio(row)])]
const {gates,gateWalls,gateProfiles,gateHeight,ppm}=model
for(const [id,photo,r] of obs){
 const m=id==='gap'?(gates[2][0]-gates[1][1])/ppm:gateProfiles[id-1].width
 console.log(photo,id,'estimated W/H',r.toFixed(3),'model',(m/gateHeight).toFixed(3))
 // Image-picking tolerance only. This is not a confidence interval in metres.
 assert(Math.abs(m/gateHeight-r)<.09)
}
assert(gateProfiles[3].provisional)
assert.equal(gateProfiles[3].width,gateProfiles[2].width)
assert.equal(gateProfiles[1].axis,mean(model.grille))
assert(gateWalls.every(([l,r])=>(r-l)/ppm>1))
for(const [i,[l,r]] of gates.entries()){
 assert(Math.abs((r-l)/ppm-.02-gateProfiles[i].width)<1e-6)
 assert.equal(gateWalls[i][1],l)
 assert.equal(gateWalls[i+1][0],r)
}
console.log('Photo proportions, wall runs, D2 centreline and model clearances passed')
