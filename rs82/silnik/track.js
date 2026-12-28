const asphalt=mat(0xffffff,{map:noise(1024,1024,[64,65,66],38,true),roughness:.88}),grass=mat(0xffffff,{map:noise(512,512,[74,105,46],60)}),white=mat(0xfafaf2),green=mat(0x009b85),dark=mat(0x18202a),steel=mat(0x858f96),stone=mat(0xb4b7b2),glass=mat(0x234051,{metalness:.35,roughness:.22}),shade=flat(0x18222b,{transparent:true,opacity:.32,depthWrite:false}),rubber=mat(0x202225)
function ribbon(start,len,left,right,h,m,rep,step=2){
 let pos=[],uv=[],ids=[],n=Math.ceil(len/step)
 for(let i=0;i<=n;i++){
  const s=start+i/n*len,p=path(s)
  for(let j=0;j<2;j++){
   let x=j?right:left;if(typeof x==='function')x=x(s)
   let y=typeof h==='function'?h(s,j):h
   pos.push(p.x+x*p.nx,p.y+y,p.z+x*p.nz);uv.push(j,i*len/n/rep)
  }
  let k=i*2;if(i)ids.push(k-2,k-1,k,k,k-1,k+1)
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ids);g.computeVertexNormals()
 m.side=T.DoubleSide;return mesh(scene,g,m)
}
// Tyre rubber, curved from the outside entry to the apex of each turn
function racingLine(d){
 let offset=0
 for(const t of turns){let delta=gap(d,t)
 if(abs(delta)>125)continue
 offset+=Math.sign(bend(t))*(3.25*Math.exp(-((delta/33)**2))-2.95*Math.exp(-(((delta+68)/38)**2)))}
 return clamp(offset,-4,4)
}
const groove=flat(0x191817,{map:tex(canvas(128,256,g=>{
 for(let x=0;x<128;x++){
  g.fillStyle='rgba(0,0,0,'+((.09+rnd()*.22)*sin(x*PI/128)**2)+')';g.fillRect(x,0,1,256)
 }
})),transparent:true,depthWrite:false})
for(let side of [-1,1])ribbon(0,L,d=>racingLine(d)+side*.84-.63,d=>racingLine(d)+side*.84+.63,.012,groove,16)
const meshFence=flat(0x555f60,{map:tex(canvas(128,128,g=>{g.fillStyle='#fff';for(let i=0;i<128;i+=8){g.fillRect(i,0,1,128);g.fillRect(0,i,128,1)}})),alphaTest:.39,side:T.DoubleSide})
const ad=(name,col,ink='#ffffff')=>flat(0xffffff,{map:tex(canvas(1024,128,(g,w,h)=>{g.fillStyle=col;g.fillRect(0,0,w,h);g.fillStyle=ink;g.font='italic 1000 88px Arial';g.textAlign='center';g.fillText(name,w/2,95,w-30)}))})
const billboard=(s,t,h,w,H,m,rot=0)=>inst(unit,m,at(s,t,h),[w,H,1],path(s).ang+rot)
const crowd=flat(0xffffff,{map:tex(canvas(1024,512,(g,w,h)=>{
 g.fillStyle='#253448';g.fillRect(0,0,w,h)
 for(let j=0;j<22;j++)for(let i=0;i<47;i++){
 let x=i*22+rnd()*5,y=j*23+rnd()*4
 g.fillStyle='#313539';g.fillRect(x,y+6,21,19)
 if(rnd()<.06)continue
 g.fillStyle=['#bd3736','#48a695','#dad9c8','#f89927','#3e4555','#10253c'][floor(rnd()*6)];g.beginPath();g.ellipse(x+9,y+18,9,10,0,0,TAU);g.fill()
 g.fillStyle=rnd()<.5?'#c98662':'#6d4532';g.beginPath();g.arc(x+9,y+6,5,0,TAU);g.fill()
 g.fillStyle=rnd()<.34?'#fff':'#201b21';g.fillRect(x+4,y,10,4)}
})),side:T.DoubleSide})
const canopy=mat(0xe4eff1,{side:T.DoubleSide})
const scar=mat(0xc61932),cream=mat(0xf0dcc0),charcoal=mat(0x282f42),led=flat(0xfff5dc),iceBlue=flat(0xbde6ff),crimson=flat(0xff2241),warm=flat(0xffb069)
const pitD=s=>gap(s,0)
const profile=(d,s)=>{let f=wrap(d),i=floor(f),j=+(s>0);return mix(edges[i][j],edges[(i+1)%N][j],f-i)}
// One continuous desert surface. All nearby road segments constrain height.
const terrain=mesh(scene,new T.PlaneGeometry(1850,2250,370,450),grass)
terrain.rotation.x=-PI/2;terrain.position.set(380,0,-140);grass.map.repeat.set(78,95)
let vs=terrain.geometry.attributes.position
const rawData=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0))
const landData=new Int16Array(rawData(ground[0]).buffer),forest=rawData(ground[1])
for(let i=0;i<vs.count;i++)vs.setZ(i,landData[i]/200)
terrain.geometry.computeVertexNormals();scene.remove(terrain)
const tiles=[]
for(let j=0;j<450;j+=50)for(let i=0;i<370;i+=50){
 const indices=[]
 for(let a=0;a<50;a++)for(let b=0;b<min(50,370-i);b++){
 let v=(a+j)*371+i+b
 indices.push(v,v+371,v+1,v+371,v+372,v+1)
 }
 let q=new T.BufferGeometry()
 for(let attr of ['position','normal','uv'])q.setAttribute(attr,terrain.geometry.attributes[attr])
 q.setIndex(indices);q.boundingSphere=new T.Sphere(V(i*5-800,1000-j*5,10),190)
 let tile=mesh(scene,q,grass,380,0,-140);tile.rotation.x=-PI/2;tiles.push(tile)
}
const track= ribbon(0,L,d=>-half(d,-1),d=>half(d,1),0,asphalt,20);track.receiveShadow=true
const stripes=mat(0xffffff,{map:tex(canvas(128,512,(g,w,h)=>{
 g.fillStyle='#f7f5ef';g.fillRect(0,0,w,h);g.fillStyle='#cb1933';g.fillRect(0,0,w,h/2)
 for(let i=0;i<15;i++){g.fillStyle='#110e191c';g.fillRect(0,i*35,w,5)}
}))})
const sand=mat(0xffffff,{map:noise(512,512,[197,157,126],64)})
const runoff=mat(0xffffff,{map:noise(512,512,[83,79,80],29)})
const ads=[ad(place,'#007c74'),ad('SEKTOR  17','#10171e','#59f7d8'),ad('▲  '+place+'','#f2f3e9','#10151e'),ad('S17   //','#172333','#fff')]
const turf=mat(0xffffff,{map:noise(512,512,[92,120,54],75)})
const stripPaint=mat(0xffffff,{map:noise(512,512,[[9,125,109],[31,93,158],[176,58,25],[36,109,130],[44,85,155],[132,48,98],[162,104,53],[159,58,48],[18,120,128],[122,86,147],[159,122,42],[42,111,74],[88,86,130]][raceID],35)})
const poleGeo=new T.CylinderGeometry(.76,1,1,6,1,true)
const dry82=[6,10].includes(raceID),street82=[3,9].includes(raceID),sea82=[8,12].includes(raceID)
const rimBand82=mat([0x165b59,0x296ecd,0xf68422,0xffbb39,0x5ca7dc,0xdf3060,0x2a88ac,0xe74136,0x1471af,0x8463ab,0xffc900,0x166647,0x6641aa][raceID])
const paved82=mat(0xffffff,{map:noise(512,512,dry82?[193,159,118]:street82?[96,99,105]:[83,89,92],38)})
const routeKerbs82=[-1,1].map(s=>turns.map(t=>kerb82(t,s)))
for(let s of [-1,1]){
 const e=(d,off=0)=>s*(half(d,s)+off)
 ribbon(0,L,d=>e(d,-.28),d=>e(d,-.045),.018,white,2)
 const room=d=>profile(d,s)-half(d,s)
 const pad=d=>min(room(d),curbDesign82[3]+14*clamp((235-abs(pitD(d)))/20,0,1))
 const paintEnd=d=>min(room(d),pad(d)+.21)
 ribbon(0,L,d=>e(d),d=>e(d,pad(d)),-.009,stripPaint,8).receiveShadow=true
 ribbon(0,L,d=>e(d,pad(d)),d=>e(d,paintEnd(d)),-.015,white,11)
 ribbon(0,L,d=>e(d,paintEnd(d)),d=>s*profile(d,s),-.024,(dry82||street82)?paved82:turf,14).receiveShadow=true
 for(let t of turns)if(bend(t)*s<0){
 const x=t-68
 ribbon(x,136,d=>e(d,paintEnd(d)),d=>e(d,mix(paintEnd(d),room(d),.9*max(0,sin((d-x)*PI/136))**.65)),-.012,street82||[1,5,12].includes(raceID)?runoff:sand,15).receiveShadow=true
 }
 ribbon(0,L,d=>s*profile(d,s),d=>s*(profile(d,s)+.1),(d,j)=>j?-1.35:-.024,stone,6)
 for(const {start:a,len,width,period,h} of routeKerbs82[+(s>0)]){
  const kerb=d=>min(width,room(d)*.7)*curbFade82(d-a,len)
  const rows=[0,.18,.77,1],heights=[0,.25,1,.28]
  for(let k=0;k<3;k++){
   let edge=d=>kerb(d)
   ribbon(a,len,d=>e(d,edge(d)*rows[k]),d=>e(d,edge(d)*rows[k+1]),
   (d,j)=>.012+curbFade82(d-a,len)*heights[k+j]*h*(.58+.42*ridge82(d-a,period)),stripes,period*2,period/7).receiveShadow=true
  }
  ribbon(a,len,d=>e(d,kerb(d)),d=>e(d,kerb(d)*1.105),.011,white,5,.75)
  ribbon(a,len,d=>e(d,kerb(d)*1.105),d=>e(d,kerb(d)*1.29),.008,rimBand82,5,.75)
  if([1,4,5,6,8,10,12].includes(raceID)&&abs(pitD(a))>425){
   for(let band=0;band<3;band++)ribbon(a,len,d=>e(d,kerb(d)*(1.32+.17*band)),d=>e(d,kerb(d)*(1.42+.17*band)),.005,band===1?white:rimBand82,6,1)
  }
 }
 for(let i=0;i<L;i+=4){
 const j=min(i+4,L),a=at(i,s*profile(i,s)),b=at(j,s*profile(j,s)),v=b.clone().sub(a),len=v.length(),center=a.clone().lerp(b,.5),ang=atan2(-v.x,-v.z)
 function wall(m,y,w,h){inst(cube,m,center.clone().add(V(0,y,0)),[w,h,len+.07],ang,atan2(v.y,len))}
 if(s>0&&((pitD(i)>-420&&pitD(i)<-164)||(pitD(i)>164&&pitD(i)<304)))continue; if(abs(pitD(i))<218||room(i)<=5){
 wall(white,.51,.45,1.08);wall(steel,1.06,.46,.07)
 if(s<0){
 wall(meshFence,2.4,.045,2.65)
 inst(cube,steel,a.clone().add(V(0,2.4,0)),[.085,2.8,.085],ang)
 }
 if(i%12===0)billboard(i,s*(profile(i,s)-.32),.52,11.94,.97,ads[floor(i/168)%4],-s*PI/2)
 }else if(room(i)>5){
 const outside=turns.some(t=>s*bend(t)<0&&abs(gap(i,t))<54)
 if(outside){
 for(let k=0;k<4;k++)wall(floor(i/16)%2?white:scar,.112+k*.219,.64,.20)
 }else{
 for(let y of [.24,.46,.68])wall(steel,y,.17,.159)
 inst(cube,steel,a.clone().add(V(0,.35,0)),[.14,.86,.14],ang)
 }
 }
 }
}
for(let d of turns.filter((d,i)=>abs(bend(d))>.007&&(!i||d-turns[i-1]>160))){
 let s=-Math.sign(bend(d))
 for(let i of [50,100,150]){
 let t=s*(half(d-i,s)+3.6)
 block(d-i,t,.86,1.65,1.15,.13,white)
 billboard(d-i-.08,t,.86,1.65,.91,ad(String(i),'#ffffff','#151831'))
 }
}
for(let i=0;i<26;i++){
 const d=-10-i*7.7,t=i%2?3:-3
 block(d,t,.014,3.3,.018,.15,white)
 for(let j of [-1,1])block(d-1,t+1.6*j,.014,.12,.02,2,white)
 block(d+.43,t,.016,1.36,.018,.17,warm)
}
for(let i=-16;i<16;i++)for(let j of [0,1])block(.43*j,i*.39,.018,.39,.02,.43,(i+j)%2?white:dark)
for(let [i,d] of [1,...turns.filter((d,i)=>!(i%3)).map(d=>d-174)].entries()){
 let t=abs(gap(d,0))<290?24:profile(d,1)+.46,u=-profile(d,-1)-.46
 for(let x of [t,u]){block(d,x,3.7,.56,7.4,.51,steel);block(d,x,1.2,1,2.4,1,charcoal)}
 block(d,(t+u)/2,7.9,t-u+1,2.57,1.26,charcoal)
 block(d,(t+u)/2,6.65,t-u,.08,1.3,led)
 billboard(d-.66,(t+u)/2,7.9,t-u,2.39,ads[i%3])
 if(!i){block(d,0,5.94,4.6,1.42,.42,blackout())
 for(let j=-2;j<3;j++)for(let y of [5.66,6.19])inst(sphere,crimson,at(d-.25,j*.86,y),[.195,.19,.09])}
}
function blackout(){return dark}
