// Merge fixed instances into one draw per material. Only stream cells inside
// the active camera frustum plus a margin for near shadow casters.
const grid15=[],frustum15=new T.Frustum(),vp15=new T.Matrix4()
{
 const sets=new Map()
 for(const o of [...scene.children]){
  if(!o.isInstancedMesh||o.userData.dynamic8||o===tyreInk||o.material.transparent||o.count<2)continue
  const key=o.geometry.id+'-'+o.material.id
  if(!sets.has(key))sets.set(key,[])
  sets.get(key).push(o)
 }
 const v=new T.Vector3(),a=new T.Matrix4(),sc=new T.Vector3(),removed=new Set()
 for(const objects of sets.values()){
  const base=objects[0],geo=base.geometry,m=base.material
  if(!geo.boundingSphere)geo.computeBoundingSphere()
  let cells=new Map(),count=0
  for(const o of objects){
   o.updateMatrix()
   for(let j=0;j<o.count;j++){
    o.getMatrixAt(j,a);a.premultiply(o.matrix)
    v.setFromMatrixPosition(a);sc.setFromMatrixScale(a)
    const k=floor(v.x/58)+','+floor(v.z/58)
    if(!cells.has(k))cells.set(k,{bounds:new T.Sphere(),data:[]})
    const b=cells.get(k)
    const sphere=geo.boundingSphere.clone().applyMatrix4(a)
    b.bounds.union(sphere)
    b.data.push(...a.elements);count++
   }
   scene.remove(o);removed.add(o)
  }
  const obj=new T.InstancedMesh(geo,m,count)
  obj.matrixAutoUpdate=false;obj.frustumCulled=false
  obj.receiveShadow=base.receiveShadow
  obj.castShadow=base.castShadow&&geo!==pin6&&geo!==sphere&&geo!==poleGeo
  obj.instanceMatrix.setUsage(T.DynamicDrawUsage)
  const tree=trees.includes(m)
  const far=m.name==='grass32'?90:tree?(isHandheld?640:930):geo.type==='LatheGeometry'?145:geo===pin6||geo===sphere||geo.type==='IcosahedronGeometry'?165:geo===poleGeo?195:m===meshFence?235:m===rail12?405:(isHandheld?410:575)
  for(const b of cells.values())b.data=new Float32Array(b.data)
  grid15.push({obj,cells:[...cells.values()],far})
  scene.add(obj)
 }
 for(let i=staticRS.length-1;i>=0;i--)if(removed.has(staticRS[i][0]))staticRS.splice(i,1)
}
function submit15(){
 camera.updateMatrixWorld()
 frustum15.setFromProjectionMatrix(vp15.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 const scale=zoomRS<.76?.83:1
 for(const item of grid15){
  const {obj,cells,far}=item
  let change=false,total=0
  for(const cell of cells){
   const b=cell.bounds,d=b.center.distanceToSquared(camera.position)
   const crown=obj.geometry.name,limit33=zoomRS>.86?159:93
   const visible33=crown==='near33'?d<limit33*limit33:crown==='far33'&&!isHandheld?d>=limit33*limit33:true
   const show=visible33&&d<(b.radius+far*scale)**2&&(frustum15.intersectsSphere(b)||(obj.castShadow&&d<(b.radius+40)**2))
   if(cell.show!==show){cell.show=show;change=true}
  }
  if(change){
   for(const c of cells)if(c.show){obj.instanceMatrix.array.set(c.data,total);total+=c.data.length}
   obj.count=total/16;obj.visible=total>0
   if(total){
    if(obj.instanceMatrix.clearUpdateRanges){obj.instanceMatrix.clearUpdateRanges();obj.instanceMatrix.addUpdateRange(0,total)}
    obj.instanceMatrix.needsUpdate=true
   }
  }
 }
}
// Two shared racing shells. The whole grid uses the same buffers.
const fleet15=[]
function shell15(step){
 const material=mat(0xffffff,{vertexColors:true,roughness:.36,metalness:.18,envMap:reflections,envMapIntensity:.46,side:T.DoubleSide})
 const c=[],p=[],idx=[],lookup=new Map()
 for(const [k,paint,v,n,inds,ao] of skin13){
  if(k.length===2||paint==='mirror'||paint==='brake')continue
  const pos=new Int16Array(rawData(v).buffer),occ=rawData(ao),index=new Uint16Array(rawData(inds).buffer)
  const remap=[]
  for(let i=0;i<pos.length;i+=3){
   const x=pos[i]/9800*(k==='rear'||k==='flap'?1.26:1),y=pos[i+1]/9800,z=pos[i+2]/9800
   const color=paint==='red'?1:paint==='trim'||paint==='wing'?.64:.031
   const key=[Math.round(x/step),Math.round(y/step),Math.round(z/step),color].join('/')
   if(!lookup.has(key)){
    lookup.set(key,p.length/3);p.push(x,y,z)
    const h=color*(.31+.69*occ[i/3]/255)
    c.push(h,h,h)
   }
   remap.push(lookup.get(key))
  }
  for(let j=0;j<index.length;j+=3){
   const a=remap[index[j]],b=remap[index[j+1]],d=remap[index[j+2]]
   if(a!==b&&b!==d&&a!==d)idx.push(a,b,d)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('color',new T.Float32BufferAttribute(c,3));geo.setIndex(idx);geo.computeVertexNormals()
 return {geo,material}
}
function rival15(color){
 if(!fleet15.length)fleet15.push(shell15(.027),shell15(.095))
 const p=group(),front=[],near=group(p),far=group(p)
 shadow(p,3.54,8.35,0,0)
 for(const [i,b] of fleet15.entries()){
  const parent=i?far:near,coat=b.material.clone();coat.color.setHex(color)
  const chassis=mesh(parent,b.geo,coat);chassis.castShadow=!i;chassis.receiveShadow=true
  const tyre=new T.CylinderGeometry(.358,.358,1,i?8:18)
  for(const z of [-1.69,1.73])for(const s of [-1,1]){
   const w=mesh(parent,tyre,black,s*.84,.36,z);w.rotation.z=PI/2;w.scale.y=z>0?.43:.34
   if(!i){const hub=mesh(parent,new T.CylinderGeometry(.21,.21,.03,14),alloy,s*(z>0?1.06:1.012),.36,z);hub.rotation.z=PI/2}
  }
  mesh(parent,pin6,gold,0,.94,-.19).scale.set(.16,.18,.17)
  box(parent,flat(0xff351f),0,.41,2.351,.09,.13,.06)
  collectRigid(parent,()=>true)
 }
 return {p,front,lod(d){near.visible=d<54;far.visible=!near.visible}}
}
// Shell lacquer and layered visor. The helmet crown is visible from the roll hoop.
{
 const h=player.helmet
 h.clear()
 const enamel15=mat(0xffffff,{roughness:.22,metalness:.27,envMap:reflections,envMapIntensity:.5,map:tex(canvas(1024,512,(g,w,h)=>{
  g.fillStyle='#f6f7ee';g.fillRect(0,0,w,h)
  for(let n=0;n<3;n++){
   g.fillStyle=['#062d5b','#318fe0','#f54129'][n]
   const width=[145,105,24][n]
   for(let x of [256,768])g.fillRect(x-width/2,0,width,154)
  }
  for(const [color,y] of [['#131824',115],['#ffefcc',126],['#cf2130',143],['#151a25',156],['#1d334d',209],['#fff2e3',323],['#df2523',341],['#0b1120',365]]){
   g.beginPath();g.moveTo(0,h)
   for(let x=0;x<=w;x+=2)g.lineTo(x,y+21*Math.cos(x*4*Math.PI/w)+9*Math.sin(x*8*Math.PI/w))
   g.lineTo(w,h);g.closePath();g.fillStyle=color;g.fill()
  }
 }))})
 oval(h,enamel15,0,.91,.123,.167,.195,.196)
 oval(h,black,0,.922,.033,.173,.088,.147)
 oval(h,gloss,0,.925,.022,.171,.075,.144)
 for(const s of [-1,1]){
  oval(h,alloy,.167*s,.92,.05,.009,.019,.019)
  oval(h,black,.167*s,.92,.05,.011,.011,.011)
 }
 collectRigid(h,()=>true)
 const detail=mat(0x171b23,{metalness:.34,roughness:.27,envMap:reflections})
 for(const s of [-1,1]){
  for(let i=0;i<3;i++){
   const bolt=mesh(sprung,new T.CylinderGeometry(.008,.009,.004,8),detail,s*.15,.796,-1.69+i*.052)
   bolt.rotation.z=-s*.18
  }
  for(let j=0;j<2;j++)tube(sprung,detail,[s*.25,.658,-1.19+j*.095],[s*.715,.39,-1.64+j*.045],.009,6)
 }
 collectRigid(sprung,o=>o.material===detail)
}
// Opaque foreground first. Avoid shading the landscape through the car.
for(const m of [turf,sand,white,stripPaint,stripes,steel,stone,rail12,runoff,asphalt])if(m.bumpMap)m.bumpMap.anisotropy=2
detail14.anisotropy=min(4,renderer.capabilities.getMaxAnisotropy())
roadTexture.anisotropy=min(6,renderer.capabilities.getMaxAnisotropy())
for(const o of scene.children){
 if(o.isMesh&&o.material===asphalt)o.renderOrder=-3
 if(o.isMesh&&trees.includes(o.material))o.renderOrder=2
}
sky.renderOrder=3
