// Grips and fingers are in the wheel frame. Elbows solve in the seat frame.
const pilot17=(()=>{
 steering.clear();steering.scale.setScalar(.80)
 for(const a of [...cockpit.children])if(a!==steering)cockpit.remove(a)
 steering.position.set(0,.768,-.482);steering.rotation.x=-.115
 const frame=mat(0x161b23,{roughness:.36,metalness:.45,envMap:reflections,envMapIntensity:.35})
 const trim=mat(0x7f9199,{roughness:.3,metalness:.63,envMap:reflections})
 const rubber=mat(0x101419,{roughness:.81})
 const red=mat(0xb20c14,{roughness:.76}),ivory=mat(0xece9df,{roughness:.66}),leather=mat(0x171b22,{roughness:.78})
 const thread=mat(0x848897),pump=mat(0xffaa15)
 const sweep=(parent,m,coords,r,n=18)=>mesh(parent,new T.TubeGeometry(new T.CatmullRomCurve3(coords.map(p=>V(...p))),n,r,9,false),m)
 const front=(p,m,x,y,z,r,depth,n=20)=>{
  const o=mesh(p,new T.CylinderGeometry(r,r,depth,n),m,x,y,z);o.rotation.x=PI/2;return o
 }
 const profile=[[0,108],[86,107],[100,91],[151,87],[175,65],[174,46],[139,36],[136,-31],[169,-51],[152,-76],[81,-87],[50,-104],[-50,-104],[-81,-87],[-152,-76],[-169,-51],[-136,-31],[-139,36],[-174,46],[-175,65],[-151,87],[-100,91],[-86,107]]
 const plate=new T.Shape(profile.map(([x,y])=>new T.Vector2(x*.001,y*.001)))
 const body=mesh(steering,new T.ExtrudeGeometry(plate,{depth:.038,bevelSegments:3,bevelThickness:.004,bevelSize:.004}),frame,0,0,-.024)
 const face=tex(canvas(1024,640,(c,w,h)=>{
 c.fillStyle='#11151b';c.fillRect(0,0,w,h)
 for(let x=0;x<w;x+=6)for(let y=0;y<h;y+=6){
  c.fillStyle=((x+y)/6)%4<2?'#292d34':'#1c2028';c.fillRect(x,y,5,5)
  c.fillStyle='#ffffff10';c.fillRect(x,y,4,1)
 }
 c.translate(512,320);c.scale(2.84,-2.84)
 c.lineWidth=1.5;c.strokeStyle='#818998';c.beginPath()
 for(let p of profile)c.lineTo(p[0]*.97,p[1]*.97)
 c.closePath();c.stroke()
 c.scale(1,-1);c.textAlign='center';c.font='bold 8px Arial'
 for(let s of [-1,1]){
  c.fillStyle='#fbfcfa'
  for(let i=0;i<3;i++)c.fillText((s<0?['BOX','N','RAD']:['DRS','K','PIT'])[i],s*111,-65+i*39)
 }
 for(let i=-1;i<=1;i++){
  c.save();c.translate(i*64,69)
  for(let j=0;j<21;j++){
   c.rotate(Math.PI*2/24);c.fillStyle=j<7?'#57e5ec':j<14?'#f0f3ef':'#ffb852';c.fillRect(-.9,18,1.8,j%3?3:5)
  }
  c.restore()
 }
 }),false)
 const geo=new T.ShapeGeometry(plate),a=geo.attributes.position
 for(let i=0;i<a.count;i++)geo.attributes.uv.setXY(i,.5+a.getX(i)/.36,.5+a.getY(i)/.225)
 mesh(steering,geo,mat(0xffffff,{map:face,roughness:.53,side:T.DoubleSide}),0,0,.0185)
 box(steering,rubber,0,.016,.021,.194,.116,.015)
 readout.position.set(0,.016,.029);readout.scale.set(.18,.101,1);steering.add(readout)
 box(steering,rubber,0,.089,.023,.174,.017,.02);steering.add(lamps6)
 const colors=[0xf52c37,0xf4f5ea,0x1bb9fc,0x59f780,0xffaf1a,0xff4948].map(x=>mat(x,{roughness:.3}))
 for(let i=-1;i<=1;i++){
  let x=i*.064
  front(steering,trim,x,-.069,.023,.017,.01)
  front(steering,rubber,x,-.069,.032,.015,.017,12)
  const dial=box(steering,[ivory,pump,red][i+1],x,-.069,.045,.009,.029,.009);dial.rotation.z=i*.86+.27
 }
 const arms=[]
 const sleeveMat=mat(0xffffff,{roughness:.86,map:tex(canvas(256,512,(g,w,h)=>{
  g.fillStyle='#9f0c1a';g.fillRect(0,0,w,h)
  for(let i=0;i<h;i++){g.fillStyle=i%3?'#0000001e':'#ffffff09';g.fillRect(0,i,w,1)}
  for(let x of [0,128]){
   g.fillStyle='#a3111a';g.fillRect(x+32,0,26,h);g.fillStyle='#ce3132';g.fillRect(x+30,0,4,h);g.fillStyle='#dd8685'
   for(let j=0;j<h;j+=8)g.fillRect(x+62,j,1,5)
  }
  for(const [y,b,color] of [[7,77,'#980a14'],[28,5,'#cb181a'],[79,9,'#440b0f'],[104,7,'#aa131b']]){g.fillStyle=color;g.fillRect(0,y,w,b)}
 }))})
 for(let s of [-1,1]){
  const radial=(pts,m,r)=>sweep(steering,m,pts.map(([x,y,z])=>[x*s,y,z]),r)
  radial([[.134,.074,0],[.17,.063,0],[.178,.028,0],[.176,-.04,0],[.142,-.067,0]],rubber,.019)
  box(steering,trim,.151*s,.012,-.048,.051,.125,.007).rotation.z=s*.16
  for(let j=0;j<3;j++){
   let x=s*.112,y=.047-j*.039
   front(steering,trim,x,y,.023,.013,.011);front(steering,rubber,x,y,.029,.0118,.005)
   front(steering,colors[(s<0?0:3)+j],x,y,.034,.0096,.009)
  }
  for(let y of [.077,-.048])for(let x of [.087,.134]){
   front(steering,trim,s*x,y,.021,.0041,.005);front(steering,black,s*x,y,.024,.0021,.002,6)
  }
  // An articulated-looking grip, thumb inside the rim and fingertips behind it.
  oval(steering,leather,s*.187,-.007,.019,.042,.058,.037)
  oval(steering,red,s*.189,-.011,.036,.038,.053,.025)
  oval(steering,leather,s*.19,-.042,.054,.04,.039,.037)
  for(let j=0;j<4;j++){
   const y=.032-j*.022
   radial([[.192,y,.032],[.209,y,.016],[.201,y,-.014],[.18,y,-.027],[.158,y,-.014]],leather,.0118-j*.0005)
   radial([[.188,y,.043],[.208,y,.03],[.217,y,.012],[.212,y,-.009]],j===0?ivory:red,.0097-j*.0004)
   radial([[.209,y+.008,.026],[.218,y+.008,.012],[.214,y+.008,-.006]],thread,.00085)
  }
  radial([[.181,-.012,.03],[.16,.009,.03],[.145,.032,.011],[.147,.043,-.004]],leather,.017)
  radial([[.176,-.012,.045],[.155,.012,.04],[.143,.031,.023]],ivory,.008)
  oval(steering,red,s*.145,.035,.01,.014,.017,.017)
  for(let j=0;j<2;j++)radial([[.166,.021-j*.011,.052],[.192,.001-j*.011,.062],[.215,.009-j*.011,.047]],ivory,.0028)
  radial([[.16,-.024,.048],[.19,-.037,.064],[.216,-.025,.046]],leather,.005)
  // A leather gauntlet with a reinforced edge, continuous with the wrist.
  for(let k=0;k<2;k++)radial([[.16,-.036-k*.008,.063],[.19,-.052-k*.008,.089],[.218,-.035-k*.008,.066]],k?red:ivory,.0018)
  for(let k=0;k<4;k++)radial([[.17,-.017-k*.004,.056],[.184,-.024-k*.004,.061],[.202,-.017-k*.004,.057]],red,.0014)
  const rings=[]
  for(let j=0;j<=32;j++){
   const t=j/32
   rings.push(new T.Vector2(.051-.014*t+.0013*sin(j*2.35)+.0018*cos(j*.79),t-.5))
  }
  const sleeve=mesh(cockpit,new T.LatheGeometry(rings,24),sleeveMat)
  const upper=mesh(cockpit,new T.CylinderGeometry(.056,.067,1,16),leather)
  const elbow=oval(cockpit,leather,0,0,0,.058,.06,.059)
  arms.push({s,sleeve,upper,elbow,shoulder:V(s*.132,.62,.159),anchor:V(s*.19,-.046,.058),wrist:V(),pole:V(),axis:V()})
 }
 collectRigid(steering,o=>o!==readout&&!o.isInstancedMesh)
 const up=V(0,1,0),vec=V()
 const rim=mat(0x11151c,{roughness:.7})
 const pip=mat(0x4c4946,{roughness:.64})
 for(let s of [-1,1]){
  const lip=[[s*.09,.736,-.827],[s*.198,.741,-.767],[s*.232,.751,-.61],[s*.252,.747,-.478],[s*.27,.755,-.345],[s*.298,.747,-.14]]
  sweep(sprung,rim,lip,.017,28)
  sweep(sprung,pip,lip.map(([x,y,z])=>[x-.008*s,y+.015,z]),.0015,28)
 }
 collectRigid(sprung,o=>o.material===rim||o.material===pip)
 function link(o,a,b){
  vec.subVectors(b,a);o.scale.y=vec.length()
  o.position.lerpVectors(a,b,.5);o.quaternion.setFromUnitVectors(up,vec.normalize())
 }
 let poseTime=-1,previous=null,angle=0
 return c=>{
  // Limit only the visual steering lock at low speed. The steering rack uses the original angle.
  let a=c.steeringAngle||0,b=abs(a)
  if(previous===car&&session>poseTime&&session-poseTime<.14)a=mix(angle,a,1-Math.exp(-34*(session-poseTime)))
  poseTime=session;previous=car;angle=a;b=abs(a)
  steering.rotation.z=-Math.sign(a)*(b<1.17?b:1.17+1.09*Math.tanh((b-1.17)/1.09))
  for(let {s,sleeve,upper,elbow,shoulder,anchor,wrist,pole,axis} of arms){
   wrist.copy(anchor).multiplyScalar(steering.scale.x).applyQuaternion(steering.quaternion).add(steering.position)
   axis.subVectors(wrist,shoulder)
   const d=axis.length(),l1=.34,l2=.368,along=(d*d+l1*l1-l2*l2)/(2*d)
   axis.normalize();pole.set(-s*.158,-1,.12);pole.addScaledVector(axis,-pole.dot(axis)).normalize()
   elbow.position.copy(shoulder).addScaledVector(axis,along).addScaledVector(pole,sqrt(max(0,l1*l1-along*along)))
   link(upper,shoulder,elbow.position);link(sleeve,elbow.position,wrist)
   upper.visible=elbow.visible=!started||view>=2
   sleeve.visible=true
  }
 }
})()
