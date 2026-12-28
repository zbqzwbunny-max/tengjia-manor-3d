// Run node tests/hall70.cjs without the local album. These are rough
// consistency checks from preview pixels, never survey tolerances.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {hall:h,field,gates,gateHeight:H,gateProfiles:g,ppm}=vm.runInNewContext(fs.readFileSync('source/v56/plan.js','utf8')+'\ncad56')
function check(label,estimate,model,band){
 console.log(label,estimate.toFixed(2),'vs',model.toFixed(2))
 assert(Math.abs(estimate-model)<band,label)
}
// 0818 at 960 x 720. The floor is behind chairs. Door head and AC
// provide two approximate scales. AC height is itself only an assumption.
const viaDoor=375/143*H,viaAC=375/139*1.86
check('0818 curtain',(viaDoor+viaAC)/2,h.drape,.2)
check('0818 dark end to D1',502/143*H,(g[0].axis-h.west)/ppm,.5)
// 0853 near frontal rear plane. Approximate floor behind stage and
// curtain line. The screen width is easier to identify than the floor.
check('0853 width',505/156*h.drape,h.width,.5)
check('0853 LED',86/505*h.width,h.screen,.12)
// 0853 at 960 x 720. Low riser estimated from two tread levels.
// Compare apparent near width with deck rise, then use the near and
// far deck widths for the pinhole depth difference. 24 mm equivalent.
const focal=24*960*1.25/Math.hypot(36,24)
check('0853 runway width',366/72*h.platform,h.run[0],.22)
check('0853 runway length',focal*h.run[0]*(1/96-1/366),h.run[1],.65)
check('0822 lazy Susan',h.table*187/313,h.turn,.05)
check('0815 skirt vs tabletop',.76*174/86,h.table,.15)
// The far margin is a layout assumption. Only test closure here.
const marginL=(g[0].axis-h.west)/ppm,marginR=(h.east-g[4].axis)/ppm
check('Length closure',marginL+(g[4].axis-g[0].axis)/ppm+marginR,h.length,1e-6)
assert.equal(h.tables.length,36)
for(const [i,[x,z]] of h.tables.entries()){
 for(const [u,v] of h.tables.slice(i+1))assert(Math.hypot(x-u,z-v)/ppm>=2.8)
 const distance=(left,right,w)=>Math.hypot(Math.max(left-x,0,x-right)/ppm,Math.max(0,Math.abs(z-h.mid)/ppm-w/2))
 assert(distance(h.toe,h.lip,h.run[0])>1.43)
 assert(distance(h.lip,h.mainBack,h.main[0])>1.43)
 assert(distance(h.redBack,h.redBack+h.red[1]*ppm,h.red[0])>1.43)
}
for(const p of h.frames)for(const [a,b] of [...field,...gates])assert(p<a-5||p>b+5)
console.log('Stage envelopes, wall columns and trial tables passed.')
