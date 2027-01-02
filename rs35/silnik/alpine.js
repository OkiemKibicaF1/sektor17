// The valley. Clustered vegetation uses a vertical axis facing the viewer.
const trees=Array.from({length:6},(_,i)=>{
 const m=flat(0xffffff,{map:asset(i<3?i+1:6+i),alphaTest:.43,side:T.DoubleSide})
 m.onBeforeCompile=shader=>{
 shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>',`
 vec3 origin=instanceMatrix[3].xyz;
 vec3 side=normalize(cross(vec3(0.,1.,0.),cameraPosition-origin));
 vec4 mvPosition=viewMatrix*vec4(origin+side*position.x*instanceMatrix[0].x+vec3(0.,position.y*instanceMatrix[1].y,0.),1.);
 gl_Position=projectionMatrix*mvPosition;`)
 }
 return m
})
function grove(x,z,y,h,i){
 inst(unit,trees[i],V(x,y+h*.45,z),[h*(i>2?1:.73),h,1])
}
for(let j=2;j<448;j++)for(let i=2;i<369;i++){
 const x=(i-185)*step21+cx21,z=(j-225)*step21+cz21,y=vs.getZ(j*371+i)
 if(!classic21&&(x< -295||x>1100||z< -925||z>724)||rnd()>.28+.14*sin(x*.053+z*.02))continue
 if(abs(x)<64&&abs(z)<342)continue
 const rr=forest[j*371+i]
 if([3,6,9,10].includes(raceID)||!rr||rnd()>.36)continue
 const xx=x+rnd()*3,zz=z+rnd()*3,hh=7+15*rnd()+min(19,(rr-26)*.123),ii=floor(rnd()*(rr>102?3:6))
 if(!climate23||((i*73+j*41)%101)<[30,100,11,82,8,0][circuit21-11])grove(xx,zz,y,hh*(climate23?[.65,1.15,.42,.87,.45,.5][circuit21-11]:1),ii)
}
const vergeShadow=flat(0x171d1e,{transparent:true,opacity:.32,depthWrite:false,map:tex(canvas(128,128,g=>{
 let t=g.createRadialGradient(64,64,3,64,64,63);t.addColorStop(0,'#000');t.addColorStop(1,'#0000');g.fillStyle=t;g.fillRect(0,0,128,128)}))})
for(let side of [-1,1])for(let s=246;s<L-250;s+=6+8*rnd()){
 if([3,6,9,10].includes(raceID)||abs(bend(s))>.013||rnd()<.17)continue
 let q=at(s,side*(profile(s,side)+4+rnd()*7)),h=5+rnd()*10
 grove(q.x,q.z,q.y-3.4,h,floor(rnd()*6))
 inst(unit,vergeShadow,at(s,side*(profile(s,side)-1.2),-.001),[7,12,1],path(s).ang,-PI/2)
}
const graphite=mat(0x1b2532),redBand=mat(0xe83023),cement=mat(0xc9ccd0),aluminium=mat(0x768089,{metalness:.4}),smokeGlass=mat(0x38576e,{roughness:.13})
function strut(a,b,r,m=aluminium){
 const d=b.clone().sub(a)
 inst(poleGeo,m,a.clone().lerp(b,.5),[r,d.length(),r],atan2(d.x,d.z),Math.acos(d.y/d.length()))
}
function membrane(points,faces,m){
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(points.flatMap(p=>p.toArray()),3));geo.setIndex(faces);geo.computeVertexNormals()
 let a=mesh(scene,geo,m);a.castShadow=true;a.receiveShadow=true;return a
}
function stand(start,t,n){
 let f=-Math.sign(t),roof=[],tri=[]
 for(let k=0;k<n;k++){
 let d=start+k*15
 const pt=(y,x,z)=>at(d+z,t+f*x,y)
 block(d,t,1.2,17,3.8,15.2,cement)
 inst(unit,crowd,pt(7.23,0,0),[15.1,19.55,1],path(d).ang+f*PI/2,-.968)
 for(let row=0;row<12;row++)block(d,t+f*(8.37-row*1.48),2.3+row*.84,.17,.12,15.1,graphite)
 for(let z of [-7.43,7.43]){
  strut(pt(0,-8,z),pt(19,-8,z),.17,white)
  strut(pt(3,-8,z),pt(14.5,2,z),.13,white)
  strut(pt(19,-8,z),pt(13.45,10,z),.046,steel)
  strut(pt(14.3,-10,z),pt(13.45,10,z),.12)
  strut(pt(2.4,8,z),pt(11.45,-8.6,z),.26,stone)
 }
 for(let j=0;j<=16;j++){
  const z=j*15/16-7.5,h=1.55*sin(j*PI/16),b=roof.length
  roof.push(pt(14.3+h*.55,-10,z),pt(14.2+h,-1,z),pt(13.45+h*.46,10,z))
  if(j)tri.push(b-3,b-2,b,b,b-2,b+1,b+1,b-2,b-1,b+1,b-1,b+2)
  if(j)strut(roof[b-1],roof[b+2],.109,white)
 }
 block(d,t+f*8.6,2.77,.35,.57,15.05,redBand)
 for(let i=0;i<5;i++)strut(pt(2.9,8.5,i*3-6),pt(3.76,8.5,i*3-6),.04)
 block(d,t+f*8.5,3.76,.08,.08,15.05,aluminium)
 }
 membrane(roof,tri,canopy)
}
stand(-112,-26,15)
ribbon(-249,498,9,24,.034,asphalt,20).receiveShadow=true
const facade=mat(0xffffff,{map:tex(canvas(1024,256,(g,w,h)=>{
 let k=g.createLinearGradient(0,0,0,h);k.addColorStop(0,'#131d23');k.addColorStop(.42,'#607789');k.addColorStop(.54,'#35424a');k.addColorStop(1,'#0e1b29');g.fillStyle=k;g.fillRect(0,0,w,h)
 for(let i=0;i<16;i++){g.fillStyle='#c9d2cc';g.fillRect(i*64,0,3,h);g.fillStyle='#ffe0b9';if(rnd()>.4)g.fillRect(i*64+6,21,46,3)}
 for(let i=0;i<170;i++){g.fillStyle='#152331ab';g.fillRect(rnd()*1024,133+rnd()*53,3+rnd()*8,120)}
}))})
for(let j=0;j<19;j++){
 const d=-108+j*12
 block(d,32,5.1,17,11.3,12.05,cement)
 block(d,23.5,2.24,.15,4.52,11.65,graphite)
 for(let k=0;k<2;k++){
 block(d,22.96,6.1+k*3.23,.7,2.96,12,facade)
 block(d,22.5,4.56+k*3.23,4,.37,12,white)
 block(d,20.45,4.56+k*3.23,.09,.31,12,redBand)
 for(let m=-2;m<3;m++)block(d+m*2.35,21,5.02+k*3.23,.07,.87,.07,aluminium)
 block(d,21,5.45+k*3.23,.055,.055,12,aluminium)
 }
 block(d,29,11.16,22,.58,12.03,canopy,0,.066)
 block(d,18,10.45,.2,.26,12.02,graphite)
 strut(at(d-5.8,22,8.1),at(d-5.8,18,10.39),.104,steel)
 for(let k=-1;k<2;k++){
 let s=d+k*3.78
 block(s,23.1,2.2,.52,4.4,.15,white)
 block(s+1.6,23,1,.46,1.64,.75,redBand)
 for(let r=0;r<5;r++)block(s+1.6,22.74,.51+r*.22,.02,.036,.65,steel)
 }

}
const towerPos=at(196,33)
for(let i=0;i<0;i++){
 const base=2.7+i*4.12,r=7.8+i*.77
 for(let [m,y,h,R] of [[facade,base,3.85,r],[white,base+1.96,.29,r+1.1],[redBand,base+1.73,.19,r+.96]]){
 let a=mesh(scene,new T.CylinderGeometry(R,R*.99,h,48),m,towerPos.x,y,towerPos.z)
 a.castShadow=true
 }
 for(let k=0;k<26;k++){let a=TAU*k/26;inst(cube,steel,towerPos.clone().add(V(r*sin(a),base,r*cos(a))),[.13,4.2,.13],a)}
}
const timeboard=flat(0xffffff,{map:tex(canvas(300,1024,g=>{
 g.fillStyle='#131b26';g.fillRect(0,0,300,1024);g.fillStyle='#fb481f';g.fillRect(0,0,300,105);g.fillStyle='white';g.font='italic 1000 68px Arial';
 for(let i=0;i<10;i++){g.fillStyle=i?'#dddddf':'#dfff32';g.font='bold 49px monospace';g.fillText((i+1).toString().padStart(2,'0')+'   '+[17,23,48,11,63,92,55,14,71,32][i],30,189+i*88)}
}))})
block(235,-19,10.1,.7,21,.7,steel);block(235,-19,14.4,4.58,15.6,.68,graphite)
billboard(234.64,-19,14.4,4.52,15.49,timeboard)
// Vertical audience cards prevent foreshortening at ground level.
const gallery=flat(0xffffff,{map:tex(canvas(1024,96,(g,w,h)=>{
 for(let i=0;i<39;i++){
 const x=i*26+2,y=rnd()*16+8
 g.fillStyle=['#bc2d2b','#fcf8f2','#fe9e33','#173c66','#7ca4ac','#36333b'][floor(rnd()*6)]
 g.beginPath();g.ellipse(x,y+36,13,22,0,0,TAU);g.fill()
 g.fillStyle=rnd()>.5?'#bc8461':'#985d41';g.beginPath();g.arc(x,y+8,8,0,TAU);g.fill()
 g.fillStyle=rnd()<.45?'#281f23':'#ece9e6';g.fillRect(x-9,y,18,6)
 g.fillStyle='#182331';g.fillRect(x-10,y+52,20,27)
 }
})),alphaTest:.39,side:T.DoubleSide})
for(let d=-112;d<113;d+=15)for(let row=0;row<10;row++){
 const a=-18.7-row*1.41
 inst(unit,gallery,at(d,a,3.8+row*.958),[15,1.58,1],path(d).ang+PI/2)
}
for(let j=-105;j<110;j+=17){
 strut(at(j,-18,0),at(j,-18,11),.06)
 const pts=[],idx=[]
 for(let k=0;k<=8;k++){let h=sin(k*.94+j)*.31;pts.push(at(j+3.8*k/8,-18+h,11-k*.057),at(j+3.8*k/8,-18+h,9-k*.057));let b=k*2;if(k)idx.push(b-2,b-1,b,b,b-1,b+1)}
 membrane(pts,idx,j%2?redBand:canopy)
}
// Shadows under the forest canopy along each verge
const shadeMap=flat(0xffffff,{map:tex(canvas(256,1024,(g,w,h)=>{
 let k=g.createLinearGradient(0,0,w,0);k.addColorStop(0,'#1b241800');k.addColorStop(1,'#19241197');g.fillStyle=k;g.fillRect(0,0,w,h)
 for(let i=0;i<340;i++){
 let x=w*(.24+.85*rnd()),y=rnd()*h
 let f=g.createRadialGradient(x,y,0,x,y,50);f.addColorStop(0,'#1a261129');f.addColorStop(1,'#18220e00');g.fillStyle=f;g.fillRect(x-50,y-50,100,100)
 }
})),transparent:true,depthWrite:false})
for(let s of [-1,1])ribbon(246,L-489,d=>s*(half(d,s)+2.5),d=>s*profile(d,s),.002,shadeMap,52)
bake()
