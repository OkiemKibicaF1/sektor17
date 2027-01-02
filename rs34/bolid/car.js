const mirrorRT={texture:tex(canvas(64,64,(ctx,w,h)=>{let g=ctx.createLinearGradient(0,0,w,h);for(let [x,c] of [[0,"#101a23"],[.38,"#617485"],[.59,"#344452"],[1,"#1b2431"]])g.addColorStop(x,c);ctx.fillStyle=g;ctx.fillRect(0,0,w,h)}),false)}
const carbon=mat(0xffffff,{map:tex(canvas(128,128,g=>{g.fillStyle='#24282e';g.fillRect(0,0,128,128);for(let i=0;i<32;i++)for(let j=0;j<32;j++){g.fillStyle=(i+j)%2?'#11151a':'#30363c';g.fillRect(i*4,j*4,4,3)}})),roughness:.43}),black=mat(0x0a1016),alloy=mat(0xa6a7af,{metalness:.45}),gold=mat(0xffba24),scarlet=mat(0xf21b36),aqua=mat(0x12dcc6),paint=mat(0xf6f8ff,{roughness:.21,metalness:.18}),leather=mat(0x0c2426,{roughness:.9})
const reflections=tex(canvas(1024,512,(g,w,h)=>{
 let k=g.createLinearGradient(0,0,0,h)
 for(let [x,c] of [[0,'#756e99'],[.32,'#a9d8fc'],[.46,'#fff'],[.49,'#d48b77'],[.53,'#242432'],[.73,'#777575'],[1,'#0e1221']])k.addColorStop(x,c)
 g.fillStyle=k;g.fillRect(0,0,w,h)
 for(let i=0;i<110;i++){
 let h1=rnd()*50;g.fillStyle=i%4?'#15201c':'#f6fcff';g.fillRect(rnd()*1024,251-h1,2+9*rnd(),h1)
 }
 g.fillStyle='white';g.fillRect(165,82,80,40)
}),false);reflections.mapping=T.EquirectangularReflectionMapping
{const gl=renderer.getContext(),e=gl.getExtension('WEBGL_debug_renderer_info');if(e&&/swiftshader|llvmpipe/i.test(gl.getParameter(e.UNMASKED_RENDERER_WEBGL))){const old=reflections.image;reflections.image=canvas(256,128,c=>c.drawImage(old,0,0,256,128));reflections.needsUpdate=true}}
paint.envMap=reflections;paint.envMapIntensity=.49;paint.roughness=.155;paint.metalness=.22
const slick=mat(0xffffff,{map:noise(256,256,[28,28,30],8),roughness:.76,envMap:reflections,envMapIntensity:.22})
const softShadow=flat(0xffffff,{map:tex(canvas(128,128,(g,w,h)=>{let k=g.createRadialGradient(64,64,0,64,64,64);k.addColorStop(0,'#000e');k.addColorStop(.64,'#0009');k.addColorStop(1,'#0000');g.fillStyle=k;g.fillRect(0,0,w,h)})),transparent:true,depthWrite:false})
function shadow(p,w,d,x,z){let a=mesh(p,unit,softShadow,x,.047,z);a.scale.set(w,d,1);a.rotation.x=-PI/2}
function hoop(p,m,x,y,z,r,b){return mesh(p,new T.TorusGeometry(r,b,5,36),m,x,y,z)}
function wheel(p,x,z,back,rich){
 const pivot=group(p),g=group(pivot);pivot.position.set(x,.36,z);pivot.userData.rotor=g; pivot.userData.spokes=group(g);pivot.userData.blur=group(pivot)
 const w=back?.42:.335
 const contour=[[.219,-w/2-.012],[.306,-w/2-.016],[.331,-w/2-.012],[.349,-w/2-.001],[.357,-w/2+.019]]
 contour.push([.358,-w*.31],[.359,0],[.358,w*.31],[.357,w/2-.019],[.349,w/2-.001],[.331,w/2+.012],[.306,w/2+.016],[.219,w/2+.012])
 let tread=mesh(g,new T.LatheGeometry(contour.map(v=>new T.Vector2(...v)),rich?112:72),slick);tread.rotation.z=PI/2;pivot.userData.tread=tread
 for(let side of [-1,1]){
 const u=side*w/2
 let ring
 ring=hoop(g,steel,u+side*.019,0,0,.226,.005);ring.rotation.y=PI/2
 if(rich){
  const face=mesh(g,new T.CylinderGeometry(.221,.221,.03,40),carbon,u,0,0);face.rotation.z=PI/2
  hoop(g,alloy,u+.022*side,0,0,.217,.007).rotation.y=PI/2
  for(let i=0;i<10;i++){let a=TAU*i/10;box(pivot.userData.spokes,alloy,u+.024*side,.127*sin(a),.127*cos(a),.015,.014,.175).rotation.x=-a}
  for(let i=0;i<5;i++)hoop(pivot.userData.blur,i%2?carbon:black,u+.024*side,0,0,.057+i*.035,.018).rotation.y=PI/2
  oval(g,gold,u+.036*side,0,0,.032,.05,.05)
 }
 }
 shadow(p,.77,1.15,x,z);return pivot
}
function hull(p,m,rows){
 let v=[],idx=[]
 rows.forEach(([z,y,w,h],j)=>{
 for(let i=0;i<24;i++){
 let a=i*TAU/24,f=t=>Math.sign(t)*abs(t)**.59
 v.push(w*f(cos(a)),y+h*f(sin(a)),z)
 if(j){let b=j*24+i,k=j*24+(i+1)%24;idx.push(b-24,k-24,b,k-24,k,b)}
 }})
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(idx);g.computeVertexNormals();m.side=T.DoubleSide;return mesh(p,g,m)
}
function vehicle(m,rich=false){
 const p=group(),front=[]
 shadow(p,3.8,7.9,0,0)
 shadow(p,2.4,6.6,0,.12)
 hull(p,m,[[-3.09,.21,.057,.046],[-2.8,.29,.12,.064],[-1.85,.45,.2,.106],[-.82,.52,.318,.161],[-.44,.489,.358,.228],[.81,.427,.38,.236],[1.94,.39,.17,.13]])
 box(p,carbon,0,.245,0,.56,.14,4.42)
 for(let s of [-1,1]){
 let a=wheel(p,s*.846,-1.69,false,rich);front.push(a);wheel(p,s*.828,1.73,true,rich)
 for(let z of [-1.69,1.73]){
  for(let y of [.23,.47])for(let f of [-1,1]){
   if(!rich&&y<.3)continue
   tube(p,carbon,[s*.108,y+.022,z+f*.535],[s*.73,y,z],.021)
  }
  tube(p,alloy,[s*.2,.535,z+.18],[s*.72,.21,z],.019)
 }
 box(p,navy,s*.324,.54,.035,.109,.36,1.02)
 tube(p,carbon,[s*.28,.73,-.435],[s*.37,.735,.41],.055)
 tube(p,m,[s*.37,.695,-.39],[s*.55,.765,-.77],.018)
 oval(p,navy,s*.591,.785,-.76,.136,.068,.059)
 box(p,carbon,s*.591,.785,-.699,.222,.098,.029)
 if(rich){
 const face=unit.clone(),uv=face.attributes.uv
 for(let j=0;j<uv.count;j++)uv.setX(j,(s===1?.49:1)-uv.getX(j)*.49)
 mesh(p,face,flat(0xffffff,{map:mirrorRT.texture}),s*.591,.787,-.682)
 .scale.set(.207,.084,1)
 }
 }
 if(rich){
 for(let side of [-1,1]){
 tube(p,white,[side*.19,.574,-1.47],[side*.21,.641,-1.04],.012)
 tube(p,black,[side*.097,.474,-1.91],[side*.19,.57,-1.44],.015)
 }
}
const helmet=group(p);oval(helmet,mat(0x153871),0,.881,.123,.165,.196,.194);oval(helmet,gold,0,.936,.123,.163,.145,.186);oval(helmet,white,0,.964,.123,.151,.12,.17);oval(helmet,mat(0xffcc18),0,.985,.123,.134,.101,.148);oval(helmet,black,0,.903,.066,.173,.082,.177)
 box(p,black,0,.53,.021,.546,.32,.91)
 if(rich){
  for(let i=0;i<7;i++)box(p,carbon,(i-3)*.131,.191,2,.017,.19,.65)
  for(let s of [-1,1]){
   tube(p,white,[s*.276,.723,-.476],[s*.355,.743,.233],.012)
   tube(p,m,[s*.225,.69,-.455],[s*.323,.676,.28],.059)
   for(let i=0;i<7;i++)oval(p,alloy,s*(.291+i*.012),.782,-.43+i*.108,.008,.006,.008)
  }
 }
 p.traverse(o=>{if(o.isMesh&&o.material!==softShadow){o.castShadow=true;o.receiveShadow=true}})
 return {p,front,helmet}
}
const navy=mat(0x062b31,{envMap:reflections,envMapIntensity:.5,roughness:.19}),blueRim=mat(0xff6416)
const player=vehicle(paint,true),cockpit=group(player.p),steering=group(cockpit)
const lacquer=mat(0x161b23,{roughness:.18,metalness:.28,envMap:reflections,envMapIntensity:.77})
for(let side of [-1,1]){
 tube(player.p,lacquer,[side*.237,.688,-.52],[side*.155,.55,-1.92],.016)
 tube(player.p,alloy,[side*.18,.623,-1.17],[side*.205,.758,-1.07],.005)
 for(let i=0;i<6;i++)oval(player.p,alloy,side*(.157+.01*i),.568+i*.022,-1.8+i*.197,.006,.005,.006)
}
tube(player.p,black,[0,.594,-1.66],[0,.867,-1.69],.004)
const num=tex(canvas(256,256,g=>{g.fillStyle='#ffffff';g.font='italic 1000 170px Arial';g.textAlign='center';g.fillText('17',126,178)}))
const number17=mesh(player.p,unit,mat(0xffffff,{transparent:true,map:num,depthWrite:false}),0,.628,-1.56)
number17.scale.set(.245,.32,1);number17.rotation.x=-1.448


function printPanel(p,x,y,z,w,h,ang,paint,tilt=0){
 const map=tex(canvas(1024,256,paint),false)
 let o=mesh(p,unit,mat(0xffffff,{map,transparent:true,side:T.DoubleSide}),x,y,z)
 o.scale.set(w,h,1);o.rotation.set(tilt,ang,0,'YXZ')
}
function script(title,bg,fg){
 return (g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.textAlign='center';g.font='italic 900 173px Arial';g.fillText(title,w/2,189,w-60)}
}
for(let s of [-1,1]){
 tube(player.p,blueRim,[s*.34,.735,-.42],[s*.38,.741,.41],.013)
 tube(player.p,scarlet,[s*.31,.707,-.5],[s*.171,.563,-1.78],.012)
 tube(player.p,navy,[s*.31,.72,-.51],[s*.17,.58,-1.78],.018)
 printPanel(player.p,s*.326,.743,-.066,.062,.36,0,script('','#0a1e45','#ffffff'),-PI/2)
}
const cuffs6=mat(0x121d26,{roughness:.83})
const panelTex=tex(canvas(512,288,()=>{}),false);panelTex.generateMipmaps=false;panelTex.minFilter=T.LinearFilter
const readout=mesh(steering,unit,flat(0xffffff,{map:panelTex}),0,.01,.036);readout.scale.set(.181,.102,1)

function blue(){return aqua}
let dashKey=''
function dashboard(c){
 const km=Math.round(c.v*3.6),rpm=Math.round((c.rpm||0)*18000),energy=Math.round(100*c.energy/6.7)
 const k=[km,c.gear,floor(rpm/50),energy,+c.drs,+c.boost,c.lap,Math.round(c.pedal*12)].join()
 if(k===dashKey)return
 dashKey=k
 const g=panelTex.image.getContext('2d')
 const fill=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)}
 const txt=(v,x,y,px,col='#f4f9ff')=>{g.fillStyle=col;g.font='900 '+px+'px Arial';g.textAlign='center';g.fillText(v,x,y)}
 fill(0,0,512,288,'#030810')
 fill(3,3,506,46,c.rpm>.966?'#cd1933':'#112432')
 txt('L'+Math.max(1,c.lap),49,36,32);txt(rpm+' RPM',255,35,32)
 txt('DRS',448,35,31,c.drs?'#41ffc6':'#8297a2')
 fill(164,55,184,179,'#081827');fill(3,55,155,179,'#09131e');fill(354,55,155,179,'#09131e')
 txt(label31(c),256,212,182,c.rpm>.966?'#ff633a':'#ffffff')
 txt('KM/H',80,106,32,'#6be6f5');txt(km,80,191,70)
 fill(367,207,126,8,'#3b3426');fill(367,207,126*energy/100,8,'#ffb13a')
 fill(167,54,178,5,c.rpm>.966?'#ff3e47':'#66dbf9')
 txt('KERS',430,106,32,'#ffb854');txt(energy+'%',430,186,52,c.boost?'#ffb53b':'#ffffff')
 for(let j=0;j<26;j++)fill(6+19.3*j,250,16,24,j<26*(c.pedal>.04?c.pedal:c.throttle)?(c.pedal>.04?'#ff4a31':'#2ae4b8'):'#223643')
 for(let j=0;j<20;j++)fill(6+j*25,1,21,5,j<c.rpm*20?(j<13?'#28edbe':j<17?'#ffb724':'#ff4147'):'#213b49')
 panelTex.needsUpdate=true
}
const tyreFace=tex(canvas(512,512,g=>{
 g.translate(256,256);g.fillStyle='#f6f7ed';g.font='italic 900 29px Arial';g.textAlign='center'
 for(let a of [0,PI]){
 g.save();g.rotate(a)
 const label=''
 for(let i=0;i<label.length;i++){g.save();g.rotate((i-5)*.117);g.fillText(label[i],0,-207);g.restore()}
 g.fillStyle='#ff3039';g.fillRect(135,-175,10,20);g.restore()}
}),false)
for(let wheelGroup of player.p.children.filter(o=>o.userData.tread)){
 let dir=Math.sign(wheelGroup.position.x),rear=wheelGroup.position.z>0
 let decal=mesh(wheelGroup.userData.rotor,unit,mat(0xffffff,{transparent:true,map:tyreFace,depthWrite:false}),dir*(rear?.229:.187),0,0)
 decal.scale.set(.697,.697,1);decal.rotation.y=dir*PI/2;wheelGroup.userData.ring=decal
}
for(let s of [-1,1]){
 tube(player.p,carbon,[s*.151,.39,1.22],[s*.142,.56,1.67],.057)
 tube(player.p,steel,[s*.142,.56,1.67],[s*.142,.577,1.713],.056)
 tube(player.p,black,[s*.142,.568,1.705],[s*.142,.582,1.72],.041)
}
const wheels=player.p.children.filter(o=>o.userData.tread)
const fillLight=new T.DirectionalLight(0xcfe7ff,0.49);fillLight.position.set(-5,7,6);scene.add(fillLight)
oval(player.p,paint,0,.209,-3.085,.057,.046,.054)
for(let s of [-1,1]){
 tube(player.p,navy,[s*.25,.22,-2.84],[s*.21,.46,-2.31],.021)
 tube(player.p,carbon,[s*.115,.13,-2.77],[s*.105,.334,-2.58],.026)
 const barge=hull(player.p,paint,[[-.56,.199,.008,.072],[-.33,.22,.022,.09],[-.12,.187,.016,.076]])
 barge.position.x=s*.703
}