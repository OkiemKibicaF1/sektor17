
for(const m of shell.children)if(m.material===paint)m.material=pearl
// Clearance and alignment are rendered independently from the tyre's spin.
const sprung=group(shell)
for(const obj of [...shell.children])if(!wheels.includes(obj)&&obj!==sprung&&obj.material!==softShadow)sprung.add(obj)
function chassisMotion(c){
 const z=demo?basic:tune
 sprung.rotation.set((c.pitch||0)+((z[11]-4)-(z[12]-5))*.00056,0,c.roll||0)
 sprung.position.y=(z[11]+z[12]-9)*.001+(c.bump||0)*.021
 rotors.emissiveIntensity=min(.81,max(0,(c.discTemp-380)/455))
 wheels.forEach((wheel,j)=>{
  let f=wheel.position.z<0,s=Math.sign(wheel.position.x)
  wheel.rotation.order='YXZ'
  wheel.rotation.y=(f?-Math.atan2(Math.sin(c.steerRad||0),Math.cos(c.steerRad||0)-s*.247*Math.sin(c.steerRad||0)):0)-(f?.02+.025*z[15]:-.06-.03*z[16])*s*PI/180
  wheel.rotation.z=s*(f?2+.15*z[13]:.65+.15*z[14])*PI/180
  wheel.position.y=.36+.033*(c.bump||0)*(s===Math.sign(c.x)?1:0)-clamp((c.loads[(f?0:2)+(s>0?1:0)]-1)*.008,-.006,.009)
 })
}
const wingF=group(sprung),wingR=group(sprung)
for(const obj of [...sprung.children])if(obj.isMesh){
 obj.updateMatrix();if(!obj.geometry.boundingBox)obj.geometry.computeBoundingBox()
 const b=obj.geometry.boundingBox.clone().applyMatrix4(obj.matrix)
 if(b.max.z< -2.22&&(b.min.x<-.27||b.max.x>.27))wingF.add(obj)
 else if(b.min.z>1.75&&b.min.y>.49)wingR.add(obj)
}
// new body
const roadTexture=asset(7)
roadTexture.wrapS=roadTexture.wrapT=T.RepeatWrapping
roadTexture.anisotropy=12;asphalt.map=roadTexture;asphalt.roughness=.69
asphalt.bumpScale=.003
asphalt.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
  vec4 a1=texture2D(map,vMapUv);
  vec4 a2=texture2D(map,vMapUv*vec2(4.1,4.91));
  float lateral=vMapUv.x;
  float sheen=smoothstep(.35,.52,abs(lateral-.5));
  float y81=vMapUv.y;
  float edge81=smoothstep(.46,.51,abs(lateral-.5));
  float aggregate81=texture2D(map,vMapUv*vec2(12.,.67)).r;
  float grain81=texture2D(map,vMapUv*vec2(38.,32.)).r;
  float seams81=abs(fract(lateral*3.+.01*sin(y81*2.7))-.5);
  float join81=1.-smoothstep(.0,.004+fwidth(seams81),seams81);
  float worn81=exp(-19.*pow(abs(lateral-.5+.13*sin(y81*.61)),2.));
  diffuseColor.rgb*=mix(a1.rgb,a2.rgb,.29)*(.84+.23*sheen+.045*sin(y81*1.72+sin(lateral*13.2))
    +aggregate81*.68+grain81*.43-.19*edge81-.13*join81-.12*worn81);
 `)
}
const flecks=flat(0x282630,{map:tex(canvas(512,1024,(ctx,w,h)=>{
 for(let j=0;j<510;j++){
  const x=rnd()**1.8*w,y=rnd()*h
  ctx.fillStyle='rgba(20,19,18,'+(.34+rnd()*.62)+')';ctx.beginPath()
  ctx.ellipse(x,y,1+rnd()*3,1+rnd()*2,rnd()*PI,0,TAU);ctx.fill()
 }
})),transparent:true,opacity:.81,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})
const locks=flat(0x171421,{map:tex(canvas(128,512,(ctx,w,h)=>{
 for(let j=0;j<115;j++){
  let f=ctx.createLinearGradient(0,0,0,h);f.addColorStop(0,'#0000');f.addColorStop(.24,'rgba(0,0,0,'+(.02+rnd()*.35)+')');f.addColorStop(.71,'#0003');f.addColorStop(1,'#0000')
  ctx.fillStyle=f;ctx.fillRect(6+j,0,1.2,h)
 }
})),transparent:true,depthWrite:false})
for(let d of turns){
 let side=-Math.sign(bend(d))
 ribbon(d-51,128,t=>side*(half(t,side)-.34),t=>side*(half(t,side)-1.9),.012,flecks,8)
 if(abs(bend(d))<.007)continue
 for(let j of [-1,1]){
 let a=d-104+rnd()*22
 const q=t=>side*(3.74-.018*(t-a))+j*.84
 ribbon(a,38,q,t=>q(t)+.32,.014,locks,38)
 }
}
const meshSteel=mat(0xc3c7c9,{roughness:.34,metalness:.35})
const redPost=mat(0xff4631)
for(let sign of [-1,1]){
 for(let d=255;d<L-255;d+=8){
  if(abs(bend(d))>.012||profile(d,sign)-half(d,sign)<4.4)continue
  const x=sign*(profile(d,sign)+.36)
  if(d%32===31){
   block(d,x,1.06,.086,1.91,.083,meshSteel)
   block(d,x,1.84,.12,.23,.14,redPost)
  }
  if(abs(bend(d))<.0085&&d%16===15){
   const t=sign*(half(d,sign)+2.9)
   for(let j=0;j<8;j++){
    const u=d+rnd()*7
    if(abs(t)+.55>=profile(u,sign))continue
    inst(poleGeo,turf,at(u,t+sign*rnd()*.44,.018),[.019,.08+.14*rnd(),.019],0,.44*rnd(),rnd()-.5)
   }
  }
 }
}
bake()
// Fixed sun directions for consistent sky, rim lighting and cast shadows.
const nativeSun=sunAxis.clone(),skyUniform={value:0}
sky.material.onBeforeCompile=shader=>{
 shader.uniforms.uHour=skyUniform
 shader.fragmentShader='uniform float uHour;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
 #include <map_fragment>
 vec3 horizon = vec3(1.,.51,.19);
 float weight = exp(-abs(vMapUv.y-.37)*6.);
 vec3 skyLuma = vec3(dot(diffuseColor.rgb,vec3(.23,.66,.11)));
 vec3 warm = mix(diffuseColor.rgb*vec3(.39,.55,.81),skyLuma*horizon*1.72+vec3(.14,.036,.009),weight);
 diffuseColor.rgb=mix(diffuseColor.rgb,warm,uHour);
 `)
}
function lightTime(v){
 const evening=v===1,hemi=scene.children.find(o=>o.isHemisphereLight)
 skyUniform.value=evening?1:0
 sunAxis.copy(evening?V(-32,32,-116):nativeSun)
 sun.color.setHex(evening?0xffab68:[0xfff0d7,0xffbc83,0xffe6ce][raceID%3])
 sun.intensity=evening?3.11:[2.09,2.89,2.25][raceID%3]
 hemi.intensity=evening?.94:[1.31,1.06,1.15][raceID%3]
 hemi.color.setHex(evening?0x9eb7fa:0xe0eeff)
 sky.material.color.setHex(evening?0xfff4e3:baseSky)
 scene.fog.color.setHex(evening?0xf9b088:[0xb6cbd6,0xf2bc93,0xaac0d2][raceID%3])
 scene.fog.density=evening?.0021:[.00146,.00173,.00197][raceID%3]
 glow.position.copy(sunAxis).normalize().multiplyScalar(1180)
 glow.material.opacity=evening?1:.82
 fillLight.intensity=evening?.34:.49
 for(const m of trees)m.color.setHex(evening?0xc28b6e:[0xebf4ea,0xffcf95,0xb2d4d8][raceID%3])
 rsHour(v,hemi)
 if(climate23&&v===0){
  const [,land,leaf,road,fog,direct,fill,axis,density,intensity]=climate23
  sunAxis.set(...axis);sun.color.setHex(direct);sun.intensity=intensity
  hemi.color.setHex(fill);hemi.intensity=circuit21===13?1.86:1.34
  sky.material.color.setHex(0xffffff)
  glow.position.copy(sunAxis).normalize().multiplyScalar(1180);glow.material.opacity=circuit21===13?.09:.46
  scene.fog.color.setHex(fog);scene.fog.density=density
  for(const tree of trees)tree.color.setHex(leaf)
  turf.color.setHex([0x95f6bd,0xffeeae,0xc9e7ce,0x7affbc,0xffc780,0xdce9e8][circuit21-11])
 }
 if(!night5.value&&!rsBlue.value){
  hemi.groundColor.setHex(0x887469)
  hemi.intensity*=.84
  sun.intensity*=1.18
  fillLight.intensity*=.74
  scene.fog.density*=.81
 }

}
