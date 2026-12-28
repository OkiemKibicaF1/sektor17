const lagoon=new T.MeshPhysicalMaterial({color:0x00bca7,metalness:.43,roughness:.2,clearcoat:1,envMap:reflections,envMapIntensity:.91,side:T.DoubleSide})
const polar=mat(0x101f2a,{roughness:.28,metalness:.4,envMap:reflections,side:T.DoubleSide})
const amber=mat(0xff640f,{roughness:.25,metalness:.16,side:T.DoubleSide})
for(const [id,p,i] of monocoque){
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p.length/3*2),2))
 geo.setIndex(i);geo.computeVertexNormals()
 let a=mesh(shell,geo,[lagoon,polar,amber][id]);a.castShadow=a.receiveShadow=true
}
for(const s of [-1,1]){
 for(let i=0;i<5;i++){
 const x=.164*s,y=.066-i*.028
 }
 for(let i=0;i<3;i++)cord(lagoon,[[s*(.22+i*.021),.45,1.76],[s*(.315+i*.016),.55,1.904],[s*(.454+i*.01),.662,2.035]],.006)
 for(let i=0;i<4;i++)cord(amber,[[s*(.207+i*.038),.173,2.13],[s*(.215+i*.038),.193,2.25],[s*(.238+i*.038),.247,2.31]],.005)
}
for(let j=0;j<3;j++){
 const y=.945+j*.044
 let ring=hoop(player.helmet,j===1?amber:polar,0,y,.123,.16-j*.009,.009);ring.rotation.x=PI/2;ring.scale.y=1.15
}
const fibre=tex(canvas(128,128,g=>{
 g.fillStyle='#0a1118';g.fillRect(0,0,128,128)
 for(let x=0;x<128;x+=4)for(let y=0;y<128;y+=4){
 const odd=(x+y)%16<8
 for(let k=0;k<4;k++){g.fillStyle=['#12191e','#1a2631','#2c363d','#172329'][k];g.fillRect(x+(odd?k:0),y+(odd?0:k),odd?1:4,odd?4:1)}
 }
}))
carbon.map=fibre;carbon.roughness=.38;carbon.envMap=reflections;carbon.envMapIntensity=.21
// Dark cockpit rim, grip seams, steering paddles and a sequential shift indicator
const rim5=mat(0x0b121a,{roughness:.43,metalness:.18,envMap:reflections,envMapIntensity:.35})
const seams5=mat(0x859796,{roughness:.82})
const glove5=mat(0x131b24,{roughness:.83})
for(let s of [-1,1]){
 cord(rim5,[[s*.09,.689,-.846],[s*.227,.704,-.764],[s*.302,.752,-.502],[s*.316,.802,-.224],[s*.315,.81,.079]],.037)
 cord(amber,[[s*.091,.718,-.848],[s*.228,.735,-.764],[s*.304,.786,-.502],[s*.316,.838,-.224]],.004)
 cord(rim5,[[s*.082,.562,-1.7],[s*.148,.606,-1.28],[s*.191,.674,-1],[s*.23,.702,-.8]],.007)
 for(let j=0;j<4;j++){
  const p=oval(steering,glove5,s*(.184-j*.001),.059-j*.026,.066,.032,.018,.036);p.rotation.z=s*.31
 }
 oval(steering,polar,s*.158,.052,.093,.017,.024,.009)
 const paddle=box(steering,machined,.145*s,-.005,-.05,.068,.134,.009);paddle.rotation.z=-s*.18
 for(let j=0;j<5;j++)oval(steering,alloy,s*.094,.054-.026*j,.033,.003,.003,.002)
 box(steering,carbon,.091*s,.089,.009,.124,.031,.042).rotation.z=s*.04
 for(let i=0;i<5;i++)oval(steering,alloy,s*(.072+.012*i),.093,.031,.003,.003,.002)
}

const lamps6=new T.InstancedMesh(pin6,flat(0xffffff),15)
steering.add(lamps6)
const lightColor6=new T.Color()
for(let j=0;j<15;j++){
 tmp.position.set((j-7)*.0106,.09,.037);tmp.rotation.set(0,0,0);tmp.scale.set(.004,.004,.003)
 tmp.updateMatrix();lamps6.setMatrixAt(j,tmp.matrix)
}
let lit6=-1
function shiftLights5(c){
 const band=clamp(Math.ceil((c.rpm-.62)/.024),0,15)
 if(band===lit6)return
 lit6=band
 for(let j=0;j<15;j++){
 lightColor6.setHex(j<band?(j<6?0x26ff94:j<11?0xff3316:0x89daff):0x16232a)
 lamps6.setColorAt(j,lightColor6.multiplyScalar(j<band?2:1))
 }
 lamps6.instanceColor.needsUpdate=true
}
