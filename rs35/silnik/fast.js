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
 geo.index.setUsage(T.DynamicDrawUsage);spatial6.push([geo,bins,[stripes,white,turf,stone].includes(o.material)?(isHandheld?350:565):(isHandheld?590:880)])
}
let lastCell6=-Infinity,lastLook19=-1
const aim19=V(0,0,0)
function index6(pos){
 const cx=floor(pos.x/60),cz=floor(pos.z/60),id=cx+cz*1000
 camera.getWorldDirection(aim19)
 const angle=Math.round(atan2(aim19.z,aim19.x)*12/PI)
 const look=started&&view<3&&abs(aim19.y)<.42&&camera.aspect<2.8?angle:99
 if(id===lastCell6&&look===lastLook19)return
 lastLook19=look
 const dx=cos(look*PI/12),dz=sin(look*PI/12)
 lastCell6=id
 for(const [geo,bins,far15] of spatial6){
  let n=0
  for(const b of bins)if((b.x-cx*60-30)**2+(b.z-cz*60-30)**2<far15**2){
   // Include the entire near region for shadows, plus a wide cone for approach and reverse.
   const x=b.x-cx*60-30,z=b.z-cz*60-30
   if(look!==99 && x*dx+z*dz < -112)continue
   geo.index.array.set(b.idx,n);n+=b.idx.length
  }
  geo.setDrawRange(0,n)
  if(n&&geo.index.clearUpdateRanges){geo.index.clearUpdateRanges();geo.index.addUpdateRange(0,n)}
  geo.index.needsUpdate=true
 }
}
// No repeated shadow pass for individual dashboard buttons, glove seams and hidden hubs.
shell.traverse(o=>{if(o.isMesh)o.castShadow=false})
for(const w of wheels)w.userData.tread.castShadow=true
for(const parent of [wingF,wingR,sprung])for(let o of parent.children)
 if(o.isMesh&&[pearl,navy,lagoon,polar].includes(o.material)&&o.geometry.attributes.position.count>500)o.castShadow=true
for(const o of scene.children)if(o.isInstancedMesh&&o.geometry===poleGeo)o.castShadow=false
