// One small shared panoramic strip, projected from track samples, without a second 3D scene.
const rear18=(()=>{
 const map=mirrorRT.texture,cv=map.image
 cv.width=416;cv.height=80;map.generateMipmaps=false;map.minFilter=T.LinearFilter;map.anisotropy=1
 const g=cv.getContext('2d')
 const backdrop=canvas(832,80,(ctx,w,h)=>{
  const grad=ctx.createLinearGradient(0,0,0,50);grad.addColorStop(0,'#78a2c2');grad.addColorStop(1,'#ffe5bc')
  ctx.fillStyle=grad;ctx.fillRect(0,0,w,h)
 })
 let last=-2
 function band(a,b,aw,bw,ah,bh,col){
  g.fillStyle=col;g.beginPath();g.moveTo(a.x+aw*a.k,a.y-ah*a.k);g.lineTo(a.x+bw*a.k,a.y-bh*a.k)
  g.lineTo(b.x+bw*b.k,b.y-bh*b.k);g.lineTo(b.x+aw*b.k,b.y-ah*b.k);g.closePath();g.fill()
 }
 return c=>{
  if(started&&view>1)return
  if(!backdrop.drawn && skyTex.image?.width && trees.every(t=>t.map?.image?.width)){
   const ctx=backdrop.getContext('2d')
   ctx.drawImage(skyTex.image,0,0,832,54)
   if(!street82&&!dry82)for(let i=0;i<173;i++){
    const x=(i*173)%832,h=19+9*sin(i*631)+7*sin(x*.049)+4*sin(x*.14)
    for(const dx of [-832,0,832])if(x+dx>-h&&x+dx<832+h)ctx.drawImage(trees[i%6].map.image,x+dx-h*.5,42-h,h,h)
   }
   ctx.fillStyle='rgba(25,41,57,.16)';ctx.fillRect(0,0,832,54)
   backdrop.drawn=true
  }
  const high=set('quality')>1&&zoomRS>.76
  if(session>=last&&session-last<(high?.066:.135)&&started&&!paused)return
  last=session
  const p=path(c.d),ang=p.ang-c.err,rx=cos(ang),rz=-sin(ang),x=p.x+p.nx*c.x,z=p.z+p.nz*c.x
  const dy=(height(c.d+3)-height(c.d-3))/6
  const project=(wx,wz,wy)=>{
   let dx=wx-x,dz=wz-z,depth=max(.6,dz*rx-dx*rz),k=264/depth
   return {x:208+k*(rx*dx+rz*dz),y:33+(p.y+.95-wy-depth*dy)*k,k,depth}
  }
  g.drawImage(backdrop,Math.floor(wrap(c.d)*.16+ang*69+1240)%416,0,416,80,0,0,416,80)
  g.fillStyle=dry82?'#ae936a':street82?'#6a7280':'#647541';g.fillRect(0,37,416,43)
  let a=null
  const cars=[]
  for(const other of traffic){
   const d=gap(c.d,other.d)
   if(d<1.6||d>95)continue
   const o=path(other.d)
   cars.push(project(o.x+o.nx*other.x,o.z+o.nz*other.x,o.y))
  }
  for(let d=104;d>=2;d-=d>32?8:3){
   const o=path(c.d-d),b=project(o.x,o.z,o.y)
   if(a&&a.depth>1.5){
    const w=half(c.d-d,1)
    band(a,b,-w,w,0,0,moisture91.value?'#596575':'#494a50')
    for(const s of [-1,1]){
     band(a,b,s*w,s*(w-.24),0,0,'#ece8dc')
     band(a,b,s*(w+3),s*(w+3),0,1.08,'#9b9d9f')
     band(a,b,s*(w+3),s*(w+3),.27,.45,'#48505d')
    }
   }
   a=b
  }
  if(rsBlue.value||night5.value){g.fillStyle=night5.value?'#000a2bbb':'#27063866';g.fillRect(0,0,416,80)}
  for(const o of cars.sort((a,b)=>b.depth-a.depth)){
   g.save();g.translate(o.x,o.y);g.scale(o.k,o.k)
   g.fillStyle='#11151c';g.fillRect(-1,-.7,.41,.69);g.fillRect(.59,-.7,.41,.69);g.fillRect(-1,-.21,2,.19)
   g.fillStyle='#ce363a';g.fillRect(-.53,-1.03,1.06,.22);g.fillRect(-.54,-.58,1.08,.32);g.fillRect(-.25,-.84,.5,.5)
   g.fillStyle='#ffe397';g.fillRect(-.13,-1.02,.26,.24);g.restore()
  }
  const shade=g.createLinearGradient(0,0,0,80)
  shade.addColorStop(0,'#07132380');shade.addColorStop(.45,'#55769915');shade.addColorStop(1,'#00091594')
  g.fillStyle=shade;g.fillRect(0,0,416,80);map.needsUpdate=true
 }
})()
