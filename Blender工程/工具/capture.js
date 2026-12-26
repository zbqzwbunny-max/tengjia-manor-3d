window.take=()=>{
 if(!r11||k11!==23||mode26!=='empty'||hidden||audit||compare||old10===design10.main.visible)throw Error('需全园默认空场状态')
 scene.updateMatrixWorld(true)
 const result={before:old10,groups:[],geometry:[],materials:[],images:[],skipped:{},layers:[],plants:0,beds:0}
 const geometries=new Map(),mats=new Map(),images=new Map(),temp=new T.Matrix4(),color=new T.Color()
 const names=new Map(Object.entries(materials).map(([k,m])=>[m,k]))
 const layers=new Map(Object.entries(design10.layers).map(([k,v])=>[v,k]))
 function pack(arr){
  const a=new Uint8Array(arr.buffer,arr.byteOffset,arr.byteLength)
  let s=''
  for(let i=0;i<a.length;i+=24576)s+=btoa(String.fromCharCode(...a.subarray(i,i+24576)))
  return s
 }
 function attr(a,n){
  const buf=new Float32Array(a.count*n)
  for(let i=0;i<a.count;i++){buf[n*i]=a.getX(i);buf[n*i+1]=a.getY(i);if(n>2)buf[n*i+2]=a.getZ(i)}
  return pack(buf)
 }
 function geometry(g){
  if(!geometries.has(g)){
   const a=g.attributes
   const index=g.index?Uint32Array.from(g.index.array):Uint32Array.from({length:a.position.count},(_,i)=>i)
   const {start,count}=g.drawRange
   geometries.set(g,result.geometry.push({p:attr(a.position,3),n:a.normal&&attr(a.normal,3),uv:a.uv&&attr(a.uv,2),c:a.color&&attr(a.color,3),idx:pack(index.slice(start,start+count))})-1)
  }
  return geometries.get(g)
 }
 function material(m){
  if(Array.isArray(m))throw Error('multi-material')
  if(!mats.has(m)){
   const name=names.get(m)||m.name||m.type
   const info={name,r:m.roughness??1,metal:m.metalness||0,alpha:m.opacity,cut:m.alphaTest,side:m.side,vc:m.vertexColors,color:m.color.toArray(),emit:m.emissive?.clone().multiplyScalar(m.emissiveIntensity).toArray()}
   if(m.map){
    const t=m.map,im=t.image
    if(!images.has(im)){
     let url=im.src
     if(!url?.startsWith('data:image/')){
      const cv=document.createElement('canvas');cv.width=im.width;cv.height=im.height
      const ctx=cv.getContext('2d')
      if(im.data)ctx.putImageData(new ImageData(new Uint8ClampedArray(im.data),im.width,im.height),0,0)
      else ctx.drawImage(im,0,0)
      url=cv.toDataURL()
     }
     images.set(im,result.images.push(url)-1)
    }
    t.updateMatrix();Object.assign(info,{image:images.get(im),matrix:t.matrix.elements,wrap:[t.wrapS,t.wrapT],flip:t.flipY})
   }
   mats.set(m,result.materials.push(info)-1)
  }
  return mats.get(m)
 }
 const skip=k=>result.skipped[k]=(result.skipped[k]||0)+1
 function add(name,g,m,n,read){
  if(!n)return
  const buf=new Float32Array(n*19);let j=0
  for(let i=0;i<n;i++){
   color.setRGB(1,1,1);read(i)
   if(!Number.isFinite(temp.determinant()))throw Error(name)
   if(temp.determinant()===0){skip('zeroScale');continue}
   temp.toArray(buf,j);color.toArray(buf,j+16);j+=19
  }
  if(j)result.groups.push({name,g:geometry(g),m:material(m),data:pack(buf.subarray(0,j)),count:j/19})
 }
 function visible(m){for(;m;m=m.parent)if(!m.visible)return false;return true}
 const fine=new Map(decor38.map(([m,g])=>[m,g]))
 const dyn=new Set([...garden9.batches.values(),...herbs.sets.map(v=>v.m)])
 scene.traverseVisible(m=>{
  if(!m.isMesh||dyn.has(m)||m.userData.bed38||m===floor||m===dome)return
  if(m.material.isShaderMaterial||!m.material.visible){skip(m.material.type);return}
  let a=m,zone='',layer='',root=''
  while(a&&a!==scene){zone=zone||a.userData.zone;layer=layer||layers.get(a);root=a.name||root;a=a.parent}
  const name=zone||(layer?'改造_'+layer:root||'场地')
  if(layer&&!result.layers.includes(layer))result.layers.push(layer)
  add(name,fine.get(m)||m.geometry,m.material,m.isInstancedMesh?m.count:1,i=>{
   if(m.isInstancedMesh){m.getMatrixAt(i,temp);temp.premultiply(m.matrixWorld);if(m.instanceColor)m.getColorAt(i,color)}
   else temp.copy(m.matrixWorld)
  })
 })
 const byKind=new Map()
 for(const p of plantSites9){
  if((!old10&&(p.trim11||p.gate37))||plan.off.includes(p.zone))continue
  const id=p.kind+'-'+p.form
  if(!byKind.has(id))byKind.set(id,[])
  byKind.get(id).push(p);result.plants++
 }
 for(const items of byKind.values()){
  const {kind,form}=items[0],lod=['willow','laurel','vine'].includes(kind)?1:2
  add('绿化_'+species9[kind],speciesGeometry9(kind,lod,form),greenery9,items.length,i=>{temp.copy(items[i].matrix);color.copy(items[i].color)})
 }
 for(const {layer,models,roots} of design10.beds38.bands){
  if(!visible(layer))continue
  const m=models[2]
  result.beds+=roots.length
  add('花境_'+m.name.split(' · ')[0],m.geometry,m.material,roots.length,i=>{temp.copy(roots[i].matrix).premultiply(m.matrixWorld);color.copy(roots[i].color)})
 }
 const val=JSON.stringify(result)
 window.readBlock=i=>val.slice(i,i+1500000)
 return [val.length,result.groups.length,result.plants,result.beds,result.images.length,result.skipped,result.layers]
}
