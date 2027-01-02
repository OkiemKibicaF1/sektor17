// Linear HDR camera, depth separation, glare and angular shutter.
const hdrOK=renderer.capabilities.isWebGL2&&renderer.extensions.has('EXT_color_buffer_float')
const filmBuffer=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType)})
filmBuffer.samples=0
const glareBuffer=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false})
const cinemaCam=new T.OrthographicCamera(-1,1,1,-1,0,1)
const fx={full15:{value:0},wet14:{value:0},lens:{value:1},frameTex:{value:filmBuffer.texture},zTex:{value:filmBuffer.depthTexture},glareTex:{value:glareBuffer.texture},px:{value:new T.Vector2()},solar:{value:V()},shutter:{value:0},hr:skyUniform}
function screenPass(code){
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:fx,vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
 uniform sampler2D frameTex,zTex,glareTex;
 uniform vec2 px;
 uniform float shutter,hr,lens,wet14,full15;
 uniform vec3 solar;
 varying vec2 q;
 float dist(vec2 u){return .045/(1.-texture2D(zTex,u).r*.999975);}
 `+code}))
 quad.frustumCulled=false;return quad
}
const glarePass=screenPass(`
void main(){
 vec3 total=vec3(0.);
 for(int i=0;i<4;i++)for(int j=0;j<4;j++){
  vec3 c=texture2D(frameTex,q+px*(vec2(float(i),float(j))-1.5)).rgb;
  total+=min(max(c-.58,vec3(0.)),vec3(5.));
 }
 gl_FragColor=vec4(total*.0625,1.);
}`)
const finishPass=screenPass(`
void main(){
 vec3 c=texture2D(frameTex,q).rgb;
 vec3 n=texture2D(frameTex,q+vec2(0.,px.y)).rgb,s=texture2D(frameTex,q-vec2(0.,px.y)).rgb;
 vec3 e=texture2D(frameTex,q+vec2(px.x,0.)).rgb,w=texture2D(frameTex,q-vec2(px.x,0.)).rgb;
 vec3 luma=vec3(.2126,.7152,.0722);
 vec2 slope=vec2(dot(n-s,luma),dot(w-e,luma));
 float edge=length(slope);
 vec2 d=px*slope/(edge+.0001)*.81;
 vec3 aa=(texture2D(frameTex,q+d).rgb+texture2D(frameTex,q-d).rgb)*.5;
 float contrast15=max(abs(dot(c-.25*(n+s+e+w),luma)),edge);
 c=mix(c,aa,smoothstep(.028,.28,contrast15)*.64);
 c=mix(c,.25*(n+s+e+w),.17*smoothstep(.062,.36,contrast15));
 c+=clamp((c-.25*(n+s+e+w))*.074,vec3(-.018),vec3(.024));
 vec2 p=q-.5;
 float z=dist(q);
 vec2 lens14=vec2(px.y/px.x,1.)*lens;
 vec3 pos14=vec3(p*lens14,-1.)*z;
 vec3 up14=normalize(cross(dFdx(pos14),dFdy(pos14)));

 // Short-radius contact shading using reconstructed view positions.
 if(z<62.&&z>.25){
  vec2 rad28=px*clamp(23./(z+.8),2.,11.);
  float occ28=0.;
  for(int j=0;j<8;j++){
   float theta28=2.399963*float(j);
   vec2 at28=q+rad28*vec2(cos(theta28),sin(theta28))*(.33+.096*float(j));
   float nd28=dist(at28);
   vec3 v28=vec3((at28-.5)*lens14,-1.)*nd28-pos14;
   float len28=max(.0001,length(v28));
   occ28+=max(0.,dot(up14,v28)/len28-.17)*(1.-smoothstep(.024,.43,len28));
  }
  c*=1.-min(.265,occ28*.092)*(1.-smoothstep(24.,62.,z));
 }
 float alpha14=texture2D(frameTex,q).a;
 // Paint pixels have a dedicated marker in the HDR target. Trace only on the car.
 if(alpha14>.225&&alpha14<.255&&z<14.&&full15>.5){
   vec3 N32=up14;
   vec3 r32=reflect(normalize(pos14),N32);
   float march32=.028;
   float facing32=1.-clamp(dot(N32,-normalize(pos14)),0.,1.);
   for(int i=0;i<19;i++){
     vec3 hit32=pos14+N32*.015+r32*march32;
     vec2 st32=.5-hit32.xy/(lens14*hit32.z);
     float margin32=.5-max(abs(st32.x-.5),abs(st32.y-.5));
     if(hit32.z>-.06||margin32<.0)break;
     float error32=-hit32.z-dist(st32);
     if(error32>-.008&&error32<.04+.36*march32){
       vec4 src32=texture2D(frameTex,st32);
       if(src32.a>.31){
         float strength32=(.105+.32*facing32*facing32)*smoothstep(.0,.08,margin32);
         vec2 scatter32=px*min(3.,.32*march32);
         vec3 bounce32=.5*src32.rgb+.25*(texture2D(frameTex,st32+scatter32).rgb+texture2D(frameTex,st32-scatter32).rgb);
         c=mix(c,min(bounce32,vec3(2.)),strength32);
         break;
       }
     }
     march32=march32*1.396+.042;
   }
 }
 // Aerial perspective, increasingly cool at long distance, fading into the existing fog.
 float air32=smoothstep(32.,380.,z)*(1.-smoothstep(560.,1280.,z));
 float day32=smoothstep(.04,.31,dot(c,luma));
 c=mix(c,c*vec3(.83,.94,1.04)+vec3(.07,.105,.15),air32*day32*.22);
 if(wet14>.5&&alpha14<.7&&alpha14>.32&&z<100.){
  vec3 ray14=reflect(normalize(pos14),up14);
  float t14=.11;
  float fuzz=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  for(int i=0;i<24;i++){
   vec3 point14=pos14+ray14*t14;
   vec2 lookup14=.5-point14.xy/(point14.z*lens14);
   if(point14.z>-.01||any(greaterThan(abs(lookup14-.5),vec2(.499))))break;
   float error14=-point14.z-dist(lookup14);
   if(error14>.01&&error14<.28+t14*.26&&texture2D(frameTex,lookup14).a>.81){
    float blend=smoothstep(.0,.08,.5-max(abs(lookup14.x-.5),abs(lookup14.y-.5)));
    vec2 spread=px*vec2(.8,2.1)*min(3.,t14*.25);
    vec3 bounced=.5*texture2D(frameTex,lookup14).rgb+.25*(texture2D(frameTex,lookup14+spread).rgb+texture2D(frameTex,lookup14-spread).rgb);
    c=mix(c,min(bounced,vec3(2.2)),blend*(alpha14-.19)*.88);
    break;
   }
   t14=t14*1.22+.132+fuzz*.024;
  }
 }
 // Reconstruct tangent plane from the nearest neighbours to avoid silhouette halos.
 if(z<40.&&full15>.5){
  float stepZ=z*px.y*lens;
  vec2 h=vec2(px.x,0.),v=vec2(0.,px.y);
  float a=dist(q+h)-z,b=z-dist(q-h),f=dist(q+v)-z,g=z-dist(q-v);
  vec2 grad=vec2(abs(a)<abs(b)?a:b,abs(f)<abs(g)?f:g)/stepZ;
  vec3 norm14=normalize(vec3(grad,1.));
  float occ=0.;
  vec2 dir=vec2(.981,.194);
  float r=min(38.,.32/stepZ);
  for(int j=0;j<14;j++){
   dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
   vec2 k=dir*(1.55+r*(float(j)+.5)/14.);
   float delta=z-dist(q+px*k);
   vec3 offset=vec3(k*stepZ,delta);
   float len=length(offset);
   occ+=max(0.,dot(norm14,offset)/max(.0001,len)-.12)*(1.-smoothstep(.035,.49,len));
  }
  c*=1.-min(.46,occ*.135)*(1.-smoothstep(25.,55.,z));
 }
 if(full15>.5&&solar.x>-.3&&solar.x<1.3&&solar.y>-.25&&solar.y<1.25){
  vec2 u=solar.xy-q;
  float brightness=0.;
  for(int i=1;i<=9;i++)brightness+=smoothstep(600.,1200.,dist(q+u*(float(i)*.108)));
  c+=vec3(1.,.69,.36)*brightness*.012*exp(-length(u*vec2(1.45,1.))*5.8)*smoothstep(1.,15.,z);
 }
 
 if(shutter>0.&&full15>.5){vec2 v=p*shutter*smoothstep(.245,.55,length(p))*smoothstep(3.,11.,dist(q));c=mix(c,(texture2D(frameTex,q-v).rgb+texture2D(frameTex,q+v).rgb)*.5,.32);}
 if(solar.z>0.){
  vec3 halo=vec3(0.);
  for(int j=0;j<6;j++){
   float t=float(j)*1.0472;
   halo+=texture2D(glareTex,q+vec2(cos(t),sin(t))*px*8.).rgb;
  }
  c+=halo*.043*solar.z;
 }
 float l=dot(c,luma);
 c=mix(vec3(l),c,1.046);
 float toe31=smoothstep(.008,.165,l);
 c*=mix(vec3(.77,.78,.79),vec3(1.015,1.011,1.004),toe31);
 c+=vec3(.0019,.0022,.0027)*(1.-toe31);
 c*=mix(vec3(.949,.986,1.027),vec3(1.032,1.008,.98),smoothstep(.035,.48,l));
 float mid25=smoothstep(.032,.39,l)*(1.-smoothstep(.43,1.23,l));
 vec3 detail25=c-.25*(n+s+e+w);
 c+=clamp(detail25*.24,vec3(-.018),vec3(.027))*mid25;
 c*=.93+.082*smoothstep(.025,.25,l);
 c*=mix(vec3(.985,1.0,1.024),vec3(1.042,1.014,.982),smoothstep(.012,.55,l));
 c*=1.16-.37*dot(p,p);
 c+=vec3(.002,.003,.004)*(1.-smoothstep(.01,.17,l));
 c=mix(c,min(c,vec3(.88))+.38*max(c-.88,vec3(0.)),.24);
 c=max(c-.0025,vec3(0.));
 // Filmic luminance roll-off with a neutral highlight shoulder
 c*=1.08;
 vec3 density32=c*(2.18*c+.32)/(c*(2.10*c+1.10)+.27);
 float y32=dot(density32,luma);
 c=mix(vec3(y32),density32,1.04-.24*smoothstep(.62,1.,y32));
 c+=vec3(.002,.003,.006)*(1.-smoothstep(0.,.11,y32));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`)
function expose(c,rev){
 if(!hdrOK||set("quality")<1){renderer.render(scene,camera);return}
 const {width:w,height:h}=renderer.domElement
 filmBuffer.setSize(w,h)
 fx.px.value.set(1/w,1/h)
 fx.full15.value=+(set("quality")>1.2&&zoomRS>.71);fx.wet14.value=moisture91.value*fx.full15.value;fx.lens.value=2*Math.tan(camera.fov*PI/360)
 camera.updateMatrixWorld()
 const lightVector=sunAxis.clone().normalize().applyQuaternion(camera.quaternion.clone().invert())
 if(lightVector.z<-.35&&!rsBlue.value&&!night5.value){
  lightVector.applyMatrix4(camera.projectionMatrix)
  fx.solar.value.set(.5+.5*lightVector.x,.5+.5*lightVector.y,1)
 }else fx.solar.value.x=-3
 fx.shutter.value=started&&view<3&&!rev?clamp((c.v-21)*.00029,0,.031):0
 renderer.setRenderTarget(filmBuffer);renderer.render(scene,camera)
 fx.solar.value.z=fx.full15.value*(night5.value?1:.52)
 if(!fx.solar.value.z)fx.glareTex.value=null;else fx.glareTex.value=glareBuffer.texture;
 if(fx.solar.value.z){glareBuffer.setSize(Math.ceil(w/4),Math.ceil(h/4));renderer.setRenderTarget(glareBuffer);renderer.render(glarePass,cinemaCam)}
 renderer.setRenderTarget(null);renderer.render(fx.full15.value?finishPass:autoPass15,cinemaCam)
}
// Service bays lit by ceiling strips, with carts, air hoses and stacks of wheels.
const bays=[]
for(let j=0;j<5;j++){
 const t=tex(canvas(1024,512,(g,w,h)=>{
 const wash=g.createLinearGradient(0,0,0,h)
 for(const [x,v] of [[0,'#090d17'],[.27,'#667281'],[.43,'#dae4e9'],[.72,'#353945'],[1,'#767a7d']])wash.addColorStop(x,v)
 g.fillStyle=wash;g.fillRect(0,0,w,h)
 const rect=(c,...a)=>{g.fillStyle=c;g.fillRect(...a)}
 const team=['#b61835','#1460a2','#cb562a','#125352','#34364d'][j]
 for(let i=0;i<24;i++)rect('#1419238a',i*44,10,6,440)
 for(let i=0;i<12;i++){
 let k=i*88;rect('#101622',k,286,84,108);rect(team,k+4,290,76,96)
 for(let m=0;m<8;m++)rect('#07101f',k+4,295+m*11,76,2)
 rect('#1c2226',k,124,84,51);rect('#344055',k+4,129,76,40)
 for(let m=0;m<6;m++)rect(m%2?'#4daff2':'#edecca',k+8,135+m*5,rnd()*54,1.9)
 }
 for(let i=0;i<5;i++){g.shadowColor='#ddf7ff';g.shadowBlur=22;rect('#fefefe',i*207+7,85,180,11);g.shadowBlur=0}
 for(let i=0;i<3;i++){
 let k=rnd()*902
 for(let r=0;r<4;r++){rect('#0c1016',k,375-r*31,96,29);rect('#303244',k,375-r*31,96,4)}
 }
 for(let i=0;i<10;i++){g.lineWidth=5;g.strokeStyle='#121721';g.beginPath();g.moveTo(i*105,8);g.quadraticCurveTo(i*105+32,322,i*105+101,7);g.stroke()}
 for(let i=0;i<3;i++){rect('#0b1017',i*341,0,21,512);rect(team,i*341+18,0,7,512)}
 }))
 bays.push(flat(0xbfc4d1,{map:t}))
}
for(let j=0;j<30;j++){
 const s=-192+j*12
 billboard(s,23.28,1.69,11.58,3.33,bays[j%5],-PI/2)
 block(s,22.69,3.27,.125,.043,10.96,led)
 block(s,22.65,3.2,.64,.066,11.56,graphite)
 for(let a=-5;a<=5;a+=2.5)block(s+a,20.87,8.65,.057,1.9,.068,aluminium)
}
bake()
for(let m of [glass,facade,smokeGlass,aluminium,alloy,steel]){
 m.envMap=reflections;m.envMapIntensity=.46;m.roughness=.28
}
for(let m of [turf,stripPaint,runoff,stripes,sand,steel]){
 m.bumpMap=grit;m.bumpScale=.003
}
for(const o of scene.children)if(o.isInstancedMesh&&o.material&&!o.material.transparent&&o.material.isMeshStandardMaterial)o.receiveShadow=true
glow.material.color.setRGB(2.8,2.1,1.5)
const treadMap=tex(canvas(512,512,(g,w,h)=>{
 g.fillStyle='#24252a';g.fillRect(0,0,w,h)
 for(let i=0;i<4300;i++){
 g.fillStyle=rnd()>.5?'#99999d12':'#0000001c'
 g.fillRect(rnd()*512,rnd()*512,3+rnd()*134,1+rnd()*2)
 }
 for(let i=0;i<52;i++){
 g.fillStyle='#12111366';g.fillRect(rnd()*512,138+rnd()*239,5+rnd()*8,3)
 }
}))
{
 const g=treadMap.image.getContext('2d')
 let seed=812
 const sample=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<14000;i++){
  const y=sample()*512
  g.fillStyle=sample()<.51?'#c6c6bf0d':'#06050632'
  g.fillRect(sample()*512,y,1+sample()**4*42,.4+sample()*1.1)
 }
 for(let i=0;i<470;i++){
  let x=sample()*512,y=sample()**2*121
  if(sample()<.5)y=512-y
  g.fillStyle='#0a0a0e91';g.fillRect(x,y,6,2);g.fillStyle='#b8aea933';g.fillRect(x,y+2,5,1)
 }
}
slick.map=treadMap;slick.bumpMap=treadMap;slick.bumpScale=.003;slick.roughness=.59
// Rubber marks persist on the racing surface and smoke disperses in world space.
const dustMap=tex(canvas(128,128,(g,w,h)=>{
 for(let i=0;i<62;i++){
 let x=40+rnd()*48,y=40+rnd()*48,k=g.createRadialGradient(x,y,0,x,y,39)
 k.addColorStop(0,'#f3f7ff24');k.addColorStop(1,'#e1ebff00')
 g.fillStyle=k;g.fillRect(0,0,w,h)
 }
}),false)
let cloud=Array.from({length:44},()=>{let p=new T.Sprite(new T.SpriteMaterial({map:dustMap,transparent:true,depthWrite:false}));scene.add(p);p.visible=false;return p})
let smokeHead=0,stamp=-1,lastMark=null
const printMat=flat(0x15141b,{transparent:true,opacity:.48,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:T.DoubleSide})
const tyreInk=new T.InstancedMesh(unit,printMat,800)
tyreInk.count=0;tyreInk.frustumCulled=false;scene.add(tyreInk)
let inkIndex=0,rsSession=null
function residue(c){
 if(c!==rsSession){rsSession=c;tyreInk.count=0;stamp=-1;lastMark=null;inkIndex=0;cloud.forEach(o=>o.visible=false)}
 const slip=max(c.skidF,c.skidR,c.spinAmt)
 if(slip>.14&&(c.v>2||c.spinAmt>.4)&&session-stamp>.021&&abs(c.x)<half(c.d,Math.sign(c.x))){
 const front=c.skidF>max(c.skidR,c.spinAmt),offset=front?1.52:-1.58
 const points=[]
 for(const s of [-1,1]){
 let d=c.d+offset*cos(c.err)-s*.84*sin(c.err),x=c.x+s*.84*cos(c.err)+offset*sin(c.err)
 let p=at(d,x,.03);points.push(p)
 let old=lastMark?.[points.length-1],len=old?.distanceTo(p)
 if(len>.04&&len<6&&session-stamp<.14&&front===lastMark.front){
 const dir=p.clone().sub(old)
 tmp.position.lerpVectors(old,p,.5);tmp.rotation.set(-PI/2+atan2(dir.y,hypot(dir.x,dir.z)),atan2(-dir.x,-dir.z),0,'YXZ')
 tmp.scale.set(front?.285:.38,len+.015,1);tmp.updateMatrix()
 tyreInk.setMatrixAt(inkIndex++%800,tmp.matrix);tyreInk.count=min(800,inkIndex);tyreInk.instanceMatrix.needsUpdate=true
 }
 let o=cloud[smokeHead++%cloud.length];o.position.copy(p);o.userData={at:session,base:p,size:slip};o.material.rotation=rnd()*TAU;o.visible=true
 }
 lastMark=points;points.front=front;stamp=session
 }
 for(let o of cloud)if(o.visible){
 const a=session-o.userData.at;o.visible=a<1.45;o.position.y=o.userData.base.y+.15+a*.97
 o.scale.setScalar(.43+a*3.1);o.material.opacity=.72*o.userData.size*max(0,1-a/1.45)
 }
}
// Lightweight HDR path with contrast-aware antialiasing and the same tone curve.
const autoPass15=screenPass(`
void main(){
 vec3 c=texture2D(frameTex,q).rgb;
 vec3 n=texture2D(frameTex,q+vec2(0.,px.y)).rgb,s=texture2D(frameTex,q-vec2(0.,px.y)).rgb;
 vec3 e=texture2D(frameTex,q+vec2(px.x,0.)).rgb,w=texture2D(frameTex,q-vec2(px.x,0.)).rgb;
 vec3 luma=vec3(.2126,.7152,.0722);
 vec2 grad=vec2(dot(e-w,luma),dot(n-s,luma));
 float edge=length(grad);
 vec3 blur=.25*(n+s+e+w);
 float contrast=max(edge,abs(dot(c-blur,luma)));
 vec2 dir=px*vec2(grad.y,-grad.x)*.84/(.001+edge);
 vec3 tap=.5*(texture2D(frameTex,q+dir).rgb+texture2D(frameTex,q-dir).rgb);
 c=mix(c,mix(tap,blur,.32),smoothstep(.02,.25,contrast)*.71);
 float l=dot(c,luma);
 c=mix(vec3(l),c,1.046);
 float toe31=smoothstep(.008,.165,l);
 c*=mix(vec3(.77,.78,.79),vec3(1.015,1.011,1.004),toe31);
 c+=vec3(.0019,.0022,.0027)*(1.-toe31);
 c*=mix(vec3(.949,.986,1.027),vec3(1.032,1.008,.98),smoothstep(.035,.48,l));
 float mid25=smoothstep(.032,.39,l)*(1.-smoothstep(.43,1.23,l));
 vec3 detail25=c-.25*(n+s+e+w);
 c+=clamp(detail25*.24,vec3(-.018),vec3(.027))*mid25;
 c*=.93+.082*smoothstep(.025,.25,l);
 c*=mix(vec3(.985,1.0,1.024),vec3(1.042,1.014,.982),smoothstep(.012,.55,l));
 c*=1.16-.49*dot(q-.5,q-.5);
 c=max(c-.0025,vec3(0.));
 // Filmic luminance roll-off with a neutral highlight shoulder
 c*=1.08;
 vec3 density32=c*(2.18*c+.32)/(c*(2.10*c+1.10)+.27);
 float y32=dot(density32,luma);
 c=mix(vec3(y32),density32,1.04-.24*smoothstep(.62,1.,y32));
 c+=vec3(.002,.003,.006)*(1.-smoothstep(0.,.11,y32));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`)
