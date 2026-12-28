// Hand-built start gateway with paired swept ribs and illuminated tension stays.
const archMetal=mat(0xbfd2d6,{metalness:.27,roughness:.36}),wayLight=flat(0x59ffdd)
wayLight.color.setRGB(.19,1.8,1.4)
const gateS=65
for(let wing of [-1,1]){
 const arc=u=>at(gateS+wing*(2+5.7*sin(u*PI)),(2*u-1)*15,1+14.2*Math.pow(max(0,sin(u*PI)),.78))
 for(let i=0;i<36;i++){
 const a=arc(i/36),b=arc((i+1)/36)
 strut(a,b,.297,archMetal)
 strut(a.clone().add(V(0,-.32,0)),b.clone().add(V(0,-.32,0)),.066,wayLight)
 if(i>=7&&i<=29&&i%2===1)strut(a,at(gateS,(i/18-1)*15,7.99),.029,aluminium)
 }
}
block(gateS,0,7.72,24.4,1.1,2.1,polar)
block(gateS,0,7.11,24.4,.09,2.14,wayLight)
const gateMat=flat(0xffffff,{map:tex(canvas(2048,128,(g,w,h)=>{
 g.fillStyle='#061d24';g.fillRect(0,0,w,h);g.textAlign='center';g.fillStyle='#ecfff9';g.font='italic 1000 88px Arial';g.fillText('S E K T O R   1 7',1024,95)
 for(let s of [-1,1])for(let i=0;i<12;i++){
 g.fillStyle=i%4?'#25f2c9':'#fe7725';g.beginPath();let x=1024+s*(487+i*44)
 g.moveTo(x,18);g.lineTo(x+s*24,18);g.lineTo(x-s*5,110);g.lineTo(x-s*29,110);g.fill()
 }
}),false)})
billboard(gateS-1.07,0,7.72,22,1.06,gateMat)
for(let s of [-1,1]){
 for(let i=0;i<22;i++){
 let d=-209+15*i
 const x=s*(profile(d,s)+.22)
 if(s<0||d> -166)block(d,x,.18,.05,.05,12.5,wayLight)
 }
}
bake()
// Volume at the forest edge. Axial crown cards keep the silhouette from turning with the camera.
const pines=trees.slice(0,3).map(t=>mat(0xb3c6b7,{map:t.map,alphaTest:.47,side:T.DoubleSide,roughness:1}))
const forest4=[]
for(let d=285;d<L-285;d+=23+15*rnd())for(const s of [-1,1]){
 if([3,6,9,10].includes(raceID)||abs(bend(d))>.017)continue
 const q=at(d,(profile(d,s)+4.8+3*rnd())*s,-3.1)
 const h=7+rnd()*8,m=pines[floor(3*rnd())]
 for(let j=0;j<3;j++)inst(unit,m,V(q.x,q.y+.48*h,q.z),[.66*h,h,1],j*PI/3+.12)
}
bake()
const gravel4=tex(canvas(1024,1024,(ctx,w,h)=>{
 let px=ctx.createImageData(w,h),v=px.data
 for(let j=0;j<v.length;j+=4){
 const a=92+floor(rnd()*72),b=83+floor(rnd()*91)
 v[j]=a;v[j+1]=b;v[j+2]=242;v[j+3]=255
 }
 ctx.putImageData(px,0,0)
}))
gravel4.colorSpace=T.NoColorSpace;gravel4.anisotropy=4
asphalt.bumpMap=null;asphalt.normalMap=gravel4;asphalt.normalScale.set(.27,.27)
asphalt.roughness=.54;asphalt.envMap=reflections;asphalt.envMapIntensity=.22
grass.color.setHex(0xbfc6bf)
const turfPattern=tex(canvas(1024,1024,(g,w,h)=>{
 g.fillStyle='#57733b';g.fillRect(0,0,w,h)
 for(let i=0;i<88000;i++){
 let x=rnd()*w,y=rnd()*h
 g.strokeStyle=['#354c2a8c','#244522ab','#c7b45977','#9cc96c68'][i%4]
 g.lineWidth=.55+rnd()*2.9;g.beginPath();g.moveTo(x,y);g.lineTo(x+rnd()*7-3,y+1+rnd()*8);g.stroke()
 }
}))
turf.map=turfPattern;turf.bumpMap=turfPattern;turf.bumpScale=.002

// Broad mower passes and the darker damp verge at the base of the barrier.
turf.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
  vec4 sod=texture2D(map,vMapUv);
  float sweep=smoothstep(-.32,.32,sin(vMapUv.y*16.+vMapUv.x*3.1));
  float verge=smoothstep(.86,1.,vMapUv.x);
  float soil=texture2D(map,vMapUv*vec2(.55,.28)).g;
  diffuseColor.rgb*=mix(sod.rgb,texture2D(map,vMapUv*3.54).rgb,.3)
      *(.77+.21*sweep+.62*soil-.44*verge)*vec3(1.05,1.,.88);
 `)
}
