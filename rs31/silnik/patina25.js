// Periodic multi-scale material data. Independent seed so track layout and simulation stay identical.
const noise25=(()=>{
 let state=25731
 const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 const size=512,data=new Uint8Array(size*size*4),layer=new Float32Array(size*size)
 for(let n=4;n<=256;n*=2){
  const values=Float32Array.from({length:n*n},random),mask=n-1,weight=.43*Math.pow(4/n,.65)
  for(let y=0;y<size;y++){
   let fy=y*n/size,j=fy|0,top=j*n,low=((j+1)&mask)*n
   fy-=j;fy=fy*fy*(3-2*fy)
   for(let x=0;x<size;x++){
    let fx=x*n/size,i=fx|0,k=(i+1)&mask
    fx-=i;fx=fx*fx*(3-2*fx)
    const v=mix(mix(values[top+i],values[top+k],fx),mix(values[low+i],values[low+k],fx),fy)
    layer[y*size+x]+=(v-.5)*weight
   }
  }
 }
 for(let i=0;i<layer.length;i++){
  data[4*i]=clamp(128+layer[i]*303,0,255)
  data[4*i+1]=255*(.45*random()+.55*random())
  data[4*i+2]=255*random();data[4*i+3]=255
 }
 const map=new T.DataTexture(data,size,size)
 map.wrapS=map.wrapT=T.RepeatWrapping;map.generateMipmaps=true
 map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter;map.needsUpdate=true
 return map
})()
