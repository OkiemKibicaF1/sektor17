const T=THREE,$=s=>document.getElementById(s),PI=Math.PI,TAU=PI*2,{sin,cos,abs,min,max,sqrt,hypot,floor,atan2}=Math,clamp=(n,a,b)=>max(a,min(n,b)),mix=(a,b,t)=>a+(b-a)*t,V=(...a)=>new T.Vector3(...a),L=route.length,N=route.length,wrap=d=>((d%L)+L)%L,gap=(a,b)=>wrap(a-b+L/2)-L/2
let seed=413,rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const renderer=new T.WebGLRenderer({canvas:$('view'),antialias:false,powerPreference:'high-performance'}),scene=new T.Scene(),camera=new T.PerspectiveCamera(67,1,.045,1800)
scene.fog=new T.FogExp2(0xbdced9,.00162)
scene.background=new T.Color(0xc5d6e0)
scene.add(new T.HemisphereLight(0xe0eeff,0xc1ab9f,1.34))
const sun=new T.DirectionalLight(0xfff0d7,2.02);sun.position.set(-80,95,-74);scene.add(sun,sun.target)
sun.castShadow=true;sun.shadow.mapSize.setScalar(typeof matchMedia==='function'&&!matchMedia('(pointer:coarse)').matches&&renderer.capabilities.maxTextureSize>=4096?2048:1024)
Object.assign(sun.shadow.camera,{left:-23,right:23,top:23,bottom:-23,near:1,far:290})
sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.021;sun.shadow.bias=-.00015
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
function canvas(w,h,paint){let c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);return c}
function tex(c,rep=true){let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t}
function mat(c,o={}){return new T.MeshStandardMaterial({color:c,roughness:.65,...o})}
const flat=(color,o={})=>new T.MeshBasicMaterial({color,...o}),group=(p=scene)=>{const g=new T.Group();p.add(g);return g}
function mesh(p,geo,m,x=0,y=0,z=0){let a=new T.Mesh(geo,m);p.add(a);a.position.set(x,y,z);return a}
const cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,20,12),unit=new T.PlaneGeometry()
function box(p,m,x,y,z,w,h,d){let a=mesh(p,cube,m,x,y,z);a.scale.set(w,h,d);return a}
const pin6=new T.SphereGeometry(1,9,5)
function oval(p,m,x,y,z,w,h,d){let a=mesh(p,max(w,h,d)<.022?pin6:sphere,m,x,y,z);a.scale.set(w,h,d);return a}
function tube(p,m,a,b,r,n=10){let u=V(...a),v=V(...b),dir=v.clone().sub(u),o=mesh(p,new T.CylinderGeometry(r,r,dir.length(),n),m);o.position.lerpVectors(u,v,.5);o.quaternion.setFromUnitVectors(V(0,1,0),dir.normalize());return o}
function noise(w,h,base,amp,road=false){
 return tex(canvas(w,h,(g,w,h)=>{
 const im=g.createImageData(w,h)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 let v=(rnd()+rnd()-1)*amp+sin(x*.07+y*.043)*1.6+sin(x*.017-y*.008)*2
 if(road){let t=x/w;v+=13*(2*t-1)**2-14*Math.exp(-((abs(t-.5)-.08)**2)/.0017)+1.8*sin(x*2)}
 const i=4*(y*w+x);for(let j=0;j<3;j++)im.data[i+j]=base[j]+v;im.data[i+3]=255
 }g.putImageData(im,0,0)
 for(let i=0;i<3500;i++){g.fillStyle=rnd()>.5?'#00000012':'#ffffff12';g.fillRect(rnd()*w,rnd()*h,1,road?rnd()*19:3)}
 }))
}

const pendingTextures=[]
function asset(id){
 const loader=new T.TextureLoader()
 let texture
 pendingTextures.push(new Promise((ok,no)=>{texture=loader.load(media[id],ok,undefined,no)}))
 texture.colorSpace=T.SRGBColorSpace
 return texture
}
const sylvan13=[0,2,4,5,7].includes(raceID);const climate23=[
 // sky, grass, foliage, asphalt, fog, sunshine, sky fill, sun vector, density, intensity
 [14,0x538939,0x98ecd2,0xe1e7ec,0xb7d8ed,0xfff9ea,0xc1e4ff,[-65,115,53],.0016,2.25],
 [8,0x8e9a47,0xfaddaa,0xf8efe8,0xf2d9b2,0xffce88,0xe8edff,[102,48,-66],.00185,2.7],
 [14,0x77985a,0x9ab8ad,0xd7dfea,0xb8c6d6,0xe0edff,0xdde8ff,[63,103,84],.0023,1.37],
 [14,0x37934d,0x85e5ac,0xe0eced,0xb1e5e9,0xfff8dd,0xb0f2ff,[37,136,-41],.002,2.55],
 [16,0xba965a,0xe6bb83,0xffe6d3,0xf3cb99,0xffdfae,0xffedde,[-100,74,40],.00245,2.45],
 [14,0xa49580,0xb5d0ba,0xe5f2ff,0xb3d7fa,0xfff6df,0xb8e0ff,[93,85,47],.00135,2.48]
][circuit21-11]
const env16=climate23?climate23[0]:[8,15,15,14,15,14,16,8,14,14][raceID],skyTex=asset(env16)
skyTex.wrapS=T.MirroredRepeatWrapping
skyTex.repeat.set(env16===8?4:3,env16===8?1.42:1.13)
skyTex.offset.set(raceID*.272,([.242,.18,.18,.145,.18,.145,.115,.242,.145,.145][raceID])-skyTex.repeat.y/3)
const sky=mesh(scene,new T.SphereGeometry(1600,72,26,0,TAU,PI/6,PI/2),flat(0xffffff,{map:skyTex,side:T.BackSide,fog:false,depthWrite:false}));sky.renderOrder=-2
sky.rotation.y=0

function height(d){let i=wrap(d)*N/L,j=floor(i);return mix(route[j][2],route[(j+1)%N][2],i-j)}
function xy(s){let i=wrap(s)*N/L,j=floor(i),a=route[j],b=route[(j+1)%N];return [mix(a[0],b[0],i-j),mix(a[1],b[1],i-j)]}
function path(s){
 const [x,z]=xy(s),a=xy(s-3),b=xy(s+3),dx=b[0]-a[0],dz=b[1]-a[1],len=hypot(dx,dz)
 return {x,z,y:height(s),nx:-dz/len,nz:dx/len,ang:atan2(-dx,-dz)}
}
function at(s,t=0,h=0){const p=path(s);return V(p.x+p.nx*t,p.y+h,p.z+p.nz*t)}
const curve=(d,r=8)=>{let a=path(d+r).ang-path(d-r).ang;return -atan2(sin(a),cos(a))/(2*r)}
const ctab=route.map((_,i)=>curve(i*L/N)),bend=d=>ctab[floor(wrap(d)*N/L)]
const batches=new Map(),tmp=new T.Object3D()
function inst(geo,m,pos,scale,ang=0,rx=0,rz=0){
 if(!batches.has(m))batches.set(m,new Map());let b=batches.get(m)
 if(!b.has(geo))b.set(geo,[])
 tmp.position.copy(pos);tmp.rotation.set(rx,ang,rz,'YXZ');tmp.scale.set(...scale);tmp.updateMatrix();b.get(geo).push(tmp.matrix.clone())
}
function block(s,t,h,w,H,d,m,rot=0,rz=0){inst(cube,m,at(s,t,h),[w,H,d],path(s).ang+rot,0,rz)}
function bake(){for(const [m,b] of batches)for(const [geo,list] of b){
 let cells=new Map()
 for(let mm of list){
 const v=mm.elements,key=list.length<90?0:floor(v[12]/240)+','+floor(v[14]/240)
 if(!cells.has(key))cells.set(key,[])
 cells.get(key).push(mm)
 }
 for(let a of cells.values()){
 const obj=new T.InstancedMesh(geo,m,a.length);obj.castShadow=(geo!==unit&&!m.transparent&&list.length<650);obj.receiveShadow=false;a.forEach((v,i)=>obj.setMatrixAt(i,v));scene.add(obj)
 }
}batches.clear()}


const half=(d,side)=>route[floor(wrap(d))][side>0?3:4]
const roadW=(s,side=1)=>half(s,side)

// The mesh, tyre contact and camera all use the same local curb coordinates.
const curbDesign82=[
 [1.32,2.1,.048,1.14],[1.56,2.65,.032,.91],[1.05,1.65,.061,.65],
 [.88,1.4,.039,.41],[1.67,2.8,.032,1.64],[1.47,1.77,.051,1.04],
 [1.71,2.34,.04,2.86],[1.2,1.58,.054,.83],[1.55,2.4,.041,1.88],
 [.92,1.52,.04,.57],[1.73,2.87,.031,2.66],[1.18,1.76,.05,.62],[1.48,2.18,.042,1.4]
][raceID]
function kerb82(t,s){
 const [width,period,h]=curbDesign82,inside=s*bend(t)>0
 const tight=clamp(abs(bend(t))*45,0,1)
 const len=Math.round((inside?73-26*tight:81-22*tight)/period)*period
 return {start:t+(inside?-.53*len:12),len,width:width*(inside?1:.86),period,h:h*(inside?1:.56)}
}
function curbFade82(x,len){return clamp(min(x,len-x)/5,0,1)}
function ridge82(x,period){return .5-.5*cos(TAU*x/period)}
