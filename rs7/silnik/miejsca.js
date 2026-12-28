// Architectural markers live outside the barrier. Ignore a site if another branch is nearby.
const world7=group(),spinners7=[]
function site7(s,side,off,r){
 const v=at(s,side*(profile(s,side)+off))
 if(route.some(([x,z],j)=>j%6===0&&hypot(x-v.x,z-v.z)<r))return
 const b=group(world7);b.position.copy(v);b.rotation.y=path(s).ang;return b
}
const lightDeck7=flat(0xffe6ac)
if([3,8,12].includes(raceID)){
 const b=site7(145,-1,88,38)
 if(b){
 for(let j=0;j<7;j++){
 const y=j*5-6
 mesh(b,new T.CylinderGeometry(6-j*.45,6.45-j*.45,5,32),j%2?white:scar,0,y,0)
 }
 for(const [y,r,h,m] of [[27,5,.67,white],[29,3.3,3.6,lightDeck7],[31,4,.65,graphite],[32,3,1.4,scar]]){
 mesh(b,new T.CylinderGeometry(r,r,h,32),m,0,y,0)
 }
 for(let i=0;i<12;i++)tube(b,steel,[3.32*sin(i*PI/6),27,3.32*cos(i*PI/6)],[3.32*sin(i*PI/6),31,3.32*cos(i*PI/6)],.13)
 mesh(b,new T.ConeGeometry(3.2,3,20),scar,0,34,0)
 }
}
if([3,9,12].includes(raceID))for(const s of [375,L*.35,L*.68]){
 const b=site7(s,-1,51,39);if(!b)continue
 for(const x of [-1,1])for(const z of [-1,1])tube(b,warm,[x*7,-12,z*5],[x*2,28,z*2],.63)
 for(let i=0;i<7;i++){
 const h=4*i
 for(const sign of [-1,1])tube(b,warm,[sign*(5-h*.11),h,3],[sign*(-5+(h+4)*.11),h+4,3],.24)
 }
 box(b,graphite,0,28,0,8,3,7);box(b,glass,3,30,1,3,4,4)
 for(let i=-4;i<8;i++){
 box(b,warm,i*3,33,0,3.12,.4,2.4);box(b,warm,i*3,35,0,3.12,.36,2.4)
 tube(b,warm,[i*3-1.5,33,1],[i*3+1.5,35,1],.17)
 }
 tube(b,graphite,[13,33,0],[13,17,0],.086);box(b,redBand,13,16,0,6,2.4,2.5)
}
if([4,6,10,11].includes(raceID))for(let i=0;i<8;i++){
 const b=site7(300+i*L/10,i%2?1:-1,85,54);if(!b)continue
 mesh(b,new T.CylinderGeometry(.98,2.7,84,12),white,0,25,0)
 const r=group(b);r.position.set(0,67,2);oval(r,canopy,0,0,0,2.6,2.6,3)
 for(let j=0;j<3;j++){
 const a=j*TAU/3,dir=V(sin(a),cos(a),0)
 const blade=mesh(r,new T.CylinderGeometry(.29,1.39,34,8),white,...dir.clone().multiplyScalar(18).toArray());blade.rotation.z=-a
 const tip=mesh(r,new T.CylinderGeometry(.2,.3,2,8),scar,...dir.clone().multiplyScalar(36).toArray());tip.rotation.z=-a
 }
 spinners7.push(r)
}
for(const parent of world7.children)collectRigid(parent,()=>true)
const colorways7=['#00b899','#2979d6','#f77345','#ffac35','#44a8f4','#ff5176','#e57439','#f55533','#00c3c4','#d487ff','#ffd132','#4ed890','#8367eb']
if(raceID>=3){
 const color=colorways7[raceID];redBand.color.set(color);rsTrim.color.set(color)
 const brush=stripes.map.image.getContext('2d');brush.fillStyle=color+'c0';brush.fillRect(0,0,128,256);stripes.map.needsUpdate=true
}
