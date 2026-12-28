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
const boards7=ad('BOX    /    17    ›','#10373a','#5effdf')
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
const sign7=ad(place+'　 /　 SEKTOR 17','#101929','#f4f9ff')
for(let j=0;j<turns.length;j++){
 const d=turns[j],s=bend(d)>0?-1:1
 if(abs(bend(d))<.021)billboard(d,s*(profile(d,s)+1),2,11,1.2,sign7,-s*1.01)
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
const crew7=group(),members7=[]
crew7.position.copy(at(-24,19.4,.1));crew7.rotation.y=path(-24).ang
for(const s of [-1,1])for(const z of [-1.69,1.73]){
 const g=group(crew7);g.rotation.y=s>0?0:PI
 const hip=[.03,.51,0],neck=[-.17,1.03,0]
 tube(g,suit7,hip,neck,.19,16);oval(g,suit7,-.14,.93,0,.196,.24,.235)
 oval(g,pearl,-.21,1.21,0,.16,.17,.155);oval(g,visor7,-.303,1.22,0,.09,.072,.15)
 for(const a of [-1,1]){
 const knee=[-.18,.23,.145*a],boot=[.24,.08,a*.164],elbow=[-.32,.745,a*.253],wrist=[-.565,.4,.066*a]
 tube(g,graphite,hip,knee,.119);tube(g,suit7,knee,boot,.096);oval(g,black,...boot,.145,.082,.099)
 tube(g,suit7,[-.14,.943,.163*a],elbow,.087);tube(g,navy,elbow,wrist,.067);oval(g,black,...wrist,.081,.082,.062)
 }
 tube(g,steel,[-.72,.39,0],[-.47,.39,0],.07)
 collectRigid(g,()=>true);members7.push({g,s,z})
}
const haze7=tex(canvas(64,64,g=>{let b=g.createRadialGradient(32,32,1,32,32,32);b.addColorStop(0,'#fff');b.addColorStop(1,'#fff0');g.fillStyle=b;g.fillRect(0,0,64,64)}),false)
const smoke7=Array.from({length:22},()=>{let o=new T.Sprite(new T.SpriteMaterial({map:haze7,depthWrite:false,transparent:true}));scene.add(o);o.visible=false;return o})
function animateStudio7(c){
 crew7.visible=!!(c.pit&&abs(gap(c.d,-24))<90&&!c.pit.done)
 if(crew7.visible)for(const {g,s,z} of members7){
 const t=clamp(min(1-abs(gap(c.d,-24))/7,c.service>0?c.service*2:1),0,1)
 g.position.set(s*(2.62-.94*t),.013*sin(session*11),z);g.rotation.z=s*t*.064
 }
 const lift7=c.pit&&c.pit.duration&&c.service>0?clamp(min(c.pit.duration-c.service,c.service)*3.2,0,1):0
 if(c.pit)player.p.position.y+=.078+.092*lift7
 for(const wheel of wheels){
 if(wheel.userData.originX===undefined)wheel.userData.originX=wheel.position.x
 const x=wheel.userData.originX
 wheel.position.x=x+Math.sign(x)*.39*lift7*clamp(1-abs(c.service-1.6),0,1)
 }
 if(c.pit&&c.service>0&&c.service<1.6)sidewall.color.setHex([0xff392a,0xffdb14,0xeaf0f4][c.pit.target])
 for(let j=0;j<smoke7.length;j++){
 const o=smoke7[j],u=(session*1.87+j*.381)%1,k=c.skidF>c.skidR?c.skidF:max(c.skidR,c.spinAmt*.72)
 o.visible=started&&k>.15&&c.v>1.5
 if(!o.visible)continue
 o.position.set((j%2?1:-1)*(.86+.5*u),.075+.74*u,(c.skidF>c.skidR?-1.56:1.75)+u*c.v*.19).applyQuaternion(player.p.quaternion).add(player.p.position)
 o.scale.setScalar(.32+u*1.66);o.material.opacity=.38*k*(1-u)
 }
}
