// Historic open-wheel chassis, curved bridge foils and extra cooling hardware.
const pearl=new T.MeshPhysicalMaterial({color:0x15c4aa,roughness:.185,metalness:.22,clearcoat:1,clearcoatRoughness:.14,envMap:reflections,envMapIntensity:.7,side:T.DoubleSide})
const machined=mat(0xb9c6dc,{roughness:.21,metalness:.69,envMap:reflections,envMapIntensity:1.04})
const rotors=mat(0x464047,{metalness:.54,roughness:.48,emissive:0xff3602})
for(let w of wheels){
 let side=Math.sign(w.position.x),width=w.position.z<0?.335:.42
 let x=side*(width*.5+.022)
 const disc=mesh(w,new T.RingGeometry(.049,.139,56),rotors,x,0,0);disc.rotation.y=side*PI/2
 hoop(w,machined,x,0,0,.202,.005).rotation.y=PI/2
 hoop(w,machined,x+.002*side,0,0,.151,.002).rotation.y=PI/2
 for(let j=0;j<10;j++){
  const a=TAU*j/10
  let arm=box(w.userData.spokes,machined,x+.008*side,.128*sin(a),.128*cos(a),.009,.008,.16)
  arm.rotation.x=-a+.13
 }
}
for(const s of [-1,1]){
 // sidepod fairings, swept wing tips, mirrors and sculpted dive planes
 skin(pearl,32,12,(u,v)=>[s*(.64+.238*u),.586+.136*sin(u*PI*.82)+.037*v,-.382+.182*v+.24*u])
 skin(enamel,32,8,(u,v)=>[s*(.647+.232*u),.59+.136*sin(u*PI*.82)+.037*v,-.384+.062*v+.24*u])
 skin(redTrim,32,8,(u,v)=>[s*(.647+.232*u),.607+.136*sin(u*PI*.82)+.028*v,-.30+.024*v+.24*u])
 skin(pearl,24,8,(u,v)=>[s*(.638+.16*sin(PI*u)+.047*v),.34+.204*sin(PI*u)+.02*v,.661+u*.802])
 for(let i=0;i<5;i++){
 const y=.331+i*.029
 cord(carbon,[[s*.212,y,1.083],[s*.413,y-.026,1.11],[s*.545,y-.051,1.14]],.008)
 }
 skin(enamel,22,10,(u,v)=>[s*(.971+.014*v),.15+.20*u+.041*v,-2.899+.43*u])
 skin(redTrim,22,7,(u,v)=>[s*(.981+.012*v),.19+.20*u+.017*v,-2.899+.43*u])
 cord(machined,[[s*.49,.826,-.711],[s*.59,.839,-.703],[s*.686,.826,-.711]],.004)
 cord(redTrim,[[s*.475,.779,-.759],[s*.6,.757,-.821],[s*.72,.779,-.761]],.009)
 cord(pearl,[[s*.298,.743,-.412],[s*.36,.784,-.059],[s*.26,.824,.332]],.018)
 cord(redTrim,[[s*.382,.657,-.049],[s*.452,.69,.297],[s*.327,.638,.855]],.013)
 const strip=decal('17','#ffffff')
 skin(strip,16,6,(u,v)=>[s*.652,.722+.151*v,2.01+(s>0?1-u:u)*.251])
 for(let j=0;j<6;j++){
  let a=.39+j*.048
 }
}
