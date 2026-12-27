// Coordinates are metres after normalizeSite8. Texture repeats are finish samples, not survey marks.
function finish50(key,sub,rough=.66,metal=0){
 const m=materials[key]=new T.MeshStandardMaterial({roughness:rough,metalness:metal,side:T.DoubleSide})
 if(!web)return m
 m.customProgramCacheKey=()=>key+'-56'
 m.onBeforeCompile=s=>{
  s.uniforms.fiber={value:grain}
  s.vertexShader='varying vec3 q50;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n q50=(instanceMatrix*vec4(position,1.)).xyz;')
  s.fragmentShader='varying vec3 q50; uniform sampler2D fiber;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 n56=abs(cross(dFdx(q50),dFdy(q50)));
   vec2 p56=n56.y>max(n56.x,n56.z)?q50.xz:vec2(n56.x>n56.z?q50.z:q50.x,q50.y);
   float tooth56=texture2D(fiber,p56*.143).r-.5;
   float mott56=texture2D(fiber,p56*.011).r-.5;
   float seam56=0.;
   ${sub}
   `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor+.11*tooth56+.07*mott56+.28*seam56,.085,1.);
   `)
  if(metal>.1||key==='glass50'){
   // Indirect strip-light response, in view space. No per-frame cube-map capture.
   s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 refl56=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float edge56=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),4.);
    float strip56=smoothstep(.89,.998,abs(refl56.y+.12*refl56.x));
    outgoingLight+=vec3(.92,.97,1.)*(.05+.24*strip56+.16*edge56)*(1.-roughnessFactor);
    ${key==='glass50'?'diffuseColor.a=min(.34,diffuseColor.a+edge56*.22);':''}
    #include <opaque_fragment>`)
  }
 }
 return m
}
finish50('oak50',`
 vec2 w56=p56;
 float row56=floor(w56.y/.176);
 float seed56=texture2D(fiber,vec2(row56*.091,.5)).r;
 float wave56=.012*sin(2.2*w56.x+seed56*12.)+.002*sin(w56.x*6.);
 float cut56=texture2D(fiber,vec2(w56.x*.012,(w56.y+wave56)*.49)).r;
 vec2 cell56=abs(fract(vec2(w56.x/1.62+seed56,w56.y/.176))-.5);
 seam56=smoothstep(.484,.50,max(cell56.x,cell56.y));
 diffuseColor.rgb*=(.81+.17*seed56+.19*cut56+.07*tooth56)*(1.-.18*seam56);`,.46)
finish50('brick50',`
 vec2 b56=p56/vec2(.255,.08);b56.x+=mod(floor(b56.y),2.)*.5;
 vec2 joint56=abs(fract(b56)-.5);
 seam56=smoothstep(.459,.498,max(joint56.x,joint56.y));
 diffuseColor.rgb*=(1.+.055*mott56+.075*tooth56)*(1.-.13*seam56);`,.84)
finish50('stone50',`
 float cloud56=texture2D(fiber,p56*.029+mott56*.004).r-.5;
 diffuseColor.rgb*=1.+.103*mott56+.091*cloud56+.055*tooth56;`,.39)
finish50('inox56',`
 float brush56=texture2D(fiber,p56*vec2(.009,.78)).r-.5;
 diffuseColor.rgb*=1.+.12*brush56+.035*mott56;`,.31,.54)
finish50('panel56',`
 float joint56=abs(fract(p56.x/.39)-.5);
 seam56=smoothstep(.487,.5,joint56);
 diffuseColor.rgb*=(1.+.046*mott56+.027*tooth56)*(1.-.15*seam56);`,.54,.18)
finish50('fabric50',`
 float thread56=texture2D(fiber,p56*vec2(.37,.165)).r-.5;
 diffuseColor.rgb*=1.+.10*thread56+.057*mott56+.042*tooth56;`,.89).emissive.set('#160e09')
Object.assign(finish50('glass50','',.12),{transparent:true,opacity:.104,depthWrite:false,side:T.FrontSide})
finish50('tile53',`
 vec2 uv56=(p56-vec2(0.,108.48))/.60;
 vec2 j56=abs(fract(uv56)-.5);
 seam56=smoothstep(.492,.499,max(j56.x,j56.y));
 diffuseColor.rgb*=(1.+.061*mott56+.053*tooth56)*(1.-.16*seam56);`,.34)

// Exposed masonry courses on the inner faces. Keep the mortar scale across long runs.
finish50('masonry63',`
 float course63=floor(p56.y/.072);
 vec2 tile63=vec2(p56.x/.244+.5*mod(course63,2.),p56.y/.072);
 vec2 edge63=abs(fract(tile63)-.5);
 float mortar63=max(smoothstep(.467,.49,edge63.x),smoothstep(.426,.472,edge63.y));
 float tone63=texture2D(fiber,floor(tile63)*.113).r;
 float damp63=1.-smoothstep(-.62,-.24,p56.y+.087*tooth56);
 diffuseColor.rgb=mix(diffuseColor.rgb*(.82+.29*tone63+.31*tooth56+.29*mott56),vec3(.30,.27,.22),.53*mortar63);
 diffuseColor.rgb*=mix(vec3(1.),vec3(.41,.49,.43),damp63);
 seam56=mortar63;`,.86)

finish50('reed63',`
 float fibre63=texture2D(fiber,p56*vec2(1.71,.049)).r;
 float bundle64=texture2D(fiber,p56*vec2(.42,.072)).r;
 diffuseColor.rgb*=(.56+.72*fibre63+.26*tooth56+.19*bundle64)*(.88+.12*sin(p56.x*187.+mott56*28.));`,.94)

finish50('pavers64',`
 vec2 paver64=p56/vec2(.34,.17);
 paver64.x+=.5*mod(floor(paver64.y),2.);
 vec2 margin64=abs(fract(paver64)-.5);
 seam56=max(smoothstep(.48,.499,margin64.x),smoothstep(.46,.5,margin64.y));
 float shade64=texture2D(fiber,floor(paver64)*.083).r;
 diffuseColor.rgb*=(.84+.27*shade64+.11*tooth56+.09*mott56)*(1.-.33*seam56);`,.41)
