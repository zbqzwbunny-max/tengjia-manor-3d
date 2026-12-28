// node tests/dining71.cjs — repeatable rough picks, not surveyed values.
// Near-frontal walls only. Pixel axes on letterbox-free 4:3 thumbnails.
// Error bounds are review thresholds, not statistical confidence levels.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {ppm,grille,dining:d}=vm.runInNewContext(fs.readFileSync('source/v56/plan.js','utf8')+'\ncad56')
const close=(a,b,t,label)=>assert(Math.abs(a-b)<t,label+': '+a+' vs '+b)
const scale=2.12 // assumed opening height in m
// 0716 at 480x360: frame x294..366 y167..268. Ceiling edge y120,
// east/west lower corners partly occluded, projected x42..420.
close(scale*72/101,d.doors[0][1],.10,'0716 double door')
close(scale*148/101,d.ceiling4,.18,'0716 ceiling')
close(scale*378/101,(522-295)/ppm,.55,'0716 width')
// 0746 at 480x360: x275..311, y168..245. Room 2 borrows room 3.
for(let i of [1,2])close(scale*36/77,d.doors[i][1],.08,'0746 single door')
// 0750 at 410x307: use major diameters, not projected ellipse heights.
for(const s of [d.sets.blue,d.sets.rose]){
 close(s[1]/s[0],174/282,.05,'0750 glass')
 close(s[2]/s[0],86/282,.04,'0750 centre')
}
close(d.sets.light[1]/d.sets.light[0],83/133,.05,'0770 glass')
close(d.sets.four[2]/d.sets.four[0],108/360,.05,'0704 centre (655px)')
assert.equal(d.windows,3)
assert.equal((grille[0]+grille[1])/2,884)
assert.equal(d.tables.length,17)
for(const [i,[x,z,key]] of d.tables.entries()){
 const [diameter,turn,inset,n]=d.sets[key]
 assert(inset<turn&&turn<diameter)
 assert(2*(diameter/2+.25)*Math.sin(Math.PI/n)>.46,'chair pitch')
 // Allow ~0.55 m radially for the chair behind the tabletop.
 const r=diameter/2+.55
 for(const [u,v,k] of d.tables.slice(0,i)){
  assert(Math.hypot(x-u,z-v)/ppm>r+d.sets[k][0]/2+.55,'overlapping sets '+[x,z,u,v])
 }
 if(key==='four')assert(Math.min(x-295,522-x,z-783.5,1085-z)/ppm>r,'suite 4 wall')
 if(key==='blue'||key==='rose'){
  const left=key==='blue'?529:689
  assert((x-left-3)/ppm>r+.58,'hearth')
  assert((left+155-x)/ppm>r+.55,'mirror side')
 }
}
console.log('Dining photo ratios, centre line, chair pitch and 17 table clearances passed')
