// One shared material atlas, with mirrored tile edges and world-space scale.
const grain33=(()=>{
 if(!renderer.capabilities.isWebGL2)return null
 const n=matchMedia('(pointer:coarse)').matches?1024:renderer.capabilities.maxTextureSize>=4096?4096:1024
 let seed=8120481
 const pick=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>24}
 const raw=new Uint8Array(n*n)
 for(let i=0;i<raw.length;i++)raw[i]=(pick()+pick())>>1
 for(let i=0;i<n*n/20;i++){
  const p=(pick()*65536+pick()*256+pick())&(raw.length-1),k=pick()
  raw[p]=k;raw[(p+1)&(raw.length-1)]=(k+pick())>>1
  raw[(p+n)&(raw.length-1)]=(k*3+pick())>>2
 }
 const a=new T.DataTexture(raw,n,n,T.RedFormat)
 a.wrapS=a.wrapT=T.RepeatWrapping;a.generateMipmaps=true
 a.magFilter=T.LinearFilter;a.minFilter=T.LinearMipmapLinearFilter
 a.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());a.needsUpdate=true
 return a
})()

const detail14=asset(12)
detail14.anisotropy=Math.min(12,renderer.capabilities.getMaxAnisotropy())
function shade14(m,code,tag){
 const prev=m.onBeforeCompile,key=m.customProgramCacheKey()
 m.customProgramCacheKey=()=>key+'-surface-'+tag
 m.onBeforeCompile=function(sh){
  prev.call(this,sh)
  if(m===asphalt){
   sh.vertexShader='attribute vec2 apex34; varying vec2 run34;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n run34=apex34;')
   sh.fragmentShader='varying vec2 run34;\n'+sh.fragmentShader
  }
  if(m===asphalt){
   sh.fragmentShader=sh.fragmentShader.replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor+.19*micro33*strength33+.07*patch35-.075*strip35-.115*polish30-.123*rubber34+.12*(chip27.b-.48)+.09*edge31,.12,.98);
   `).replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   normal=normalize(normal+vec3(dFdx(micro33),dFdy(micro33),0.)*.095*strength33+vec3(chip27.rb-.5,0.)*.095*near16);
   `)
  }
  sh.uniforms.stone33={value:grain33};sh.uniforms.grain25={value:noise25};sh.uniforms.detail14={value:detail14}
  sh.vertexShader='varying vec3 world14;\n'+sh.vertexShader.replace('#include <project_vertex>',`
   vec4 p14=vec4(transformed,1.);
   #ifdef USE_INSTANCING
   p14=instanceMatrix*p14;
   #endif
   world14=(modelMatrix*p14).xyz;
   #include <project_vertex>`)
  sh.fragmentShader=`varying vec3 world14;
  uniform sampler2D detail14,grain25,stone33;
  vec3 tile14(vec2 s,vec2 origin){
   vec2 f=abs(fract(s*.5)*2.-1.);
   return texture2DGradEXT(detail14,origin+.012+.476*f,dFdx(s)*.476,dFdy(s)*.476).rgb;
  }
  `.replace('texture2DGradEXT','textureGrad')+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+code)
  if(tag==='road')sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`#include <opaque_fragment>
   if(moisture91>.5)gl_FragColor.a=.38+.21*patches91;`)
 }
}
if(renderer.capabilities.isWebGL2){
 shade14(grass,`
  vec2 field25=world14.xz;
  vec3 meadow25=texture2D(grain25,field25*.013).rgb;
  float mowing25=sin(dot(field25,vec2(.385,-.17))+.49*meadow25.r);
  float row25=smoothstep(-.24,.24,mowing25);
  float variation25=clamp(.44+meadow25.r*.82+meadow25.g*.19+row25*.092,.46,1.31);
  diffuseColor.rgb*=variation25*mix(vec3(.64,.79,.80),vec3(1.25,1.04,.78),smoothstep(.21,.76,meadow25.r));
 `,'meadow25')
 shade14(asphalt,`
 vec2 st14=world14.xz;
 float micro33=texture2D(stone33,vec2(vMapUv.x,vMapUv.y*1.25)).r-.5;
 float strength33=1.-smoothstep(8.,65.,length(vViewPosition));
 diffuseColor.rgb*=1.+micro33*.57*strength33;
 vec3 chip14=tile14(st14*.365,vec2(0.,.5));
 float jag14=dot(chip14,vec3(.26,.65,.09));
 float grit14=tile14(mat2(.71,-.7,.7,.71)*st14*.85,vec2(0.,.5)).g;
 float seam14=abs(fract(vMapUv.x*2.+.5+.002*sin(vMapUv.y*1.6)+.0015*(grit14-.2))-.5);
 float track14=1.-smoothstep(.0,.0013+fwidth(seam14),seam14);
 float oil14=smoothstep(.35,.5,abs(vMapUv.x-.5));
 diffuseColor.rgb*=clamp(.42+2.55*jag14+1.50*grit14,.47,1.77)*vec3(.96,.975,1.)*(1.-.145*track14+.14*oil14);
 float near16=1.-smoothstep(16.,92.,length(vViewPosition));
 // Aggregates, rubber crumbs off line, and repaired longitudinal joints.
 float verge21=smoothstep(.285,.475,abs(vMapUv.x-.5));
 float grit21=clamp(2.4*grit14+1.4*jag14,0.,1.);
 float joints21=abs(fract(vMapUv.x*3.+.007*sin(vMapUv.y*1.6)+.012*grit21)-.5);
 float tar21=1.-smoothstep(.0008,.003+fwidth(joints21),joints21);
 float crumbs21=smoothstep(.62,.95,grit21)*verge21;
 diffuseColor.rgb*=1.-near16*(.28*tar21+.48*crumbs21)+.045*sin(world14.x*.41+world14.z*.077);
 float grain16=clamp(grit14*2.7+jag14*1.3,0.,1.);
 float fleck16=smoothstep(.72,.93,grain16)*smoothstep(.30,.46,abs(vMapUv.x-.5));
 float line16=abs(fract(vMapUv.y*.53+vMapUv.x*.044+.002*grain16)-.5);
 float fill16=1.-smoothstep(.00035,.0016+fwidth(line16),line16);
 float patch16=smoothstep(.046,.089,abs(vMapUv.x-.5))*(1.-smoothstep(.23,.29,abs(vMapUv.x-.5)));
 diffuseColor.rgb*=1.-near16*(.48*fleck16+.18*fill16+.055*patch16)+.025*sin(24.*vMapUv.x+vMapUv.y*.25);
 // Track aggregate, tyre pickup, rubber paths and weathered pavement.
 vec3 film25=texture2D(grain25,vec2(vMapUv.x*1.6,vMapUv.y*.48)).rgb;
 float weave25=vMapUv.x-run34.x-.0035*(film25.r-.5);
 float lines34=abs(abs(weave25)-.058);
 float rubber34=1.-smoothstep(.006,.039+fwidth(weave25),lines34);
 float rush34=texture2D(grain25,vec2(weave25*7.,vMapUv.y*.13)).g;
 float deposit34=clamp(.17+run34.y*.35+.28*(rush34-.5),.09,.61);
 float sweep34=1.-smoothstep(.044,.211,abs(weave25));
 diffuseColor.rgb*=1.-deposit34*(.42*sweep34+.66*rubber34);
 diffuseColor.rgb+=vec3(.014,.012,.009)*(1.-sweep34)*(.35+film25.g);
 float tire25=1.-smoothstep(.016,.052+fwidth(weave25),abs(abs(weave25)-.061));
 float flecks25=smoothstep(.83,.97,film25.b)*verge21*near16;
 diffuseColor.rgb*=clamp(.76+film25.r*.31+film25.g*.11+.08*oil14-.041*tire25-.49*flecks25,.35,1.29);

 vec3 chip27=texture2D(grain25,world14.xz*vec2(.31,.43)).rgb;
 float aggregate27=smoothstep(.63,.9,chip27.g);
 float ruts27=1.-smoothstep(.001,.006+fwidth(weave25),abs(abs(weave25)-.059+.005*(chip27.r-.5)));
 float wear27=near16*clamp(.12*(chip27.r-.5)+.2*aggregate27-.11*ruts27*film25.g,-.14,.24);
 float seal28=abs(fract(vMapUv.x*3.+.007*(film25.r-.5))-.5);
 float joint28=(1.-smoothstep(.0008,.003+fwidth(seal28),seal28))*near16;
 vec3 slabs30=texture2D(grain25,world14.xz*.031+vec2(.17,.61)).rgb;
 float dust30=smoothstep(.57,.98,chip27.b)*verge21*near16;
 float line30=abs(weave25+.013*(slabs30.r-.5));
 float grit30=smoothstep(.61,.92,film25.b+chip27.r*.16)*near16;
 float polish30=(1.-smoothstep(.08,.27,line30))*(.45+.55*slabs30.r);
 diffuseColor.rgb*=1.+wear27-.15*joint28*film25.g+.23*(slabs30.g-.5)+.22*grit30-.13*polish30;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.19,.168,.132),dust30*.23);
 diffuseColor.rgb+=vec3(.003,.003,.004)*polish30;
 diffuseColor.rgb*=1.+.14*(chip27.g-.5)*near16+.061*(film25.b-.5);
 diffuseColor.rgb+=vec3(.012,.014,.017)*aggregate27*near16*(1.-tire25);
 // Aggregate at three scales, rolled asphalt and sealed expansion joints.
 vec2 paving31=vec2(vMapUv.x*3.,vMapUv.y*.23);
 vec2 seam31=abs(fract(paving31+vec2(.004,.002)*(film25.r-.5)+.003*slabs30.r)-.5);
 float crack31=min(seam31.x,seam31.y*4.);
 float joint31=1.-smoothstep(.0008,.003+fwidth(crack31),crack31);
 float tar31=1.-smoothstep(.006,.011+fwidth(crack31),crack31);
 float layer31=smoothstep(.35,.76,slabs30.b+film25.g*.13);
 float edge31=smoothstep(.36,.51,abs(vMapUv.x-.5));
 diffuseColor.rgb*=1.+.135*(layer31-.5)+near16*(.19*(chip27.r-.5)-.11*joint31-.045*tar31);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.103,.087,.068),.18*edge31*layer31);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.25,.65,.10))),.26);
 diffuseColor.rgb+=vec3(.003,.004,.006)*(1.-near16);
 // Paver bands, repairs and braking deposits. Road-space coordinates follow the centreline.
 float range35=length(vViewPosition);
 float fade35=1.-smoothstep(24.,132.,range35);
 float band35=abs(fract(vMapUv.x*3.+.005*(slabs30.r-.5))-.5);
 float joint35=1.-smoothstep(.0008,.004+fwidth(band35),band35);
 float patch35=smoothstep(.52,.72,texture2D(grain25,vec2(vMapUv.x*.69,vMapUv.y*.075)).b);
 float grit35=texture2D(stone33,vec2(vMapUv.x*.37,vMapUv.y*.33)).r;
 float grain35=texture2D(grain25,vec2(weave25*13.,vMapUv.y*.073)).b;
 float strip35=(1.-smoothstep(.04,.18,abs(weave25)))*(.47+.53*run34.y);
 float line35=1.-smoothstep(.003,.011+fwidth(weave25),abs(abs(weave25+.003*(film25.r-.5))-.067));
 float pickup35=smoothstep(.71,.91,chip27.g+.09*(grit35-.5))*smoothstep(.215,.38,abs(weave25));
 diffuseColor.rgb*=mix(vec3(1.),vec3(.94,.955,.98),patch35);
 diffuseColor.rgb*=1.+fade35*(.32*(grit35-.5)-.23*joint35-.47*pickup35);
 diffuseColor.rgb*=1.+strip35*(.39*(grain35-.5)-.18*line35)*fade35;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.043,.047,.051),.16*strip35);
 `,'road')
 for(const m of [turf,sand,stripes,white,stone,rail12,runoff,stripPaint]){
  const lawn=m===turf&&!dry82,gravel=m===sand||m===turf&&dry82,metal=m===rail12
  const factor=lawn?'.41':gravel?'.65':metal?'1.35':'.82'
  const start=lawn?'vec2(.5,.5)':gravel?'vec2(.5,0.)':'vec2(0.)'
  shade14(m,`
   vec2 q14=(world14.xz+world14.y*vec2(.28,.99))*${factor};
   vec3 base14=tile14(q14,${start});
   vec3 second14=tile14(mat2(.77,-.64,.64,.77)*q14*2.39,${start});
   float fade14=1.-smoothstep(38.,150.,length(vViewPosition));
   float average14=dot(.72*base14+.28*second14,vec3(.26,.65,.09));
   ${lawn?`diffuseColor.rgb*=vec3(1.,.98,.83)*mix(1.,clamp(.18+5.0*average14,.32,1.84),fade14);`:gravel?`diffuseColor.rgb*=mix(1.,clamp(.14+3.45*average14,.34,1.82),fade14);`:`diffuseColor.rgb*=mix(1.,clamp(.18+1.19*average14,.29,1.08),fade14);`}
   ${m===stripes||m===stripPaint?`
    diffuseColor.rgb*=.87+.26*texture2D(stone33,q14*.09).r;
    float flake31=texture2D(grain25,q14*.21).r;
    float stripe31=smoothstep(.55,.93,flake31+.16*second14.g);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.092,.086,.084),stripe31*.44*fade14);
    float edge25=smoothstep(.70,.97,texture2D(grain25,q14*.78).b);
    diffuseColor.rgb*=1.-edge25*.46*fade14;
    float wear21=smoothstep(.24,.38,average14);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.155,.14),.32*wear21*fade14);
    float nick16=1.-smoothstep(.06,.18,average14);
    float gap16=abs(fract(vMapUv.y*4.)-.5);
    float joint16=1.-smoothstep(.002,.012+fwidth(gap16),gap16);
    diffuseColor.rgb*=1.-fade14*(joint16*.46+.22*nick16);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.145,.12),fade14*nick16*.29);
   `:metal?`
    float fold16=sin(world14.y*31.);
    diffuseColor.rgb*=1.+fade14*(.115*fold16+.21*pow(max(0.,fold16),6.));
   `:lawn?`
    vec3 tuft25=texture2D(grain25,world14.xz*.119).rgb;
    diffuseColor.rgb*=.71+.38*tuft25.r+.23*tuft25.g;
    float grass21=sin(world14.z*.205+sin(world14.x*.108)*.91)*cos(world14.x*.064);
    diffuseColor.rgb*=vec3(1.+.14*grass21,1.+.062*grass21,.94-.08*grass21);
    float trail31=sin(dot(world14.xz,vec2(.79,.33))+.08*tuft25.g);
    float hay31=smoothstep(.50,.83,tuft25.r+.11*second14.g);
    diffuseColor.rgb*=mix(vec3(.82,.94,.87),vec3(1.43,1.1,.71),hay31)*(.93+.11*smoothstep(-.26,.26,trail31));
    float cut16=sin(dot(world14.xz,vec2(.55,.28)));
    diffuseColor.rgb*=1.+.065*smoothstep(-.2,.2,cut16);
   `:''}
  `,'edge'+m.id)
 }
}
let baseMist35=-1,appliedMist35=-1
function quality14(){
 if(scene.fog.density!==appliedMist35)baseMist35=scene.fog.density
 const clear35=1.-Math.max(moisture91.value,night5.value,rsBlue.value)
 appliedMist35=baseMist35*(1.-.21*clear35)
 scene.fog.density=appliedMist35
 const hi=set("quality")>1&&zoomRS>.84
 const size=hi&&!isHandheld?2048:1024
 if(sun.shadow.mapSize.x!==size){
  sun.shadow.mapSize.set(size,size)
  if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}
 }
 sun.shadow.normalBias=.012;sun.shadow.bias=-.00007
}
contact5.material.opacity=.56
slick.roughness=.74
slick.color.setHex(0xd0d0ce)
groove.opacity=.74
rail12.roughness=.48
// Endplate hardware, actuator and support pylons. No lettering.
{
 const composite=mat(0x171b23,{roughness:.36,metalness:.43,envMap:reflections,envMapIntensity:.35})
 const fastener=mat(0x878686,{metalness:.77,roughness:.28,envMap:reflections})
 for(let s of [-1,1]){
  for(let j=0;j<4;j++)oval(wingR,fastener,s*.425,1.11-j*.048,2.095,.009,.009,.008)
  tube(wingR,composite,[s*.042,.52,1.87],[s*.036,.93,1.921],.018)
  for(let j=0;j<5;j++)box(wingR,composite,s*(.14+j*.053),.217,2.235,.008,.125,.198).rotation.x=.23
  box(wingR,composite,s*.429,.66,2.323,.017,.89,.033).rotation.x=.022
 }
 box(wingR,composite,0,1.066,2.092,.039,.172,.037)
 tube(wingR,fastener,[0,1.09,2.115],[0,1.165,2.102],.009)
 collectRigid(wingR,o=>o.material===composite||o.material===fastener)
}
crowd.map=asset(13);crowd.map.anisotropy=8
turf.roughness=.97;sand.roughness=.94
for(const m of trees){
 m.map.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy())
 const fn=m.onBeforeCompile
 m.onBeforeCompile=sh=>{
  fn(sh)
  sh.uniforms.treeKey35={value:sunAxis}
  sh.vertexShader='uniform vec3 treeKey35; varying vec3 shadeGrove;\n'+sh.vertexShader.replace('vec3 side=normalize',`
   float h14=fract(sin(dot(origin.xz,vec2(.714,1.87)))*133.315);
   shadeGrove=mix(vec3(.48,.58,.54),vec3(1.,.945,.84),smoothstep(.0,.85,uv.y))*
      mix(vec3(.73,.81,.91),vec3(1.09,1.07,.88),h14);
   vec3 facing35=normalize(cameraPosition-origin);
   vec3 sun35=normalize(treeKey35);
   float lift35=dot(normalize(vec3(facing35.z,0.,-facing35.x)),sun35);
   float edge35=smoothstep(.19,.51,abs(uv.x-.5));
   float sunward35=clamp(.47+lift35*(uv.x-.5)+.46*(uv.y-.64),0.,1.);
   shadeGrove*=mix(vec3(.43,.58,.66),vec3(1.21,1.15,.91),sunward35);
   shadeGrove+=vec3(.25,.26,.07)*edge35*max(0.,-dot(facing35,sun35))*uv.y;
   vec3 side=normalize`)
  sh.fragmentShader='varying vec3 shadeGrove;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.24,.68,.08))),.16)*shadeGrove;')
 }
}
// Dry-stacked tyre packs follow the outer edge of the gravel traps.
{
 const before=scene.children.length
 const shape=new T.LatheGeometry([[.194,.098],[.28,.105],[.317,.089],[.326,.054],[.326,-.053],[.317,-.089],[.27,-.11],[.194,-.095],[.194,.098]].map(v=>new T.Vector2(...v)),12)
 const stack15=new T.LatheGeometry([[.17,.476],[.286,.52],[.32,.479],[.32,-.53]].map(v=>new T.Vector2(...v)),12)
 const uvStack15=stack15.attributes.uv
 for(let i=0;i<uvStack15.count;i++)uvStack15.setY(i,[.833,.918,.989,.002][i%4])
 const pack=[0x26272b,0xb32c22,0xe3e0cf].map(col=>mat(col,{side:T.DoubleSide,roughness:.85}))
 for(const m of pack){
  m.map=tex(canvas(512,256,(g,w,h)=>{
   for(let i=0;i<5;i++){
    const a=i*h/5,b=a+h/5,f=g.createLinearGradient(0,a,0,b)
    for(const [t,col] of [[0,'#181818'],[.11,'#777777'],[.27,'#f8f8f8'],[.75,'#cdcdcd'],[1,'#111111']])f.addColorStop(t,col)
    g.fillStyle=f;g.fillRect(0,a,w,b-a+1)
    g.fillStyle='#24263255'
    for(let n=0;n<3;n++)g.fillRect(0,a+16+n*8,w,1.3)
    for(let x=0;x<w;x+=16){
     g.beginPath();g.moveTo(x,a+9);g.lineTo(x+7,a+17);g.moveTo(x+7,a+32);g.lineTo(x,a+41);g.strokeStyle='#0909066b';g.lineWidth=2;g.stroke()
    }
    for(let x of [44,300]){
     g.fillStyle='#080d11b0';g.fillRect(x,a,9,55);g.fillStyle='#fff5';g.fillRect(x,a,2,55)
    }
    for(let n=0;n<430;n++){g.fillStyle='#05080730';g.fillRect((n*197)%512,a+25+Math.sin(n*71)*21,1+n%9,1)}
   }
  }))
  m.map.repeat.y=1
 }
 for(const s of [-1,1]){
  let cursor=null
  for(let d=450;d<L-450;d+=.32){
   const x=profile(d,s)
   if(x-half(d,s)<6||!turns.some(t=>s*bend(t)<0&&abs(gap(t,d))<52))continue
   const pt=at(d,s*(x-.326))
   if(cursor&&cursor.distanceToSquared(pt)<.57*.57)continue
   cursor=pt
   const paint=pack[floor(d/8)%2?1:2]
   inst(stack15,paint,pt.clone().add(V(0,.51,0)),[1,1,1],d*.61)
  }
 }
 bake()
 for(let o of scene.children.slice(before)){
  o.castShadow=false;o.receiveShadow=true;o.computeBoundingSphere()
  let b=o.boundingSphere
  staticRS.push([o,b.center,(b.radius+205)**2])
 }
}

// Cell-streamed clumps of individual bent blades, aligned with the terrain near the verge.
if(!isHandheld&&!street82&&!dry82){
 let state=37379+circuit21
 const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 const vs=[],colors32=[]
 for(let i=0;i<22;i++){
  const u=(rand()-.5)*1.3,v=rand()-.5,a=rand()*6.28,dx=cos(a)*.024,dz=sin(a)*.024
  vs.push(u-dx,0,v-dz,u+dx,0,v+dz,u+rand()*.16,.07+rand()*.22,v+.078)
  const k=.44+rand()*.72
  colors32.push(.03*k,.06*k,.009,.054*k,.08*k,.012,.33*k,.46*k,.119*k)
 }
 const tufts=new T.BufferGeometry()
 tufts.setAttribute('position',new T.Float32BufferAttribute(vs,3));tufts.setAttribute('color',new T.Float32BufferAttribute(colors32,3))
 tufts.computeVertexNormals()
 const lawn32=flat(0xffffff,{vertexColors:true,side:T.DoubleSide})
 lawn32.name="grass32";lawn32.onBeforeCompile=sh=>{
  sh.uniforms.n32=night5;sh.uniforms.b32=rsBlue
  sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   transformed.y*=1.-smoothstep(42.,90.,length(cameraPosition-instanceMatrix[3].xyz));`)
  sh.fragmentShader='uniform float n32,b32;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`outgoingLight*=.79-.69*max(n32,b32);
  #include <opaque_fragment>`)
 }
 for(let s of [-1,1])for(let t=285;t<L-320;t+=1.02+rand()*1.23){
  const room=profile(t,s)-half(t,s)
  if(room<2.5||abs(bend(t))>.005||rand()<.16)continue
  const p=at(t,s*(half(t,s)+1.2+rand()*(room-1.94)),-.055)
  inst(tufts,lawn32,p,[.9+rand(),.5+rand()*.74,1.23],rand()*6.28)
 }
 bake()
}

// Procedural roadside structures. Fixed local seed, no use of the simulation RNG.
{
 let seq=8771+circuit21*59
 const rand=()=>((seq=(Math.imul(seq,1664525)+1013904223)>>>0)/4294967296)
 const hue=['#20c8b2','#eb623b','#60bfff','#ff365c','#ef9808','#4375eb','#c9a13a','#488484','#fb4556','#a282ff','#d83241','#05b779','#e32234','#315fb6','#049a99','#e57429','#089ac7'][circuit21]
 const color=mat(hue),iron=mat(0x42515d,{metalness:.42,roughness:.46}),grey=mat(0xb9c3c4),dark=mat(0x141923),lenses=flat(0xbef4ff)
 const sign=ad(place,hue),crest=ad('SEKTOR  17','#121a25')
 const compact=matchMedia('(pointer:coarse)').matches
 const pane=mat(0x263e50,{metalness:.46,roughness:.24,envMap:reflections,envMapIntensity:.85})
 const rim=new T.CylinderGeometry(.331,.331,.225,compact?10:20)
 // Fire barriers, workbenches, railings and glazing along the pit building.
 for(let j=0;j<30;j++){
  const d=-192+j*12
  for(const a of [-5.79,5.79]){
   block(d+a,22.94,1.64,.57,3.28,.145,iron)
   block(d+a,22.61,1.65,.105,3.15,.086,color)
  }
  block(d,22.27,3.78,1.07,.145,11.97,iron)
  block(d,21.74,3.73,.069,.084,11.93,lenses)
  block(d,22.81,.49,.59,.9,2.55,dark)
  for(let k=0;k<4;k++)block(d,22.5,.244+.183*k,.037,.041,2.45,grey)
  for(let k=0;k<3;k++)inst(rim,dark,at(d+4,22.59,.138+k*.236),[1,1,1])
  if(j%2===0)billboard(d,20.015,5.02,10.75,.885,j%4?sign:crest,-PI/2)
  if(j%3===0)for(let k=0;k<6;k++){
   block(d+k*1.85-4.62,19.94,6.81,.065,1.73,1.78,pane)
   block(d+k*1.85-5.53,19.91,6.81,.087,1.88,.059,grey)
  }
 }
 const geo=new T.IcosahedronGeometry(1,0),bark=mat(0x4e4235)
 const grove=[0x36592b,0x55722a,0x284935,0x7d913b].map(c=>mat(c))
 const pine=[0,5,7,10].includes(circuit21),urban=[3,9,16].includes(circuit21),arid=[6,15].includes(circuit21)
 const cone=new T.ConeGeometry(1,1,8)
 // Keep large features outside the runoff and away from adjacent bends.
 function room30(d,x){
  const pt=at(d,x)
  for(let j=0;j<L;j+=12)if(abs(gap(j,d))>26&&(route[j][0]-pt.x)**2+(route[j][1]-pt.z)**2<400)return false
  return true
 }
 // Branch meshes and perforated leaf clusters. One material per crown and one for the trunks.
 function timber33(needle,coarse){
  const pos=[],uv=[],indices=[],rgb=[]
  function vertex(x,y,z,u,v,t){pos.push(x,y,z);uv.push(u,v);rgb.push(.76*t,t,.68*t)}
  const layers=coarse?3:needle?10:6,N=coarse?5:needle?8:9
  for(let i=0;i<layers;i++)for(let j=0;j<N;j++){
   const h=i/layers,a=j*TAU/N+i*2.39+rand()*.22
   const y=.32+.63*h+rand()*.038,r=(needle?.284*(1-.83*h):.30*Math.sqrt(1-(h-.36)**2))*(.71+.38*rand())
   const base=pos.length/3,dx=cos(a),dz=sin(a)
   const steps=coarse?1:3
   for(let b=0;b<=steps;b++)for(let k of [-1,1]){
    const f=b/steps,rad=r*(.14+.92*f),w=(.28+.32*sin(PI*f))*(coarse?1.87:1)*r
    vertex(rad*dx+k*w*dz,y+(needle?-.092*f:.086*f)+.054*sin(f*PI)+k*.021,rad*dz-k*w*dx,(k+1)/2,f,.39+.42*h+.28*f)
    if(b&&k===1){const q=base+2*b;indices.push(q-2,q,q-1,q,q+1,q-1)}
   }
   if(!coarse){
    const l=pos.length/3
    for(let k of [-1,1])for(let f of [0,1])vertex(dx*r*(.61+.37*k),y-.107+.14*f+.044*k,dz*r*(.61+.37*k),(k+1)/2,f,.44+.45*f+.18*h)
    indices.push(l,l+1,l+2,l+1,l+3,l+2)
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.setIndex(indices);geo.computeVertexNormals()
  return geo
 }
 const leafMap33=tex(canvas(256,256,g=>{
  g.strokeStyle='#6b583c';g.lineWidth=7;g.beginPath();g.moveTo(128,256);g.lineTo(129,18);g.stroke()
  for(let i=0;i<47;i++){
   const k=i%2?1:-1,y=249-i*4.9,d=k*(18+rand()*39+55*y/250)
   g.strokeStyle='#31401e';g.lineWidth=3;g.beginPath();g.moveTo(128,y);g.lineTo(128+d,y-24);g.stroke()
   for(let j=0;j<37;j++){
    const u=rand(),c=rand()*.55+.41
    g.fillStyle='rgb('+floor((pine?79:122)*c)+','+floor((pine?128:157)*c)+','+floor(69*c)+')'
    g.beginPath();g.ellipse(128+u*d,y-24*u+rand()*26-15,pine?2.8:6.5,pine?14:9,k*rand(),0,TAU);g.fill()
   }
  }
 }),false)
 const foliage33=mat(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:.88,map:leafMap33,alphaTest:.39})
 const far33=timber33(pine,true),near33=compact?far33:timber33(pine,false)
 far33.name='far33';if(!compact)near33.name='near33'
 const trunk33=new T.CylinderGeometry(.004,.023,1,7)
 for(let s of [-1,1])for(let t=319;t<L-380;t+=5+rand()*9){
  if(urban||arid||rand()<.22)continue
  const edge=profile(t,s),x=s*(edge+5+rand()*9)
  if(!Number.isFinite(edge)||edge>43||!room30(t,x))continue
  const h=5+rand()*11,spin=rand()*TAU
  inst(trunk33,bark,at(t,x,h*.35-1),[h,h*1.1,h])
  for(let j=0;j<(compact?1:2);j++)inst(j?near33:far33,foliage33,at(t,x,-1),[h,h,h],spin)
  if(!compact)for(let k=0;k<4;k++){
   const a=spin+k*1.65
   inst(trunk33,bark,at(t,x,h*(.33+.053*k)-1).add(V(cos(a)*h*.079,0,sin(a)*h*.079)),[h*.34,h*.219,h*.34],-a,0,-.83)
  }
 }
 for(let d=370;d<L-425;d+=compact?53:34){
  const s=rand()<.52?-1:1,edge=profile(d,s)
  if(!Number.isFinite(edge)||edge<half(d,s)+.4||edge>48)continue
  const x=s*(edge+7+rand()*12)
  if(!room30(d,x))continue
  if(urban||circuit21===11&&rand()<.34){
   const H=6+rand()*13
   block(d,x,H*.5-1,6,H+1,9,grey)
   block(d,x,H-.2,6.44,.37,9.24,iron)
   for(let h=3;h<H-1;h+=2.9){
    block(d,x-s*3.02,h,.12,1.61,8.51,pane)
    block(d,x-s*3.22,h-.87,.54,.11,8.95,iron)
   }
  }else if(!arid||rand()<.27){
   const h=4+rand()*8,m=grove[floor(rand()*grove.length)]
   inst(cube,bark,at(d,x,h*.33-1),[.28,h*.7+2,.28])
   if(pine){
    for(let n=0;n<3;n++)inst(cone,m,at(d,x,h*(.45+.19*n)),[h*(.25-.045*n),h*.51,h*(.246-.04*n)],rand()*PI)
   }else{
    for(let n=0;n<5;n++)inst(geo,m,at(d+cos(n*1.26)*1.48,x+sin(n*1.26)*1.2,h*(.65+rand()*.28)),[1.9+rand(),1.53+rand(),1.94+rand()],rand()*PI)
   }
  }
  if(d%3===1){
   const bx=s*(edge+1.23)
   block(d,bx,1.64,1.7,3.68,2.42,iron)
   block(d,bx,2.92,1.85,.89,2.65,pane)
   block(d,bx,3.48,2.24,.19,3.01,color)
   block(d,bx,4.32,.035,1.86,.035,grey)
  }
 }
 // Continuous printed safety panels, fitted to the tangent of each barrier.
 const livery32=['#ec253a','#092136',hue].map((col,i)=>flat(0xffffff,{map:tex(canvas(512,128,(g,w,h)=>{
  g.fillStyle=col;g.fillRect(0,0,w,h)
  g.fillStyle='rgba(0,0,0,.22)';g.fillRect(0,106,w,22)
  g.fillStyle=i===2?'#081522':'white'
  g.font='italic 900 71px Arial';g.textAlign='center'
  g.fillText(i===1?'GENESIS':'SEKTOR 17',256,86,400)
  for(let k=0;k<3;k++){
   g.beginPath();g.moveTo(k*12+16,27);g.lineTo(k*12+25,27);g.lineTo(k*12+5,88);g.lineTo(k*12-4,88);g.fill()
  }
 }),false),side:T.DoubleSide}))
 for(let s of [-1,1])for(let i=0;i<L-4;i+=4){
  const ds=abs(pitD(i))
  if(ds<230&&s>0||ds>=212&&ds<452||ds>452&&floor(i/88)%4!==0)continue
  if(ds>452&&profile(i,s)-half(i,s)>5&&abs(bend(i))<.003)continue
  const p=at(i,s*(profile(i,s)-.36)),q=at(i+4,s*(profile(i+4,s)-.36)),v=q.clone().sub(p)
  const len=v.length(),mid=p.clone().lerp(q,.5)
  if(len>5.5)continue
  inst(unit,livery32[floor(i/40)%3],mid.add(V(0,.52,0)),[len,.84,1],atan2(-v.x,-v.z)-s*PI/2,0,-s*atan2(v.y,len))
 }
 // Service crossings. Both piers stay beyond the local barrier.
 const event34=['#f8bc23','#123656','#d61c38'].map((bg,i)=>{
  const map=tex(canvas(2048,192,(g,w,h)=>{
   g.fillStyle=bg;g.fillRect(0,0,w,h)
   g.fillStyle=i?'#fff':'#201c2b'
   g.textAlign='center';g.font='italic 900 126px Arial,sans-serif'
   for(let j=0;j<3;j++){
    const x=342+j*682
    g.fillText(j===1?place.toUpperCase():'SEKTOR 17',x,143,565)
    for(let k=0;k<3;k++){
     g.beginPath();g.moveTo(x-344+k*15,34);g.lineTo(x-333+k*15,34);g.lineTo(x-366+k*15,154);g.lineTo(x-377+k*15,154);g.fill()
    }
   }
  }),false)
  map.anisotropy=8;return flat(0xffffff,{map,side:T.DoubleSide})
 })
 for(const [j,base] of [151,663,L*.354,L*.713].entries()){
  if(base>L-250)continue
  let d=base
  if(j>0)for(let k=-38;k<=50;k+=4)if(abs(bend(base+k))<abs(bend(d)))d=base+k
  const l=-profile(d,-1)-.97,r=j===0?25:profile(d,1)+.97,c=(l+r)/2,w=r-l+1
  if(w>66||w<12)continue
  for(const x of [l,r]){
   block(d,x,1.14,1.54,2.4,3.54,dark)
   for(let a of [-1,1]){
    block(d+a*1.14,x,4.35,.41,8.7,.45,iron)
    block(d+a*1.14,x,3.16,.45,.37,.49,color)
   }
   for(let i=0;i<4;i++)inst(cube,grey,at(d,x,2.71+i*1.29),[.21,.17,2.63],path(d).ang,(i%2?1:-1)*.52)
  }
  block(d,c,7.99,w,2.12,2.59,dark)
  block(d,c,6.83,w+.24,.21,2.88,iron)
  block(d,c,9.12,w+.27,.15,2.86,grey)
  billboard(d-1.42,c,7.99,w,2.13,event34[(j+circuit21)%3])
  for(let i=-1;i<=1;i++)block(d,c+i*w*.29,6.69,2.5,.09,.33,lenses)
  if(!compact){
   for(let i=0;i<=w;i+=2)block(d,l+i,9.66,.069,1.11,.075,grey)
   for(let a of [9.56,10.18])block(d,c,a,w,.061,.061,grey)
   for(let i=0;i<w;i+=1.56)block(d,l+i,6.68,.125,.23,2.76,iron)
  }
 }

 // Sector posts, maintenance bays and lighting gantries.
 const enamel=mat(0xe4e8e4,{roughness:.36,metalness:.28}),orange=mat(0xf96512)
 const lamps=flat(0xfff0cc)
 for(let i=0;i<turns.length;i++){
  const t=turns[i],s=bend(t)>0?-1:1
  if(abs(pitD(t))<330||abs(gap(t,turns[(i+1)%turns.length]))<62)continue
  const p=t-16,x=s*(profile(p,s)+1.62)
  block(p,x,1.14,1.94,2.38,3.54,dark)
  block(p,x,2.65,1.99,.92,3.52,pane)
  block(p,x,3.19,2.56,.19,4.1,enamel)
  block(p,x-s*1.04,1.97,.1,.21,3.64,orange)
  for(const z of [-1.6,0,1.6])block(p+z,x-s*1.03,2.61,.086,1.15,.095,grey)
  for(let n=0;n<3;n++)block(p+n*.55-1,x-s*1.12,.73,.28,1.35,.49,n===1?enamel:orange)
  if(compact)continue
  for(const off of [-2.4,2.4]){
   block(p+off,x,4.3,.105,8.6,.105,iron)
   block(p+off,x,8.7,.35,.92,1.96,dark)
   for(let j=0;j<4;j++)block(p+off-.72+j*.48,x-s*.19,8.7,.065,.75,.39,lamps)
  }
 }
 // Folded roof trusses, stepped timing tower and cantilevered observation rooms.
 const crystal33=mat(0x47667d,{roughness:.16,metalness:.61,envMap:reflections,envMapIntensity:1.28})
 const ice33=flat(0xf4fbff),black33=mat(0x141d2a,{roughness:.41})
 for(let i=0;i<15;i++){
  const t=-167+i*20
  block(t,23.1,10.96,9.1,.19,19.94,black33,0,.112)
  block(t,18.64,11.45,.29,.43,19.98,enamel)
  block(t,18.48,11.36,.1,.132,19.97,color)
  block(t,20.19,10.81,1.34,.08,18.09,ice33)
  for(const off of [-9,-3,3,9]){
   block(t+off,21.28,10.48,.21,5.25,.126,iron,0,-1.23)
   block(t+off,20,10.86,.125,2.52,.092,grey,0,-1.1)
  }
  for(const x of [18.8,21.5,23.9])block(t,x,11.7,.048,.045,20,grey)
  for(let n=0;n<6;n++)block(t-9+n*3.4,18.81,11.39,.06,.93,.061,grey)
 }
 for(const s of [-1,1]){
  const t=s*125
  const h=s>0?6:4
  for(let i=0;i<h;i++){
   const x=27.8-i*.33
   block(t,x,11.56+i*2.86,7.23,2.71,13.4,crystal33)
   block(t,x-.5,13+i*2.86,8.52,.32,14.4,enamel)
   block(t,x-4.81,13+i*2.86,.09,.19,14.35,i===h-1?color:black33)
   for(let j=-3;j<=3;j++)block(t+j*2,x-3.68,11.62+i*2.86,.13,2.74,.117,grey)
  }
  for(let k=-1;k<=1;k++){
   block(t+k*3,26,13.7+h*2.86,.065,5.9,.065,iron)
   block(t+k*3,26,16.71+h*2.86,.145,.2,.145,ice33)
  }
 }
 // Roofline and upper concourse. Shadow gaps between glazed modules.
 for(let i=0;i<22;i++){
  const p=-181+i*15
  block(p,24.38,8.86,3.32,2.78,14.93,pane)
  block(p,24.06,10.43,5.86,.34,15.1,enamel)
  block(p,21.14,10.45,.17,.27,14.9,color)
  block(p,21.77,7.53,2.62,.24,15,iron)
  block(p,21.18,8.39,.068,.071,15,grey)
  for(const a of [-6,-3,0,3,6]){
   block(p+a,22.64,8.87,.17,2.68,.125,iron)
   block(p+a,21.18,7.99,.055,.82,.055,grey)
  }
  block(p-6,21.91,8.83,.17,2.94,.18,enamel,0,.39)
 }
 // Contact shadows and steel stair rails at the safety wall.
 for(let p=-185;p<150;p+=8){
  block(p,-16.31,11.38,.19,2.42,.19,iron)
  block(p,-16.31,12.69,.55,.31,7.99,grey)
  block(p,-16.07,12.55,.18,.1,7.68,lamps)
 }

 // Fabric folds and structural supports at the main straight.
 const flagGeo=new T.PlaneGeometry(1,1,16,5)
 const coords=flagGeo.attributes.position
 for(let j=0;j<coords.count;j++){const u=coords.getX(j)+.5;coords.setZ(j,.14*u*sin(u*9+coords.getY(j)*1.5));coords.setY(j,coords.getY(j)-u*.135)}
 flagGeo.computeVertexNormals()
 const silk=flat(0xffffff,{map:tex(canvas(256,128,g=>{g.fillStyle=hue;g.fillRect(0,0,256,128);g.fillStyle='#fff';g.font='italic 900 106px Arial,sans-serif';g.fillText('17',57,99)})),side:T.DoubleSide})
 for(let d=-194;d<150;d+=19){
  block(d,-16.55,14.68,.076,4,.076,grey)
  inst(flagGeo,silk,at(d+.86,-16.55,16.05),[1.94,1.12,1],path(d).ang+1.22)
 }
 bake()
 // Paired tapering braking traces. A single batch stays off the physics mesh.
 const pos=[],uv=[],index=[]
 for(let i=0;i<turns.length;i++){
  const t=turns[i]
  if(abs(bend(t))<.004||i>0&&abs(gap(t,turns[i-1]))<82)continue
  for(let n=0;n<(compact?1:3);n++){
   const base=t-28-rand()*29,span=22+rand()*44,offset=(rand()-.5)*1.36
   for(let side of [-1,1]){
    for(let j=0;j<=36;j++){
     const v=j/36,d=base-span*(1-v),x=clamp(racingLine(d)+offset+side*.83+.082*sin(v*4),-half(d,-1)+.35,half(d,1)-.35)
     for(let k of [-1,1]){const pt=at(d,x+.147*k,.017+n*.0006);pos.push(pt.x,pt.y,pt.z);uv.push((k+1)/2,v)}
     const a=pos.length/3-2;if(j)index.push(a-2,a-1,a,a,a-1,a+1)
    }
   }
  }
 }
 const strip=new T.BufferGeometry();strip.setAttribute('position',new T.Float32BufferAttribute(pos,3));strip.setAttribute('uv',new T.Float32BufferAttribute(uv,2));strip.setIndex(index)
 const ink=tex(canvas(128,512,(g,w,h)=>{
  for(let i=0;i<w;i++){
   const grad=g.createLinearGradient(0,0,0,h),a=sin(PI*i/w)**.7*(.17+rand()*.26)
   for(const [t,k] of [[0,0],[.26,.36],[.48,1],[.81,.67],[1,0]])grad.addColorStop(t,'rgba(14,12,16,'+k*a+')')
   g.fillStyle=grad;g.fillRect(i,0,1,h)
  }
 }))
 if(index.length)mesh(scene,strip,flat(0xffffff,{map:ink,side:T.DoubleSide,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}))
}
