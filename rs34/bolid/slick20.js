// Circumferential abrasion, marbles on the shoulders and speed-dependent filtering.
const rubber20=(()=>{
 const map=tex(canvas(1024,512,(g,w,h)=>{
  let state=691
  const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
  const grad=g.createLinearGradient(0,0,0,h)
  for(const [t,col] of [[0,'#18191d'],[.21,'#14151a'],[.31,'#28292c'],[.4,'#353638'],[.5,'#292a2c'],[.6,'#343536'],[.69,'#29292b'],[.79,'#15161b'],[1,'#18191d']])grad.addColorStop(t,col)
  g.fillStyle=grad;g.fillRect(0,0,w,h)
  for(let i=0;i<35000;i++){
   let x=rand()*w,y=rand()*h,b=rand()**3*95+1
   g.fillStyle=rand()<.52?'#05050737':'#a3a39d14'
   g.fillRect(x,y,b,.3+rand()*1.7)
  }
  for(let i=0;i<6900;i++){
   let x=rand()*w,y=(rand()<.5?1:-1)*rand()**.48*121+256,b=rand()**3*23+1
   g.fillStyle='#09090cd4';g.fillRect(x,y,b,1+rand()*3)
   g.fillStyle='#bdb7ad85';g.fillRect(x,y,b*.8,.92)
  }
  for(let y of [59,78,101,110,402,411,434,453]){
   g.fillStyle='#595959';g.fillRect(0,y,1024,1)
   g.fillStyle='#030406';g.fillRect(0,y+1,1024,2)
  }
 }))
 map.anisotropy=4
 slick.map=map;slick.bumpMap=map;slick.bumpScale=.0018;slick.color.setHex(0xf1f0ee)
 const blur={value:0},scrub20={value:0}
 slick.envMap=reflections;slick.envMapIntensity=.31;
 const old=slick.onBeforeCompile
 slick.onBeforeCompile=function(sh){
  old.call(this,sh);
  sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`
   float flank31=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
   vec3 rt31=reflect(-normalize(vViewPosition),normal);
   float lobe31=pow(max(0.,dot(rt31,normalize(vec3(-.44,.69,.57)))),14.);
   outgoingLight+=vec3(.051,.059,.074)*pow(flank31,3.)+vec3(.073,.077,.081)*lobe31*(1.-.56*scrub20);
   #include <opaque_fragment>`);
  sh.uniforms.roll20=blur;sh.uniforms.scrub20=scrub20
  sh.fragmentShader='uniform float roll20, scrub20;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   vec4 sample20=texture2D(map,vMapUv);
   vec2 shift20=vec2(roll20*.014,0.);
   sample20=mix(sample20,.5*sample20+.25*(texture2D(map,vMapUv+shift20)+texture2D(map,vMapUv-shift20)),roll20);
   float edge20=smoothstep(.04,.18,abs(vMapUv.y-.5));
   sample20.rgb*=mix(vec3(1.),vec3(1.34,1.26,1.19),scrub20*(.34+.66*edge20));
   float shoulder25=abs(vMapUv.y-.5);
   float polish25=smoothstep(.073,.155,shoulder25)*(1.-smoothstep(.156,.20,shoulder25));
   sample20.rgb*=.81+.41*polish25;

   float scars28=sin(vMapUv.y*512.+sample20.g*36.)*.036;
   float track28=1.-smoothstep(.13,.21,shoulder25);
   sample20.rgb*=1.+track28*(scars28*(1.-roll20)+.11*scrub20);
   float band33=exp(-134.*abs(shoulder25-.145));
   float grain33=sin(880.*vMapUv.y+18.*sample20.g);
   sample20.rgb*=1.-.23*band33+.062*grain33*track28*(1.-roll20);
   float belt31=1.-smoothstep(.116,.239,shoulder25);
   float buff31=exp(-92.*abs(shoulder25-.114));
   sample20.rgb*=.79+.21*belt31+.22*buff31;
   diffuseColor*=sample20;`)
 }
 return c=>{scrub20.value=clamp(1-(c.wear[0]+c.wear[1]+c.wear[2]+c.wear[3])/400,0,1);blur.value=clamp((c.v-3)/26,0,1);slick.roughness=set('weather9')?.39:.63}
})()
