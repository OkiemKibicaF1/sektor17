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
if(false)for(const s of [375,L*.35,L*.68]){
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
 // Curbs remain red and white; only the venue accent changes.
}

// A second, broad frequency breaks up the repeated grass texture. Height is unchanged.
{
 const hue=climate23?climate23[1]:[0x799147,0x899f52,0x687541,0x847872,0x978945,0x60843f,0xe2c293,0x777e47,0x9ca663,0x746e6b,0xc38953,0x4a692e,0x688d61][raceID]
 const land82=new T.Color(hue)
 grass.color.copy(land82);palette5[duskMaterials.indexOf(grass)].copy(land82)
 grass.onBeforeCompile=sh=>{
  sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`
   float grain82=texture2D(map,vMapUv).g;
   float mottling82=texture2D(map,vMapUv*.094).g;
   float low82=sin(vMapUv.x*.87+sin(vMapUv.y*.39))*cos(vMapUv.y*.96+sin(vMapUv.x*.73));
   diffuseColor.rgb*=.54+grain82*1.1+mottling82*.83+.24*low82;
  `)
 }
 if(dry82||sea82||street82){
  const prev=sky.material.onBeforeCompile
  sky.material.onBeforeCompile=sh=>{
   prev(sh)
   sh.fragmentShader=sh.fragmentShader.replace('vec3 horizon =',`
    float alt82=max(0.,vMapUv.y-.333);
    float ridge82=.016+.007*sin(vMapUv.x*104.)+.002*sin(vMapUv.x*335.);
    vec3 clear82=mix(vec3(${dry82?'1.,.844,.605':'.79,.889,.968'}),vec3(.11,.38,.77),1.-exp(-alt82*16.));
    float brightness82=dot(texture2D(map,vec2(vMapUv.x,.66+.31*min(1.,alt82*2.))).rgb,vec3(.24,.62,.14));
    vec3 clouds82=mix(clear82,vec3(1.),.61*smoothstep(.57,.99,brightness82)*smoothstep(.035,.18,alt82));
    diffuseColor.rgb=mix(vec3(${dry82?'.61,.426,.29':sea82?'.18,.40,.55':'.32,.397,.484'}),clouds82,smoothstep(${sea82?'0.,.002':'ridge82-.002,ridge82+.001'},alt82));
    vec3 horizon =`)
  }
  sky.scale.y=.98
 }
 const oldRoad82=asphalt.onBeforeCompile
 asphalt.onBeforeCompile=sh=>{
  oldRoad82(sh)
  sh.fragmentShader=sh.fragmentShader.replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor+.088-.094*worn81+.3*(grain81-.09),.55,.91);
  `)
 }
 stripes.map.anisotropy=8;stripes.roughness=.69
 // Continuous low contact shade on the verge, strongest at the base of the metal rail.
 const shade82=flat(0xffffff,{transparent:true,depthWrite:false,map:tex(canvas(128,8,g=>{
  let f=g.createLinearGradient(0,0,128,0);f.addColorStop(0,'#00000000');f.addColorStop(.68,'#1317292b');f.addColorStop(1,'#11101f9f')
  g.fillStyle=f;g.fillRect(0,0,128,8)
 }))})
 for(let s of [-1,1])ribbon(425,L-850,d=>s*(profile(d,s)-min(2.4,.75*(profile(d,s)-half(d,s)))),d=>s*profile(d,s),.002,shade82,15,2)
}
