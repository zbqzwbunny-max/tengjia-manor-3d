// Chat layout, 1920 x 1360. Use one scale in both directions after normalizeSite8.
// 28 px/m is a working estimate from the four 1200 mm openings, not a survey.
const cad56=(()=>{
 // In the road-side view, screen right is +Z (toward the lawn).
 // Register both wings together to the near coping of the fish pond.
 const pondStart=143.54, front=pondStart-.19
 const ppm=28, px=p=>60+(p-279)/(.8*ppm),pz=p=>front+(p-1246)/(.9*ppm)
 const gates=[[588,621],[848,921],[989,1023],[1188,1221],[1335,1368]]
 const field=[[425,494],[777,852],[1194,1269]]
 function zoneAt(x,z){
  if(x<px(181)||x>px(1752)||z<pz(154)||z>pz(1246))return ''
  return z<pz(661)?'solar':z<pz(725)&&x<px(1462)?'link':'white'
 }
 // IMG 0771–0773 and 0904. Estimated axes on the 1099 floor seam.
 // Centre pier aligns with the timber bay. Keep the lawn door at 894 clear.
 const posts=[935,1076,1217,1358,1448].map(p=>[p,1099])
 return {px,pz,front,pondStart,ppm,zoneAt,gates,field,posts,center:px(884),white:{rear:pz(1099),aisle:pz(1175),pass:pz(1118),bay:pz(1099)}}
})()
