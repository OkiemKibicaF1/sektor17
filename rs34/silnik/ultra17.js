// Fixed world coordinates keep the shadow pattern locked to the circuit.
const update17=(()=>{
 const power={value:0}, shade={value:0}, wet={value:0}, dusk={value:0}
 const rect={value:new T.Vector4()}, atlas={value:new T.DataTexture(new Uint8Array([0,0,0,0]),1,1)}
 atlas.value.needsUpdate=true
 let direction='',sheet
 const foot25=canvas(48,48,g=>{
  const glow=g.createRadialGradient(24,24,0,24,24,24)
  glow.addColorStop(0,'#000d');glow.addColorStop(.51,'#0006');glow.addColorStop(1,'#0000')
  g.fillStyle=glow;g.fillRect(0,0,48,48)
 })
 const forest=grid15.filter(o=>trees.includes(o.obj.material))
 function project(){
  const key=$('hour').selectedIndex
  if(direction===key||!forest.length||night5.value)return
  direction=key
  if(!sheet){
   let bounds=new T.Box2()
   for(let p of route)bounds.expandByPoint(new T.Vector2(p[0],p[1]))
   bounds.expandByScalar(110)
   const {x,y}=bounds.min
   rect.value.set(x,y,1/(bounds.max.x-x),1/(bounds.max.y-y))
   sheet=document.createElement('canvas');sheet.width=sheet.height=2048
   atlas.value.dispose();atlas.value=new T.CanvasTexture(sheet);atlas.value.flipY=false
  }
  const ctx=sheet.getContext('2d'),r=rect.value,ax=r.z*2048,az=r.w*2048
  const len=hypot(sunAxis.x,sunAxis.z),dx=sunAxis.x/len,dz=sunAxis.z/len,stretch=clamp(len/sunAxis.y,1.08,3.8)
  ctx.resetTransform();ctx.clearRect(0,0,2048,2048)
  for(const entry of forest){
   const source=entry.obj.material.map.image
   if(!source?.width)continue
   const thumb=document.createElement('canvas');thumb.width=thumb.height=64
   thumb.getContext('2d').drawImage(source,0,0,64,64)
   for(const cell of entry.cells){
    const data=cell.data
    for(let i=0;i<data.length;i+=16){
     let x=(data[i+12]-r.x)*ax,z=(data[i+14]-r.y)*az
     if(x< -180||x>2228||z< -180||z>2228)continue
     const w=abs(data[i]),h=abs(data[i+5])*stretch
     ctx.setTransform(-dz*ax,dx*az,dx*ax,dz*az,x,z)
     ctx.drawImage(thumb,-w/2,-h,w,h)
     ctx.setTransform(w*ax*.63,0,0,w*az*.63,x,z)
     ctx.drawImage(foot25,-.5,-.5,1,1)
    }
   }
  }
  // Project static structures from instance space into the same shadow atlas as the forest.
  ctx.resetTransform()
  ctx.globalAlpha=.58;ctx.fillStyle='#090b11'
  for(const entry of grid15){
   if(entry.obj.geometry!==cube)continue
   for(const cell of entry.cells){
    const data=cell.data
    for(let i=0;i<data.length;i+=16){
     const height=abs(data[i+5])
     if(height<1.6||height>38)continue
     const w=hypot(data[i],data[i+2]),l=hypot(data[i+8],data[i+10])
     if(w*l<1.8||w*l>1400)continue
     const x=(data[i+12]-r.x)*ax,z=(data[i+14]-r.y)*az
     const u=data[i]*.5,b=data[i+2]*.5,v=data[i+8]*.5,a=data[i+10]*.5
     const top=height*stretch
     const count=Math.ceil(top/Math.max(.95,Math.min(w,l)*.82))
     ctx.beginPath()
     for(let j=0;j<=count;j++){
      const m=x-dx*top*j/count*ax,n=z-dz*top*j/count*az
      ctx.moveTo(m-(u+v)*ax,n-(b+a)*az);ctx.lineTo(m+(u-v)*ax,n+(b-a)*az)
      ctx.lineTo(m+(u+v)*ax,n+(a+b)*az);ctx.lineTo(m+(v-u)*ax,n+(a-b)*az);ctx.closePath()
     }
     ctx.fill()
    }
   }
  }
  ctx.globalAlpha=1
  ctx.resetTransform();atlas.value.needsUpdate=true
 }
 // Render-only strip, sampled in metres, outside the simulation loop.
 const n26=2048, data26=new Uint8Array(n26*4)
 for(let i=0;i<n26;i++){
  const d=(i+.5)*L/n26, left=half(d,-1),width=left+half(d,1)
  let brake=0
  for(const t of turns){const f=gap(t,d);if(f>15&&f<134)brake=Math.max(brake,Math.sin((f-15)/119*Math.PI)**2)}
  data26.set([255*(left+racingLine(d))/width,255*brake,Math.min(255,width*8),255],i*4)
 }
 const rubber26=new T.DataTexture(data26,n26,1)
 rubber26.magFilter=rubber26.minFilter=T.LinearFilter;rubber26.wrapS=T.RepeatWrapping;rubber26.needsUpdate=true
 const lit=[grass,asphalt,white,stripes,turf,rail12,stripPaint,runoff,stone,sand]
 for(const mat of lit){
  const before=mat.onBeforeCompile,key=mat.customProgramCacheKey()
  mat.customProgramCacheKey=()=>key+'-light17'
  mat.onBeforeCompile=function(sh){
   before.call(this,sh)
   if(!sh.fragmentShader.includes('varying vec3 world14;'))return
   Object.assign(sh.uniforms,{rubber26:{value:rubber26},sun26:{value:sunAxis},power17:power,shade17:shade,atlas17:atlas,rect17:rect,dusk17:dusk,wet17:wet})
   sh.fragmentShader='uniform sampler2D rubber26;uniform vec3 sun26;uniform sampler2D atlas17;uniform vec4 rect17;uniform float power17,shade17,dusk17,wet17;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
   if(power17>.001){
    vec2 sample17=(world14.xz-rect17.xy)*rect17.zw;
    float cover17=texture2D(atlas17,sample17).a;
    float canopy17=smoothstep(.04,.97,cover17)*shade17;
    outgoingLight*=mix(vec3(1.),vec3(.27,.37,.53),canopy17);
    ${mat===asphalt?`
     float u17=vMapUv.x;
     float v17=vMapUv.y;
     float scatter17=clamp(grit14*1.7+jag14,0.,1.);
     float d17=length(vViewPosition);
     float fres17=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
     vec3 lane26=texture2D(rubber26,vec2(v17*${(20/L).toFixed(10)},.5)).rgb;
     float offset26=(u17-lane26.r)*lane26.b*31.875;
     float stripe26=abs(abs(offset26+.035*(film25.r-.5))-.83);
     float pair26=1.-smoothstep(.105,.205+fwidth(offset26),stripe26);
     float braking26=lane26.g*pair26*(.53+.47*film25.g);
     float marbles26=smoothstep(2.4,4.9,abs(offset26))*smoothstep(.78,.97,film25.b);
     outgoingLight*=1.-power17*(.38*braking26+.53*marbles26*near16);
     vec3 reflected26=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
     float sunDot26=max(dot(reflected26,normalize(sun26)),0.);
     float glint26=pow(sunDot26,28.)*(.25+.75*scatter17);
     outgoingLight+=power17*(1.-dusk17)*vec3(1.,.818,.59)*glint26*(.046+.15*wet17)*(.32+.68*fres17);
     float lane32=abs(offset26+.09*(chip27.g-.5));
     float deposit32=1.-smoothstep(.76,2.38,lane32);
     float tread32=1.-smoothstep(.12,.59,abs(lane32-.83));
     float patch32=smoothstep(.26,.64,slabs30.r+.12*film25.r);
     float belt32=(.12+.09*lane26.g)*deposit32+.135*tread32*(.39+lane26.g);
     vec3 stone32=vec3(.95,.96,.98)+vec3(.105,.077,.053)*patch32;
     outgoingLight*=stone32*(1.-belt32)*(.91+.14*patch32);
     float gleam32=pow(max(0.,sunDot26),8.)*.095+pow(max(0.,sunDot26),110.)*.31;
     outgoingLight+=vec3(1.,.85,.64)*gleam32*(.55+.45*tread32)*(1.-canopy17)*(1.-dusk17);
     outgoingLight+=vec3(.037,.058,.087)*fres17*(.27+.54*deposit32)*(1.-dusk17)*(.35+.65*patch32);
     float chips32=smoothstep(.74,.97,film25.b+.09*chip27.g)*smoothstep(2.4,4.,lane32);
     outgoingLight*=1.-.39*chips32*near16;
     float zone17=.5+.5*cos(v17*1.848);
     float ribbon17=abs(u17-.5)*2.;
     float halo17=exp(-19.*abs(ribbon17-.58+.085*(scatter17-.5)));
     float glint17=pow(zone17,4.)*halo17*(.12+scatter17);
     float band17=1.-smoothstep(.0,.032+fwidth(u17),abs(ribbon17-.77));
     vec3 pool17=mix(vec3(.33,.64,1.),vec3(1.,.51,.22),smoothstep(.41,.57,u17));
     outgoingLight+=power17*dusk17*(.22+.78*wet17)*pool17*(glint17*.64+band17*.28)*fres17;
     float wetBand17=clamp(patches91*.67+scatter17*.55,0.,1.);
     outgoingLight+=power17*wet17*wetBand17*fres17*mix(vec3(.12,.15,.19),vec3(.05,.074,.13),dusk17);
     outgoingLight*=1.+power17*(scatter17-.43)*.34*(1.-smoothstep(8.,56.,d17));
    `:''}
   }
   #include <opaque_fragment>`)
  }
 }
 // Camera-facing spray and rear warning lamps share one draw per effect.
 const make=(count,material)=>{
  let inst=new T.InstancedMesh(unit,material,count)
  inst.frustumCulled=false;inst.visible=false
  inst.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(inst)
  return inst
 }
 const fogTex=tex(canvas(128,128,g=>{
  const fade=g.createRadialGradient(64,64,1,64,64,63)
  fade.addColorStop(0,'#fff');fade.addColorStop(.45,'#ffffff6a');fade.addColorStop(1,'#ffffff00')
  g.fillStyle=fade;g.fillRect(0,0,128,128)
  g.globalCompositeOperation='destination-out'
  for(let i=1;i<=88;i++){
   let x=64+sin(28*i)*57,y=64+cos(661*i)*58,r=4+9*abs(sin(i))
   const t=g.createRadialGradient(x,y,0,x,y,r);t.addColorStop(0,'#0008');t.addColorStop(1,'#0000')
   g.fillStyle=t;g.fillRect(x-r,y-r,2*r,2*r)
  }
 }),false)
 const mist=make(256,flat(0xc9d8e6,{map:fogTex,transparent:true,opacity:.185,depthWrite:false,side:T.DoubleSide}))
 const glow=make(24,flat(0xff3511,{map:haze7,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.72}))
 const aux=new T.Object3D(),v=new T.Vector3(),q=new T.Quaternion(),axis=V(0,0,1)
 function put(inst,p,w,h,ang){
  if(inst.count>=inst.instanceMatrix.count)return
  aux.position.copy(p);aux.quaternion.copy(camera.quaternion)
  if(ang)aux.quaternion.multiply(q.setFromAxisAngle(axis,ang))
  aux.scale.set(w,h,1);aux.updateMatrix();inst.setMatrixAt(inst.count++,aux.matrix)
 }
 function air(c){
  mist.count=glow.count=0
  mist.material.opacity=.148*power.value
  mist.material.color.setHex(night5.value?0x9cadc9:0xe9eff5)
  for(let a of traffic){
   const delta=gap(a.d,c.d)
   if(abs(delta)>125||!a.body.p.visible)continue
   const body=a.body.p
   v.set(0,.41,2.44).applyQuaternion(body.quaternion).add(body.position)
   if(wet.value||dusk.value>.5){
    put(glow,v,1.05,.95,0);put(glow,v,.3,.28,0)
   }
   if(!wet.value||abs(delta)>87||a.v<8)continue
   let factor=clamp((a.v-8)/42,.1,1)
   for(let j=0;j<28;j++){
    const side=j%2===0?-1:1,t=(j/28+session*1.53)%1
    const radius=(.76+4.6*t)*(1.-t*t)*factor
    v.set(side*(.86+t*(.81+.47*sin(j*72))),.22+t*(1.16+.63*sin(j*7)),2.28+factor*t*13)
    v.applyQuaternion(body.quaternion).add(body.position)
    put(mist,v,radius*1.43,radius,3*j+session*.31)
   }
  }
  for(const inst of [mist,glow]){inst.visible=!!inst.count;if(inst.visible)inst.instanceMatrix.needsUpdate=true}
 }
 return c=>{
  const hi=started&&(set('quality')>1||(!isHandheld&&set('quality')===1))&&zoomRS>.71
  power.value=hi?clamp((zoomRS-.71)/.16,0,1):0
  mist.visible=glow.visible=false
  if(!hi)return
  project();wet.value=moisture91.value;dusk.value=night5.value||rsBlue.value*.58
  shade.value=sheet?power.value*(1.-dusk.value)*.85:0
  if(wet.value||dusk.value)air(c)
 }
})()
