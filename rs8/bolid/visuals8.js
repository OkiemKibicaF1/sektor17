// RS8: new Blender geometry, independent wings and steering, no old layered bodywork.
for(const p of [sprung,wingF,wingR])for(const o of [...p.children]){
 if(o.isMesh&&o.material!==ledTail&&o.material.map!==mirrorRT.texture)p.remove(o)
}
for(const [part,material,positions,indices] of carMesh8){
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(positions.flatMap((v,i)=>i%3===0?[v*4,positions[i+2]*4]:[]),2))
 geo.setIndex(indices);geo.computeVertexNormals()
 const obj=mesh([sprung,wingF,wingR,steering][part],geo,[pearl,carbon,redTrim,machined,polar,black][material])
 obj.castShadow=part!==3;obj.receiveShadow=true
}
for(const s of [-1,1]){
 for(const z of [-1.69,1.73]){
  for(const y of [.23,.47])for(const f of [-1,1])tube(sprung,carbon,[s*.18,y+.02,z+f*.42],[s*.73,y,z],.021,12)
  tube(sprung,machined,[s*.22,.54,z+.16],[s*.72,.22,z],.017,12)
 }
 tube(sprung,carbon,[s*.31,.58,-.38],[s*.59,.78,-.77],.021,12)
 const points=[[s*.09,.689,-.85],[s*.24,.732,-.76],[s*.345,.674,-.49],[s*.355,.644,-.22],[s*.31,.62,.20]]
 mesh(sprung,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>V(...p))),26,.03,8,false),polar)
 tube(sprung,polar,[s*.14,.35,-.65],[s*.14,.35,.2],.04)
 tube(sprung,machined,[s*.30,.32,1.30],[s*.16,.39,1.62],.045,16)
}
// Visible carbon panel joints, thin livery stripes and titanium fasteners.
for(const s of [-1,1]){
 const joint8=[[-.48,s*.785,.487],[-.12,s*.804,.442],[.29,s*.782,.417],[.76,s*.675,.36],[1.22,s*.53,.30],[1.65,s*.34,.25]].map(([z,x,y])=>V(x,y,z))
 mesh(sprung,new T.TubeGeometry(new T.CatmullRomCurve3(joint8),25,.006,6,false),polar)
 const stripe8=[[-1.88,s*.11,.649],[-1.35,s*.14,.735],[-.95,s*.18,.765],[-.71,s*.20,.738]].map(([z,x,y])=>V(x,y,z))
 mesh(sprung,new T.TubeGeometry(new T.CatmullRomCurve3(stripe8),20,.009,6,false),redTrim)
 for(let j=0;j<4;j++)oval(sprung,machined,s*(.70-j*.035),.154,.54+j*.16,.008,.004,.008)
 const lower8=[[-2.98,s*.29,.112],[-2.96,s*.56,.129],[-2.92,s*.77,.15],[-2.89,s*.93,.168]].map(([z,x,y])=>V(x,y,z))
 mesh(wingF,new T.TubeGeometry(new T.CatmullRomCurve3(lower8),20,.012,6,false),carbon)
}
const exhaust8=mesh(sprung,new T.CylinderGeometry(.065,.065,.09,24,1,true),machined,0,.357,2.13)
exhaust8.rotation.x=PI/2
printPanel(wingR,0,1.118,2.405,1.05,.098,0,script('SEKTOR 17','#00000000','#ffffff'),-.37)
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
