// Run node tests/plan.cjs. Optional argument is the local dwgread -O JSON export.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const layout=vm.runInNewContext(fs.readFileSync('source/v56/plan.js','utf8')+'\ncad56')
const {px,pz,gates,field}=layout
near(.8*(px(1752)-px(181)),1571/28)
near(.9*(pz(1246)-pz(154)),39)
near(px(279),60);near(pz(1246),layout.pondStart-.19)
// Both end walls must gain exactly the same clearance. The previous version
// registered to the old bridge staircase and encroached on the riding ring.
for(const y of [154,661,725,1099,1246]){
 const old=139.12+(y-1246)/25.2
 near(.9*(pz(y)-old),3.807)
}
assert(pz(154)>100)
assert(pz(1246)<143.54)
assert.equal(gates.length,5);assert.equal(field.length,3)
for(const [a,b] of gates)assert.equal(layout.zoneAt(px((a+b)/2),pz(690)),'link')
for(const [x,y,k] of [[188,210,'solar'],[234,1057,'white'],[1700,691,'white'],[1203,1170,'white'],[1760,834,''],[1462,145,'']])
 assert.equal(layout.zoneAt(px(x),pz(y)),k)
console.log('Chat layout passed. Original CAD baseline follows:')
const {X,Z,parts,openings,zoneAt}=vm.runInNewContext(fs.readFileSync('tests/plan-dwg.fixture.js','utf8')+'\ncad56')
function near(a,b,e=1e-7){assert(Math.abs(a-b)<e, a+' differs from '+b)}
const expected={solar:805.15937,white:919.88257676785,link:71.843625}
for(const [k,rects] of Object.entries(parts)){
 let area=0
 for(const [a,b,c,d] of rects){
  near(.8*(X(a)-X(b)),b-a);near(.9*(Z(d)-Z(c)),d-c)
  area+=(b-a)*(d-c)
 }
 near(area,expected[k]);console.log(k,area.toFixed(4),'m2')
}
assert.equal(zoneAt(X(50),Z(7)),'')
assert.equal(zoneAt(X(50),Z(1)),'solar')
assert.equal(zoneAt(X(53.3),Z(16)),'white')
assert.equal(zoneAt(X(52.7),Z(16)),'')
assert.equal(zoneAt(X(10),Z(17.1)),'link')
for(const [i,[a,b]] of openings.entries())near(b-a,i===3?2.90:1.20)
if(process.argv[2]){
 const raw=JSON.parse(fs.readFileSync(process.argv[2],'utf8'))
 assert.equal(raw.HEADER.INSUNITS,4)
 const lines=raw.OBJECTS.filter(o=>o.entity==='LINE'&&o.entmode===2)
 const root=lines.find(x=>x.index===580).start
 const pts=lines.flatMap(x=>[x.start,x.end]).map(([x,y])=>[(x-root[0])/1000,(y-root[1])/1000])
 function endpoint(x,y){
  assert(pts.some(([u,v])=>Math.abs(u-x)<1e-6&&Math.abs(v-y)<1e-6),'Missing DWG endpoint '+[x,y])
 }
 const [A,B]=parts.solar,[C,D]=parts.white
 for(const [x,y] of [[A[0],A[2]],[B[1],B[2]],[B[1],B[3]],[B[0],B[3]],[A[1],A[3]],[C[0],C[3]],[C[1],C[3]],[D[1],D[2]],[D[0],D[2]],[D[0],C[2]],[4.38,35.018],[45.135,2],[41.135,2],[52.735,0],[0,0],[4.62,18.813]])endpoint(x,y)
 for(const x of openings.flat())for(const y of [16.758,16.998])endpoint(x,y)
 for(const x of openings[3])for(const y of [0,-.24,18.573,18.813])endpoint(x,y)
 console.log('DWG reference points verified')
}
