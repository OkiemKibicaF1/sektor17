// RS9.1   |   G9 studio. Geometry is shared with the driving view.
const studio91=new T.Scene(),lens91=new T.PerspectiveCamera(30,1,.05,110)
studio91.background=new T.Color(0x0d1523)
const studioLight91=new T.HemisphereLight(0xddefff,0x697080,1.56)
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
 g.fillStyle='#283544';g.fillRect(0,0,w,h);g.fillStyle='#111f31';g.fillRect(0,0,2,512);g.fillRect(0,0,512,2)
 for(let i=0;i<12000;i++){g.fillStyle=i%2?'#ffffff0d':'#00000012';g.fillRect(rnd()*512,rnd()*512,2,1)}
}));tile91.repeat.set(10,9)
const polished91=mat(0xffffff,{map:tile91,roughness:.27,metalness:.28,envMap:reflections,envMapIntensity:.35,transparent:true,opacity:.899,depthWrite:false})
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
  const key=new T.PointLight(s>0?0xb7e6ff:0xffe7d3,1.9,6.6,1.6)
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
 if(!reflected91){const copy11=o=>{const b=o.isMesh?new T.Mesh(o.geometry,o.material):new T.Group();b.position.copy(o.position);b.quaternion.copy(o.quaternion);b.scale.copy(o.scale);b.visible=o.visible;for(let q of o.children)b.add(copy11(q));return b};reflected91=copy11(obj);reflection91.add(reflected91)}
 const a=[-.83,-1.55,-2.56,.74][window.orbitIndex9||0],distance=isHandheld&&innerWidth>innerHeight?9.38:7.81
 lens91.aspect=camera.aspect;lens91.fov=2*Math.atan(4.84/(7.65*camera.aspect))*180/PI;lens91.position.set(distance*sin(a),window.orbitIndex9===3?4.7:1.36,-distance*cos(a))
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
