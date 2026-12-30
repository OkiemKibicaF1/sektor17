// Fixed geometry is binned once. Rebuild only the visible index span when the car changes cells.
const spatial6=[]
for(const o of scene.children){
 if(!o.isMesh||o.isInstancedMesh||o===sky||tiles.includes(o)||!o.geometry.index)continue
 const geo=o.geometry
 if(!geo.boundingSphere)geo.computeBoundingSphere()
 if(geo.boundingSphere.radius<340||geo.index.count<2400)continue
 const lookup=new Map(),a=geo.index.array,p=geo.attributes.position
 for(let j=0;j<a.length;j+=3){
  let x=p.getX(a[j]),z=p.getZ(a[j]),ix=floor(x/55),iz=floor(z/55),key=ix+iz*1000
  if(!lookup.has(key))lookup.set(key,{x:ix*55+27.5,z:iz*55+27.5,idx:[]})
  lookup.get(key).idx.push(a[j],a[j+1],a[j+2])
 }
 const bins=[...lookup.values()]
 for(let b of bins)b.idx=new a.constructor(b.idx)
 geo.index.setUsage(T.DynamicDrawUsage);spatial6.push([geo,bins,[stripes,white,turf,stone].includes(o.material)?335:570])
}
let lastCell6=-Infinity
function index6(pos){
 const cx=floor(pos.x/60),cz=floor(pos.z/60),id=cx+cz*1000
 if(id===lastCell6)return
 lastCell6=id
 for(const [geo,bins,far15] of spatial6){
  let n=0
  for(const b of bins)if((b.x-cx*60-30)**2+(b.z-cz*60-30)**2<far15**2){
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
