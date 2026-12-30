// The valley observation wheel. Welded truss, parallel rims and self-levelling glazed cabins.
const lookout6=group(),rot6=group(lookout6)
lookout6.position.set(-78,57,-326);lookout6.rotation.y=.46
const beam6=flat(0xffffff),blue6=flat(0x33ddee),rose6=flat(0xff7850)
const pod6=mat(0x133352,{metalness:.65,envMap:reflections,roughness:.27})
function bar6(parent,m,a,b,r){
 const v=b.clone().sub(a),p=mesh(parent,poleGeo,m)
 p.position.copy(a).lerp(b,.5);p.scale.set(r,v.length(),r);p.quaternion.setFromUnitVectors(V(0,1,0),v.normalize())
}
const point6=(a,r,z)=>V(r*cos(a),r*sin(a),z)
for(let sign of [-1,1]){
 for(let leg of [-1,1]){
 bar6(lookout6,steel,V(leg*18,-72,sign*14),V(0,0,sign*5),1.25)
 bar6(lookout6,beam6,V(leg*18,-72,sign*15.25),V(0,0,sign*6.23),.19)
 }
 for(let radius of [43.5,46]){
 let hoop=mesh(rot6,new T.TorusGeometry(radius,.33,5,120),radius>44?blue6:beam6,0,0,sign*1.95)
 }
 for(let j=0;j<60;j++){
 let t=TAU*j/60
 bar6(rot6,j%3?steel:rose6,point6(t,43.5,sign*1.95),point6(t+.05236,46,sign*1.95),.174)
 bar6(rot6,beam6,point6(t+.05236,46,sign*1.95),point6(t+.10472,43.5,sign*1.95),.11)
 if(!(j%2))bar6(rot6,j%6?aluminium:blue6,V(0,0,sign*5),point6(t,44,sign*1.92),.109)
 }
}
bar6(rot6,rose6,V(0,0,-6),V(0,0,6),3.12)
const cabins6=new T.InstancedMesh(new T.SphereGeometry(1,10,7),pod6,30),strips6=new T.InstancedMesh(new T.SphereGeometry(1,12,4),rose6,30)
rot6.add(cabins6,strips6)
for(const l of [rot6,lookout6])collectRigid(l,o=>!o.isInstancedMesh)
let cabFrame6=-1
function updateFestival6(){
 const a=session*.038
 lookout6.visible=camera.position.distanceToSquared(lookout6.position)<730**2
 if(!lookout6.visible||cabFrame6===floor(session*20))return
 cabFrame6=floor(session*20);rot6.rotation.z=a
 beam6.color.setScalar(night5.value?2.45:.93)
 blue6.color.setRGB(.02,night5.value?2.4:.61,night5.value?3.7:.88)
 rose6.color.setRGB(night5.value?4.7:1,.24,.05)
 for(let j=0;j<30;j++){
  const t=TAU*j/30;tmp.position.set(47.2*cos(t),47.2*sin(t),0);tmp.rotation.set(0,0,-a);tmp.scale.set(1.95,1.79,3.54)
  tmp.updateMatrix();cabins6.setMatrixAt(j,tmp.matrix)
  tmp.scale.set(2.07,.35,3.61);tmp.updateMatrix();strips6.setMatrixAt(j,tmp.matrix)
 }
 cabins6.instanceMatrix.needsUpdate=strips6.instanceMatrix.needsUpdate=true
}
// Silk-screen print, translucent gold crowns and a satin topcoat.
const goldStripe6=mat(0xff8c29,{metalness:.63,roughness:.21,envMap:reflections,side:T.DoubleSide})
const flake6=tex(canvas(256,256,(g,w,h)=>{
 const im=g.createImageData(w,h)
 for(let j=0;j<im.data.length;j+=4){
 im.data[j]=123+10*rnd();im.data[j+1]=123+10*rnd();im.data[j+2]=255;im.data[j+3]=255
 }
 g.putImageData(im,0,0)
}))
flake6.colorSpace=T.NoColorSpace;flake6.repeat.set(18,18)
pearl.clearcoatNormalMap=flake6;pearl.clearcoatNormalScale.set(.27,.27)
pearl.clearcoatRoughness=.075;pearl.metalness=.45
// Additional long strip reflections from track lights.
const stripTex6=reflections.image.getContext('2d')
for(let s of [28,201,544,891]){
 const gradient=stripTex6.createLinearGradient(0,130,0,237)
 gradient.addColorStop(0,'#101d3577');gradient.addColorStop(.8,'#26445d');gradient.addColorStop(1,'#0d131e')
 stripTex6.fillStyle=gradient;stripTex6.fillRect(s,130,106,108)
 stripTex6.fillStyle='#feffff';stripTex6.fillRect(s,171,103,7);stripTex6.fillRect(s,179,103,2)
 stripTex6.fillStyle='#ff9649';stripTex6.fillRect(s,225,103,4)
 for(let j=0;j<10;j++){stripTex6.fillStyle='#b8e3ff';stripTex6.fillRect(s+j*11,205,5,5)}
}
reflections.needsUpdate=true
// Direction markers facing the braking zone, positioned outside the racing surface.
const boards6=[-1,1].map(side=>flat(0xffffff,{map:tex(canvas(512,128,(g,w,h)=>{
 g.fillStyle='#06121b';g.fillRect(0,0,w,h)
 for(let j=0;j<6;j++){
 const x=42+j*85;g.beginPath();g.moveTo(x-side*18,16);g.lineTo(x+side*15,64);g.lineTo(x-side*18,112)
 g.lineWidth=18;g.strokeStyle=j<2?'#f7ead5':'#ff751b';g.stroke()
 }
 g.fillStyle='#ec7523';g.fillRect(0,0,w,4);g.fillRect(0,h-4,w,4)
}),false)}))
for(const d of turns){
 const radius6=bend(d)
 if(abs(radius6)<.008)continue
 const s=-Math.sign(radius6)
 for(let k=0;k<3;k++){
 const u=d-5+k*10,x=s*(profile(u,s)+.55)
 const pivot=at(u,x,1.52),eye=at(d-55,0,1.1),ang=atan2(eye.x-pivot.x,eye.z-pivot.z)
 inst(unit,boards6[s<0?1:0],pivot,[3.45,.86,1],ang)
 block(u,x,.73,.11,1.46,.11,steel)
 }
}
// Split-tone paint with tyre scuffs and rubber crumbs.
const curbCanvas6=stripes.map.image,brush6=curbCanvas6.getContext('2d')
for(let i=0;i<3200;i++){
 const y=rnd()*512,x=rnd()*128
 brush6.fillStyle=i%4?'#12121a1d':'#fffafa14';brush6.fillRect(x,y,.5+rnd()*2,1+rnd()*15)
}
for(let j of [0,256]){brush6.fillStyle='#151a2266';brush6.fillRect(0,j,128,5);brush6.fillStyle='#fefefe44';brush6.fillRect(0,j+6,128,3)}
stripes.map.needsUpdate=true
bake()

lookout6.visible=false;

// The sky and pit roof share one prefiltered reflection across all paint layers.
pendingTextures.push(pendingTextures[0].then(()=>{
 const image=reflections.image,g=image.getContext('2d')
 if(!skyTex.image||!skyTex.image.width)return
 g.save();g.scale(image.width/1024,image.height/512)
 g.drawImage(skyTex.image,0,0,1024,383)
 const ground=g.createLinearGradient(0,248,0,512)
 for(const [t,col] of [[0,'#202930'],[.11,'#767a80'],[.38,'#414550'],[1,'#11161e']])ground.addColorStop(t,col)
 g.fillStyle=ground;g.fillRect(0,248,1024,264)
 for(const x of [25,550]){
  for(let i=0;i<36;i++){
   const h=Math.sin(Math.PI*i/36)*34
   g.fillStyle=i%4?'#273644':'#506171';g.fillRect(x+10*i,246-h,10,h+4)
   g.fillStyle='#cecfc9';g.fillRect(x+10*i,245-h,10,3)
   g.fillStyle='#131b22';g.fillRect(x+10*i,247-h,1,h)
  }
  g.fillStyle='#dfded4';g.fillRect(x,265,366,3)
 }
 g.fillStyle='#fffbec';g.fillRect(377,166,35,12)
 g.restore();reflections.needsUpdate=true
}))
