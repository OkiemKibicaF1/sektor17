// RS9.1   |   G9 studio. Geometry is shared with the driving view.
const studio91=new T.Scene(),lens91=new T.PerspectiveCamera(30,1,.05,110)
studio91.background=new T.Color(0x0d1523)
const studioLight91=new T.HemisphereLight(0xe0f3ff,0x526372,1.23)
studio91.add(studioLight91)
const ice91=flat(0xd6faff),teal91=flat(0x46fddd),char91=mat(0x0b121d),wall91=mat(0x213143),rail91=mat(0x415365,{metalness:.4})
const label91=(words,color='#edffff',bg='#0d1421')=>flat(0xffffff,{map:tex(canvas(1536,256,(c,w,h)=>{
 c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle=color;c.textAlign='center';c.font='italic 1000 178px Arial';c.fillText(words,w/2,195,w-52)
}),false),side:T.DoubleSide})
const main91=label91('SEKTOR17','#affff2'),letter91=label91('R S   /   1 6')
for(const [x,y,z,col,p] of [[-4,5,-4,0xffeee0,2.38],[5,4,2,0xa7eaff,2.44],[-1,2.5,6,0xc3ebff,1.51]]){
 const l=new T.DirectionalLight(col,p);l.position.set(x,y,z);studio91.add(l)
}
const workshop16=asset(17),wall16=flat(0xffffff,{map:workshop16,side:T.DoubleSide})
for(let s of [-1,1]){
 const arch=group(studio91);arch.rotation.y=s===1?0:PI
 const back=mesh(arch,unit,wall16,0,2.52,-7.42);back.scale.set(15,5.08,1)
 const side=mesh(arch,unit,wall16,7.44,2.52,0);side.rotation.y=-PI/2;side.scale.set(15,5.08,1)
 box(arch,char91,7.4,2.5,-7.4,.28,5,.28)
 box(arch,ice91,7.24,2.5,-7.24,.037,5,.037)
 for(let z of [-6,-4,-2,0,2,4,6]){
  box(arch,rail91,3.7,5.13,z,7.4,.19,.26)
  box(arch,ice91,3.7,5.01,z,6.6,.04,.16)
 }
}
box(studio91,char91,0,6,0,20,.25,17)
const tile91=tex(canvas(512,512,(g,w,h)=>{
 g.fillStyle='#192535';g.fillRect(0,0,w,h);g.fillStyle='#111f31';g.fillRect(0,0,2,512);g.fillRect(0,0,512,2)
 for(let i=0;i<12000;i++){g.fillStyle=i%2?'#ffffff0d':'#00000012';g.fillRect(rnd()*512,rnd()*512,2,1)}
}));tile91.repeat.set(10,9)
const polished91=mat(0xffffff,{map:tile91,roughness:.27,metalness:.28,envMap:reflections,envMapIntensity:.35,transparent:true,opacity:.834,depthWrite:false})
const base91=mesh(studio91,unit,polished91);base91.scale.set(20,18,1);base91.rotation.x=-PI/2;base91.renderOrder=3
for(let r of [3.58,3.66,4.8]){
 const stripe=mesh(studio91,new T.RingGeometry(r,r+(r===3.58?.034:.011),180),r===3.58?teal91:rail91,0,.003,0);stripe.rotation.x=-PI/2
}

{
 const pool28=tex(canvas(128,128,c=>{
  const p=c.createRadialGradient(64,64,0,64,64,64)
  for(const [a,b] of [[0,'#ffffff'],[.29,'#ffffff88'],[.68,'#ffffff2c'],[1,'#ffffff00']])p.addColorStop(a,b)
  c.fillStyle=p;c.fillRect(0,0,128,128)
 }),false)
 const fixtures28=[[-3.438, 2.605, 1.5], [-3.438, -0.003, 1.5], [-3.438, -2.808, 1.5], [3.571, -2.808, 1.5], [3.571, -0.003, 1.5], [3.571, 2.605, 1.5]]
 for(const [x,z,power] of fixtures28){
  const lamp=flat(x>0?0xc2edff:0xffe6ce,{map:pool28,transparent:true,opacity:.115*power,blending:T.AdditiveBlending,depthWrite:false})
  const pool=mesh(studio91,unit,lamp,x,.004,z);pool.rotation.x=-PI/2;pool.scale.set(4.2,3.8,1);pool.renderOrder=4
  box(studio91,ice91,x,4.88,z,.09,.04,2.38)
 }
 for(const s of [-1,1]){
  const key=new T.PointLight(s>0?0xb7e6ff:0xffe7d3,2.52,6.6,1.6)
  key.position.set(3.47*s,2.72,-.9*s);studio91.add(key)
 }
}
const ao91=flat(0x00040a,{transparent:true,depthWrite:false,map:tex(canvas(256,256,g=>{
 const grad=g.createRadialGradient(128,128,0,128,128,128);grad.addColorStop(0,'#000f');grad.addColorStop(.51,'#000c');grad.addColorStop(1,'#0000');g.fillStyle=grad;g.fillRect(0,0,256,256)
}))})
for(let [x,z,w,h] of [[0,-.26,4,8],[0,-2.82,2.9,1.6],...wheels.map(a=>[a.position.x,a.position.z,1.4,1.7])]){
 const o=mesh(studio91,unit,ao91,x,.006,z);o.rotation.x=-PI/2;o.scale.set(w,h,1);o.renderOrder=5
}
const reflection91=group(studio91);reflection91.scale.y=-1
let reflected91

// Resolve multisampled studio lighting separately from the race renderer.
let booth27
function showroom27(){
 const w=renderer.domElement.width,h=renderer.domElement.height
 if(!renderer.capabilities.isWebGL2||set("quality")<1||w*h>3500000)return renderer.render(studio91,lens91)
 if(!booth27){
  const rt=new T.WebGLRenderTarget(w,h,{samples:Math.min(4,renderer.capabilities.maxSamples)})
  rt.texture.colorSpace=T.SRGBColorSpace
  const screen=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,0,2)
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map:rt.texture,depthTest:false,depthWrite:false,toneMapped:false}))
  quad.position.z=-1;screen.add(quad);booth27={rt,screen,eye}
 }
 const {rt,screen,eye}=booth27
 rt.setSize(w,h)
 renderer.setRenderTarget(rt)
 try{renderer.render(studio91,lens91)}finally{renderer.setRenderTarget(null)}
 renderer.render(screen,eye)
}
function showStudio91(){
 const obj=player.p,parent=obj.parent,pos=obj.position.clone(),q=obj.quaternion.clone()
 studio91.add(obj);obj.position.set(0,.01,0);obj.rotation.set(0,0,0)
 if(!reflected91){const copy11=o=>{const b=o.isMesh?new T.Mesh(o.geometry,o.material):new T.Group();b.position.copy(o.position);b.quaternion.copy(o.quaternion);b.scale.copy(o.scale);b.visible=o.visible&&(!o.isMesh||(!o.material.transparent));for(let q of o.children)b.add(copy11(q));return b};reflected91=copy11(obj);reflection91.add(reflected91)}
 const a=[-.83,-1.55,-2.56,.74][window.orbitIndex9||0],distance=isHandheld&&innerWidth>innerHeight?9.38:7.81
 lens91.aspect=camera.aspect;lens91.fov=2*Math.atan(4.84/(8.28*camera.aspect))*180/PI;lens91.position.set(distance*sin(a),window.orbitIndex9===3?4.7:1.36,-distance*cos(a))
 lens91.lookAt(0,.68,-.33);lens91.setViewOffset(innerWidth,innerHeight,isHandheld&&innerWidth>innerHeight?-innerWidth*.235:innerWidth>850?-innerWidth*.185:0,0,innerWidth,innerHeight)
 try{showroom27()}finally{parent.add(obj);obj.position.copy(pos);obj.quaternion.copy(q)}
}
// Painted nose pinstripes, cooling louvres and rear wing lettering

for(let side of [-1,1]){
 for(let j=0;j<4;j++)box(wingR,accent9,.612*side,1.12-.043*j,2.042,.016,.018,.226).rotation.x=.12
 for(let j=0;j<3;j++)box(sprung,carbon,side*(.83+j*.035),.168+j*.031,.151,.02,.025,.79)
}
// Wet aggregate and broken highlights beneath the light gantries.
const moisture91={value:0},previousRoad91=asphalt.onBeforeCompile
asphalt.onBeforeCompile=shader=>{
 previousRoad91(shader)
 shader.uniforms.moisture91=moisture91
 shader.fragmentShader='uniform float moisture91;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
 float axis91=vMapUv.x-.5;
 float run91=vMapUv.y;
 float grain91=texture2D(map,vec2(axis91*4.,run91*.36)).r;
 float patches91=smoothstep(.04,.31,grain91+.085*sin(run91*2.+axis91*22.));
 float shine91=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
 float rubber91=exp(-pow(abs(abs(axis91)-.065)*52.,2.));
 outgoingLight*=.99-.105*rubber91;
 if(moisture91>.5){
   float lamps91=pow(.5+.5*cos(run91*1.848+grain91*3.),8.);
   vec3 tint91=mix(vec3(.48,.62,.75),vec3(.11,.18,.34),night5);
   vec3 spec91=mix(tint91,vec3(1.,.53,.29),uHour91*.58);
   outgoingLight=mix(outgoingLight*.63,spec91,shine91*(.14+.49*patches91));
   outgoingLight+=vec3(.43,.64,.78)*lamps91*patches91*shine91*(.19+night5*.39);
 }
 #include <opaque_fragment>`.replace('uHour91','hrGP91'))
 shader.uniforms.hrGP91=skyUniform
 shader.fragmentShader='uniform float hrGP91;\n'+shader.fragmentShader
}

// Genesis studio. Purely visual workshop furniture and lighting, independent of track colliders.
{
 const wall=mat(0x161f2a,{roughness:.48,metalness:.27}),ox=mat(0xba0d29,{roughness:.33,metalness:.3}),alloy=mat(0x919ca5,{metalness:.41,roughness:.29}),black=mat(0x11151c),rubber=mat(0x181a20,{roughness:.76})
 const glow=flat(0xfe163c),lit=flat(0xe4f6ff),trim=flat(0x59ffdd)
 const room=group(studio91)
 function rect(m,x,y,z,w,h,d){return box(room,m,x,y,z,w,h,d)}
 function display30(w,h,draw){
  return flat(0xffffff,{map:tex(canvas(w,h,draw),false),side:T.DoubleSide})
 }
 const bench=display30(1024,256,(g,w,h)=>{
  g.fillStyle='#101621';g.fillRect(0,0,w,h)
  for(let i=0;i<34;i++){g.fillStyle=i%3?'#1e2631':'#232c39';g.beginPath();g.moveTo(i*34-110,h);g.lineTo(i*34,0);g.lineTo(i*34+17,0);g.lineTo(i*34-93,h);g.fill()}
  g.fillStyle='#fff';g.font='italic 1000 142px Arial, sans-serif';g.fillText('SEKTOR',72,151,610)
  g.fillStyle='#ff2448';g.fillText('17',713,151)
  g.font='bold 34px Arial,sans-serif';g.fillStyle='#cbdae5';g.fillText('G E N E S I S      /      R A C I N G      D I V I S I O N',83,215,840)
 })
 const display=display30(1024,512,(g,w,h)=>{
  g.fillStyle='#051622';g.fillRect(0,0,w,h)
  g.fillStyle='#143545';for(let i=0;i<w;i+=40)g.fillRect(i,0,1,h);for(let i=0;i<h;i+=40)g.fillRect(0,i,w,1)
  g.font='bold 47px Arial,sans-serif';g.fillStyle='#eefbff';g.fillText(place,38,64,900)
  g.fillStyle='#60ffdb';g.fillRect(36,86,950,5);g.font='bold 25px Arial,sans-serif';g.fillText('S17    /    TRACK MAP',38,466)
  const xs=route.map(a=>a[0]),zs=route.map(a=>a[1]),lo=Math.min(...xs),hi=Math.max(...xs),bot=Math.min(...zs),top=Math.max(...zs),scale=Math.min(420/(hi-lo),273/(top-bot))
  g.lineWidth=7;g.strokeStyle='#e8fafa';g.beginPath()
  for(let i=0;i<route.length;i+=6)g.lineTo(260+(xs[i]-(lo+hi)/2)*scale,270+(zs[i]-(top+bot)/2)*scale)
  g.closePath();g.stroke()
  for(let k=0;k<3;k++){
   g.strokeStyle=['#67efd6','#ff415d','#ffcb51'][k];g.lineWidth=3;g.beginPath()
   for(let j=0;j<=426;j++){const v=route[floor(j*L/427)];g.lineTo(554+j,190+k*115-(k===0?66*abs(sin(v[2]*.034)):k===1?73*min(1,abs(bend(j*L/427))*95):34+19*sin(j*.056)+11*cos(j*.31)))}
   g.stroke()
  }
 })
 function panel(x,y,z,a,w,h,m){const obj=mesh(room,unit,m,x,y,z);obj.rotation.y=a;obj.scale.set(w,h,1)}
 // The camera looks towards the positive X / Z corner.
 for(const side of [-1,1]){
  const x=side*6.41
  rect(wall,x,1.98,0,1.03,4.1,13.2)
  rect(ox,x-.53*side,3.83,0,.08,.28,13.22)
  rect(lit,x-.59*side,3.65,0,.08,.049,13.12)
  rect(trim,x-.55*side,.105,0,.06,.034,12.75)
  for(let j=-3;j<=3;j++){
   const z=j*1.78
   rect(j%2?ox:wall,x-side*.55,.62,z,.32,1.04,1.71)
   rect(alloy,x-side*.58,1.19,z,.43,.075,1.77)
   for(let k=0;k<5;k++)rect(alloy,x-side*.725,.29+.186*k,z,.033,.032,1.54)
   rect(black,x-side*.55,2.1,z,.07,1.39,1.75)
   for(let k=0;k<3;k++)rect(alloy,x-side*.599,1.62+k*.26,z+.74,.035,.108,.031)
   if(j%2===0)panel(x-side*.613,2.22,z,-side*PI/2,1.56,.81,display)
   else for(let n=0;n<6;n++)rect(n%2?alloy:ox,x-side*.614,2.22-.027*n,z-.51+n*.2,.04,.34+.054*n,.066)
  }
  panel(x-side*.605,3.23,side*3.1,-side*PI/2,3.02,.746,bench)
  for(let k=-2;k<=2;k++)rect(lit,side*2.7,4.39,k*2.33,4.95,.08,.075)
 }
 for(const s of [-1,1]){
  const z=s*6.75
  rect(wall,0,2.86,z,5.88,1.58,.22)
  panel(0,2.85,z-s*.12,s<0?0:PI,5.7,1.41,bench)
  rect(glow,0,2.045,z-s*.11,5.92,.032,.17)
  for(const x of [-3.1,3.1]){rect(ox,x,2.1,z,.23,4.18,.54);rect(lit,x,2.1,z-s*.28,.042,4.15,.036)}
 }
 const tor=new T.TorusGeometry(.279,.078,9,42),ring=new T.TorusGeometry(.32,.006,5,50)
 for(const x of [-3.95,3.95])for(const z of [4.95]){
  rect(black,x,.132,z,1.63,.105,.83)
  for(const j of [-1,1]){
   const X=x+j*.395
   for(const a of [-1,1])rect(alloy,X,.06,z+a*.28,.085,.12,.064)
   for(let i=0;i<3;i++){
    const y=.335+i*.309
    const ty=mesh(room,tor,rubber,X,y,z);ty.rotation.x=PI/2;ty.scale.z=1.96
    const stripe=mesh(room,ring,j<0?glow:lit,X,y+.124,z);stripe.rotation.x=PI/2
   }
  }
  const shade=mesh(room,unit,ao91,x,.009,z);shade.rotation.x=-PI/2;shade.scale.set(2.9,1.76,1);shade.renderOrder=5
 }
 for(const side of [-1,1]){
  for(let i=0;i<14;i++){
   const m=mesh(room,unit,i%4===0?glow:lit,side*3.91,.013,i*.35-2.27)
   m.rotation.x=-PI/2;m.rotation.z=.38;m.scale.set(.32,.054,1)
  }
 }
 // Illuminated rails, gantry cable drops and a central overhead softbox.
 const steel32=mat(0x505b69,{roughness:.27,metalness:.63,envMap:reflections})
 const safety32=mat(0xe4b02e)
 for(let s of [-1,1]){
  rect(steel32,2.38*s,3.98,0,.159,.18,7.36)
  rect(glow,2.38*s,3.88,0,.061,.032,7.35)
  for(const z of [-3.6,-1.7,1.7,3.6]){
   rect(steel32,2.38*s,4.35,z,.05,.79,.05)
   rect(steel32,2.03*s,3.98,z,.72,.08,.063)
  }
  for(const z of [-2.7,2.7]){
   rect(black,2.38*s,3.76,z,.27,.25,.49)
   rect(safety32,2.38*s,3.71,z,.28,.033,.5)
   const hose=new T.CatmullRomCurve3([V(2.38*s,3.64,z),V(2.53*s,3.19,z),V(3.12*s,2.91,z+.14),V(4.44*s,3.33,z+.2),V(4.84*s,2.24,z+.32)])
   mesh(room,new T.TubeGeometry(hose,28,.022,7,false),rubber)
  }
  for(let j=0;j<13;j++){
   const m=mesh(room,unit,j%2?black:safety32,s*3.23,.008,2.71+j*.085)
   m.rotation.x=-PI/2;m.rotation.z=-s*.55;m.scale.set(.36,.085,1)
  }
 }
 for(let z of [-3.58,3.58])rect(lit,0,3.94,z,4.72,.071,.061)
 for(let x of [-1.57,1.57])rect(lit,x,4.05,0,.16,.052,6.98)
 collectRigid(room,o=>o.isMesh&&!o.material.transparent)
}
