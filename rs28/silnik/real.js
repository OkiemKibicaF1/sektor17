// One shared material atlas, with mirrored tile edges and world-space scale.
const detail14=asset(12)
detail14.anisotropy=Math.min(12,renderer.capabilities.getMaxAnisotropy())
function shade14(m,code,tag){
 const prev=m.onBeforeCompile,key=m.customProgramCacheKey()
 m.customProgramCacheKey=()=>key+'-surface-'+tag
 m.onBeforeCompile=function(sh){
  prev.call(this,sh)
  sh.uniforms.grain25={value:noise25};sh.uniforms.detail14={value:detail14}
  sh.vertexShader='varying vec3 world14;\n'+sh.vertexShader.replace('#include <project_vertex>',`
   vec4 p14=vec4(transformed,1.);
   #ifdef USE_INSTANCING
   p14=instanceMatrix*p14;
   #endif
   world14=(modelMatrix*p14).xyz;
   #include <project_vertex>`)
  sh.fragmentShader=`varying vec3 world14;
  uniform sampler2D detail14,grain25;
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
 float weave25=vMapUv.x-.5-.046*sin(vMapUv.y*.51)-.012*(film25.r-.5);
 float tire25=1.-smoothstep(.016,.052+fwidth(weave25),abs(abs(weave25)-.061));
 float flecks25=smoothstep(.83,.97,film25.b)*verge21*near16;
 diffuseColor.rgb*=clamp(.76+film25.r*.31+film25.g*.11+.08*oil14-.13*tire25-.49*flecks25,.35,1.29);

 vec3 chip27=texture2D(grain25,world14.xz*vec2(.31,.43)).rgb;
 float aggregate27=smoothstep(.63,.9,chip27.g);
 float ruts27=1.-smoothstep(.001,.006+fwidth(weave25),abs(abs(weave25)-.059+.005*(chip27.r-.5)));
 float wear27=near16*clamp(.12*(chip27.r-.5)+.2*aggregate27-.11*ruts27*film25.g,-.14,.24);
 float seal28=abs(fract(vMapUv.x*3.+.007*(film25.r-.5))-.5);
 float joint28=(1.-smoothstep(.0008,.003+fwidth(seal28),seal28))*near16;
 diffuseColor.rgb*=1.+wear27-.15*joint28*film25.g;
 diffuseColor.rgb*=1.+.14*(chip27.g-.5)*near16+.061*(film25.b-.5);
 diffuseColor.rgb+=vec3(.012,.014,.017)*aggregate27*near16*(1.-tire25);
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
    float cut16=sin(dot(world14.xz,vec2(.55,.28)));
    diffuseColor.rgb*=1.+.065*smoothstep(-.2,.2,cut16);
   `:''}
  `,'edge'+m.id)
 }
}
function quality14(){
 const hi=set("quality")>1&&zoomRS>.84
 const size=hi?1536:1024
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
 const fn=m.onBeforeCompile
 m.onBeforeCompile=sh=>{
  fn(sh)
  sh.vertexShader='varying vec3 shadeGrove;\n'+sh.vertexShader.replace('vec3 side=normalize',`
   float h14=fract(sin(dot(origin.xz,vec2(.714,1.87)))*133.315);
   shadeGrove=mix(vec3(.48,.58,.54),vec3(1.,.945,.84),smoothstep(.0,.85,uv.y))*
      mix(vec3(.73,.81,.91),vec3(1.09,1.07,.88),h14);
   vec3 side=normalize`)
  sh.fragmentShader='varying vec3 shadeGrove;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb*=shadeGrove;')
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
