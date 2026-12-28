()=>{
const {cad56,world,cam,eye,rend,step,roomView50,localXZ,boundary,walkGrid,entrances,floor55,applyBase,rooms50,moveThroughDoors,drive,start}=audit56
const pos=()=>localXZ(eye.x,eye.z).map(n=>+n.toFixed(3))
const blockers=(x,z)=> (walkGrid.get(Math.floor(x/4)*1000+Math.floor(z/4))||[]).filter(([l,r,t,b,g,rad])=>g.visible&&x>l&&x<r&&z>t&&z<b&&(!rad||Math.hypot(.8*(x-(l+r)/2),.9*(z-(t+b)/2))<rad)).map(([l,r,t,b,g])=>[g.name,...[l,r,t,b].map(q=>+q.toFixed(2))])
const out={gl:rend.capabilities.isWebGL2,points:{},paths:{},probes:[],tables:[]}
for(const [k,[name,x,z]] of Object.entries(rooms50)){
 if(['inside','fishbridge'].includes(k))continue
 roomView50(k)
 if(Math.hypot(pos()[0]-x,pos()[1]-z)>.05)out.points[k]=[pos(),blockers(x,z).slice(0,2)]
}
const {px:X,pz:Z}=cad56
function walk(label,k,u,v,tx,ty){
 roomView50(k);start(X(u),Z(v))
 const axis=u===tx?1:0,goal=axis?Z(ty):X(tx),dir=Math.sign(goal-pos()[axis])
 const angle=axis?(dir>0?Math.PI:0):-dir*Math.PI/2
 let i=0
 for(;i<460&&(goal-pos()[axis])*dir>.058;i++)drive('w',angle,5)
 let [a,b]=pos()
 out.paths[label]=[i<460,pos(),+(eye.y-floor55(a,b)).toFixed(3)]
 if(i===460)out.paths[label].push(blockers(a+(axis?0:dir*.13),b+(axis?dir*.13:0)).slice(0,3))
}
// Check the unchanged site coordinates independently of the plan registration.
const siteY=z=>1246+(z-143.35)*25.2
const siteX=x=>279+(x-60)*22.4
walk('stageToRoad','stageoutside',136,188,siteX(48.4),188)
walk('roadToBench','roadcorner',siteX(48.4),188,siteX(48.4),siteY(142.84))
walk('benchApron','roadcorner',siteX(48.4),siteY(142.84),siteX(54.3),siteY(142.84))
for(const z of [123.43,129.35])walk('annexDoor'+z,'annexside',siteX(50.45),siteY(z),siteX(54.02),siteY(z))
walk('pondApproach','bridgewalk',siteX(58.85),siteY(154),siteX(58.85),siteY(145.88))
walk('parkingCrossing','bridgewalk',siteX(48.4),siteY(170.2),siteX(60),siteY(170.2))
for(const [x,z] of [[55,144],[55,184],[54,141.85],[52.66,125.34]]){
 if(!boundary(x,z))throw Error('Missing obstacle '+[x,z])
}
walk('bridgeTurn','bridgewalk',279,siteY(146.45),383,siteY(146.45))
walk('lawnWalk','bridgewalk',384,siteY(145.53),1380,siteY(145.53))
walk('fieldClearance','stageexit',301,siteY(97.65),1572,siteY(97.65))
walk('bridgeReturn','arrivalhall',279,1166,279,siteY(150))
// V67. Check the actual independent shutters, including the hall-facing cloth.
// A closed door is a dynamic obstacle, not a static walkGrid cell.
roomView50('gateRow')
const gates67=entrances().filter(d=>d.gate67).sort((a,b)=>a.gate67-b.gate67)
const settle67=()=>{for(let i=0;i<51;i++)moveThroughDoors(.05,null)}
settle67()
if(gates67.length!==5)throw Error('Expected five corridor shutters')
for(const [i,d] of gates67.entries()){
 const [a,b]=cad56.gates[i],p=(a+b)*.5
 const test=(ok,reason)=>{if(!ok)throw Error(d.name+' '+reason)}
 test(d.name==='宴会厅 D'+(i+1)&&d.kind==='roll'&&!!d.g.setLift67,'shutter missing')
 test(Math.abs(.8*d.width-(b-a)/28)<.0001,'wrong plan width')
 test(d.t===(i===1?1:0),'incorrect initial state')
 test(d.g.children.filter(m=>m.name==='厅内金色布帘').length===2,'curtain')
 test(!!d.g.getObjectByName('宴会厅画面')===[0,2,4].includes(i),'unverified print')
 d.lock=false;settle67()
 test(d.t===0&&d.g.clearance68<.003,'failed to close')
 // The rising leaf should not allow the walker through at forehead height.
 d.lock=true
 for(let n=0;n<16;n++)moveThroughDoors(.05,null)
 test(d.g.clearance68>1.45&&d.g.clearance68<1.9,'partial lift')
 start(X(p),Z(667));drive('w',0,5)
 test(pos()[1]>Z(665),'partial shutter entered')
 d.lock=false
 start(X(p),Z(689));settle67()
 test(d.t===0,'failed to close')
 start(X(p),Z(689));drive('w',0,90)
 test(pos()[1]>Z(661),'closed gate pass-through')
 start(X(p),Z(634));drive('w',Math.PI,90)
 test(pos()[1]<Z(661),'closed gate reverse pass-through')
 d.lock=true;settle67()
 const rail=d.g.getObjectByName('卷帘底梁')
 test(d.t===1&&Math.abs(rail.position.y-rail.geometry.parameters.height/2-cad56.gateHeight)<.001,'wrong raised clearance')
 const measured=d.g.getWorldScale(eye.clone()).x*d.width-.02
 test(Math.abs(measured-cad56.gateProfiles[i].width)<.001,'wrong clear width')
 for(const side of [-1,1]){
  const edge=p+side*(measured*.5-.30)*cad56.ppm
  for(const q of [657,661,665])test(!boundary(X(edge),Z(q)),'obstructed clear width')
  test(boundary(X(p+side*(measured*.5+.19)*cad56.ppm),Z(661)),'missing jamb wall')
  walk('edgeD'+(i+1)+(side<0?'Left':'Right'),'gate'+(i+1),edge,689,edge,631)
 }
 start(X(p),Z(634))
 drive('w',Math.PI,55)
 test(pos()[1]>Z(661),'open gate blocked')
 d.lock=null
 start(X(p),Z(693));settle67()
}
walk('row67','gateRow',465,692,1420,692)
walk('return69','passageWest',1420,692,325,692)
for(const x of [603,773,942,1100,1263]){
 const {left,right}=cad56.passage
 for(const q of [left+10,right-10])
  if(boundary(X(x),Z(q)))throw Error('Passage narrowed '+[x,q])
 for(const q of [662,725])
  if(!boundary(X(x),Z(q)))throw Error('Wall missing '+[x,q])
}
if(gates67.some((d,i)=>i!==1&&d.t!==0))throw Error('Side walk triggered a shutter')
for(const [i,[a,b]] of cad56.gates.entries()){
 const x=(a+b)/2
 walk('returnD'+(i+1),'gateInside',x,631,x,691)
}
for(const [j,[a,b]] of cad56.gates.entries())walk('D'+(j+1),'corridor',(a+b)/2,689,(a+b)/2,631)
for(const [j,[a,b]] of cad56.field.entries())walk('field'+j,'banquet',(a+b)/2,204,(a+b)/2,108)
for(const [k,...row] of [
 ['stageexit',430,188,136,188],['stageoutside',136,188,418,188],
 ['serviceexit',1643,569,1801,569],['riverside',1801,569,1640,569],
 ['kitchen',1674,825,1674,569],['washprep',1667,607,1667,327],
 ['corridor',219,693,1601,693],['privatelane',442,753,878,753],
 ['arrivalhall',279,1175,897,1175],['sidehall',894,1288,894,1079],
 ['woodbay',1161,883,1266,883],['mainentry',884,1045,884,299],
 ['bridgewalk',279,1400,279,1174],['private4',472,751,472,829],
 ['private3',654,751,654,839],['private2',810,751,810,840]])walk(k,k,...row)
for(const [k,...row] of [['cold',1482,1015,1482,1154],['cooler',1500,1094,1667,1094],
 ['wc1',1435,891,1435,767],['wc2',1181,767,1294,767],['wc3',647,811,571,811],['wc4',808,811,731,811],
 ['men',241,692,241,807],['women',241,692,241,569],['store',451,755,375,755],['front',280,1122,206,1122]])walk(k,'kitchen',...row)
for(let g of world.children)if(g.name==='宴席试排 · round50'){
 const e=g.instanceMatrix.array
 for(let i=0;i<g.count;i++)if(e[i*16+13]>1.16&&e[i*16+13]<1.21&&e[i*16]>.7)out.tables.push([+e[i*16].toFixed(4),+e[i*16+10].toFixed(4)])
}
out.seats70=world.children.filter(g=>g.name==='宴席试排 · pad53').reduce((s,g)=>s+g.count,0)
out.solid=[[498,725],[958,725],[1217,801],[1374,788],[1587,602],[1462,1188],[288,408],[243,1191],[847,1030],[1545,1177]].map(([x,y])=>boundary(X(x),Z(y)))

// Walk from the hot kitchen to the river without resetting at the turn.
roomView50('kitchen')
start(X(1674),Z(828))
for(let i=0;i<150&&pos()[1]>Z(569);i++)drive('w',0,5)
for(let i=0;i<95&&pos()[0]<X(1792);i++)drive('w',-Math.PI/2,5)
out.paths.cookToCanopy=[pos()[0]>X(1790),pos(),+(eye.y-floor55(...pos())).toFixed(3)]
for(const [a,b] of cad56.gates){
 const x=X((a+b)/2),blocked=[]
 for(let z=Z(644);z<Z(678);z+=.06)if(boundary(x,z))blocked.push(blockers(x,z))
 out.probes.push([a,blocked])
}
roomView50('bridgewalk')
const entry=entrances().find(d=>d.name==='廊桥 · 室内入口')
if(!entry||entry.kind!=='roll'||entry.g.children[0].children.at(-1).count!==7)throw Error('Bridge strips')
// Post cores are solid with the roof cut away and in walk mode.
for(const view of ['inside','dining']){
 roomView50(view)
 if(cad56.posts.length!==5)throw Error('Missing dining posts')
 for(const [x,z] of cad56.posts){
  const hits=blockers(X(x),Z(z))
  if(!hits.some(([label])=>label.startsWith('白顶内景')))throw Error('Missing post '+[view,x,z])
 }
}
walk('betweenColumns','dining',1006,1049,1006,1121)
walk('woodBayToWindow','woodbay',1278,1034,1278,1122)
walk('deskApproach','reception',426,1187,283,1187)
walk('suite2Mirror','private2',822,832,822,1016)
walk('suite3Mirror','private3',666,832,666,1016)
walk('suite4Middle','private4',329,954,473,954)
// Exercise the dynamic leaf separately from the soft curtain.
for(const [axis,width,height,name,kind] of cad56.dining.doors){
 const d=entrances().find(e=>e.name===name)
 const count=kind==='pair'?2:1
 if(!d||Math.abs(.8*d.width-width)>.001||d.height!==height||d.g.children.length!==count)throw Error('Room opening '+name)
 roomView50('privatelane');start(X(axis),Z(751))
 d.lock=false;settle67()
 drive('w',Math.PI,35)
 if(d.t!==0||pos()[1]>=Z(781))throw Error('Closed room door '+name)
 d.lock=true;settle67()
 drive('w',Math.PI,35)
 if(d.t!==1||pos()[1]<=Z(781))throw Error('Open room door '+name)
 d.lock=null
}
walk('suite4Beam','suite4door',409,814,409,1051)
walk('diningCross','dining',888,920,1252,920)
walk('diningFront','dining',886,768,1181,768)
walk('woodWall','woodbay',1236,874,1405,874)
walk('suite2Vestibule','private2',810,845,810,917)
walk('suite3Vestibule','private3',655,845,655,917)
walk('ladiesAisle','ladiesWC',248,597,248,393)
walk('publicAisle','publicWC',246,777,246,977)
walk('coldShelf','coldRoom',1578,1094,1710,1094)
walk('washAisle','washStation',1669,777,1669,551)
// Inspect the actual stage, risers and visibility of roof cloth in the browser.
const hall=cad56.hall
for(const key of ['hallSpan','hallSteel','hallSpan']){
 roomView50(key)
 const ribbons=world.children.filter(g=>g.name.startsWith('光伏内景 · swag70'))
 if(ribbons.reduce((sum,g)=>sum+g.count,0)!==128||ribbons.some(g=>g.visible!==(key==='hallSpan')))throw Error('Roof ribbons '+key)
}
for(const [p,q,rise] of [[hall.toe-30,hall.mid,0],[hall.toe-14,hall.mid,.15],[hall.toe-5,hall.mid,.3],
 [hall.toe+20,hall.mid,.45],[hall.lip+50,hall.mid,.45],[hall.redBack+35,hall.mid,.45]]){
 const y=floor55(X(p),Z(q))
 if(Math.abs(y-hall.floor-rise)>.004)throw Error('Stage level '+[p,q,y,rise])
}
walk('runwayToStage','banquet',950,hall.mid,1490,hall.mid)
walk('stageReturn','hallBack',1490,hall.mid,950,hall.mid)
walk('redSteps','hallRed',531,hall.mid,343,hall.mid)
walk('tableCross','hallTable',884,607,884,211)
roomView50('stageexit')
return out
}
