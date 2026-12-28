// Linear HDR camera, depth separation, glare and angular shutter.
const hdrOK=renderer.capabilities.isWebGL2&&renderer.extensions.has('EXT_color_buffer_float')
const filmBuffer=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType)})
filmBuffer.samples=0
const glareBuffer=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false})
const cinemaCam=new T.OrthographicCamera(-1,1,1,-1,0,1)
const fx={frameTex:{value:filmBuffer.texture},zTex:{value:filmBuffer.depthTexture},glareTex:{value:glareBuffer.texture},px:{value:new T.Vector2()},solar:{value:V()},shutter:{value:0},hr:skyUniform}
function screenPass(code){
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:fx,vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
 uniform sampler2D frameTex,zTex,glareTex;
 uniform vec2 px;
 uniform float shutter,hr;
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
 vec2 d=px*slope/(edge+.0001)*.65;
 vec3 aa=(texture2D(frameTex,q+d).rgb+texture2D(frameTex,q-d).rgb)*.5;
 c=mix(c,aa,smoothstep(.04,.31,edge)*.6);
 c+=clamp((c-.25*(n+s+e+w))*.21,vec3(-.018),vec3(.024));
 vec2 p=q-.5;
 if(solar.z>0.){
  vec3 halo=vec3(0.);
  for(int j=0;j<6;j++){
   float t=float(j)*1.0472;
   halo+=texture2D(glareTex,q+vec2(cos(t),sin(t))*px*8.).rgb;
  }
  c+=halo*.046;
 }
 float l=dot(c,luma);
 c=mix(vec3(l),c,1.04);
 c*=mix(vec3(.91,.995,1.12),vec3(1.065,1.01,.935),smoothstep(.012,.55,l));
 c*=1.22-1.09*dot(p,p);
 c=max(c-.004,vec3(0.));
 c=c*(1.74*c+.46)/(c*(1.6*c+1.07)+.34);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`)
function expose(c,rev){
 if(!hdrOK||set('quality')<1.3){renderer.render(scene,camera);return}
 const {width:w,height:h}=renderer.domElement
 filmBuffer.setSize(w,h)
 fx.px.value.set(1/w,1/h)
 fx.shutter.value=started&&view<3&&!rev?clamp((c.v-21)*.00029,0,.031):0
 renderer.setRenderTarget(filmBuffer);renderer.render(scene,camera)
 fx.solar.value.z=night5.value&&set('quality')>=1?1:0
 if(fx.solar.value.z){glareBuffer.setSize(Math.ceil(w/4),Math.ceil(h/4));renderer.setRenderTarget(glareBuffer);renderer.render(glarePass,cinemaCam)}
 renderer.setRenderTarget(null);renderer.render(finishPass,cinemaCam)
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
