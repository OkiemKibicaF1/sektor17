rail12.envMap=reflections
// Grassy shoulders, forest shadows and roadside details
{
 const forest12=!street82&&!dry82
 if(forest12){
 const blades=mat(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:.96})
 const seed12=seed
 for(let s of [-1,1])for(let a=440;a<L-420;a+=165){
 const xyz=[],rgb=[]
 for(let j=0;j<3800;j++){
 const d=a+rnd()*165,p=path(d),room=profile(d,s)-half(d,s)
 if(room<3.5||d>L-420||abs(bend(d))>.003&&s*bend(d)<0)continue
 const dist=.55+rnd()**1.55*(room-.84)
 if(dist<2.5&&turns.some(t=>abs(gap(t,d))<96))continue
 const q=s*(half(d,s)+dist),x=p.x+p.nx*q,z=p.z+p.nz*q
 const y=p.y-.034,h=.037+.088*rnd(),b=.009+.022*rnd(),t=rnd()*TAU
 const k=.65+.23*sin(d*.38)+rnd()*.45
 xyz.push(x-b*cos(t),y,z-b*sin(t),x+b*cos(t),y,z+b*sin(t),x+.016,y+h,z-.015)
 rgb.push(.04*k,.085*k,.016*k,.065*k,.13*k,.02*k,.29*k,.406*k,.074*k)
 }
 if(xyz.length){const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.computeVertexNormals();geo.computeBoundingSphere()
 const o=mesh(scene,geo,blades);o.receiveShadow=true;o.userData.grass12=true}
 }
 const canopy12=flat(0x132331,{transparent:true,opacity:.32,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,map:tex(canvas(512,512,(g,w,h)=>{
 for(let j=0;j<95;j++){
 let a=rnd()*w,b=rnd()*h
 for(let i=0;i<80;i++){let x=a+(rnd()+rnd()-1)*62,y=b+(rnd()+rnd()-1)*56
 g.fillStyle='rgba(0,0,0,'+(.35*sin(PI*x/w)**2*sin(PI*y/h)**2)+')'
 g.beginPath();g.arc(x,y,1+rnd()*11,0,TAU);g.fill()}
 }
 }),false)})
 for(let d=480;d<L-470;d+=43+rnd()*57){
 const side=rnd()<.6?1:-1
 if(abs(bend(d))>.012||profile(d,side)>24)continue
 ribbon(d,35,x=>side*(half(x,side)+4),x=>side*(-4+3*sin((x-d)*.09)),.029,canopy12,35,1)
 }
 for(let d=450;d<L-460;d+=7){
 const s=d%2?1:-1
 if(abs(bend(d))>.009||profile(d,s)>26)continue
 let q=at(d,s*(profile(d,s)+6+rnd()*8))
 grove(q.x,q.z,q.y-2,10+12*rnd(),floor(rnd()*6))
 }
 seed=seed12
 }
 const marbles=mat(0x191b1d,{roughness:.94})
 for(const d of turns){
 const s=-Math.sign(bend(d))
 for(let i=0;i<98;i++){
 let t=d-27+70*rnd(),x=s*(half(t,s)-.32-rnd()**2*1.35)
 inst(cube,marbles,at(t,x,.018),[.013+.038*rnd(),.011,.023+.072*rnd()],rnd()*PI)
 }
 }
 bake()
}
