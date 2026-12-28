// Chat layout, 1920 x 1360. Use one scale in both directions after normalizeSite8.
// Retain 28 px/m only for existing scene registration, never as a door measurement.
const cad56=(()=>{
 // In the road-side view, screen right is +Z (toward the lawn).
 // Register both wings together to the near coping of the fish pond.
 const pondStart=143.54, front=pondStart-.19
 const ppm=28, px=p=>60+(p-279)/(.8*ppm),pz=p=>front+(p-1246)/(.9*ppm)
 // V68. Use the sketch for order and approximate axes only. Clear dimensions
 // in metres, rounded to 0.1 m from the photographs (tests/gates68.cjs).
 // One provisional reference height, never a surveyed dimension.
 const gateHeight=2.20
 // V69. Floor to panel, not the unknown storey height. Millimetre offsets
 // below are model allowances. Only the central D2 / grille axis is fixed.
 const passage={floor:.433,width:1.90,ceiling:2.95,beam:2.84,pipe:2.62,
  dado:.80,sill:.43,windowTop:2.72,left:665,front:709}
 passage.right=passage.left+passage.width*ppm
 passage.middle=(passage.left+passage.right)/2
 const gateProfiles=[
  {ratio:1.23,source:'0797'},
  {axis:884,ratio:1.27,source:'0826 / 0901'},
  {ratio:.81,source:'0854 / 0796 / 0833'},
  {ratio:.81,source:'暂按 D3',provisional:true},
  {ratio:1.0,source:'0857 · 下缘不全'}
 ]
 for(const profile of gateProfiles)profile.width=Math.round(profile.ratio*gateHeight*10)/10
 // Projected spans in tests/passage69.cjs. D4 is retained but cannot be
 // located independently. Split the D3–D5 remainder around the opening.
 const gap34=(9.2-gateProfiles[3].width)/2
 passage.gaps=[10,gateHeight*1.06,gap34,gap34]
 passage.pitch=passage.gaps.map((gap,i)=>gap+(gateProfiles[i].width+gateProfiles[i+1].width)/2)
 gateProfiles[0].axis=gateProfiles[1].axis-ppm*passage.pitch[0]
 for(let i=2;i<5;i++)gateProfiles[i].axis=gateProfiles[i-1].axis+ppm*passage.pitch[i-1]
 const span=(axis,metres)=>[axis-metres*ppm/2,axis+metres*ppm/2]
 // Modelled guide lips take 10 mm on each side. The raised rail hangs 40.5 mm below head.
 const gates=gateProfiles.map(g=>span(g.axis,g.width+.02))
 const shutterHead=gateHeight+.0405
 const gateWalls=gates.map(([a],i)=>[i?gates[i-1][1]:288,a]).concat([[gates[4][1],1587]])
 // 0761 / 0826: the central grille opening is narrower than D2. Reserve
 // the space for both folded leaves, including the thickness at their pivots.
 const grille=span(gateProfiles[1].axis,.8*gateHeight+.09)
 const grilleWindows=[[419,grille[0]],[grille[1],1217]]
 const grilleHead=gateHeight+.04
 // V70. Curtain faces, not the outer walls. See tests/hall70.cjs for
 // photo ratios and assumptions. All dimensions in metres except plan stations.
 const hall={floor:.434,west:310,east:1556,near:162.5,far:652.5,
  drape:5.40,eave:6.32,rise:1.62,knee:5.50,
  frames:[310,404,582,744,941,1095,1283,1420,1556],divide:744,
  platform:.45,red:[8.4,2.4],main:[9.6,4.2],run:[2.4,12],screen:3,
  table:1.6,turn:.96,top:.76,chairs:10,seat:.45,back:.94}
 hall.length=(hall.east-hall.west)/ppm
 hall.width=(hall.far-hall.near)/ppm
 hall.mid=(hall.near+hall.far)/2
 hall.redBack=hall.west+.45*ppm
 hall.mainBack=hall.east-.65*ppm
 hall.lip=hall.mainBack-hall.main[1]*ppm
 hall.toe=hall.lip-hall.run[1]*ppm
 // Banquet example only. Keep cross aisles at D2 and the divider.
 hall.tables=[]
 for(const z of [246,326,489,569])
  for(const x of [455,559,663,957,1041,1125,1209,1293,1377])hall.tables.push([x,z])
 const field=[[425,494],[777,852],[1194,1269]]
 function zoneAt(x,z){
  if(x<px(181)||x>px(1752)||z<pz(154)||z>pz(1246))return ''
  return z<pz(661)?'solar':z<pz(725)&&x<px(1462)?'link':'white'
 }
 // IMG 0771–0773 and 0904. Estimated axes on the 1099 floor seam.
 // Centre pier aligns with the timber bay. Keep the lawn door at 894 clear.
 const posts=[935,1076,1217,1358,1448].map(p=>[p,1099])
 // V71. 0716 / 0746 / 0756. Keep the corridor axes fixed. Metres
 // are provisional, axes register the room to the already aligned shell.
 const dining={
  doors:[[472,1.50,2.12,'四号包厢','pair'],[653.5,1.00,2.12,'三号包厢','timber'],[810.5,1.00,2.12,'二号包厢','timber']],
  piers:.68, windows:3, ceiling4:3.05, floor4:.45,
  // diameter, glass diameter, inset diameter, chairs, finish / table kind
  sets:{light:[1.60,.98,.31,10,0],cloth:[2.00,1.18,.60,10,4],
   wood:[2.30,1.36,0,12,5],rose:[2.16,1.34,.68,12,1],
   blue:[2.16,1.34,.68,12,1],four:[2.04,1.20,.62,10,3]},
  tables:[[360,886,'four'],[466,886,'four'],[360,1018,'four'],[466,1018,'four'],
   [605,996,'blue'],[764,996,'rose'],[1322,956,'wood'],
   ...[935,1026,1112].flatMap(x=>[832,1006].map(z=>[x,z,x===1112?'cloth':'light'])),
   ...[[963,1157],[1060,1163],[1179,1163],[1313,1158]].map(([x,z])=>[x,z,'light'])]
 }
 dining.openings=dining.doors.map(([axis,w,h,label,kind])=>[...span(axis,w),label,kind,h])
 return {dining,px,pz,front,pondStart,ppm,zoneAt,hall,passage,gates,gateHeight,gateProfiles,shutterHead,gateWalls,grille,grilleHead,grilleWindows,field,posts,center:px(884),white:{rear:pz(1099),aisle:pz(1175),pass:pz(1118),bay:pz(1099)}}
})()
