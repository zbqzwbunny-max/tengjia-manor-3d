// DWG model space, furnished plan. Metres from inside corner (165009.225284,3782.134315) mm.
// V55 registration only: river shutter at X=124.04, lawn facade outside Z=139.16.
// Keep scale compensation here, never apply an affine fit to meshes or furniture.
const cad56=(()=>{
 const X=u=>124.04-(u+.24)/.8,Z=v=>139.16+(v-35.258)/.9
 const wc=50.8722443373, lip=wc+2.11, end=wc+3.68
 const parts={
  solar:[[-.24,45.375,-.24,16.998],[45.375,52.975,-.24,2.24]],
  white:[[-.24,end,18.573,35.258],[lip,end,14.959,18.573]],
  link:[[-.24,45.375,16.998,18.573]]
 }
 const openings=[[4.945135182,6.145135182],[12.460260011,13.660260011],[20.525289022,21.725289022],[29.46,32.36],[37.5475,38.7475]]
 const field=[29.46,32.36],center=X((field[0]+field[1])/2)
 const zoneAt=(x,z)=>{
  const u=(124.04-x)*.8-.24,v=(z-139.16)*.9+35.258
  for(const name in parts)for(const [a,b,c,d] of parts[name])
   if(u>=a&&u<=b&&v>=c&&v<=d)return name
  return ''
 }
 // White wing: CAD 31.149 is the end of the WC wing, not a surveyed private-room wall.
 // Provisional shared alignment at the return. Keep existing partition and trim depths.
 const endWall=Z(31.149), rear=endWall-.16, rail=138.32-.105, edge=rear+.56
 // IMG 0904: allow for full timber table and seated backs, keep a continuous
 // path inside them. Use a standard plan opening as a clearance check only.
 const seatEnvelope=.8+.269+.013+.205+.06
 const tableRow=rail-(seatEnvelope+.06)/.9
 const clear=openings[0][1]-openings[0][0], bay=Math.min(endWall,tableRow-(seatEnvelope+clear)/.9)
 const white={rail,edge,rear,endWall,aisle:(edge+rail)/2,bay,tableRow,pass:bay+clear/1.8}
 return {white,X,Z,wc,lip,end,parts,openings,field,center,zoneAt}
})()
