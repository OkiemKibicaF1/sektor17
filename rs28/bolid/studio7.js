const pitColor7=flat(0x5bffe0),amber7=flat(0xffad33),bay7=mat(0x1b2533),suit7=mat(0x127575),visor7=mat(0x142536,{envMap:reflections,metalness:.78,roughness:.13})
for(const [id,p,i] of details7){
 if(id<5)continue
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(p.flatMap((v,n)=>n%3===0?[v*15,p[n+1]*15]:[]),2))
 geo.setIndex(i);geo.computeVertexNormals()
 const m=[pearl,carbon,redTrim,polar,lagoon,cuffs6,navy,redTrim,canopy,pitColor7][id]
 if(id>=8){for(let d=-192;d<=156;d+=12)inst(geo,m,at(d,21.5),[1,1,1],path(d).ang)}
 else mesh(id<3?sprung:id<5?wingF:steering,geo,m)
}
for(const parent of [wingF,sprung])collectRigid(parent,o=>o.material!==ledTail)
const boards7=ad('› › ›','#10373a','#5effdf')
ribbon(-252,504,12.88,21.5,.049,asphalt,13,1).receiveShadow=true
ribbon(-410,158,d=>half(d,1),d=>mix(half(d,1)+.15,21.5,clamp((d+410)/158,0,1)),.039,asphalt,7,2)
ribbon(252,52,d=>half(d,1),d=>mix(21.5,half(d,1)+.15,clamp((d-252)/52,0,1)),.039,asphalt,4,2)
for(const x of [13.28,18.06])ribbon(-224,448,x,x+.125,.065,white,3)
for(const s of [-1,1]){
 const p=d=>13.3-5.3*clamp((abs(d)-175)/74,0,1)
 ribbon(s>0?175:-249,74,d=>p(d),d=>p(d)+.2,.068,white,1)
 for(let j=0;j<10;j++)block(s*(179+j*6.6),p(s*(179+j*6.6))+.41,.075,.27,.03,3.8,amber7)
}
for(let s=-183;s<170;s+=12){
 block(s,20.05,.076,4,.03,.105,white)
 block(s,19.5,4.02,.1,.11,11,led)
}
block(-24,19.44,.079,2.9,.05,6.1,bay7)
for(const j of [-1,1])block(-24,19.44+j*1.35,.116,.14,.026,6,amber7)
for(const d of [-310,-249]){
 block(d,11.4,1.43,.091,3,.12,aluminium)
 billboard(d-.15,11.4,2.68,4.5,1.05,boards7)
}
billboard(-20,19.6,3.38,4.4,.91,boards7)
for(const i of [-1,1])block(-20,19.6+i*1.9,3.9,.045,1.12,.045,steel)
for(let d=-158;d<165;d+=26){
 if(abs(d+24)<14)continue
 for(let j=0;j<4;j++)inst(poleGeo,rubber,at(d,21.7,.24+j*.36),[.36,.35,.36])
 block(d+1.4,21.6,.6,.81,1.1,1.55,graphite)
 for(let j=0;j<6;j++)block(d+1.4,21.18,.34+j*.125,.05,.026,1.46,aluminium)
}
const urban7=[3,9].includes(raceID)
const stone7=[mat(0xbcad9d),mat(0xa6b8bf),mat(0x647882)]
if(false){
 for(let d=344;d<L-325;d+=26){
 const s=bend(d)>0?-1:1
 if(abs(bend(d))>.015)continue
 const x=s*(profile(d,s)+14),h=10+floor(rnd()*10)*3,m=stone7[floor(rnd()*3)]
 block(d,x,(h-7)*.5,19,h+7,19,m)
 for(let y=3;y<h;y+=3){
 block(d,x-s*9.56,y,.21,1.9,18,facade)
 block(d,x-s*9.8,y-1.11,1.35,.22,19,white)
 for(let j=-1;j<2;j++)block(d+j*5.2,x-s*9.68,y,.2,2,1.05,m)
 }
 block(d,x,h,20,.78,20,graphite)
 }
}
if(raceID===6||raceID===10){grass.color.setHex(0xf8ddaa);turf.map=sand.map;grass.map=noise(256,256,[182,145,111],44);grass.map.repeat.set(78,95)}
const sign7=ad('','#101929','#f4f9ff')
for(let j=0;j<turns.length;j++){
 const d=turns[j],s=bend(d)>0?-1:1

}
if([4,7,11].includes(raceID)){
 for(let i=0;i<2;i++){
 let d=turns[1+i*3]+50
 for(let k=0;k<8;k++){
 const u=d+k*7
 const pts=Array.from({length:15},(_,j)=>at(u,12*cos(PI*j/14),.2+10*sin(PI*j/14)))
 for(let j=1;j<pts.length;j++)strut(pts[j-1],pts[j],.23,j%3?steel:wayLight)
 }
 }
}
bake()
const bootShadow16=flat(0x090b10,{depthWrite:false,transparent:true,map:tex(canvas(64,64,c=>{
 const fade=c.createRadialGradient(32,32,1,32,32,32);fade.addColorStop(0,'#000c');fade.addColorStop(1,'#0000');c.fillStyle=fade;c.fillRect(0,0,64,64)
}))})

// Service choreography in pit coordinates. Never writes to the simulation.
const crew27=(()=>{
 const root=group(),batches=new Map(),tmp=new T.Object3D(),up=V(0,1,0),dir=V()
 root.position.copy(at(-24,19.4,.09));root.rotation.y=path(-24).ang;root.visible=false
 const suit=mat(0xffffff,{roughness:.82}),shell=mat(0xffffff,{roughness:.24,metalness:.27,envMap:reflections,envMapIntensity:.54})
 const visor=mat(0xffffff,{roughness:.15,metalness:.62,envMap:reflections,envMapIntensity:1.2})
 const round=new T.SphereGeometry(1,16,12),rod=new T.CylinderGeometry(1,1,1,16),sleeve=new T.CylinderGeometry(.8,1,1,12),shade=new T.PlaneGeometry()
 const dark=0x151925,red=0xe0192c,black27=0x080c13,ice=0xe4e9ef,steel27=0x8491a2
 function place27(geo,m,c){
  const key=geo.id+'_'+m.id
  let inst=batches.get(key)
  if(!inst){
   inst=new T.InstancedMesh(geo,m,800);inst.count=0;inst.frustumCulled=false;inst.receiveShadow=true;inst.castShadow=m!==bootShadow16
   inst.instanceMatrix.setUsage(T.DynamicDrawUsage);root.add(inst);batches.set(key,inst)
  }
  tmp.updateMatrix();inst.setMatrixAt(inst.count,tmp.matrix);inst.setColorAt(inst.count++,paint27.setHex(c))
 }
 const paint27=new T.Color()
 function shape(x,y,z,w,h,d,c,m=suit,rot=0,geo=round){
  tmp.position.set(x,y,z);tmp.rotation.set(0,0,rot);tmp.scale.set(w,h,d);place27(geo,m,c)
 }
 function link(a,b,r,c,m=suit,geo=rod){
  dir.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);tmp.scale.set(r,dir.length()+.002,r)
  tmp.position.set(...a).addScaledVector(dir,.5);tmp.quaternion.setFromUnitVectors(up,dir.normalize());place27(geo,m,c)
 }
 function shadow27(x,z,w,h){
  tmp.position.set(x,.023,z);tmp.rotation.set(-PI/2,0,0);tmp.scale.set(w,h,1);place27(shade,bootShadow16,0xffffff)
 }
 const point=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t))
 function person(s,x,z,lean,hands,gun){
  const hip=[s*x,.53,z],chest=[s*(x-.16-lean*.17),.956-.132*lean,z],head=[chest[0]-.112*s,chest[1]+.211,z]
  const [u,v]=chest,[hx,hy]=head
  shadow27(hip[0],z,1.58,1.22)
  shape(...hip,.193,.165,.215,dark)
  link(hip,chest,.183,dark,suit,sleeve)
  shape(u+.054*s,v-.107,z,.18,.27,.25,gun?red:dark,suit,s*(.42+.32*lean))
  shape(u+.183*s,v-.131,z,.057,.164,.188,gun?dark:red,suit,s*(.42+.32*lean))
  link(point(hip,chest,.13),point(hip,chest,.24),.196,black27)
  link(point(hip,chest,.26),point(hip,chest,.295),.187,ice)
  shape(u,v+.04,z,.156,.096,.172,black27)
  shape(hx,hy,z,.153,.164,.15,gun?ice:red,shell,s*.34)
  shape(hx-.065*s,hy-.067,z,.143,.098,.147,gun?ice:red,shell,s*.32)
  shape(hx-.093*s,hy-.012,z,.134,.09,.171,black27,shell,s*.36)
  shape(hx-.109*s,hy-.013,z,.13,.072,.169,0x40668c,visor,s*.36)
  shape(hx-.075*s,hy+.095,z,.112,.028,.096,dark,shell,s*.36)
  for(const a of [-1,1]){
   shape(hx-.072*s,hy+.072,z+a*.085,.084,.013,.043,gun?red:ice,shell,s*.34)
   shape(u+.207*s,v-.127,z+.105*a,.018,.118,.016,ice,suit,s*(.42+.32*lean))
   const knee=[s*(x-(a<0?.29:.12)),a<0?.397:.116,z+a*.167],boot=[s*(x+(a<0?-.3:.32)),.086,z+.17*a]
   link([hip[0],hip[1],z+.097*a],knee,.124,dark,suit,sleeve);shape(...knee,.111,.113,.1,black27)
   link(knee,boot,.096,dark,suit,sleeve)
   shape(...boot,.172,.074,.091,black27);shape(boot[0],.035,boot[2],.172,.019,.085,0x353b46)
   shape(hx+.01*s,hy-.021,z+a*.156,.048,.052,.014,black27,shell)
   shape(hx+.01*s,hy-.021,z+a*.17,.026,.026,.008,steel27,shell)
   const shoulder=[u,v,z+a*.209],wrist=hands[a<0?0:1],elbow=point(shoulder,wrist,.48)
   elbow[0]+=.095*s;elbow[1]-=.092;elbow[2]+=a*.12
   shape(...shoulder,.118,.109,.098,red)
   link(shoulder,elbow,.092,dark,suit,sleeve)
   link(shoulder,point(shoulder,elbow,.37),.095,red)
   link(point(shoulder,elbow,.38),point(shoulder,elbow,.46),.092,ice)
   shape(...elbow,.079,.081,.081,black27)
   link(elbow,wrist,.076,dark,suit,sleeve)
   link(point(elbow,wrist,.7),point(elbow,wrist,.82),.068,red)
   shape(...wrist,.081,.068,.071,black27)
   shape(wrist[0],wrist[1]+.046,wrist[2],.058,.026,.054,red)
  }
 }
 const cars=[]
 function duplicate(o,band){
  let a=o.isMesh?new T.Mesh(o.geometry,o.material===sidewall?band:o.material):new T.Group()
  a.position.copy(o.position);a.quaternion.copy(o.quaternion);a.scale.copy(o.scale);a.castShadow=a.isMesh;a.receiveShadow=a.isMesh
  for(const kid of o.children)a.add(duplicate(kid,band))
  return a
 }
 const colors=[0xff3035,0xffd322,0xf2f5fc]
 function init(){
  for(const w of wheels){
   const band=sidewall.clone(),spare=duplicate(w.userData.rotor,band)
   const used=sidewall.clone(),old=duplicate(w.userData.rotor,used)
   const loose=w.children.filter(m=>m.isMesh&&(m.material===sidewall||m.material===black))
   for(const m of loose){spare.add(duplicate(m,band));old.add(duplicate(m,used))}
   root.add(spare,old);cars.push({w,band,spare,old,used,loose})
  }
 }
 const ease=t=>{t=clamp(t,0,1);return t*t*(3-2*t)}
 let last=false
 return c=>{
  const active=!!(started&&c.pit&&abs(gap(c.d,-24))<35)
  root.visible=active
  if(!active){if(last)for(const {w,loose} of cars){w.userData.rotor.visible=true;for(const m of loose)m.visible=true};last=false;return}
  last=true
  if(!cars.length)init()
  for(const obj of batches.values())obj.count=0
  const working=c.service>0,passed=c.pit.done,elapsed=working?c.pit.duration-c.service:0
  const t=passed?2.65:working?clamp(2.65-c.service,0,2.65):0
  const lift=working?ease(min(elapsed,c.service)/.285):0
  const reach=passed?0:working?1-ease((t-2.18)/.45):ease(1-abs(gap(c.d,-24))/5)
  const travel=abs(gap(c.d,-24)),retreat=(1-reach)*.54
  if(working){
   // Track a single corner through release, wheel exchange and final torque.
   const f=t/2.65
   camera.fov=2*Math.atan(.385*max(1,1.64/camera.aspect))*180/PI;camera.updateProjectionMatrix()
   camera.position.copy(V(-3.32+.51*f,1.82+.37*f,-4.58+.18*f).applyQuaternion(root.quaternion).add(root.position))
   camera.lookAt(V(-1.19,.585,-1.62).applyQuaternion(root.quaternion).add(root.position))
   player.helmet.visible=true;pod15.visible=true
  }
  if(working){
   for(const a of [-1,1]){
    const j=a<0?-2.66:2.06,base=j+a*(.57+(1-reach)*1.5)
    shadow27(0,base,.86,1.14)
    link([-.205,.077,base],[.205,.077,base],.049,steel27,shell)
    for(const k of [-1,1]){
     link([k*.17,.077,base],[k*.223,.077,base],.076,black27)
     link([k*.119,.077,base],[k*.085,.056+lift*.092,base-a*.57],.041,red,shell)
    }
    link([0,.076,base],[0,.66-.21*lift,base+a*.53],.027,steel27,shell)
    link([-.17,.66-.21*lift,base+a*.53],[.17,.66-.21*lift,base+a*.53],.029,black27)
   }
  }
  for(const {w,band,spare,loose,old,used} of cars){
   const s=Math.sign(w.position.x),z=w.position.z,x=abs(w.position.x),h=.372+.092*lift
   const pull=ease((t-.43)/.38),out=ease((t-.71)/.55),into=ease((t-1.02)/.55),push=ease((t-1.53)/.4)
   const off=working&&t>.43&&t<1.93
   w.userData.rotor.visible=!off
   const fresh=t>=1.93
   const oldX=x+.556*pull+.171*out+retreat,oldZ=z+out*.974,oldY=h+.083*pull-.094*out
   const newX=x+.556*(1-push)+.171*(1-into)+retreat,newZ=z-(1-into)*.974,newY=h+.079*(1-push)-.09*(1-into)
   const draw=(sp,X,Y,Z,k)=>{sp.position.set(s*X,Y,Z);sp.rotation.set(k*.71,0,0);shadow27(s*X,Z,1.04,1.13)}
   for(const m of loose)m.visible=!off
   old.visible=t>.43;spare.visible=!fresh
   if(old.visible)draw(old,oldX,oldY,oldZ,out)
   if(spare.visible)draw(spare,newX,newY,newZ,into)
   if(!passed)used.color.copy(sidewall.color)
   band.color.setHex(colors[c.pit.target])
   if(off){
    link([s*(x-.19),h,z],[s*(x+.035),h,z],.158,0x343842,shell)
    link([s*x,h,z],[s*(x+.139),h,z],.046,0xb6bac3,shell)
    shape(s*x,h+.006,z+.132,.068,.098,.043,red,shell)
   }
   const back=ease((t-.32)/.28)*(1-ease((t-1.82)/.24))
   const nozzle=x+.21+.76*back+retreat+.25*(1-reach),y=h+.184*back+.085*(1-reach)
   const axis=d=>[s*(nozzle+d),y,z]
   person(s,nozzle+.773,z,reach,[[s*(nozzle+.32),y-.081,z-.05],[s*(nozzle+.169),y+.041,z+.058]],true)
   link(axis(0),axis(.135),.043,steel27,shell);link(axis(.095),axis(.338),.079,black27)
   link(axis(.148),axis(.27),.082,red,shell);link(axis(.29),axis(.355),.072,steel27,shell)
   link(axis(.31),[s*(nozzle+.38),y-.189,z],.04,black27)
   let prev=[s*(nozzle+.38),y-.189,z]
   for(let j=1;j<=9;j++){
    const a=j/9,end=[s*(nozzle+.38+1.4*a),.031+(y-.22)*(1-a)**6,z-.29*sin(a*PI)]
    link(prev,end,.014,0x22252c);prev=end
   }
   for(const a of [-1,1]){
    const grab=a===1?ease((t-.06)/.32)*(1-ease((t-1.36)/.47)):1-ease((t-1.95)/.39)
    const X=a===1?oldX:newX,Y=a===1?oldY:newY,Z=a===1?oldZ:newZ
    const down27=a===1?out:1-into
    const bodyX=1.09+.37*down27+retreat,bodyZ=z+a*(.85+.65*down27)
    const hand=(k)=>point([s*bodyX,.46,bodyZ-a*.34],[s*(X+k*.126),Y+.22,Z+a*.229],grab)
    person(s,bodyX,bodyZ,grab,[hand(-1),hand(1)],false)
   }
  }
  if(t>=1.93)sidewall.color.setHex(colors[c.pit.target])
  for(const inst of batches.values()){inst.instanceMatrix.needsUpdate=true;inst.instanceColor.needsUpdate=true}
 }
})()
const haze7=tex(canvas(64,64,g=>{let b=g.createRadialGradient(32,32,1,32,32,32);b.addColorStop(0,'#fff');b.addColorStop(1,'#fff0');g.fillStyle=b;g.fillRect(0,0,64,64)}),false)
const smoke7=Array.from({length:22},()=>{let o=new T.Sprite(new T.SpriteMaterial({map:haze7,depthWrite:false,transparent:true}));scene.add(o);o.visible=false;return o})
function animateStudio7(c){
 const lift7=c.pit&&c.pit.duration&&c.service>0?clamp(min(c.pit.duration-c.service,c.service)*3.2,0,1):0
 if(c.pit){
  const dy=.078*clamp((c.x-8)/5,0,1)+.092*lift7
  player.p.position.y+=dy
  if(view<3&&!down('KeyV'))camera.position.y+=dy
 }
 crew27(c)
 for(let j=0;j<smoke7.length;j++){
 const o=smoke7[j],u=(session*1.87+j*.381)%1,k=c.skidF>c.skidR?c.skidF:max(c.skidR,c.spinAmt*.72)
 o.visible=started&&k>.15&&c.v>1.5
 if(!o.visible)continue
 o.position.set((j%2?1:-1)*(.86+.5*u),.075+.74*u,(c.skidF>c.skidR?-1.56:1.75)+u*c.v*.19).applyQuaternion(player.p.quaternion).add(player.p.position)
 o.scale.setScalar(.32+u*1.66);o.material.opacity=.38*k*(1-u)
 }
}
