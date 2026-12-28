// q50 is measured in metres after normalizeSite8, relative to the site origin.
// Antialias physical joints at grazing angles. Fade fine relief before it aliases.
const joints65=`
 float groove65(float u,float width){
  float aa=max(fwidth(u)*.55,.0002);
  return (1.-smoothstep(width-aa,width+aa,abs(fract(u+.5)-.5)))*(1.-smoothstep(.24,.65,aa));
 }
 float line65(vec2 uv,vec2 halfWidth){
  return max(groove65(uv.x,halfWidth.x),groove65(uv.y,halfWidth.y));
 }
`
// Approximate the glazed side of the aisle and pendant pools without a second scene pass.
// Window starts at plan x=311 and ends at 862. The first span has ten lights.
const aisle65=`
 vec3 view65=normalize(vViewPosition);
 vec3 ray65=inverseTransformDirection(reflect(-view65,normal),viewMatrix);
 float dz65=129.015-q50.z;
 float pane65=dz65/max(.015,ray65.z);
 vec2 hit65=q50.xy+ray65.xy*pane65;
 float blur65=.17+.075*pane65;
 float frame65=abs(fract((hit65.x-49.143)/1.968+.5)-.5)*1.968;
 float sky65=smoothstep(.7-blur65,.96+blur65,hit65.y)*(1.-smoothstep(3.9-blur65,4.23+blur65,hit65.y));
 sky65*=smoothstep(48.95,49.42,hit65.x)*(1.-smoothstep(68.55,68.94,hit65.x))*smoothstep(.02,.16,ray65.z);
 sky65*=.2+.8*smoothstep(.01,.16+blur65,frame65);
 float pendant65=mod(q50.x-47.976+2.376,4.752)-2.376;
 vec2 dist65=vec2(pendant65,q50.z-126.48);
 float pool65=exp(-.54*dot(dist65,dist65));
 float bounce65=exp(-.56*max(0.,dz65))*smoothstep(48.6,50.,q50.x);
 float wear65=(1.-.8*seam56)*(.9+.25*mott56+.14*tooth56);
 outgoingLight*=.74+pool65*.51+.83*bounce65*day65;
 outgoingLight+=wear65*(vec3(.97,.63,.30)*.052*pool65+
    day65*vec3(.69,.83,1.)*(.053*bounce65+.23*sky65*(1.-roughnessFactor)));
 outgoingLight*=.63+.37*smoothstep(.08,.55,min(dz65,5.25-dz65));
`
function finish50(key,sub,rough=.66,metal=0,indirect=''){
 const m=materials[key]=new T.MeshStandardMaterial({roughness:rough,metalness:metal,side:T.DoubleSide})
 if(!web)return m
 m.customProgramCacheKey=()=>key+'-65'
 m.onBeforeCompile=s=>{
  s.uniforms.fiber={value:grain}
  s.uniforms.day65=dayValue
  s.vertexShader='varying vec3 q50;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n q50=(instanceMatrix*vec4(position,1.)).xyz;')
  s.fragmentShader='varying vec3 q50; uniform sampler2D fiber; uniform float day65;\n'+joints65+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 n56=abs(cross(dFdx(q50),dFdy(q50)));
   bool horizontal65=n56.y>max(n56.x,n56.z);
   vec2 p56=horizontal65?q50.xz:vec2(n56.x>n56.z?q50.z:q50.x,q50.y);
   float tooth56=texture2D(fiber,p56*.143).r-.5;
   float mott56=texture2D(fiber,p56*.011).r-.5;
   float seam56=0.,relief65=0.,satin65=0.;
   ${sub}
   `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor+satin65+.11*tooth56+.07*mott56+.28*seam56,.085,1.);
   `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   // Screen-space height gradient in the surface tangent plane, in metres.
   vec3 du65=dFdx(-vViewPosition),dv65=dFdy(-vViewPosition);
   vec3 r165=cross(dv65,normal),r265=cross(normal,du65);
   float det65=dot(du65,r165);
   vec3 slope65=r165*dFdx(relief65)+r265*dFdy(relief65);
   normal=normalize(normal-sign(det65)*slope65/max(.000001,abs(det65)));
   `)
  if(metal>.1||key==='glass50'){
   // Broad ceiling, horizon and strip highlights. No real-time cubemap.
   s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 refl56=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float edge56=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),4.);
    float strip56=smoothstep(.86,.998,abs(refl56.y+.12*refl56.x));
    float band65=abs(refl56.y-.32-.085*refl56.x);
    float source65=1.-smoothstep(.012,.045+.35*roughnessFactor,band65);
    vec3 env65=mix(vec3(.086,.067,.049),vec3(.24,.29,.34),smoothstep(-.06,.15,refl56.y));
    vec3 light65=env65+vec3(.88,.94,1.)*(.46*strip56+.48*source65+.21*edge56);
    outgoingLight+=light65*(1.-roughnessFactor)*${key==='glass50'?'(.31+.47*edge56)':'(.12+.85*metalnessFactor)'};
    ${key==='glass50'?'diffuseColor.a=min(.45,diffuseColor.a+edge56*.21+.12*source65);':''}
    #include <opaque_fragment>`)
  }
  if(indirect)s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',indirect+'\n#include <opaque_fragment>')
 }
 return m
}

// 0744 / 0758. Pale mortar and short red bricks. The existing masonry63
// belongs to damp exterior brickwork and darkens at floor level.
finish50('hearth66',`
 vec2 uv=p56/vec2(.208,.074);
 uv.x+=.5*mod(floor(uv.y),2.);
 float batch=fract(sin(dot(floor(uv),vec2(42.7,18.2)))*3276.);
 seam56=line65(uv,vec2(.034,.085));
 diffuseColor.rgb=mix(diffuseColor.rgb*(.74+.43*batch+.25*tooth56),vec3(.72,.61,.49),seam56);
 relief65=.0011*tooth56-.003*seam56;`,.84)
finish50('mosaic66',`
 vec2 uv=p56/.15;
 float swatch=fract(sin(dot(floor(uv),vec2(31.3,4.57)))*2498.);
 seam56=line65(uv,vec2(.014));
 diffuseColor.rgb=mix(mix(vec3(.8,.72,.56),vec3(.32,.131,.046),swatch*swatch),vec3(.9,.85,.73),seam56);
 relief65=-.0016*seam56;`,.33)
finish50('damask66',`
 vec2 uv=p56*28.;
 float flower=sin(uv.x+sin(uv.y))*cos(uv.y+sin(uv.x));
 float k=1.-smoothstep(.2,.44,abs(abs(flower)-.46));
 diffuseColor.rgb*=1.+(.23*k+.12*sin(uv.x)*sin(uv.y))*(1.-smoothstep(.6,2.,length(fwidth(uv))))+.13*tooth56;`,.72)
// A local ray-to-wall approximation for the two long mirrors. No second
// render of the park. Dynamic objects are deliberately not reflected.
finish50('mirror66','',.14,0,`
 vec3 ray66=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
 float z66=q50.z-${(.9*cad56.pz(967)).toFixed(5)};
 float rear66=${(.9*(cad56.pz(1093)-cad56.pz(967))).toFixed(5)};
 float travel66=5.11/max(.012,-ray66.x);
 float end66=(ray66.z>0.?rear66-z66:4.42+z66)/max(.012,abs(ray66.z));
 vec2 hit66=vec2(z66,q50.y)+ray66.zy*min(travel66,end66);
 float px66=abs(hit66.x);
 vec3 room66=vec3(.41,.302,.207)*(.95+.04*sin(hit66.y*42.));
 if(end66<travel66 && ray66.z>0.){
   room66=vec3(.22,.119,.064)*(.83+.24*sin(end66*ray66.x*29.));
 }else if(travel66<=end66){
   if(px66<1.12 && hit66.y<1.98 || px66<.68 && hit66.y<3.25){
     vec2 bricks=hit66/vec2(.199,.084);
     bricks.x+=.5*mod(floor(bricks.y),2.);
     room66=mix(vec3(.16,.064,.034),vec3(.42,.32,.22),line65(bricks,vec2(.042,.092)));
     if(px66<.48 && hit66.y<1.28)room66*=.36;
   }
   if(abs(px66-2.55)<.791 && abs(hit66.y-2.16)<.65)
    room66=vec3(.353,.215,.062)*(.56+.39*smoothstep(2.13,2.25,hit66.y+.085*sin(px66*5.))+.16*sin(hit66.y*25.));
 }
 if(hit66.y>4.01)room66=vec3(.104,.054,.025);
 if(hit66.y<.45)room66=vec3(.149,.091,.056);
 outgoingLight=room66*.69+.08*outgoingLight;`)

finish50('oak50',`
 vec2 w56=p56;
 float row56=floor(w56.y/.176);
 float seed56=texture2D(fiber,vec2(row56*.091,.5)).r;
 float wave56=.009*sin(2.2*w56.x+seed56*12.)+.003*sin(w56.x*6.)+.004*mott56;
 vec2 wood65=vec2(w56.x,w56.y+wave56);
 float cut56=texture2D(fiber,wood65*vec2(.018,.48)).r-.5;
 float flute65=texture2D(fiber,wood65*vec2(.006,.094)).r-.5;
 seam56=line65(vec2(w56.x/1.62+seed56,w56.y/.176),vec2(.0009,.007));
 diffuseColor.rgb*=(.91+.18*seed56+.27*cut56+.23*flute65+.08*tooth56)*(1.-.34*seam56);
 relief65=.00042*cut56-.0007*seam56;
 satin65=.11*flute65;`,.435)
finish50('brick50',`
 vec2 b56=p56/vec2(.255,.08);b56.x+=mod(floor(b56.y),2.)*.5;
 seam56=line65(b56,vec2(.012,.034));
 float brick65=texture2D(fiber,(floor(b56)+.5)/256.).r-.5;
 float base65=.68+.32*smoothstep(.44,.95,q50.y);
 diffuseColor.rgb*=base65*(1.+.076*mott56+.064*tooth56+.054*brick65)*(1.-.115*seam56);
 relief65=.00031*tooth56-.00086*seam56;`,.81,0,`
 // Soft pools under the four private-room downlight tracks, plus edge falloff.
 if(q50.x>48.25&&q50.x<57.04&&q50.z>112.4&&q50.z<123.86){
  float lamp65=mod(q50.z-113.265+.80357,1.60714)-.80357;
  float drop65=max(0.,3.72-q50.y);
  float spread65=.08+drop65*.17;
  float wash65=exp(-lamp65*lamp65/spread65)*smoothstep(0.,.72,drop65)*exp(-.57*drop65);
  outgoingLight=outgoingLight*vec3(.89,.96,1.04)+vec3(1.,.84,.64)*.42*wash65;
 }
 if(q50.x>90.2&&q50.z>108.){
  outgoingLight*=vec3(.85,1.,1.18);
  outgoingLight+=vec3(.09,.12,.155)*smoothstep(.5,3.7,q50.y);
 }`)
finish50('plaster65',`
 float stipple65=texture2D(fiber,p56*.32).r-.5;
 diffuseColor.rgb*=1.+.03*mott56+.046*stipple65;
 relief65=.00018*stipple65;`,.89,0,`
 float channel65=min(abs(abs(q50.x-50.4643)-1.2857),abs(abs(q50.x-54.768)-1.3036));
 float cove65=exp(-7.*abs(channel65-.19));
 outgoingLight=outgoingLight/(1.+1.12*outgoingLight)+vec3(.195,.18,.16)+vec3(.37,.31,.24)*cove65;`)
finish50('stone50',`
 float cloud56=texture2D(fiber,p56*.029+mott56*.004).r-.5;
 float vein65=texture2D(fiber,p56*vec2(.012,.043)+.004*cloud56).r-.5;
 diffuseColor.rgb*=1.+.128*mott56+.133*cloud56+.094*tooth56+.105*vein65;
 satin65=.12*cloud56;
 relief65=.00038*tooth56;`,.405)
finish50('quarry65',`
 vec2 uv65=p56/.30;
 seam56=line65(uv65,vec2(.006));
 float grit65=texture2D(fiber,p56*.34).r-.5;
 float shade65=texture2D(fiber,(floor(uv65)+.5)/256.).r-.5;
 diffuseColor.rgb*=(1.+.18*grit65+.087*shade65+.086*mott56)*(1.-.39*seam56);
 relief65=.00037*grit65-.00076*seam56;`,.54,0,`
 outgoingLight*=vec3(.84,.98,1.11);
 vec2 bay65=mod(q50.xz-vec2(92.108,110.23)+vec2(1.6964,1.6429),vec2(3.39286,3.28571))-vec2(1.6964,1.6429);
 outgoingLight+=vec3(.086,.102,.117)*exp(-dot(bay65,bay65)*.54);`)
finish50('inox56',`
 float brush56=texture2D(fiber,p56*vec2(.009,.78)).r-.5;
 float roll65=texture2D(fiber,p56*vec2(.003,.077)).r-.5;
 diffuseColor.rgb*=1.+.23*brush56+.104*roll65+.035*mott56;
 satin65=.19*brush56+.09*roll65;
 relief65=.00012*brush56;`,.335,.64)
finish50('panel56',`
 seam56=groove65(p56.x/.39,.005);
 diffuseColor.rgb*=(1.+.046*mott56+.027*tooth56)*(1.-.25*seam56);
 relief65=-.00091*seam56;`,.57,.17,`
 if(q50.y>3.80&&horizontal65&&q50.x>90.2){
  outgoingLight=outgoingLight/(1.+.83*outgoingLight)+vec3(.105,.15,.203);
 }`)
finish50('fabric50',`
 float thread56=texture2D(fiber,p56*vec2(.37,.165)).r-.5;
 float warp65=texture2D(fiber,p56*vec2(.64,.026)).r-.5;
 diffuseColor.rgb*=1.+.17*thread56+.086*mott56+.09*tooth56+.13*warp65;
 diffuseColor.rgb*=.54+.46*smoothstep(.448,.74,q50.y);
 relief65=.00024*(warp65+thread56);`,.84,0,`
 float nap65=1.-abs(dot(normal,normalize(vViewPosition)));
 outgoingLight+=sqrt(diffuseColor.rgb)*(.021+.117*nap65*nap65);
 `)
Object.assign(finish50('glass50','',.105),{transparent:true,opacity:.127,depthWrite:false,side:T.FrontSide})
finish50('tile53',`
 vec2 uv56=(p56-vec2(0.,108.48))/.60;
 seam56=line65(uv56,vec2(.0026));
 float slab65=texture2D(fiber,(floor(uv56)+.5)/256.).r-.5;
 float vein65=texture2D(fiber,p56*.014+vec2(.003*mott56,.002*tooth56)).r-.5;
 diffuseColor.rgb*=(1.+.08*mott56+.06*tooth56+.09*slab65+.12*vein65)*(1.-.3*seam56);
 relief65=-.00065*seam56+.00013*tooth56;`,.32)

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
 seam56=line65(paver64,vec2(.006,.012));
 float shade64=texture2D(fiber,(floor(paver64)+.5)/256.).r-.5;
 float sand65=texture2D(fiber,p56*.061).r-.5;
 diffuseColor.rgb*=(1.+.23*shade64+.15*tooth56+.14*mott56+.115*sand65)*(1.-.41*seam56);
 satin65=.12*shade64;
 relief65=.00033*tooth56-.0011*seam56;`,.43,0,aisle65)
