const carLight16={value:-1}
const flap13=group(wingR),pod15=group(sprung)
{
 // Mount the high-detail shell to the existing simulation's independent nodes.
 for(const node of [...sprung.children])if(![cockpit,player.helmet,wingF,wingR,pod15].includes(node))sprung.remove(node)
 wingF.clear();wingR.clear();wingR.add(flap13);flap13.position.set(0,1.14,2.073)
 wingR.scale.x=1.26
 const pivot={body:sprung,front:wingF,rear:wingR,flap:flap13}
 for(const w of wheels){
  const u=w.userData,k=(w.position.z<0?'f':'b')+(w.position.x<0?'l':'r')
  pivot[k]=u.spokes
  u.spokes.clear()
  for(const o of [...u.rotor.children])if(![u.tread,u.spokes,u.ring].includes(o))u.rotor.remove(o)
  for(const o of [...w.children])if(o.isMesh&&o.material!==black&&o.material!==sidewall)w.remove(o)
  const s=Math.sign(w.position.x),r=w.position.z<0?.176:.217
  hoop(u.rotor,rim81,s*(r+.014),0,0,.213,.008).rotation.y=PI/2
  oval(u.rotor,black,s*(r+.019),0,0,.015,.05,.05)
  const nut=mesh(u.rotor,new T.CylinderGeometry(.032,.032,.035,6),machined,s*(r+.031),0,0);nut.rotation.z=PI/2
 }
 const red=pearl.clone(),mirrors=flat(0xffffff,{map:mirrorRT.texture}),carbon13=carbon.clone()
 window.paint13=red
 red.color=pearl.color;red.envMapIntensity=.94;red.metalness=.29;red.roughness=.173
 carbon13.roughness=.37;carbon13.metalness=.23;carbon13.envMap=reflections;carbon13.envMapIntensity=.27
 const trim13={value:redTrim.color},number15={value:plate9.map},finish15={value:0}
 const badge31=tex(canvas(512,512,(g,w,h)=>{
  g.fillStyle='#09101a';g.beginPath();g.moveTo(12,104);g.lineTo(500,104);g.lineTo(472,328);g.lineTo(256,437);g.lineTo(40,328);g.closePath();g.fill()
  g.strokeStyle='#e2bf7a';g.lineWidth=13;g.stroke()
  g.fillStyle='#fff';g.textAlign='center';g.font='italic 900 196px Arial';g.fillText('S17',256,297)
  g.fillStyle='#60efd8';g.fillRect(131,331,250,18)
 }))
 badge31.anisotropy=4
 window.env15=finish15
 red.clearcoatRoughness=.103
 carbon13.map=tex(canvas(128,128,(g,w,h)=>{
 for(let j=0;j<32;j++)for(let i=0;i<32;i++){
 const c=((i-j+32)%4)<2
 for(let k=0;k<4;k++){
 const shade=(c?31:21)+[0,9,7,3][k]
 g.fillStyle='rgb('+shade+','+(shade+1)+','+(shade+3)+')'
 g.fillRect(i*4+(c?k:0),j*4+(c?0:k),c?1:4,c?4:1)
 }
 }
 }))
 carbon13.map.anisotropy=4;carbon13.map.repeat.set(2.4,2.4)

 red.onBeforeCompile=sh=>{
  sh.uniforms.water28=moisture91;sh.uniforms.sun26={value:sunAxis};sh.uniforms.carLight16=carLight16;sh.uniforms.pano16={value:skyTex};sh.uniforms.phase16={value:skyTex.offset};sh.uniforms.span16={value:skyTex.repeat}
  sh.fragmentShader='uniform float water28;uniform vec3 sun26; uniform sampler2D pano16;uniform float carLight16;uniform vec2 phase16,span16;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 incident15=normalize(vViewPosition);
   vec3 refl15=reflect(-incident15,normal);
   float rim15=pow(1.-clamp(dot(normal,incident15),0.,1.),3.);
   vec3 ray16=inverseTransformDirection(refl15,viewMatrix);
   vec2 lookup16=vec2(atan(ray16.z,-ray16.x)/6.2831853+step(ray16.z,0.),.333333+.63662*asin(clamp(ray16.y,-1.,1.)));
   vec3 sur16=texture2D(pano16,lookup16*span16+phase16).rgb;
   float strip16=abs(fract(ray16.z*2.7+.12*ray16.x)-.5);
   float lum16=(1.-smoothstep(.043,.079,strip16))*smoothstep(.05,.4,ray16.y);
   vec3 light16=carLight16<0.?vec3(.84,.94,1.)*(lum16*1.35+.18*smoothstep(.15,.55,ray16.y)):
    sur16*smoothstep(-.11,.1,ray16.y)*carLight16;
   outgoingLight=outgoingLight*vec3(1.055,.938,.91)*(.33+.67*sqrt(vColor.r));
   // Preserve pigment under the broad sky reflection, concentrate highlights at grazing angles.
   float horizon25=1.-smoothstep(.014,.117,abs(ray16.y-.12));
   float roll25=smoothstep(.32,.85,ray16.y);
   vec3 tint25=mix(vec3(1.),normalize(max(diffuseColor.rgb,vec3(.001))),.41);
   outgoingLight*=mix(vec3(1.),vec3(.96)+.16*tint25,vColor.r);
   outgoingLight+=light16*(.029+.33*rim15)*vColor.r*tint25;
   outgoingLight+=vColor.r*max(carLight16,0.)*(horizon25*.079+roll25*.013)*vec3(.78,.89,1.);
   float coat25=clamp(max(max(diffuseColor.r,diffuseColor.g),diffuseColor.b)*4.,0.,1.);
   vec3 lacquer25=diffuseColor.rgb/max(.008,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)));
   outgoingLight*=mix(vec3(1.),.62+.38*lacquer25,coat25*vColor.r);
   if(z13<-.79&&z13> -2.565&&q13.y>.53){
    float shoulder25=x13/(.112+.049*smoothstep(-2.44,-.91,z13));
    outgoingLight*=1.-.19*smoothstep(.35,1.08,shoulder25);
    float ridge25=1.-smoothstep(.005,.102,abs(shoulder25-.855));
    outgoingLight+=vec3(.11,.105,.09)*ridge25*(.19+.81*smoothstep(-.8,.65,ray16.x));
    float seam25=abs(z13+1.732);
    float bolt25=length(vec2(x13-.083,seam25-.021));
    float fw25=min(.005,fwidth(bolt25));
    outgoingLight=mix(outgoingLight,vec3(.018,.021,.027),1.-smoothstep(.004,.005+fw25,bolt25));
    outgoingLight+=vec3(.29,.32,.34)*(1.-smoothstep(.002,.003+fw25,bolt25));
   }
   // Sun-following specular core and the broad, softer coat reflection.
   
   if(carLight16<0.){
    vec2 ceiling27=ray16.xz/max(.14,ray16.y);
    float strip27=abs(abs(ceiling27.x)-.61);
    float aa27=min(.16,fwidth(strip27));
    float bars27=(1.-smoothstep(.028,.057+aa27,strip27))*(1.-smoothstep(.88,1.52,abs(ceiling27.y)));
    float bounce27=exp(-19.*abs(ray16.y-.12));
    outgoingLight+=vColor.r*(vec3(.85,.91,1.)*bars27*smoothstep(.12,.48,ray16.y)+vec3(.07,.17,.21)*bounce27);
   }
   float shine26=max(0.,dot(ray16,normalize(sun26)));
   float day26=clamp(carLight16,0.,1.);
   outgoingLight+=vec3(1.,.86,.68)*vColor.r*day26*(.23*pow(shine26,36.)+.68*pow(shine26,320.));
   
   float wet28=clamp(water28,0.,1.)*step(0.,carLight16);
   float graze28=1.-clamp(dot(normal,incident15),0.,1.);
   float fres28=mix(0.05,0.21,wet28);
   fres28+=(1.-fres28)*pow(graze28,mix(5.55,3.05,wet28));
   vec3 sky28=mix(vec3(.71,.85,1.),min(sur16,vec3(1.7)),smoothstep(.0,.32,ray16.y));
   float sunDisc28=pow(min(shine26,1.),mix(700.0,128.1,wet28));
   float coat28=clamp(vColor.r,0.,1.)*mix(.63,1.,coat25);
   outgoingLight+=coat28*(day26*vec3(1.,.91,.78)*sunDisc28*.91+sky28*day26*fres28*(.18+.34*wet28));
   outgoingLight+=coat28*vec3(.11,.145,.2)*fres28*(1.-day26);
   float clear31=pow(max(0.,1.-abs(ray16.y-.11)),13.);
   vec3 tint31=mix(vec3(.038,.048,.062),vec3(.38,.56,.81),smoothstep(.015,.38,ray16.y));
   float shadow31=smoothstep(-.32,.08,ray16.y);
   outgoingLight*=.88+.12*shadow31;
   outgoingLight+=coat28*(.18+.82*day26)*(tint31*(.046+.28*fres28)+vec3(.22,.235,.25)*clear31*(.18+.38*graze28));
   float soft30=1.-smoothstep(.01,.058+fwidth(ray16.y),abs(ray16.y-.36+.11*ray16.x));
   outgoingLight+=vec3(.12,.15,.19)*soft30*(.21+rim15);
   float roll26=1.-smoothstep(.004,.045+fwidth(ray16.y),abs(ray16.y-.058));
   outgoingLight+=vec3(.11,.145,.2)*roll26*vColor.r*day26*(.42+rim15);
   float polish25=pow(max(0.,dot(ray16,normalize(vec3(.25,.78,-.59)))),52.);
   outgoingLight+=polish25*.24*vColor.r*max(carLight16,0.)*vec3(1.,.945,.84);
   outgoingLight+=rim15*.037*vec3(.84,.9,1.)*vColor.r;
   outgoingLight*=mix(vec3(1.025,.982,.95),.39+.72*lacquer25,.58*coat25*day26)*(.91+.09*coat28);
   outgoingLight+=vec3(.19,.235,.298)*coat28*day26*pow(max(0.,1.-abs(ray16.y-.25)),21.);
   #include <opaque_fragment>
   if(carLight16>=0.)gl_FragColor.a=.24;`)
  sh.uniforms.badge31={value:badge31};sh.uniforms.trim13=trim13;sh.uniforms.raceNum=number15;sh.uniforms.distance15=finish15
  sh.vertexShader='varying vec3 local13;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocal13=position;')
  sh.fragmentShader='varying vec3 local13;uniform vec3 trim13;uniform float distance15;uniform sampler2D badge31;uniform sampler2D raceNum;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 q13=local13;
   if(q13.z>-.17 && length(vViewPosition)<.49)discard;
   float z13=q13.z;
   float x13=abs(q13.x);
   float band13=q13.y+.093*z13-.046*sin(4.0*z13);
   if(x13>.385 && z13>-.54 && z13<1.6){
    float slope13=smoothstep(-.54,-.22,z13)*(1.-smoothstep(.85,1.60,z13));
    float cut16=band13-.43-.055*sin(3.2*z13+.65);
    if(abs(cut16)<.064*slope13)diffuseColor.rgb=trim13;
    if(abs(cut16+.092*slope13)<.013*slope13)diffuseColor.rgb=vec3(.87,.41,.075);
    if(abs(cut16-.092*slope13)<.016*slope13)diffuseColor.rgb=vec3(.014,.019,.023);
   }
   if(z13>-.34&&z13<1.53&&x13>.38&&band13<.332)diffuseColor.rgb=vec3(.01,.013,.017);
   if(z13<-.75&&z13>-2.6&&q13.y>.47&&x13>.142+.022*(z13+2.1))diffuseColor.rgb*=.49;
   if(q13.y<.153 && z13>-.56)diffuseColor.rgb=vec3(.012,.014,.017);
   if(z13<-.79&&z13> -2.565&&q13.y>.53){
    float stripe15=x13-(.112+.049*smoothstep(-2.44,-.91,z13));
    float aa15=min(.009,max(.0002,fwidth(stripe15)));
    float accent15=1.-smoothstep(.004,.004+aa15,abs(stripe15));
    float flank15=smoothstep(.011,.013+aa15,stripe15);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.009,.013,.018),flank15*.88);
    diffuseColor.rgb=mix(diffuseColor.rgb,trim13,accent15);
    float blade16=abs(stripe15+.013+.014*smoothstep(-1.9,-1.1,z13));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.52,.11),1.-smoothstep(.0012,.0018+aa15,blade16));
    if(z13< -2.02&&z13> -2.45&&x13<.11){
     vec2 st15=vec2(.5-q13.x/.22,.5-(z13+2.235)/.42);
     vec4 decal15=texture2D(raceNum,st15);
     diffuseColor.rgb=mix(diffuseColor.rgb,decal15.rgb,decal15.a);
    }
    float swept30=stripe15+.041+.042*smoothstep(-1.68,-.84,z13);
    float taper30=smoothstep(-1.94,-1.23,z13);
    float line30=1.-smoothstep(.012*taper30,.012*taper30+aa15,abs(swept30));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.008,.015,.022),line30*taper30*.92);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.89,.95),taper30*(1.-smoothstep(.002,.003+aa15,abs(swept30+.019))));
    vec2 stud30=vec2(stripe15-.017,mod(z13+.04,.29)-.145);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.32,.33,.36),1.-smoothstep(.003,.004+aa15,length(stud30)));
    if(z13> -1.46&&z13< -1.035&&x13<.095){
     vec4 ink31=texture2D(badge31,vec2(.5+q13.x/.19,( -1.035-z13)/.425));
     diffuseColor.rgb=mix(diffuseColor.rgb,ink31.rgb,ink31.a);
    }
    float hatch31=sin((z13+x13)*670.)*sin((z13-x13)*615.);
    diffuseColor.rgb*=1.+.165*hatch31*flank15*(1.-smoothstep(.001,.006,aa15));
    float joint15=abs(z13+1.732);
    diffuseColor.rgb*=.57+.43*smoothstep(.001,.0035+fwidth(joint15),joint15);
   }
   if(z13>.1&&z13<1.88&&q13.y>.37&&q13.y<.925){
    float wing16=abs(x13-(.279-.108*z13+.094*sin(z13*2.15)));
    float fade16=smoothstep(.1,.56,z13)*(1.-smoothstep(1.37,1.88,z13));
    float soften16=min(.014,.001+fwidth(wing16));
    diffuseColor.rgb=mix(diffuseColor.rgb,trim13,fade16*(1.-smoothstep(.032,.032+soften16,wing16)));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.975,.485,.053),fade16*(1.-smoothstep(.005,.005+soften16,abs(wing16-.049))));
   }
   if(z13>.25 && q13.y>.8 && x13<.019)diffuseColor.rgb=trim13;
   if(z13>1.695&&x13>.39&&q13.y<.59)diffuseColor.rgb*=.21;
   if(z13>.24&&z13<1.6&&q13.y>.68&&abs(band13-.91)<.009)diffuseColor.rgb=trim13;
  `)
 }
 const mats={red,mirror:mirrors,carbon:carbon13,trim:redTrim,wing:foil81,rim:rim81,brake:rotors}
 for(let [k,m] of Object.entries(mats)){
  if(k!=='red'&&k!=='mirror'){m=mats[k]=m.clone();m.color=({trim:redTrim,wing:foil81,rim:rim81,brake:rotors}[k]||m).color}
  m.side=T.DoubleSide;m.vertexColors=true
 }
 for(const [k,paint,p,n,idx,ao] of skin13){
  let pos=Float32Array.from(new Int16Array(rawData(p).buffer),a=>a/9800)
  if(k==='front'&&((paint==='red'&&pos.length>1500)||(paint==='wing'&&pos.length>930)))continue
  const uv=[]
  for(let i=0;i<pos.length;i+=3){
   let x=pos[i],y=pos[i+1],z=pos[i+2]
   uv.push(paint==='mirror'?clamp(.5+Math.sign(x)*.25+(x-Math.sign(x)*.378)*2.89,0,1):(x+z*.51)*4,paint==='mirror'?clamp((y-.855)*15.4+.5,0,1):(y+z*.63)*4)
   if(k==='body'&&(paint==='mirror'||paint==='red')&&abs(x)>.276&&y>.79&&z<-.48&&z>-.82){
    const f=clamp((y-.79)/.057,0,1)
    pos[i]+=Math.sign(x)*(.197+.12*(abs(x)-.378))*f;pos[i+1]+=.049*f
   }
   if(k==='flap'){pos[i+1]-=1.14;pos[i+2]-=2.073}
  }
  let geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(pos,3))
  geo.setAttribute('normal',new T.Float32BufferAttribute(Float32Array.from(new Int8Array(rawData(n).buffer),v=>v/127),3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(new T.BufferAttribute(new Uint16Array(rawData(idx).buffer),1))
  const values=rawData(ao),oc=new Float32Array(pos.length)
  for(let i=0;i<values.length;i++)oc.fill(.07+.93*values[i]/255,i*3,i*3+3)
  geo.setAttribute('color',new T.BufferAttribute(oc,3))
  const o=mesh(paint==='trim'?pod15:pivot[k],geo,mats[paint]);o.castShadow=o.receiveShadow=true
 }
 // Parametric skins in local vehicle space. Preserve the independent wing and wheel joints.
 function shell33(parent,m,n,k,fn){
  const p=[],uv=[],ao=[],idx=[]
  for(let i=0;i<=n;i++)for(let j=0;j<=k;j++){
   const u=i/n,v=j/k,[x,y,z,shade=1]=fn(u,v)
   p.push(x,y,z);uv.push(u,v);ao.push(shade,shade,shade)
   const a=i*(k+1)+j
   if(i*j)idx.push(a-k-2,a-1,a,a-k-2,a,a-k-1)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setAttribute('color',new T.Float32BufferAttribute(ao,3));geo.setIndex(idx);geo.computeVertexNormals()
  const o=mesh(parent,geo,m);o.castShadow=o.receiveShadow=true
 }
 const cf33=carbon13.clone();cf33.side=T.DoubleSide;cf33.roughness=.32
 const metal33=mat(0xa6b5c3,{roughness:.24,metalness:.78,envMap:reflections,envMapIntensity:1.04})
 const trim33=mat(0xffffff,{roughness:.27,metalness:.27,envMap:reflections});trim33.color=redTrim.color
 const edge33=mat(0x282c36,{roughness:.26,metalness:.38})
 const cable33=(p,m,pts,r)=>mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>V(...a))),20,r,8,false),m)
 const spow33=(a,b)=>Math.sign(a)*abs(a)**b
 const smooth33=u=>u*u*(3-2*u)
 // A raised, rounded top deck over a pinched undercut, tapering into two pylons.
 shell33(wingF,red,48,48,(u,v)=>{
  const t=v*TAU,w=.104+.083*smooth33(u)+.016*sin(PI*u)
  const top=.54+.263*Math.pow(u,.74)+.041*sin(PI*u),bottom=.367+.055*u+.063*sin(u*PI)
  const y=spow33(cos(t),.48)
  return [spow33(sin(t),.57)*w*(.94+.06*y),mix(bottom,top,.5+y*.5),-2.614+1.031*u,.8+.2*y]
 })
 shell33(wingF,red,12,40,(u,v)=>[spow33(sin(TAU*v),.57)*.104*cos(u*PI/2)*(.94+.06*cos(TAU*v)),.4535+.0865*spow33(cos(TAU*v),.48)*cos(u*PI/2),-2.614-.094*sin(u*PI/2)])
 for(let s of [-1,1]){
  for(let j=0;j<4;j++){
   shell33(wingF,j===0?cf33:j===3?red:mats.wing,36,16,(u,v)=>{
    const chord=[.49,.21,.157,.109][j],a=TAU*v,b=.5-.5*cos(a)
    const rise=.084*smooth33(u)+.058*sin(u*PI*1.4)
    return [s*(.237+.756*u),.147+rise+.053*j+(.07+.026*j)*b+.014*sin(a)+.012*sin(b*PI),-2.763+.204*j+.085*u*u+chord*b,.76+.21*b]
   })
   for(const x of [.55,.85])tube(wingF,metal33,[s*x,.18+j*.062,-2.61+j*.182],[s*x,.27+j*.063,-2.52+j*.178],.005)
  }
  for(let i=0;i<3;i++){
   shell33(wingF,cf33,15,4,(u,v)=>[s*(.738+i*.069+u*.036+.014*v),.138+v*(.063+.063*sin(PI*u)),-2.692+.32*u])
  }
  // Slim wishbones, steering links, pushrods, ball joints and hoses.
  for(const [a,b] of [[[.185,.681,-1.23],[.69,.526,-1.64]],[[.174,.615,-1.94],[.677,.493,-1.69]],[[.168,.446,-1.01],[.675,.274,-1.64]]]){
   shell33(sprung,cf33,16,12,(u,v)=>[s*mix(a[0],b[0],u),mix(a[1],b[1],u)+.013*sin(v*TAU),mix(a[2],b[2],u)+(.048-.019*u)*cos(v*TAU)])
   for(const u of [.035,.91])tube(sprung,metal33,[s*mix(a[0],b[0],u),mix(a[1],b[1],u),mix(a[2],b[2],u)],[s*mix(a[0],b[0],u+.049),mix(a[1],b[1],u+.049),mix(a[2],b[2],u+.049)],.021)
  }
  cable33(sprung,cf33,[[s*.21,.585,-1.45],[s*.392,.547,-1.47],[s*.576,.53,-1.54],[s*.669,.45,-1.62]],.009)
  // Scalloped brake scoops and raised rims.
  shell33(sprung,cf33,12,28,(u,v)=>[s*(.642+.054*cos(v*TAU)*(1.0-.52*u)),.394+.127*sin(v*TAU)*(1.0-.4*u),-1.955+.32*u+.04*sin(v*TAU)])
  for(let j=0;j<4;j++)box(sprung,metal33,s*.631,.345+j*.033,-1.926,.059,.004,.057).rotation.x=.32
  // Double undercut, splitters and outlets over the sidepods.
  for(let j=0;j<3;j++)shell33(sprung,j===2?red:cf33,20,7,(u,v)=>[s*(.699+j*.047+.061*sin(PI*u)+v*.022),.143+.376*u+.062*v,-.582+.122*u+.19*v+.033*j])
  for(let j=0;j<7;j++){
   const z=.012+j*.082
   shell33(sprung,cf33,9,4,(u,v)=>[s*(.355+u*.183),.738-.088*u-.063*z+.023*v,z+.055*v-.059*u])
  }
  cable33(sprung,cf33,[[s*.234,.746,-.544],[s*.32,.824,-.616],[s*.554,.901,-.647]],.014)
  for(let i=0;i<3;i++)box(sprung,cf33,s*(.511+.046*i),.968,-.646,.006,.02,.062).rotation.x=.2
 }
 const graphite34=mat(0x242631,{roughness:.43,metalness:.22,envMap:reflections,envMapIntensity:.46,side:T.DoubleSide})
 const accent34=mat(0xffffff,{roughness:.28,metalness:.15,envMap:reflections,envMapIntensity:.45,side:T.DoubleSide})
 accent34.color=red.color
 const stripe34=mat(0xe9f0f3,{roughness:.45,side:T.DoubleSide})
 for(const s of [-1,1]){
  cable33(sprung,graphite34,[[s*.21,.781,-.67],[s*.392,.824,-.644],[s*.567,.897,-.642]],.016)
  cable33(sprung,accent34,[[s*.238,.826,-.69],[s*.401,.867,-.684],[s*.541,.933,-.676]],.008)
  box(sprung,accent34,s*.575,.973,-.645,.199,.009,.087).rotation.z=s*.018
  for(let i=0;i<4;i++)box(sprung,stripe34,s*(.555+i*.013),.979,-.648,.005,.002,.069).rotation.y=-s*.32
 }
 // Padded head-rest transitions into two low side sills. Clear view over the nose.
 const weave34=tex(canvas(128,128,g=>{
  g.fillStyle='#242933';g.fillRect(0,0,128,128)
  for(let i=0;i<32;i++)for(let j=0;j<32;j++){
   g.fillStyle=(i+j)%4<2?'#191c22':'#373c42'
   g.fillRect(i*4,j*4,3,4)
  }
 }))
 const pad34=mat(0xffffff,{map:weave34,roughness:.48,metalness:.18,side:T.DoubleSide,envMap:reflections,envMapIntensity:.22})
 weave34.repeat.set(6,2)
 for(let s of [-1,1]){
  const side34=new T.CatmullRomCurve3([[.183,.797,-.813],[.265,.804,-.682],[.299,.814,-.475],[.316,.828,-.269],[.335,.844,-.022],[.298,.873,.146]].map(([x,y,z])=>V(x*s,y,z)))
  function arc34(u,a,r){
   const p=side34.getPoint(u),w=.028+.024*smooth33(u)
   return [p.x+s*(w+r)*spow33(cos(a),.68),p.y+(.028+r)*spow33(sin(a),.68),p.z]
  }
  shell33(sprung,pad34,48,32,(u,v)=>arc34(u,v*TAU,0))
  shell33(sprung,accent34,48,8,(u,v)=>arc34(u,.48+.83*v,.001))
  shell33(sprung,stripe34,48,3,(u,v)=>arc34(u,1.34+.09*v,.0012))
  for(let j=0;j<3;j++)shell33(sprung,stripe34,5,7,(u,v)=>arc34(.307+.029*j+.013*u+.011*v,.61+.61*v,.002))
 }

 for(const p of Object.values(pivot))collectRigid(p,o=>o.material!==mirrors)
 player.helmet.position.set(0,.026,-.283)
 cockpit.position.z=-.064
 oval(sprung,jet,0,.581,-.179,.202,.081,.311)
 const cut=mat(0x17181a,{roughness:.5})
 for(const s of [-1,1]){
  const disc=mesh(sprung,new T.CylinderGeometry(.043,.047,.115,32),titanium,s*.127,.427,1.986);disc.rotation.x=1.43
  oval(sprung,jet,s*.127,.435,2.046,.039,.038,.003)
  for(let j=0;j<5;j++)box(sprung,cut,s*(.291-.015*j),.692-.019*j,.36+j*.081,.11,.015,.032).rotation.y=s*.52
 }
 box(sprung,cut,0,.419,2.34,.116,.176,.085)
 for(let i=-2;i<=2;i++)for(let j=0;j<7;j++)oval(sprung,ledTail,i*.02,.36+j*.02,2.386,.008,.008,.005)
 const light=mesh(sprung,unit,flat(0xff3527,{map:haloTex,transparent:true,opacity:.73,blending:T.AdditiveBlending,depthWrite:false}),0,.419,2.4);light.scale.set(.39,.45,1)
 collectRigid(sprung,o=>o.material!==mirrors&&o.material!==red)
 for(let s of [-1,1]){let num=mesh(wingF,unit,plate9,s*1.029,.242,-2.433);num.rotation.y=s*PI/2;num.scale.set(.245,.159,1)}
}
