const shell=player.p,dayglow=mat(0xff6200),titanium=mat(0x95816e,{metalness:.64,roughness:.36,envMap:reflections}),ledTail=flat(0xff3016)
const sidewall=flat(0xffce2b),jet=mat(0x06090d,{roughness:.52})
function skin(m,n,k,make){
 const a=[],idx=[],uv=[]
 for(let i=0;i<=n;i++)for(let j=0;j<=k;j++){
  const u=i/n,v=j/k,b=a.length/3
  a.push(...make(u,v));uv.push(u,v)
  if(i&&j)idx.push(b-k-2,b-k-1,b,b-k-2,b,b-1)
 }
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(a,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals()
 m.side=T.DoubleSide;let obj=mesh(shell,geo,m);obj.receiveShadow=obj.castShadow=true;return obj
}
function cord(mat,pts,r){
 const spline=new T.CatmullRomCurve3(pts.map(v=>V(...v)))
 const part=mesh(shell,new T.TubeGeometry(spline,32,r,9),mat);part.castShadow=true;return part
}
function loft(m,rows){
 const cr=new T.CatmullRomCurve3(rows.map(([z,y,w])=>V(z,y,w)),false,'catmullrom',.36)
 const sizes=new T.CatmullRomCurve3(rows.map(([z,y,w,h,x=0])=>V(h,x,0)),false,'catmullrom',.36)
 return (u,v)=>{let {x:z,y,z:w}=cr.getPoint(u),b=sizes.getPoint(u),a=v*TAU
 let f=t=>Math.sign(t)*Math.pow(abs(t),.76)
 return [b.y+w*f(cos(a)),y+b.x*f(sin(a)),z]}
}
function decal(word,fg='#ffffff'){
 const tx=tex(canvas(1024,256,(g,w,h)=>{
 g.fillStyle=fg;g.textAlign='center';g.font='italic 1000 200px Arial';g.fillText(word,w*.5,202,w-28)
 }),false)
 return mat(0xffffff,{map:tx,alphaTest:.33,roughness:.27,side:T.DoubleSide})
}
const brandWhite=decal('S E K T O R','#102753'),carNumber=decal('17','#ff7519'),smallBrand=decal('POLSKA'),stripe=mat(0xff660f)
const engineSurface=loft(paint,[[.3,.73,.11,.21],[.408,.802,.209,.354],[.58,.791,.258,.434],[.87,.746,.247,.397],[1.16,.66,.189,.344],[1.56,.527,.133,.216],[1.86,.446,.113,.126],[2.12,.392,.072,.044]])
skin(paint,46,48,engineSurface)
skin(navy,66,18,(a,b)=>{let [x,y,z]=engineSurface(a,.198+b*.104);return [x,y+.005,z]})
oval(shell,carbon,0,1.072,.45,.144,.123,.114)
oval(shell,jet,0,1.084,.38,.123,.092,.073)
cord(dayglow,[[-.141,1.225,.523],[0,1.25,.523],[.141,1.225,.523]],.026)
for(let s of [-1,1]){
 const pod=loft(paint,[[-.442,.553,.025,.025,s*.524],[-.35,.49,.296,.149,s*.54],[-.112,.439,.34,.235,s*.537],[.24,.42,.338,.246,s*.529],[.58,.369,.3,.196,s*.506],[1.12,.268,.231,.118,s*.396],[1.55,.216,.139,.08,s*.32],[1.81,.213,.03,.044,s*.27]])
 skin(paint,58,44,pod)
 skin(brandWhite,44,16,(u,v)=>{let [x,y,z]=pod(.231+.37*(s>0?1-u:u),s>0?.014+.083*v:.486-.083*v);return [x+.006*s,y+.002,z]})
 skin(carNumber,24,16,(u,v)=>{let [x,y,z]=engineSurface(.253+.24*(s>0?1-u:u),s>0?.01+.14*v:.49-.14*v);return [x+.006*s,y+.004,z]})
 skin(stripe,30,4,(u,v)=>{let [x,y,z]=engineSurface(.07+.77*u,s>0?.172+.011*v:.828-.011*v);return [x+.004*s,y+.004,z]})
 oval(shell,jet,s*.573,.499,-.369,.219,.091,.042)
 skin(navy,68,22,(u,v)=>{let [x,y,z]=pod(u,s>0?.75+v*.241:.509+v*.241);return [x+s*.004,y-.005,z]})
 skin(dayglow,45,4,(u,v)=>{let [x,y,z]=pod(u,s>0?.98+v*.012:.51-v*.012);return [x+.006*s,y+.005,z]})
 for(let i=0;i<10;i++){
  const l=.34+i*.028
  skin(black,12,2,(u,v)=>{let [x,y,z]=pod(l+.012*v+.022*u,s>0?.08+.145*u:.42-.145*u);return [x+.003*s,y+.006,z]})
 }
 cord(carbon,[[.27*s,.123,-.88],[.793*s,.125,-.404],[.897*s,.12,.19],[.835*s,.158,1.21],[.57*s,.227,1.624]],.028)
 cord(carbon,[[.052*s,.387,1.96],[.137*s,.59,1.977],[.178*s,.817,2.073],[.161*s,.936,2.142]],.037)
 cord(alloy,[[.09*s,.48,1.64],[.41*s,.349,1.696],[.75*s,.25,1.74]],.014)
 for(let r=0;r<3;r++)cord(black,[[.18*s,.39+r*.05,1.28],[.415*s,.389,1.47],[.741*s,.375,1.734]],.018)
 cord(navy,[[.23*s,.51,-1.23],[.3*s,.731,-.51],[.336*s,.786,-.08],[.38*s,.75,.32],[.175*s,.83,.576]],.031)
 cord(paint,[[.153*s,.144,-2.841],[.131*s,.269,-2.715],[.113*s,.36,-2.42]],.034)
}
skin(carbon,60,14,(u,v)=>[(2*v-1)*(.87-.46*Math.exp(-u*15)-.31*clamp((u-.59)*6,0,1)),.096+.082*(v*2-1)**6+.213*clamp((u-.77)*4.35,0,1)**2,-.81+u*3.13])
for(let i=-4;i<=4;i++)skin(carbon,18,3,(u,v)=>[i*.135*(.85+.15*u),.062+(.053+.18*u*u)*v,1.67+.669*u])
for(let i=0;i<4;i++)skin(i===3?paint:i===2?navy:carbon,40,9,(u,v)=>{let x=(u-.5)*1.98;return [x,.077+.048*i+.053*v*v+.085*abs(x)**5,-3.12+.128*i+.15*v+.23*x*x]})
// Continuous rear wing with curved endplates and two aero elements
for(let k=0;k<2;k++){
 skin(k?paint:navy,56,15,(u,v)=>{
 const x=(u-.5)*1.286
 return [x,.839+.139*k+.033*(x/.64)**2+v*(k?.139:.095)+.025*v*v,1.889+.26*k+v*(k?.19:.282)+.039*(x/.64)**2]})
}
for(let s of [-1,1]){
 skin(paint,25,16,(u,v)=>[s*(.641-.106*(1-v)**3),.521+.644*v,1.94-.12*v+.06*(1-v)**2+u*(.414+.116*v)-.067*u**8*v**12])
 skin(navy,16,6,(u,v)=>[s*(.991-.063*(1-v)),.069+.283*v,-2.935+.54*u+.085*v])
 skin(carNumber,10,8,(u,v)=>{const a=.46+v*.39;return [s*(.648-.106*(1-a)**3),.521+.644*a,2.088+(s>0?1-u:u)*.228]})
 skin(smallBrand,9,6,(u,v)=>[s*(.997-.063*(1-(.24+.52*v))),.13+.14*v,-2.82+.367*(s>0?1-u:u)+.043*v])
 for(let i=0;i<4;i++)box(shell,jet,s*.646,.962+i*.035,2.012,.013,.012,.22).rotation.x=.075
}
printPanel(shell,0,1.047,2.316,1.197,.228,0,script('S E K T O R   1 7','#06171b','#ffffff'),-.72)
cord(dayglow,[[-.637,1.164,2.363],[0,1.142,2.358],[.637,1.164,2.363]],.009)
box(shell,carbon,0,.4,2.155,.145,.191,.207)
for(let i=-2;i<3;i++)for(let j=0;j<6;j++)oval(shell,ledTail,i*.023,.34+j*.024,2.265,.008,.008,.006)
for(let k=0;k<3;k++){
 const part=mesh(shell,new T.CylinderGeometry(.056+k*.003,.059+k*.003,.146,32,1,true),titanium,0,.559,1.984+k*.113);part.rotation.x=PI/2
}
hoop(shell,titanium,0,.559,2.285,.062,.005)
oval(shell,jet,0,.559,2.27,.058,.058,.002)
for(const wheel of wheels){
 let s=Math.sign(wheel.position.x),w=wheel.position.z<0?.335:.42
 for(const sign of [-1,1]){
 hoop(wheel,sidewall,sign*(w/2+.017),0,0,.31,.0034).rotation.y=PI/2
 hoop(wheel,black,sign*(w/2+.017),0,0,.257,.0028).rotation.y=PI/2
 }
}

for(let s of [-1,1]){
 cord(dayglow,[[.064*s,.266,-2.745],[.14*s,.465,-1.96],[.226*s,.642,-1.091],[.296*s,.732,-.47]],.006)
 for(let j=0;j<3;j++)cord(alloy,[[s*.064,.281+j*.024,2.18],[s*.121,.296+j*.024,2.18],[s*.263,.324+j*.024,2.13]],.005)
}
for(let j of [-1,1])cord(navy,[[.17*j,.486,1.58],[.28*j,.389,1.785],[.11*j,.34,2.189]],.029)
