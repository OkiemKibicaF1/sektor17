// Spectator embankment and marshal station at the valley compression
if(raceID===0){
 const personGeo15=new T.IcosahedronGeometry(1,0)
 const navy=mat(0x152134),iron=mat(0x474e51),skin=mat(0xc08a67),orange=mat(0xff4907)
 const row=[0xc21629,0xe10119,0xf2760e,0x1348a1,0xfaf1ee,0x1d2123,0xffdb39].map(c=>mat(c))
 const bank=d=>Math.min(1,(d-630)/35,(825-d)/38)
 ribbon(630,195,d=>-profile(d,-1)-.44,d=>-profile(d,-1)-26,(d,j)=>j?bank(d)*11:-.14,turf,19,1).receiveShadow=true
 function person(d,x,y,m,size){
  const pos=at(d,x,y)
  const part=(material,h,w,H,depth)=>inst(personGeo15,material,pos.clone().add(V(0,h*size,0)),[w*size,H*size,depth*size],path(d).ang)
  part(navy,.49,.15,.55,.185);part(m,1.105,.18,.42,.273);part(skin,1.602,.113,.154,.119);part(m,1.705,.127,.067,.135)
 }
 for(let r=0;r<5;r++)for(let i=0;i<135;i++){
  const d=662+i*.85+rnd()*.27,t=2.3+1.25*r
  if(rnd()<.16)continue
  person(d,-profile(d,-1)-t,bank(d)*.43*(t-.44)-.16,row[floor(rnd()*7)],.82+.25*rnd())
 }
 for(let d=672;d<777;d+=12){
  let x=-profile(d,-1)-7
  block(d,x,5.3,.062,6,.062,aluminium)
  for(let i=0;i<11;i++)for(let j=0;j<2;j++)
   block(d+i*.183,x+.21*sin(.54*i),7.94-.57*j-.12*sin(.57*i),.059,.58,.205,j?row[1]:row[(d/12)%2?4:6],-.54*cos(.54*i))
 }
 let d=720,x=profile(d,1)+2.81
 block(d,x,.4,4,1.68,5,cement)
 block(d,x,1.27,4.7,.18,5.5,navy)
 for(const i of [-1,1])for(const j of [-1,1])block(d+2.3*i,x+1.88*j,2.52,.11,2.5,.11,iron)
 block(d,x,3.8,4.9,.26,6,navy)
 block(d,x,3.94,5,.06,6.1,orange)
 block(d,x+1.96,2.5,.09,2.6,4.8,stone)
 for(let i=-1;i<=1;i++)person(d+i*1.35,x-1.28,1.3,orange,1)
 d=793
 const l=-profile(d,-1)-.6,r=profile(d,1)+.6
 for(let a of [l,r])block(d,a,3.55,.59,8.9,.97,iron)
 block(d,(r+l)/2,7.37,r-l+1,2.56,1,iron)
 billboard(d-.56,(r+l)/2,7.37,r-l+1,2.48,ads[0])
 bake()
}
function season13(c){
 carLight16.value=started?(.94-.71*night5.value-.17*rsBlue.value)*(1.-pearl.roughness*.85):-1
 const m=window.paint13
 window.env15.value=started?c.d:0
 m.roughness=Math.max(.116,pearl.roughness*.86);m.metalness=pearl.metalness;m.envMapIntensity=pearl.envMapIntensity*.84
 m.clearcoat=pearl.roughness>.6?.13:.98
 if(!classic21&&!raceID&&started&&$('hour').selectedIndex===0){
  sunAxis.set(119,18,0)
  glow.position.copy(sunAxis).normalize().multiplyScalar(1180)
  sun.position.copy(shell.position).add(sunAxis)
  sun.color.setHex(0xffd9a1);sun.intensity=3.47
  scene.fog.color.setHex(0xe4c6a9);scene.fog.density=.00142;skyUniform.value=.44
 }
}
