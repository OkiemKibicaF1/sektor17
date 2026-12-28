// RS8.1 – multi-element body with the compact steering wheel.
for(const [part,material,positions,indices] of carMesh8){
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(positions.flatMap((v,i)=>i%3===0?[v*4,positions[i+2]*4]:[]),2))
 geo.setIndex(indices);geo.computeVertexNormals()
 const obj=mesh([sprung,wingF,wingR,steering][part],geo,[pearl,carbon,redTrim,machined,polar,black][material])
 obj.castShadow=part!==3;obj.receiveShadow=true
}
for(const p of [sprung,wingF,wingR,steering])collectRigid(p,o=>o.material!==ledTail&&o.material.map!==mirrorRT.texture)
// Lightweight detachable damage debris in world coordinates, no extra physics substeps.
const shardGeo8=new T.BufferGeometry()
shardGeo8.setAttribute('position',new T.Float32BufferAttribute([-.17,0,-.08,.14,.012,-.11,.04,.05,.22,-.1,-.035,.13],3))
shardGeo8.setIndex([0,1,2,0,2,3,1,0,3,1,3,2]);shardGeo8.computeVertexNormals()
const shards8=Array.from({length:18},(_,i)=>{
 const o=mesh(scene,shardGeo8,[carbon,pearl,redTrim][i%3]);o.visible=false;o.userData.dynamic8=true
 return {o,v:V(),w:V(),age:0,ground:0}
})
let shardCar8=null,serial8=0,time8=0
function fragments8(c){
 if(c!==shardCar8){shardCar8=c;serial8=c.hitSerial;time8=session;for(const a of shards8)a.o.visible=false}
 const dt=clamp(session-time8,0,.1);time8=session
 if(c.hitSerial!==serial8){
  serial8=c.hitSerial
  if(c.jolt>.10){
   const b=at(c.d,c.x,.5),a=path(c.d).ang-c.err
   for(let i=0;i<min(18,5+floor(c.jolt*24));i++){
    const q=shards8[i],s=c.hitSide||1
    q.o.position.copy(b).add(V(s*(.55+rnd()*.8),rnd()*.45,1.1*(rnd()-.5)))
    q.v.set(s*(1+rnd()*7)+sin(a)*c.v*.3,1+rnd()*5,-cos(a)*c.v*.48+(rnd()-.5)*8)
    q.w.set(6*rnd(),6*rnd(),9*rnd());q.o.rotation.set(rnd()*3,rnd()*3,rnd()*3);q.o.scale.setScalar(.45+rnd()*.75);q.age=1.5+rnd()*.65;q.ground=b.y-.46;q.o.visible=true
   }
  }
 }
 for(const q of shards8)if(q.o.visible){
  q.age-=dt;q.v.y-=9.81*dt;q.o.position.addScaledVector(q.v,dt)
  if(q.o.position.y<q.ground){q.o.position.y=q.ground;q.v.y=abs(q.v.y)*.25;q.v.x*=.8;q.v.z*=.8}
  q.o.rotation.x+=q.w.x*dt;q.o.rotation.y+=q.w.y*dt;q.o.rotation.z+=q.w.z*dt
  if(q.age<=0)q.o.visible=false
 }
}
