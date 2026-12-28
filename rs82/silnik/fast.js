// Fixed geometry is binned once. Rebuild only the visible index span when the car changes cells.
const spatial6=[]
for(const o of scene.children){
 if(!o.isMesh||o.isInstancedMesh||o===sky||tiles.includes(o)||!o.geometry.index)continue
 const geo=o.geometry
 if(!geo.boundingSphere)geo.computeBoundingSphere()
 if(geo.boundingSphere.radius<340||geo.index.count<2400)continue
 const lookup=new Map(),a=geo.index.array,p=geo.attributes.position
 for(let j=0;j<a.length;j+=3){
  let x=p.getX(a[j]),z=p.getZ(a[j]),ix=floor(x/100),iz=floor(z/100),key=ix+iz*1000
  if(!lookup.has(key))lookup.set(key,{x:ix*100+50,z:iz*100+50,idx:[]})
  lookup.get(key).idx.push(a[j],a[j+1],a[j+2])
 }
 const bins=[...lookup.values()]
 for(let b of bins)b.idx=new a.constructor(b.idx)
 geo.index.setUsage(T.DynamicDrawUsage);spatial6.push([geo,bins])
}
let lastCell6=-Infinity
function index6(pos){
 const cx=floor(pos.x/60),cz=floor(pos.z/60),id=cx+cz*1000
 if(id===lastCell6)return
 lastCell6=id
 for(const [geo,bins] of spatial6){
  let n=0
  for(const b of bins)if((b.x-cx*60-30)**2+(b.z-cz*60-30)**2<640**2){
   geo.index.array.set(b.idx,n);n+=b.idx.length
  }
  geo.setDrawRange(0,n)
  geo.index.needsUpdate=true
 }
}
// No repeated shadow pass for individual dashboard buttons, glove seams and hidden hubs.
shell.traverse(o=>{if(o.isMesh)o.castShadow=false})
for(const w of wheels)w.userData.tread.castShadow=true
for(const parent of [wingF,wingR,sprung])for(let o of parent.children)
 if(o.isMesh&&[pearl,navy,lagoon,polar].includes(o.material)&&o.geometry.attributes.position.count>500)o.castShadow=true
for(const o of scene.children)if(o.isInstancedMesh&&o.geometry===poleGeo)o.castShadow=false
// A separate low-cost scene keeps mirrors live without re-drawing the entire circuit.
const mirror6=new T.Scene(),rearSky6=sky.clone(false)
mirror6.add(rearSky6);mirror6.fog=new T.FogExp2(0x8292ae,.008)
const mirrorColors6=new Map(),mirrorProxies8=[]
for(const o of scene.children){
 if(!o.isMesh||o===sky||o===tyreInk||o.material.transparent)continue
 const m=o.material
 if(!(o===track||m===white||m===stripes||m===grass||m===cement||m===charcoal||m===turf||m===stone||m===sand||m===redBand||m===canopy||m===facade||m===gallery||ads.includes(m)||m===cool5||m===hot5||trees.includes(m)))continue
 if(o.geometry===poleGeo)continue
 if(!mirrorColors6.has(m))mirrorColors6.set(m, m.isMeshBasicMaterial?m:flat(m===asphalt?0x343a43:m.color,{map:m===asphalt?null:m.map,side:m.side}))
 let proxy=o.clone(false);proxy.material=mirrorColors6.get(m);proxy.castShadow=false;proxy.receiveShadow=false
 if(proxy.isInstancedMesh)proxy.instanceMatrix=o.instanceMatrix
 mirror6.add(proxy);mirrorProxies8.push([proxy,o])
}
rearSky6.scale.copy(sky.scale).multiplyScalar(.119);rearCamera.far=235;rearCamera.updateProjectionMatrix()
function reflect6(){
 for(const [p,o] of mirrorProxies8)p.visible=o.visible;rearSky6.position.copy(rearCamera.position);mirror6.fog.color.copy(scene.fog.color)
 renderer.render(mirror6,rearCamera)
}
