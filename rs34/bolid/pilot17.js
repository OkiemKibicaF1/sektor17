// Grips and fingers are in the wheel frame. Elbows solve in the seat frame.
const pilot17=(()=>{
 steering.clear();steering.scale.setScalar(1.02)
 for(const a of [...cockpit.children])if(a!==steering)cockpit.remove(a)
 steering.position.set(0,.777,-.494);steering.rotation.x=-.115
 const frame=mat(0x161b23,{roughness:.36,metalness:.45,envMap:reflections,envMapIntensity:.35})
 const trim=mat(0x7f9199,{roughness:.3,metalness:.63,envMap:reflections})
 const rubber=mat(0x101419,{roughness:.81})
 const red=mat(0x272b35,{roughness:.76}),ivory=mat(0xece9df,{roughness:.66}),leather=mat(0x171b22,{roughness:.78})
 const thread=mat(0x848897),pump=mat(0xffaa15)
 const sweep=(parent,m,coords,r,n=18)=>mesh(parent,new T.TubeGeometry(new T.CatmullRomCurve3(coords.map(p=>V(...p))),n,r,9,false),m)
 const front=(p,m,x,y,z,r,depth,n=20)=>{
  const o=mesh(p,new T.CylinderGeometry(r,r,depth,n),m,x,y,z);o.rotation.x=PI/2;return o
 }
 const profile=[[0,108],[86,107],[100,91],[151,87],[175,65],[174,46],[139,36],[136,-31],[169,-51],[152,-76],[81,-87],[50,-104],[-50,-104],[-81,-87],[-152,-76],[-169,-51],[-136,-31],[-139,36],[-174,46],[-175,65],[-151,87],[-100,91],[-86,107]]
 const plate=new T.Shape(profile.map(([x,y])=>new T.Vector2(x*.001,y*.001)))
 const body=mesh(steering,new T.ExtrudeGeometry(plate,{depth:.038,bevelSegments:3,bevelThickness:.004,bevelSize:.004}),frame,0,0,-.024)
 const face=tex(canvas(1024,640,(c,w,h)=>{
 c.fillStyle='#080e14';c.fillRect(0,0,w,h)
 for(let x=0;x<w;x+=6)for(let y=0;y<h;y+=6){
  c.fillStyle=((x+y)/6)%4<2?'#313942':'#151920';c.fillRect(x,y,5,5)
  c.fillStyle='#ffffff10';c.fillRect(x,y,4,1)
 }
 c.translate(512,320);c.scale(2.84,-2.84)
 c.lineWidth=1.5;c.strokeStyle='#818998';c.beginPath()
 for(let p of profile)c.lineTo(p[0]*.97,p[1]*.97)
 c.closePath();c.stroke()
 c.scale(1,-1)
 const bevel25=c.createLinearGradient(0,-100,0,90)
 bevel25.addColorStop(0,'#beddf744');bevel25.addColorStop(.34,'#42638c08');bevel25.addColorStop(.82,'#00000066');bevel25.addColorStop(1,'#c7e9ff21')
 c.fillStyle=bevel25;c.fillRect(-180,-112,360,224)
 for(let s of [-1,1]){
  c.save();c.scale(s,1)
  c.beginPath();c.moveTo(81,-87);c.lineTo(102,-79);c.lineTo(138,-74);c.lineTo(150,-54)
  c.lineWidth=2.3;c.strokeStyle='#ff3945';c.stroke()
  c.beginPath();c.moveTo(87,75);c.lineTo(124,67);c.lineTo(148,39)
  c.lineWidth=1.35;c.strokeStyle='#c1cbd9';c.stroke()
  c.restore()
 }
 c.textAlign='center';c.font='bold 8px Arial'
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
  front(steering,trim,x,-.069,.023,.018,.01,32)
  front(steering,rubber,x,-.069,.032,.015,.017,12)
  const dial=box(steering,[ivory,pump,red][i+1],x,-.069,.045,.009,.029,.009);dial.rotation.z=i*.86+.27
 }
 for(let m of [ivory,red,leather,rubber]){
  m.bumpMap=noise25;m.bumpScale=.00018
 }
 const arms=[]
 // Soft cuffs and fabric share one continuous surface, from glove to elbow.
 const sleeveMat=mat(0xffffff,{roughness:.72,side:T.DoubleSide,map:tex(canvas(512,512,(g,w,h)=>{
  g.fillStyle='#840912';g.fillRect(0,0,w,h)
  g.fillStyle='#b30f1c';g.fillRect(0,0,w,162)
  for(let i=0;i<512;i+=2){
   g.fillStyle=i%4?'#00000012':'#fff3cd0c';g.fillRect(i,0,1,512);g.fillRect(0,i,512,1)
  }
  for(let i=0;i<4;i++){
   let x=i*128
   g.fillStyle='#4b0915';g.fillRect(x+10,0,4,h)
   g.fillStyle='#ff6965';g.fillRect(x+15,0,2,h)
   for(let j=0;j<h;j+=8){g.fillStyle='#ed958e';g.fillRect(x+18,j,1,4)}
   g.fillStyle='#161720';g.beginPath();g.moveTo(x+26,6);g.lineTo(x+111,28);g.lineTo(x+104,102);g.lineTo(x+30,70);g.fill()
   for(let k=0;k<2;k++){
    g.fillStyle=k?'#efeee7':'#bd1521';g.beginPath();g.moveTo(x+33,18+k*21);g.lineTo(x+102,34+k*21);g.lineTo(x+99,49+k*21);g.lineTo(x+32,29+k*21);g.fill()
   }
  }
  for(const [y,b,c] of [[121,4,'#650910'],[127,3,'#ecded2'],[147,6,'#390710'],[154,6,'#ec2929'],[163,9,'#530715']]){
   g.fillStyle=c;g.fillRect(0,y,w,b)
  }
  for(let j=0;j<512;j+=7){g.fillStyle='#f6aa94';g.fillRect(j,142,4,1)}
 }))})
 const rings20=30,steps20=18
 const center20=V(),axis20=V(),side20=V(),top20=V(),arc20=V(),out20=V()
 function tailor20(sleeve,from,to,s){
  const pos=sleeve.geometry.attributes.position
  arc20.copy(to).lerp(from,.51);arc20.x+=s*.051;arc20.y-=.026;arc20.z-=.054
  for(let i=0;i<=rings20;i++){
   const t=i/rings20,q=1-t
   center20.copy(from).multiplyScalar(q*q).addScaledVector(arc20,2*q*t).addScaledVector(to,t*t)
   axis20.subVectors(arc20,from).multiplyScalar(q).addScaledVector(out20.subVectors(to,arc20),t).normalize()
   side20.set(1,0,0).addScaledVector(axis20,-axis20.x).normalize()
   top20.crossVectors(axis20,side20)
   for(let j=0;j<=steps20;j++){
    const a=TAU*j/steps20+.33*t*s
    const fold=t<.67?.0025*sin(i*1.72+2.7*sin(a)+s)+.0016*cos(i*.84+a*3):.0006*cos(i*2.7)
    const r=.044-.016*t+.005*Math.exp(-((i-20)**2)/3)+fold
    out20.copy(center20).addScaledVector(side20,r*cos(a)).addScaledVector(top20,r*.86*sin(a))
    pos.setXYZ(i*(steps20+1)+j,out20.x,out20.y,out20.z)
   }
  }
  pos.needsUpdate=true;sleeve.geometry.computeVertexNormals()
 }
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
  // Paddle extensions and anodised thumb controls
  box(steering,trim,.114*s,.004,-.055,.052,.109,.009).rotation.z=s*.11
  for(let n=0;n<5;n++)box(steering,rubber,s*.116,.036-.014*n,-.049,.034,.004,.004).rotation.z=s*.11
  for(let j=0;j<3;j++){
   const k=.061+j*.014
   front(steering,trim,s*k,-.067,.023,.005,.006)
   front(steering,j===1?pump:red,s*k,-.067,.027,.003,.006)
  }
  // An articulated-looking grip, thumb inside the rim and fingertips behind it.
  oval(steering,leather,s*.187,-.007,.019,.042,.058,.037)
  oval(steering,red,s*.189,-.011,.036,.038,.053,.025)
  oval(steering,red,s*.19,-.031,.044,.037,.036,.028)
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
  const sleeve=mesh(cockpit,new T.PlaneGeometry(1,1,steps20,rings20),sleeveMat)
  sleeve.frustumCulled=false;sleeve.geometry.attributes.position.setUsage(T.DynamicDrawUsage)
  for(let i=0;i<=rings20;i++)for(let j=0;j<=steps20;j++)sleeve.geometry.attributes.uv.setXY(i*(steps20+1)+j,j/steps20,i/rings20)
  const upper=mesh(cockpit,new T.CylinderGeometry(.056,.067,1,16),leather)
  const elbow=oval(cockpit,leather,0,0,0,.058,.06,.059)
  arms.push({s,sleeve,upper,elbow,shoulder:V(s*.132,.62,.159),anchor:V(s*.19,-.024,.049),wrist:V(),pole:V(),axis:V()})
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
 for(const s of [-1,1]){
  const rail=[[.185,.724,-.667],[.232,.766,-.535],[.245,.77,-.32],[.261,.764,-.17]]
  sweep(sprung,rim,rail.map(([x,y,z])=>[x*s,y,z]),.013)
  sweep(sprung,pip,rail.map(([x,y,z])=>[(x-.005)*s,y+.011,z]),.002)
  for(let j=0;j<4;j++)oval(sprung,pip,s*(.226+.008*j),.777,-.53+.085*j,.005,.003,.005)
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
  steering.rotation.z=-Math.sign(a)*(b<1.17?b:1.17+.48*Math.tanh((b-1.17)/.48))
  for(let {s,sleeve,upper,elbow,shoulder,anchor,wrist,pole,axis} of arms){
   wrist.copy(anchor).multiplyScalar(steering.scale.x).applyQuaternion(steering.quaternion).add(steering.position)
   axis.subVectors(wrist,shoulder)
   const d=axis.length(),l1=.34,l2=.368,along=(d*d+l1*l1-l2*l2)/(2*d)
   axis.normalize();pole.set(-s*(.158+.035*b),-1,.12+.048*s*a);pole.addScaledVector(axis,-pole.dot(axis)).normalize()
   elbow.position.copy(shoulder).addScaledVector(axis,along).addScaledVector(pole,sqrt(max(0,l1*l1-along*along)))
   elbow.position.x=s*(.157+.036*clamp((wrist.y-.74)*6,0,1));elbow.position.y=min(elbow.position.y,.535);tailor20(sleeve,elbow.position,wrist,s)
   link(upper,shoulder,elbow.position);upper.visible=elbow.visible=!started||view>=2
   sleeve.visible=true
  }
 }
})()
