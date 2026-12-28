const hud=$('hud'),g=hud.getContext('2d'),mint='#59fce0',pink='#ff5671',ink='#031120ce',ice='#f5fbff'
function resize(){
 zoomRS=1;slowRS=0;fitRS()
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
 hud.width=innerWidth*min(devicePixelRatio,1.25);hud.height=innerHeight*min(devicePixelRatio,1.25)
}
onresize=()=>{resize();if(paused)render()};resize()
function pose(body,d,x,angle=0,st=0,speed=0){
 const p=path(d),obj=body.p
 obj.position.copy(at(d,x,.012));obj.rotation.set(atan2(height(d+3)-height(d-3),6),p.ang-angle,0,'YXZ')
 body.front.forEach(w=>{w.rotation.y=-st*(.268/(1+speed*speed*.0018))})
}
let mirrorFrame=0
function render(c=car){
 residue(car)
 sidewall.color.setHex([0xff392a,0xffdb14,0xeaf0f4][c.compound])
 ledTail.color.setHex(c.pedal>.06?0xff492b:0xc00505)
 let rev=down('KeyV')||controls.back
 const angle=!started?32:view>=3&&!rev?34:started&&!rev&&view===1?Math.max((44+3*tune[7])-12+min(2,c.v*.027),2*Math.atan(.804/camera.aspect)*180/PI):view===0?(44+3*tune[7]):51+min(5,c.v*.063)
 if(angle!==camera.fov){camera.fov=angle;camera.updateProjectionMatrix()}
 const steeringInput=c.visualSteer||0
 pose(player,c.d,c.x,c.err,steeringInput,c.v)
 const obj=player.p
 for(const wheel of wheels){
  const u=wheel.userData
  u.rotor.rotation.x=wheel.position.z<0?c.frontPhase:c.rearPhase
  u.spokes.visible=c.v<7||(wheel.position.z<0?c.skidF:c.skidR)>.73
  u.blur.visible=!u.spokes.visible
  u.ring.material.opacity=clamp(1-c.v/24,.13,1)
 }
 chassisMotion(c);updateRS(c);steering.rotation.z=-(c.steeringAngle||0);fitSleeves();shiftLights5(c);if(view<2&&(session>=skipRS||skipRS>session+.045||dashboard.lastGear!==c.gear)||paused){dashboard.lastGear=c.gear;dashboard(c);skipRS=session+.04}
 player.helmet.visible=view!==0;cockpit.visible=!rev
 for(let a of traffic){
 a.body.p.visible=abs(gap(a.d,c.d))<525
 if(a.body.p.visible)pose(a.body,a.d,a.x,0,clamp(bend(a.d)*7,-1,1))
 }
 camera.up.set(0,1,0)
 let pitch=-.119
 if(started&&view===5&&!rev){
  const ahead=62-wrap((c.d+4)*L/88)*88/L,dist=c.d+ahead,side=bend(dist)>0?-1:1
  camera.position.copy(at(dist,side*(profile(dist,side)+4),9+2*cos(dist*.04)))
  camera.lookAt(at(c.d,c.x,.61));camera.fov=clamp(600/camera.position.distanceTo(obj.position),10,38);camera.updateProjectionMatrix()
 }else if(!started||view>=3&&!rev){
  let show=view===4,dir=show?-1:1
  camera.position.copy(V((started?-3.92:-4.7)*dir,started?1.06:1.23,-dir*(started?5.83:7.25)).applyQuaternion(obj.quaternion).add(obj.position))
  camera.lookAt(V(started?0:2.23,.5,-.4).applyQuaternion(obj.quaternion).add(obj.position))
 }else{
  let pos=rev?[0,1.31,1.8]:[[0,1.066,.045],[0,1.284,.48],[0,1.61,5.32]][view]
  pitch=rev?-.073:[-.147,-.157,-.098][view]
  camera.position.copy(V(...pos).applyQuaternion(obj.quaternion).add(obj.position))
  camera.quaternion.copy(obj.quaternion)
  if(rev)camera.rotateY(PI)
  camera.rotateY(-steeringInput*(view<2&&!rev?.027+.073*clamp((47-c.v)/30,0,1):.035));camera.rotateX(pitch+(c.lock?.002*sin(session*92):0))
  camera.rotateZ(-.006*steeringInput+-.013*clamp((c.sideG||0)/30,-1,1)+.018*c.jolt*sin(session*85))
  if(!rev&&view<2){
   camera.rotateX(-.024*(c.pedal||0)-.26*(c.pitch||0)+sin(c.d*2.7)*min(.0009,c.v*.00001))
   camera.position.y+=c.onKerb?(.007+.00065*tune[2])*sin(c.d*2.35):.0012*sin(c.d*3.2);camera.rotateZ((c.kerbRoll||0)*.4)
  }
 }
 for(const fan of spinners7)fan.rotation.z=session*.36;animateStudio7(c);updateFestival6();index6(obj.position);visibleRS(obj,started&&!rev&&view<2)
 for(const tile of tiles){if(!tile.userData.center)tile.userData.center=tile.geometry.boundingSphere.center.clone().applyQuaternion(tile.quaternion).add(tile.position)
 tile.visible=tile.userData.center.distanceToSquared(obj.position)<625**2}
 sky.position.copy(camera.position)
 sun.position.copy(obj.position).add(sunAxis);sun.target.position.copy(obj.position)
 sun.castShadow=set('quality')>.75
 if(!rev&&view<2&&(session<mirrorAt||session-mirrorAt>(set('quality')<1?.22:set('quality')===1?.105:.066))){mirrorAt=session;
 rearCamera.position.copy(V(0,1.22,2.38).applyQuaternion(obj.quaternion).add(obj.position))
 rearCamera.quaternion.copy(obj.quaternion);rearCamera.rotateY(PI);rearCamera.rotateX(-.068)
 obj.visible=false;renderer.setRenderTarget(mirrorRT);renderer.shadowMap.autoUpdate=false
 reflect6();renderer.setRenderTarget(null);renderer.shadowMap.autoUpdate=true;obj.visible=true
 }
 expose(c,rev)
 g.clearRect(0,0,hud.width,hud.height)
 if(started&&!paused&&display)overlay(c);else if(started&&!paused&&(!c.valid||c.service>0)){g.save();g.font='bold '+max(14,hud.width*.014)+'px Arial';g.fillStyle='#ff365b';g.textAlign='center';g.fillText(c.service>0?'SERWIS  '+c.service.toFixed(1)+' s':'CZAS SKREŚLONY',hud.width*.5,hud.height*.1);g.restore()}
 if(started&&!paused)displayRS()
 drawVideo()
}
function overlay(c){
 const k=min(hud.width/1320,hud.height/700),w=hud.width/k,h=hud.height/k
 g.save();g.scale(k,k)
 function text(t,x,y,size,color=ice,align='left'){g.font='bold '+size+'px Arial';g.fillStyle=color;g.textAlign=align;g.fillText(t,x,y)}
 function box(x,y,a,b,color=ink){g.fillStyle=color;if(a>80&&b>20&&g.roundRect){g.beginPath();g.roundRect(x,y,a,b,7);g.fill();g.strokeStyle="rgba(220,240,255,.19)";g.lineWidth=1;g.stroke()}else g.fillRect(x,y,a,b)}
 box(28,26,226,104);box(28,26,4,104,c.valid?mint:pink)
 text(demo?place+'   ·   POKAZ':'SEKTOR 17    /    '+place,45,50,13,mint)
 text(c.lap?'OKR. '+c.lap:'WYJAZD',45,83,15)
 text(c.valid?clock(c.time):"SKREŚLONY",238,84,c.valid?24:19,c.valid?ice:pink,'right')
 text('REKORD',45,113,12);text(clock(lapBest),238,113,16,ice,'right')
 box(w-256,26,228,104)
 for(let i=0;i<3;i++){let t=c.valid?c.splits[i]:0;text('S'+(i+1),w-241,51+i*31,14,mint);text(t?t.toFixed(3):'—',w-129,51+i*31,17,t&&(!bests[i]||t<bests[i])?'#d588ff':ice,'right');text(bests[i]?bests[i].toFixed(3):'—',w-44,51+i*31,14,'#b8c2d1','right')}
 box(w-256,190,228,27);text("HAMULCE  "+Math.round(c.discTemp)+"°C",w-242,209,13,c.discTemp>740?pink:ice);text(c.absActive?"ABS":c.tcActive?"TC":c.boost?"KERS":"",w-46,209,13,mint,"right");box(w-256,135,228,27);text('LP   '+Math.round(c.heat[0])+'°      PP   '+Math.round(c.heat[1])+'°',w-242,154,13,ice);box(w-256,162,228,25);text('LT   '+Math.round(c.heat[2])+'°      PT   '+Math.round(c.heat[3])+'°',w-242,179,13,ice)

 if(!c.valid){box(28,135,226,32,"#861d3deb");text("×  "+(c.reason||"USTAWIENIA"),43,156,14,ice)}
 const parts=[c.frontDamage,c.rearDamage,max(...c.arms),c.motorDamage]
 if(max(...parts)>0||c.flat.some(Boolean)){
 box(w-256,222,228,116)
 parts.forEach((v,i)=>{const y=242+21*i; text(["PRZÓD","TYŁ","ZAWIESZ.","SILNIK"][i],w-243,y,12);box(w-158,y-9,73,7,"#354658");box(w-158,y-9,v*73,7,v>.45?pink:"#ffbb44");text(Math.round(v*100)+"%",w-39,y,12,ice,"right")})
 text(c.flat.some(Boolean)?"DEFEKT  "+c.flat.map((v,i)=>v?["LP","PP","LT","PT"][i]:"").join(" "):"NAPRAWA   /   PAUZA",w-242,327,13,pink)
 }
 if(c.service>0){box(w/2-110,h-84,220,40);text("SERWIS   "+c.service.toFixed(1)+" s",w/2,h-58,18,mint,"center")}
 else if(c.onKerb||c.spin||c.lock){
 box(w/2-77,h-70,154,32);text(c.lock?'BLOKADA KÓŁ':c.spin?'UŚLIZG':'TARKA',w/2,h-49,13,c.onKerb?ice:pink,'center')
 }
 if(hold>0||cos(c.err)<0){box(w/2-225,32,450,41);text(cos(c.err)<0?'POD PRĄD   /   G':notice,w/2,58,16,c.valid?mint:pink,'center')}
 let next=turns.findIndex(d=>d>wrap(c.d));if(next<0)next=0
 if(!demo&&c.lap&&c.valid&&benchmark.length&&trace.length>1){
 const j=trace.length-1,delta=(trace[j]-benchmark[j])/1000
 if(Number.isFinite(delta)){box(28,135,226,32);text("DELTA",45,156,12);text((delta>=0?"+":"")+delta.toFixed(3),238,158,17,delta>0?pink:mint,"right")}
 }
 if(hintBrake&&!demo&&c.v>25&&c.pedal<.25&&safe(c.d+max(16,c.v*.38))<c.v-1&&safe(c.d+c.v*.64)<safe(c.d)){
 box(w/2-64,h*.31,128,34,"#ce1037eb");text("HAMUJ",w/2,h*.31+23,16,ice,"center")
 }
 const cx=w-145,cy=h-133
 g.save();g.translate(cx,cy)
 function arc5(rad,start,end,col,width){
 g.beginPath();g.strokeStyle=col;g.lineWidth=width;g.arc(0,0,rad,start,end);g.stroke()
 }
 const dial5=g.createRadialGradient(0,0,12,0,0,104)
 dial5.addColorStop(0,'#030e18fa');dial5.addColorStop(.85,'#041220f0');dial5.addColorStop(1,'#02121b35')
 g.beginPath();g.arc(0,0,104,0,TAU);g.fillStyle=dial5;g.fill()
 for(let n=0;n<40;n++){
 const start=.79*PI+n*.0355*PI
 arc5(93,start,start+.088,n/40<c.rpm?(n<24?mint:n<32?'#ffbf63':pink):'#364958',7)
 }
 arc5(82,.79*PI,2.21*PI,'#94aabb',1)
 arc5(103,.79*PI,.79*PI+1.42*PI*min(1,c.energy/6.7),c.boost?'#ffc341':'#2ccdf4',3)
 text(demo||set('auto')?'AUTO':'MANUAL',0,-55,11,'#a8b7c9','center')
 g.font='italic 900 51px Arial';g.fillStyle=c.rpm>.966?pink:mint;g.textAlign='center';g.fillText(c.gear,0,-10)
 g.font='bold 40px Arial';g.fillStyle=ice;g.fillText(Math.round(c.v*3.6),0,29)
 text('KM/H',0,45,11,'#bad0de','center')
 text('KERS   '+c.energy.toFixed(1),0,67,13,c.boost?'#ffb65c':'#76dfff','center')
 box(-105,78,210,25)
 text('TC',-89,95,13,demo||set('tc')?mint:'#778899')
 text('ABS',-52,95,13,demo||set('abs')?mint:'#778899')
 text(['S','M','H'][c.compound]+'   '+Math.round(c.life)+'%',85,95,13,c.life<36?pink:ice,'right')
 g.restore()
 g.save();g.translate(28,h-177);g.scale(.8,.8);g.translate(-28,-h+240);const scale=min(198/bw7,136/bh7),mx=143-(bx7+bw7*.5)*scale,mz=h-136-(bz7+bh7*.5)*scale
 box(28,h-240,230,213)
 g.beginPath();for(let i=0;i<N;i+=3)g.lineTo(mx+route[i][0]*scale,mz+route[i][1]*scale)
 g.closePath();g.strokeStyle='#d2e0eb';g.lineWidth=2.8;g.stroke()
 for(let a of [...traffic,c]){let [x,z]=xy(a.d);g.beginPath();g.arc(mx+x*scale,mz+z*scale,c===a?5:3,0,TAU);g.fillStyle=c===a?mint:'#ff6a53';g.fill()}
 text('T'+(next+1)+'   /   '+Math.round(wrap(turns[next]-c.d))+' m',44,h-44,15,mint)
 text(place+'   •   GP',44,h-217,14,ice)

 text(rows.length&&!rows[0][1]?"ANUL.":clock(lastLap),242,h-44,14,rows.length&&!rows[0][1]?pink:ice,'right')
 g.restore()
 info7(c,box,text,w,h);const tx=28,ty=h-219
 box(tx,ty,184,36)
 text("GAZ",tx+9,ty+15,10,ice);text("HAM.",tx+9,ty+28,10,ice)
 for(let i=0;i<2;i++){box(tx+47,ty+9+13*i,127,6,"#3d474e");box(tx+47,ty+9+13*i,127*(i?c.pedal||0:c.load||0),6,i?"#ff3e47":mint)}
 if(c.tcActive||c.absActive){const frac=c.tcActive?c.driveCut:clamp(1-c.skidF,0,1);box(tx+47,ty+(c.tcActive?15:28),127*frac,2,"#ffab47")}
 for(let a of traffic)if(abs(gap(a.d,c.d))<5){let t=a.x<c.x?22:w-32;box(t,h/2-35,10,70,'#ff9944')}
 g.restore()
}
const saveOpts=()=>{try{localStorage.s17Opt7=JSON.stringify(['field','auto','tc','abs','tune','quality'].map(id=>$(id).selectedIndex))}catch{}}
;['field','auto','tc','abs','tune','quality'].forEach((id,i)=>{
 try{const opt=JSON.parse(localStorage.s17Opt7)[i];if(id!=='quality'&&Number.isInteger(opt))$(id).selectedIndex=opt}catch{}
 $(id).onchange=()=>{
 if(id==='tune')preset($(id).selectedIndex);saveOpts();if(id==='quality')resize()
 if(started&&id!=='quality'){car.valid=false;keys.clear();trace=[]}
 if((id==='field'||id==='tune'||demo&&id!=='quality')&&started)pending=true;if(pending){$('repairs').hidden=true;$('go').textContent='Nowa sesja'}
 loadRecords();render()
 }
})
function pause(){
 if(!started)return
 if(car.service>0&&car.pit){$('compound').selectedIndex=car.pit.target}
 if($('archives').open)showHistory6();inspection();finishVideo();$('dataCSV').hidden=demo||!traceRing.length;paused=true;sound();keys.clear();$('panel').hidden=false;$('restart').hidden=false;$('go').textContent='Kontynuuj';loadRecords()
}
let pending=false;function run(restart=false){if(pending&&!restart)demo=false;restart=restart||pending;pending=false;
 if(!started||restart||traffic.length!==set('field')){reset();accum=0;if(!demo&&view>=3)view=1}
 liveCar6=null;startRS=skipRS=0;mirrorAt=-1000;engineStart();paused=false;$('panel').hidden=true;last=performance.now();keys.clear();document.activeElement?.blur()
}
$('fixCar').onclick=()=>{if(!pending&&!car.pit&&!car.plan)requestPit7();run()}
$('go').onclick=()=>run();$('restart').onclick=()=>{demo=false;run(true)}
$('demo').onclick=()=>{demo=true;run(true);Object.assign(car,{d:-160,gear:6,v:65});hold=0}
$('movie').onclick=()=>{view=2;display=true;muted=false;$('demo').click();startVideo(true)}
$('vol').oninput=()=>{muted=false}
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('err').textContent='Pełny ekran możesz też włączyć klawiszem F11.'}}
onkeydown=e=>{
 if(e.target.closest?.('#account')||catalog7.open||bindDialog.open||document.getElementById('rankDialog')?.open)return
 let k=logical7(e.code)
 if($('drawer').open)return
 if(e.altKey||e.metaKey)return
 if(e.ctrlKey||e.altKey||e.metaKey)return; if(!paused&&e.ctrlKey&&['KeyN','KeyA','KeyS','KeyR','KeyD','KeyH','KeyT','KeyB','KeyM','KeyU','KeyV','KeyC','KeyG','KeyP','ArrowLeft','ArrowUp','ArrowDown','ArrowRight'].includes(k))e.preventDefault()
 if(e.repeat)return
 if(k==='KeyP'||k==='Escape'){if(!paused)pause();else if(started)run();return}
 if(paused&&k==='Enter'&&!["SELECT","BUTTON","INPUT"].includes(e.target.tagName)){$('go').click();return}
 if(paused)return
 if(k==='KeyF'){view=view===3?4:view===4?5:view===5?1:3;return}
 if(k==='KeyN'){startVideo();return}
 if(k==='KeyU'){muted=!muted;say(muted?'Wyciszono':'Dźwięk V8');return}
 if(demo&&!['KeyF','KeyC','KeyH','KeyV','KeyR'].includes(k))return
 if(k.startsWith('Arrow')||k==='Space')e.preventDefault()
 if(!k)return;keys.add(k);if(k==='KeyQ')requestPit7()
 if(k==='KeyA')shift(1);if(k==='KeyS')shift(-1)
 if(k==='KeyG')recover();if(k==='KeyC')view=view>2?1:(view+1)%3
 if(k==='KeyR'){finishVideo();demo=false;run(true)}
 if(k==='KeyJ'){hintBrake=!hintBrake;storeLocal('brakeHint',hintBrake);say('Podpowiedzi  '+(hintBrake?'ON':'OFF'))}
 if(k==='KeyI')showMeter=!showMeter
 if(k==='KeyH')display=!display
 let id={KeyT:'tc',KeyB:'abs',KeyM:'auto'}[k]
 if(id){$(id).selectedIndex=1-$(id).selectedIndex;$(id).onchange();say(({tc:'TC',abs:'ABS',auto:'Automat'})[id]+(set(id)?'  ON':'  OFF')+'  •  następne kółko mierzone')}
}
onkeyup=e=>keys.delete(logical7(e.code))
onblur=()=>{if(!paused)pause()}
let traceRing=[],tickCount=0,traceCar
function sampleLap(){
 if(demo)return
 const c=car
 if(traceCar!==c){traceCar=c;tickCount=0;traceRing=[];$('dataCSV').hidden=false}
 if(tickCount++%4)return
 const line=[place,session,c.lap,c.time,wrap(c.d),c.x,c.v*3.6,c.gear,c.rpm*18000,c.rawTurn,c.steer,(c.steeringAngle||0)*180/PI,(c.steerRad||0)*180/PI,c.throttle,c.requestBrake,c.pedal,+c.boost,c.energy,+c.tcActive,+c.absActive,c.spinAmt,c.skidF,c.skidR,c.yawRate*57.296,c.slip*57.296,+c.valid,set('tc'),set('abs'),set('auto'),c.compound,c.contact,c.frontDamage,c.rearDamage,c.motorDamage,...c.arms,...c.flat.map(Number),...tune,...gears.slice(1)]
 traceRing[Math.floor((tickCount-1)/4)%2700]=line.map(x=>typeof x==='number'?Math.round(x*1000)/1000:x).join(';')
}
$('dataCSV').onclick=()=>{
 const next=Math.ceil(tickCount/4)%2700
 const fields='tor;s;okr;czas;metry;bok_m;kmh;bieg;rpm;skret_we;skret;kierownica_deg;kola_deg;gaz;ham_we;ham;kers;kers_s;TC_aktywny;ABS_aktywny;uslizg;blok_przod;blok_tyl;obrot_deg_s;poslizg_deg;wazne;TC;ABS;automat;opony;kontakt;usz_P;usz_T;usz_silnik;zLP;zPP;zLT;zPT;defLP;defPP;defLT;defPT;skrzydlo_P;skrzydlo_T;sprez_P;sila_ham;balans;dyfer_gaz;czulosc;FOV;sprez_T;stab_P;stab_T;wys_P;wys_T;kat_P;kat_T;toe_P;toe_T;dyfer_bez;g1;g2;g3;g4;g5;g6;g7;g8'
 const url=URL.createObjectURL(new Blob(['\uFEFF'+[fields,...traceRing.slice(next),...traceRing.slice(0,next)].join('\r\n')],{type:'text/csv;charset=utf-8'}))
 let a=document.createElement('a');a.href=url;a.download='S17-'+place+'-'+Date.now()+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),20000)
}
const motion6=['d','x','visualSteer','steerRad','steeringAngle','roll','pitch','sideG','v']
const angles6=['err','rearPhase','frontPhase']
let previous6={},frameCar6,liveCar6
function snapshot6(){
 if(liveCar6!==car){liveCar6=car;frameCar6=Object.create(car)}
 for(const k of motion6)previous6[k]=car[k]||0
 for(const k of angles6)previous6[k]=car[k]||0
}
function blend6(f){
 if(liveCar6!==car||abs(car.x-previous6.x)>1.5||abs(car.d-previous6.d)>2)return car
 for(const k of motion6)frameCar6[k]=mix(previous6[k],car[k]||0,f)
 for(const k of angles6){
 const delta=(car[k]||0)-previous6[k]
 frameCar6[k]=previous6[k]+atan2(sin(delta),cos(delta))*f
 }
 return frameCar6
}
let last=performance.now(),accum=0
function frame(t){
 poll()
 if(!paused){
  tickMeter(t);accum+=clamp((t-last)/1000,0,.15)
  while(accum>=1/120){snapshot6();step(1/120);sampleLap();accum-=1/120}
  sound();render(blend6(accum*120))
 }
 last=t;requestAnimationFrame(frame)
}
$('hour').selectedIndex=readLocal('hour5',3)
lightTime($('hour').selectedIndex)
$('hour').onchange=()=>{lightTime($('hour').selectedIndex);storeLocal('hour5',$('hour').selectedIndex);render()}
resize();reset();started=false;Promise.all(pendingTextures).then(()=>{render();$('wait').hidden=true;requestAnimationFrame(frame)}).catch(e=>{$('wait').textContent=String(e);console.error(String(e),e.stack)})
