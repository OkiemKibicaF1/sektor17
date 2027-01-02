const landmarks19=classic21?turns:[[688, 689, 690, 691, 736, 740, 744, 745, 780, 840, 970, 977, 993, 1012, 1045, 1046, 1048, 1054, 2467, 2551, 2595, 2630, 2689, 2713, 4216], [960, 1218, 1322, 2338, 2393, 2431, 2453, 3674, 3731, 3828, 3893], [1377, 2873, 2902, 2973, 2995, 4234, 4299, 4344, 4370, 4465, 4556], [814, 843, 891, 914, 946, 2195, 2248, 2415, 2456, 3317, 3354, 3377, 3493, 3557], [1357, 1442, 1486, 1521, 1581, 1605, 2843, 2904, 2933, 2953, 3025, 3082, 4326, 4426, 4455, 4483, 4607], [1338, 1388, 1535, 1645, 2505, 2560, 2632, 2711, 3940, 4049, 4169], [793, 1050, 1107, 1965, 2091, 2975, 3005, 3144, 3225, 4371, 4429, 4487, 4509, 4734], [934, 1009, 1043, 1068, 1155, 1224, 2500, 2587, 2633, 2670, 2731, 2756, 3349, 3378, 3449, 3470, 5044], [789, 1050, 1154, 2593, 2660, 2707, 2734, 2832, 2927, 4061, 4109, 4171, 4240], [795, 824, 874, 898, 931, 1777, 1834, 1873, 1896, 3190, 3239, 3396, 3435, 4022, 4148]][raceID]
// Kerb exits and braking lanes use local curvature. Source apex distances are only hints.
{
 const accent=circuit21===11?"#147852":['#187767','#2384be','#d55b24','#0795a8','#3679ba','#b63161','#2a8bbc','#ca392e','#167e86','#7260bc'][raceID]
 const paint=mat(0xffffff,{roughness:.82,map:tex(canvas(512,512,(g,w,h)=>{
  g.fillStyle=accent;g.fillRect(0,0,w,h)
  for(let i=-1;i<3;i++){
   g.fillStyle='#efece1';g.beginPath();g.moveTo(0,i*512);g.lineTo(512,i*512+246);g.lineTo(512,i*512+359);g.lineTo(0,i*512+113);g.fill()
  }
  for(let i=0;i<11000;i++) {g.fillStyle=i%2?'#23272a22':'#fffbe420';g.fillRect((i*57.13)%512,256+255*sin(i*1.63),1+i%6,2)}
  g.fillStyle='#15232233';g.fillRect(0,0,512,5)
 }))})
 const scuff=mat(0xffffff,{roughness:.91,map:tex(canvas(512,512,g=>{
  g.fillStyle='#44474b';g.fillRect(0,0,512,512)
  for(let i=0;i<27000;i++){g.fillStyle=i%2?'#a1a09433':'#10101022';g.fillRect(256+256*sin(i*623),256+256*cos(i*73.1),2,3)}
  for(let i=0;i<36;i++){g.fillStyle='#10131716';g.fillRect(256+184*cos(i*134),0,i%9+1,512)}
 }))})
 const dark=mat(0x192331),amber=mat(0xff9a22)
 for(const t of turns){
  if(abs(pitD(t))<330||abs(bend(t))<.004)continue
  const side=Math.sign(bend(t)),k=abs(bend(t)),ref=landmarks19.some(v=>abs(v-t)<40)
  const x=d=>side*(half(d,side)+2.5)
  if(profile(t,side)-half(t,side)>3.45 && (ref||k>.015)){
   for(let h of [0,.38,.76])block(t,x(t),h+.19,.19,.38,.19,h===.38?white:amber)
   block(t,x(t),.063,.44,.12,.44,dark)
  }
  const s=-side,start=t-36,len=ref?107:85
  if(k<.009&&!ref)continue
  const f=d=>clamp(sin(PI*(d-start)/len)*3,0,1)
  const edge=(d,q)=>s*(half(d,s)+min(2.35,(profile(d,s)-half(d,s))*.74)+max(0,min(5,profile(d,s)-half(d,s)-3.4))*q*f(d))
  if(profile(t,s)-half(t,s)>4.4 && ![1,5,6].includes(raceID)){
   ribbon(start,len,d=>edge(d,0),d=>edge(d,.61),.003,scuff,11,1).receiveShadow=true
   ribbon(start,len,d=>edge(d,.61),d=>edge(d,.96),.004,paint,4.7,1).receiveShadow=true
   ribbon(start,len,d=>edge(d,.96),d=>edge(d,1),.005,white,5,1)
  }
 }
 bake()
 // Painted timing line, fence caps, shallow gutter and paired skid marks.
 {
  const rim=mat(0x9ca5a3,{roughness:.82})
  const grid=mat(0xffffff,{map:tex(canvas(1024,64,g=>{
   for(let i=0;i<32;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?'#faf8ea':'#181a1d';g.fillRect(i*32,j*32,32,32)}
  }))})
  ribbon(-.48,.93,-8.13,8.13,.027,grid,.93,.3)
  const skid=flat(0x181616,{transparent:true,opacity:.43,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,map:tex(canvas(128,512,g=>{
   for(let i=0;i<128;i++){const a=.5+.4*cos(2.9*i);g.fillStyle='rgba(16,16,16,'+a+')';g.fillRect(i,0,1,512)}
   g.globalCompositeOperation='destination-in'
   const l=g.createLinearGradient(0,0,0,512);l.addColorStop(0,'transparent');l.addColorStop(.32,'#000');l.addColorStop(.87,'#000');l.addColorStop(1,'transparent')
   g.fillStyle=l;g.fillRect(0,0,128,512)
  }))})
  for(const [j,t] of turns.entries()){
   if(abs(bend(t))<.011||abs(pitD(t))<265)continue
   const sign=Math.sign(bend(t)),len=34+j%5*7
   for(let q of [-1,1]){
    const line=d=>-sign*(2.9+.43*cos(j)-1.4*((d-t+len+20)/len)**2)+q*.84
    ribbon(t-len-20,len,d=>line(d)-.15,d=>line(d)+.15,.019,skid,len,1.3)
   }
   for(let s of [-1,1]){
    const outer=d=>s*(profile(d,s)-.58)
    ribbon(t-66,117,d=>outer(d)-s*.38,outer,.014,rim,7,1.4)
   }
  }
  for(let d=352;d<L-390;d+=19) for(let s of [-1,1]){
   const t=s*(profile(d,s)-.14)
   block(d,t,.69,.085,.098,.48,white)
   if(abs(bend(d))>.004)block(d,t,.82,.08,.105,.28,amber)
  }
  bake()
 }
 // Static opaque strips grouped by material. Keep shadow flags and original UVs.
 const groups=new Map()
 for(const o of scene.children){
  if(!o.userData.strip19||o.material.transparent||o===track)continue
  const k=o.material.id+':'+o.receiveShadow
  if(!groups.has(k))groups.set(k,[])
  groups.get(k).push(o)
 }
 for(const list of groups.values()){
  if(list.length<4)continue
  const geo=new T.BufferGeometry(),idx=[]
  let off=0
  for(const o of list){for(const i of o.geometry.index.array)idx.push(i+off);off+=o.geometry.attributes.position.count}
  for(const key of ['position','normal','uv']){
   const n=list[0].geometry.attributes[key].itemSize,arr=new Float32Array(off*n)
   let j=0
   for(const o of list){const a=o.geometry.attributes[key].array;arr.set(a,j);j+=a.length}
   geo.setAttribute(key,new T.BufferAttribute(arr,n))
  }
  geo.setIndex(idx)
  const merged=mesh(scene,geo,list[0].material);merged.receiveShadow=list[0].receiveShadow
  for(const o of list){scene.remove(o);o.geometry.dispose()}
 }
}
