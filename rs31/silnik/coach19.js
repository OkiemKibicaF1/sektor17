// A single mesh for the rolling, optional approach guide. Never writes to controls.
const coach19=(()=>{
 const menu=$('line19')
 try{menu.value=localStorage.getItem('coach19')==='1'?'1':'0'}catch{}
 menu.onchange=()=>{try{localStorage.setItem('coach19',menu.value)}catch{}}
 let geom,obj,prev=-100,lastWet=-1
 const count=82
 const pos=new Float32Array(count*12),col=new Float32Array(count*12)
 const line=Float32Array.from(route,(_,i)=>racingLine(i))
 const shades=['#24ec97','#ffba27','#ff342c'].map(x=>new T.Color(x))
 return c=>{
  if(!started||menu.value!=='1'||c.pit||c.service>0){if(obj)obj.visible=false;return}
  if(!obj){
   geom=new T.BufferGeometry()
   for(const [key,a] of [['position',pos],['color',col]])geom.setAttribute(key,new T.BufferAttribute(a,3).setUsage(T.DynamicDrawUsage))
   const ix=[]
   for(let i=0;i<count*4;i+=4)ix.push(i,i+1,i+2,i+1,i+3,i+2)
   geom.setIndex(ix)
   obj=mesh(scene,geom,flat(0xffffff,{vertexColors:true,transparent:true,opacity:.76,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}))
   obj.frustumCulled=false
  }
  obj.visible=true
  const start=floor(c.d/3)*3,wet=set('weather9')
  if(prev===start&&lastWet===wet)return
  prev=start;lastWet=wet
  for(let i=0;i<count;i++){
   const d=start+i*3,drop=safe(d)-safe(d+(wet?37:22))
   const color=shades[drop>2?2:safe(d)>safe(d+(wet?73:57))+4?1:0]
   for(let j=0;j<4;j++){
    const s=d+(j>1?2.36:0),p=path(s),t=line[floor(wrap(s))]+(j%2?1:-1)*(j>1?.23:.47),q=i*12+j*3
    pos[q]=p.x+t*p.nx;pos[q+1]=p.y+.043;pos[q+2]=p.z+t*p.nz
    color.toArray(col,q)
   }
  }
  geom.attributes.position.needsUpdate=geom.attributes.color.needsUpdate=true
 }
})()
