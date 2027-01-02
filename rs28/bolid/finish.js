// 2008-era front bridge, air deflectors, tyre grooves and cockpit details
const redTrim=mat(0xff6617,{roughness:.26,envMap:reflections,envMapIntensity:.35})
const enamel=mat(0x07252b,{roughness:.17,metalness:.26,envMap:reflections,envMapIntensity:.59})
const gloss=mat(0x12304d,{roughness:.088,metalness:.68,envMap:reflections,envMapIntensity:1.55})
oval(player.helmet,gloss,0,.922,.006,.173,.064,.139)
for(let sign of [-1,1]){
 const s=sign
 skin(paint,48,8,(u,v)=>[s*(.109+u*.823),.317+.146*sin(u*PI*.93)+.029*v,-2.729+.128*v+.113*u])
 skin(enamel,48,6,(u,v)=>[s*(.109+u*.823),.316+.146*sin(u*PI*.93)+.01*v,-2.73+.04*v+.113*u])
 skin(redTrim,48,5,(u,v)=>[s*(.109+u*.823),.338+.146*sin(u*PI*.93)+.013*v,-2.61+.022*v+.113*u])
 skin(enamel,28,12,(u,v)=>[s*(.18+.08*u+.056*v),.507+.14*u+.221*(sin(PI*u)**1.4)*v,-1.535+.537*u+.03*v])
 skin(paint,28,12,(u,v)=>[s*(.181+.08*u+.056*v),.508+.14*u+.221*(sin(PI*u)**1.4)*(.76+.24*v),-1.535+.537*u+.03*(.76+.24*v)])
 skin(enamel,38,10,(u,v)=>[s*(.471+.294*sin(u*2.2)+.052*v),.18+.18*sin(u*PI)+.17*v,-.944+.573*u+.054*v])
 skin(paint,38,10,(u,v)=>[s*(.471+.294*sin(u*2.2)+.052*v),.18+.187*sin(u*PI)+.17*v,-.944+.573*u+.054*v])
 cord(enamel,[[.457*s,.538,-.451],[.755*s,.568,-.45],[.858*s,.632,-.249],[.807*s,.645,.043]],.018)
 skin(enamel,25,11,(u,v)=>[s*(.737+.13*sin(u*PI*.7)+v*.008),.521+.104*u+.113*v*sin(PI*u),-.49+.676*u])
 skin(redTrim,44,4,(u,v)=>[s*(.914-.027*v),.131+.062*u+.139*u*u,-3.025+.473*u])
 for(let q=0;q<4;q++){
  const bar=box(shell,carbon,s*.642,1.08-q*.042,2.117,.02,.009,.214);bar.rotation.x=-.26
 }
 for(let q=0;q<5;q++)oval(shell,alloy,s*.649,.731+q*.067,2.246,.006,.007,.007)
 const flag=script('PL','#102040','#ffffff')
}
for(const wheel of wheels){
 let w=wheel.position.z<0?.335:.42
 
}
const baseSky=[0xffffff,0xffd5ab,0xbdd9ff][raceID%3]
sky.material.color.setHex(baseSky)
const sunAxis=[V(-80,95,-74),V(-104,38,-62),V(96,58,66)][raceID%3]
sun.color.setHex([0xfff0d7,0xffbc83,0xffe6ce][raceID%3]);sun.intensity=[2.09,2.89,2.25][raceID%3]
scene.fog.color.setHex([0xb6cbd6,0xf2bc93,0xaac0d2][raceID%3])
scene.fog.density=[.00146,.00173,.00197][raceID%3]
scene.children.find(o=>o.isHemisphereLight).intensity=[1.31,1.06,1.15][raceID%3]
for(const m of trees)m.color.setHex([0xebf4ea,0xffcf95,0xb2d4d8][raceID%3])
sun.shadow.mapSize.set(1024,1024)
sun.shadow.normalBias=.012
const haloTex=tex(canvas(512,512,c=>{
 const k=c.createRadialGradient(256,256,1,256,256,256)
 for(const [f,v] of [[0,'#fffffd'],[.043,'#fffde8'],[.05,'#fff5c3c0'],[.12,'#ffb76b6b'],[.38,'#ffbe6040'],[1,'#ff9b4700']])k.addColorStop(f,v)
 c.fillStyle=k;c.fillRect(0,0,512,512)
}),false)
let glow=new T.Sprite(new T.SpriteMaterial({map:haloTex,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false}))
glow.scale.setScalar(1040);glow.position.copy(sunAxis).normalize().multiplyScalar(1180);sky.add(glow)
const grit=noise(512,512,[130,130,130],120)
grit.repeat.set(5,6)
asphalt.bumpMap=grit;asphalt.bumpScale=.007;asphalt.roughness=.74
stripPaint.bumpMap=grit;stripPaint.bumpScale=.004
grass.color.setHex([0xedffe8,0xffe5ad,0xb5e1d3][raceID%3])
const fabricPL=mat(0xffffff,{map:tex(canvas(256,144,c=>{c.fillStyle='white';c.fillRect(0,0,256,72);c.fillStyle='#e30c35';c.fillRect(0,72,256,72)})),side:T.DoubleSide})
const fabricRace=mat(0xffffff,{map:tex(canvas(256,144,c=>{c.fillStyle='#132746';c.fillRect(0,0,256,144);c.fillStyle='white';c.font='italic bold 118px Arial';c.fillStyle='#ed2537';c.fillRect(0,0,256,72)})),side:T.DoubleSide})
let bannerGeo=new T.PlaneGeometry(3.5,2.11,14,4)
for(let i=0;i<bannerGeo.attributes.position.count;i++){
 let x=bannerGeo.attributes.position.getX(i)+1.75
 bannerGeo.attributes.position.setXYZ(i,x,bannerGeo.attributes.position.getY(i)-x*.074,.27*sin(x*3)*x/3.5)
}
bannerGeo.computeVertexNormals()
for(let i=-246;i<244;i+=17){
 for(let side of [-1,1]){
 const t=side<0?-18:22
 block(i,t,8,.074,16,.074,steel)
 inst(bannerGeo,(i%2)?fabricPL:fabricRace,at(i,t,14.81),[1,1,1],-.96)
 }
}
for(let i=0;i<L;i+=68){
 const side=(i%136?1:-1),x=side*(profile(i,side)+2.4)
 if(abs(gap(i,0))<250)continue
 block(i,x,7,.14,14,.14,steel)
 block(i,x,14,2.8,.7,.21,graphite)
 for(let j=-2;j<3;j++)block(i,x+j*.492,14,.39,.5,.23,raceID===1?warm:led)
}
bake()
// Merge rigid aero and trim by material; suspension, wheels, visor, driver remain independent.
function collectRigid(parent,allowed){
 const parts=new Map()
 for(const o of parent.children){
  if(!o.isMesh||o.isInstancedMesh||o.material.transparent||!allowed(o)||!o.geometry.attributes.uv)continue
  if(!parts.has(o.material))parts.set(o.material,[])
  parts.get(o.material).push(o)
 }
 for(const [m,set] of parts){
  if(set.length<2)continue
  const p=[],n=[],uv=[],ix=[],oc=[]
  for(const a of set){
   a.updateMatrix()
   const geo=a.geometry.clone().applyMatrix4(a.matrix),b=p.length/3
   for(const v of geo.attributes.position.array)p.push(v)
   if(m.vertexColors)for(let k=0;k<geo.attributes.position.count*3;k++)oc.push(geo.attributes.color?.array[k]??1)
   for(const v of geo.attributes.normal.array)n.push(v)
   for(const v of geo.attributes.uv.array)uv.push(v)
   if(geo.index){for(let j of geo.index.array)ix.push(j+b)}
   else for(let j=0;j<geo.attributes.position.count;j++)ix.push(b+j)
   geo.dispose();parent.remove(a)
  }
  let geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('normal',new T.Float32BufferAttribute(n,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);if(oc.length)geo.setAttribute("color",new T.Float32BufferAttribute(oc,3))
  let a=mesh(parent,geo,m);a.castShadow=set.some(q=>q.castShadow);a.receiveShadow=set.some(q=>q.receiveShadow)
 }
}
collectRigid(scene,a=>!a.isInstancedMesh&&[stripes,scar,sand,white,turf,stripPaint,stone,rimBand82,runoff,paved82].includes(a.material))
