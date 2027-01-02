// Merge rigid subassemblies separately to keep the steering and rolling axes independent.
for(const w of wheels)for(const groupRS of [w,w.userData.rotor,w.userData.spokes,w.userData.blur])collectRigid(groupRS,()=>true)
collectRigid(steering,()=>true)
const staticRS=[]
for(const o of scene.children){
 if(!o.isMesh||o===sky||o===tyreInk||o.userData.dynamic8||tiles.includes(o))continue
 if(o.isInstancedMesh)o.computeBoundingSphere()
 else if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere()
 const sphere=(o.isInstancedMesh?o.boundingSphere:o.geometry.boundingSphere).clone()
 o.updateMatrix();sphere.applyMatrix4(o.matrix)
 o.matrixAutoUpdate=false
 if(sphere.radius<510)staticRS.push([o,sphere.center,(sphere.radius+(o.userData.grass12?70:o.geometry===poleGeo?225:o.isInstancedMesh&&o.geometry===unit?565:450))**2])
 if(o.geometry===poleGeo||o.material.transparent||sphere.radius<6)o.layers.set(1)
}
camera.layers.enable(1)
sun.shadow.camera.layers.enable(1)
const isHandheld=matchMedia('(pointer:coarse)').matches
let headroom6=0,zoomRS=1,showMeter=false,avgFPS=0,framesRS=0,startRS=0,slowRS=0,skipRS=0,mirrorAt=-1000
function fitRS(){
 const q=set('quality'),budget=(isHandheld?[.41,.7,1.15]:[.82,2.1,3.1])[q<1?0:q<=1.2?1:2]*1e6
 const scale=min(devicePixelRatio,q<1?.83:q===1?1:q<=1.2?1.12:1.25,Math.sqrt(budget/(innerWidth*innerHeight)),3000/max(innerWidth,innerHeight))*(q>=1?zoomRS:1)
 renderer.setSize(Math.max(1,Math.floor(innerWidth*scale)),Math.max(1,Math.floor(innerHeight*scale)),false)
}
function tickMeter(t){
 if(!startRS){startRS=t;framesRS=0;return}
 framesRS++
 const span=t-startRS
 if(span<950)return
 avgFPS=Math.round(framesRS*1000/span);framesRS=0;startRS=t
 if(set("quality")<1)return
 slowRS=avgFPS<53?slowRS+1:0
  headroom6=avgFPS>=59?headroom6+1:0
 if(headroom6>=10&&zoomRS<1){zoomRS=min(1,zoomRS+.04);fitRS();headroom6=0}
 if((slowRS>=2||avgFPS<38)&&zoomRS>.61){zoomRS=max(.60,zoomRS-(avgFPS<38?.16:.08));fitRS();slowRS=0}
}
function displayRS(){
 if(!showMeter||!display)return
 const w=hud.width,h=hud.height,k=min(w/1320,h/700)
 g.save();g.scale(k,k);g.font='bold 14px monospace';g.textAlign='center'
 g.fillStyle='#061127d9';g.fillRect(w/k/2-104,0,208,23)
 g.fillStyle=avgFPS&&avgFPS<48?'#ffc579':'#ecffd6'
 g.fillText((avgFPS||'…')+' FPS   '+renderer.domElement.width+' × '+renderer.domElement.height,w/k/2,16)
 g.restore()
}
function visibleRS(obj,forward){
 for(const [o,center,distance] of staticRS)o.visible=center.distanceToSquared(obj.position)<distance
 for(const w of wheels)w.visible=!forward||w.position.z<0
 wingR.visible=wingR.visible&&!forward
}
