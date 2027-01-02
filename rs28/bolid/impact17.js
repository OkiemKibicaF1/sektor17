// Vertex changes are recomputed from the undamaged car only on impact or repair.
const impact17=(()=>{
 const parts=[]
 for(const root of [wingF,wingR]){
  root.traverse(o=>{
   if(!o.isMesh||o.material===plate9)return
   const geo=o.geometry
   if(!geo.index||!geo.attributes.position)return
   o.geometry=geo.clone()
   const g=o.geometry
   parts.push({root,g,original:g.attributes.position.array.slice(),indices:g.index.array.slice(),tint:g.attributes.color?.array.slice()})
  })
 }
 let last=null,serial=-1,nose=0,tail=0
 const strikes=[0,0,0,0]
 const paint=window.paint13,prior=paint.onBeforeCompile
 const marks={value:new T.Vector4()}
 paint.onBeforeCompile=function(sh){
  prior.call(this,sh);sh.uniforms.marks17=marks
  sh.fragmentShader='uniform vec4 marks17;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
   float hit17=mix(mix(marks17.x,marks17.y,step(0.,q13.x)),mix(marks17.z,marks17.w,step(0.,q13.x)),smoothstep(-.86,.55,z13));
   if(hit17>.045){
    vec2 scratch17=vec2(z13,q13.y+.19*x13+.047*z13+.012*sin(6.*z13));
    float thin17=fract(sin(floor(scratch17.y*590.)*12.728)*3437.);
    float noise17=fract(sin(dot(floor(scratch17*vec2(54.,430.)),vec2(1.71,8.17)))*1253.);
    float dist17=min(abs(z13+2.2)*.91,abs(z13-.29)*.65+.08);
    float wear17=smoothstep(.04,.31,hit17-dist17*.42)*smoothstep(.096,.42,x13+.095*step(z13,-1.62));
    vec3 abrasion17=mix(vec3(.021,.017,.016),vec3(.52,.46,.39),smoothstep(.86,.95,thin17));
    outgoingLight=mix(outgoingLight,abrasion17,wear17*smoothstep(.41,.84,thin17+.22*noise17)*.94);
   }
   #include <opaque_fragment>`)
 }
 function reshape({root,g,original,indices,tint}){
  let front=root===wingF
  let p=g.attributes.position.array,col=g.attributes.color?.array,span=front?.995:.427
  const idx=g.index.array
  p.set(original);idx.set(indices)
  if(tint)col.set(tint)
  const left=strikes[front?0:2],right=strikes[front?1:3]
  let count=0
  for(let i=0;i<p.length;i+=3){
   const x=p[i],f=abs(x)/span,hit=x>0?right:left,k=clamp((f-.28)*1.5,0,1)*hit
   if(!k)continue
   const buckle=sin(f*27+original[i+2]*11)*.035
   p[i+1]+=k*((front?.16:-.205)+buckle)
   p[i+2]+=k*((front?.23:-.16)+buckle)
   p[i]*=1-.18*k
   if(tint){const v=1-.82*min(1,k*2.7);for(let a=0;a<3;a++)col[i+a]*=v}
  }
  for(let j=0;j<indices.length;j+=3){
   const a=indices[j]*3,b=indices[j+1]*3,c=indices[j+2]*3
   const x=(original[a]+original[b]+original[c])/3,h=x>0?right:left
   const edge=1.04-(h-.24)*1.45+.036*sin(63*original[a+1]+89*original[a+2])
   if(h>.24&&abs(x)>span*edge)continue
   idx[count++]=indices[j];idx[count++]=indices[j+1];idx[count++]=indices[j+2]
  }
  g.setDrawRange(0,count);g.index.needsUpdate=g.attributes.position.needsUpdate=true
  if(tint)g.attributes.color.needsUpdate=true
 }
 return c=>{
  if(last!==car){strikes.fill(0);serial=-1;last=car;nose=tail=0}
  if(serial!==c.hitSerial||nose!==c.frontDamage||tail!==c.rearDamage){
   const s=c.hitSide>0?1:0
   if(!c.frontDamage&&!c.rearDamage)strikes.fill(0)
   if(c.frontDamage>nose)strikes[s]+=c.frontDamage-nose
   if(c.rearDamage>tail)strikes[2+s]+=c.rearDamage-tail
   serial=c.hitSerial;nose=c.frontDamage;tail=c.rearDamage
   marks.value.fromArray(strikes)
   for(const p of parts)reshape(p)
   for(const o of wingF.children)if(o.material===plate9)o.visible=strikes[+(o.position.x>0)]<.24
  }
  for(const w of wheels){
   const idx=(w.position.z<0?0:2)+Number(w.position.x>0)
   w.rotation.z+=Math.sign(w.position.x)*.18*c.arms[idx]**2
   if(c.flat[idx])w.rotation.y+=.038*sin(c.d*3.1)
  }
 }
})()
