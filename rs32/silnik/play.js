let compact12=true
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
let mirrorFrame=0,lastShadow81=-10
function render(c=car){
 residue(car);fragments8(car)
 sidewall.color.setHex([0xe74336,0xe3b927,0xdbdfdf][c.compound])
 ledTail.color.setRGB(c.pedal>.06?6:3,.081,.017)
 let rev=down('KeyV')||controls.back
 const angle=!started?32:view>=3&&!rev?34:started&&!rev&&view===1?Math.max((44+3*tune[7])-8+min(2,c.v*.027),2*Math.atan(.804/camera.aspect)*180/PI):view===0?max(36+3*tune[7],2*Math.atan(.84/camera.aspect)*180/PI):48+min(3,c.v*.043)
 if(angle!==camera.fov){camera.fov=angle;camera.updateProjectionMatrix()}
 const steeringInput=c.visualSteer||0
 pose(player,c.d,c.x,c.err,steeringInput,c.v)
 const obj=player.p
 for(const wheel of wheels){
  const u=wheel.userData
  u.rotor.rotation.x=wheel.position.z<0?c.frontPhase:c.rearPhase
  u.spokes.visible=!started||c.v<7||(wheel.position.z<0?c.skidF:c.skidR)>.73
  u.blur.visible=!u.spokes.visible
  u.ring.material.opacity=!started?1:clamp(1-c.v/24,.13,1)
 }
 chassisMotion(c);updateRS(c);impact17(c);rubber20(c);pilot17(c);shiftLights5(c);if(view<2&&(session===0||session>=skipRS||skipRS>session+.045||dashboard.lastGear!==c.gear)||paused){dashboard.lastGear=c.gear;dashboard(c);skipRS=session+.04}
 player.helmet.position.set(0,view===1?-.039:.026,view===1?-.216:-.283)
 player.helmet.visible=!started||view!==0;cockpit.visible=!rev
 pod15.visible=!started||(!rev&&view>=2)
 if(started&&rev){wingR.visible=false;player.helmet.visible=false}
 
 for(let a of traffic){
 a.body.p.visible=abs(gap(a.d,c.d))<525
 if(a.body.lod)a.body.lod(abs(gap(a.d,c.d)));if(a.body.p.visible)pose(a.body,a.d,a.x,0,clamp(bend(a.d)*7,-1,1))
 }
 camera.up.set(0,1,0)
 let pitch=-.119
 if(started&&view===5&&!rev){
  const ahead=62-wrap((c.d+4)*L/88)*88/L,dist=c.d+ahead,side=bend(dist)>0?-1:1
  camera.position.copy(at(dist,side*(profile(dist,side)+4),9+2*cos(dist*.04)))
  camera.lookAt(at(c.d,c.x,.61));camera.fov=clamp(600/camera.position.distanceTo(obj.position),10,38);camera.updateProjectionMatrix()
 }else if(!started||view>=3&&!rev){
  let show=view===4,dir=show?-1:1
  if(!started&&window.orbitIndex9){const ang=[0,-1.39,-2.52,1.17][window.orbitIndex9];camera.position.copy(V(8.7*sin(ang),1.85,-8.7*cos(ang)).applyQuaternion(obj.quaternion).add(obj.position));camera.lookAt(V(-2.2*cos(ang),.46,-.35-2.2*sin(ang)).applyQuaternion(obj.quaternion).add(obj.position))}else{camera.position.copy(V((started?-3.92:-4.7)*dir,started?1.06:1.23,-dir*(started?5.83:7.25)).applyQuaternion(obj.quaternion).add(obj.position))
  camera.lookAt(V(started?0:2.23,.5,-.4).applyQuaternion(obj.quaternion).add(obj.position))}
 }else{
  let pos=rev?[0,1.31,1.8]:[[0,1.027,.023],[0,1.485,.50],[.46,1.71,5.32]][view]
  pitch=rev?-.073:[-.108,-.229,-.132][view]
  camera.position.copy(V(...pos).applyQuaternion(obj.quaternion).add(obj.position))
  camera.quaternion.copy(obj.quaternion)
  if(rev)camera.rotateY(PI)
  if(view===2&&!rev)camera.rotateY(.084);camera.rotateY(-steeringInput*(view<2&&!rev?.019+.048*clamp((47-c.v)/30,0,1):.035));camera.rotateX(pitch+(c.lock?.002*sin(session*92):0))
  camera.rotateZ(-.006*steeringInput+-.013*clamp((c.sideG||0)/30,-1,1)+.018*c.jolt*sin(session*85))
  if(!rev&&view<2){
   camera.rotateX(-.008*(c.pedal||0)*min(1,c.v/3)-.12*(c.pitch||0)+sin(c.d*2.7)*min(.0009,c.v*.00001))
   camera.position.y+=c.onKerb?(.007+.00065*tune[2])*((c.bump||0)-.36)*min(1,c.v/15):.0012*sin(c.d*3.2);camera.rotateZ((c.kerbRoll||0)*.4)
  }
 }
 for(const fan of spinners7)fan.rotation.z=session*.36;animateStudio7(c);index6(obj.position);visibleRS(obj,started&&!rev&&view<2&&!(c.pit&&c.service>0))
 for(const tile of tiles){if(!tile.userData.center)tile.userData.center=tile.geometry.boundingSphere.center.clone().applyQuaternion(tile.quaternion).add(tile.position)
 tile.visible=tile.userData.center.distanceToSquared(obj.position)<625**2}
 sky.position.copy(camera.position)
 sun.position.copy(obj.position).add(sunAxis);sun.target.position.copy(obj.position)
 quality14();sun.castShadow=set("quality")>=1&&zoomRS>.58
 if(sun.castShadow){sun.shadow.autoUpdate=false;sun.shadow.needsUpdate=true}
 coach19(c);air10();visual9(c);rear18(c);season13(c);update17(c);if(started)submit15();if(!started)showStudio91();else {if(booth27){booth27.rt.dispose();booth27=null}expose(c,rev)}
 g.clearRect(0,0,hud.width,hud.height)
 if(started&&!paused&&c.pit&&c.service>0){
  const time=c.service,phase=time>2.65?'NAPRAWA':time>2.22?'ODKRĘCANIE':time>1.46?'ZDEJMOWANIE KÓŁ':time>.72?'NOWE KOŁA':'DOKRĘCANIE'
  g.save();g.translate(hud.width*.5,hud.height*.88)
  const scale=Math.min(hud.width/445,Math.max(.82,hud.height/820))
  g.scale(scale,scale);g.fillStyle='#081321ed';g.fillRect(-191,-29,382,56)
  g.fillStyle='#f52346';g.fillRect(-191,-29,5,56)
  g.fillStyle='white';g.font='bold 16px Arial, sans-serif';g.textAlign='left';g.fillText(phase,-167,5)
  g.fillStyle='#64ffdb';g.font='bold 24px Arial, sans-serif';g.textAlign='right';g.fillText(time.toFixed(2)+' s',168,7)
  g.fillRect(-191,25,382*clamp(1-time/c.pit.duration,0,1),3);g.restore()
 }else if(started&&!paused&&display)overlay(c);else if(started&&!paused&&(!c.valid||c.service>0)){g.save();g.font='bold '+max(14,hud.width*.014)+'px Arial';g.fillStyle='#ff365b';g.textAlign='center';g.fillText(c.service>0?'SERWIS  '+c.service.toFixed(1)+' s':'CZAS SKREŚLONY',hud.width*.5,hud.height*.1);g.restore()}
 if(started&&!paused)displayRS()
 if(started&&!paused&&!demo&&(c.out31||c.gear<=0||(hold>0&&notice.startsWith('Zatrzymaj bolid'))||c.wait31>0)){
  const s=c.out31?'AWARIA  /  '+(window.poll28?'Pauza → Restart':keyName7('KeyR')+' • Restart'):hold>0&&notice.startsWith('Zatrzymaj bolid')?notice:c.gear<0?'R   /   WSTECZNY':c.gear===0?'N   /   LUZ':'PRZYTRZYMAJ  •  R'
  g.save();g.translate(hud.width*.5,hud.height*.21)
  const size=clamp(hud.width/65,12,23)
  g.font='900 '+size+'px Arial';g.textAlign='center';g.textBaseline='middle'
  const width=g.measureText(s).width+size*2
  g.fillStyle='#060d19eb';g.fillRect(-width/2,-size,width,size*2)
  g.fillStyle=c.out31?'#ff3657':c.gear===0?mint:'#ffce55'
  g.fillRect(-width/2,size-3,width,3);g.fillText(s,0,0);g.restore()
 }
 drawVideo()
}
let map8,map8scale,map8z
function overlay(c){
 const k=min(hud.width/1320,hud.height/700),w=hud.width/k,h=hud.height/k
 g.save();g.scale(k,k)
 function text(t,x,y,size,color=ice,align='left'){g.font='bold '+size+'px Arial';g.fillStyle=color;g.textAlign=align;g.fillText(t,x,y)}
 function box(x,y,a,b,color=ink){g.fillStyle=color;if(a>80&&b>20&&g.roundRect){g.beginPath();g.roundRect(x,y,a,b,7);g.fill();g.strokeStyle="rgba(220,240,255,.19)";g.lineWidth=1;g.stroke()}else g.fillRect(x,y,a,b)}
 if(window.poll28||compact12){clean12(c,w,h,box,text);g.restore();return}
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
 if(cos(c.err)<-.15&&!c.pit){box(w/2-165,32,330,41);text('JAZDA POD PRĄD',w/2,58,16,pink,'center')}
 let next=turns.findIndex(d=>d>wrap(c.d));if(next<0)next=0
 if(!demo&&c.lap&&c.valid&&benchmark.length&&trace.length>1){
 const j=trace.length-1,delta=(trace[j]-benchmark[j])/1000
 if(Number.isFinite(delta)){box(28,135,226,32);text("DELTA",45,156,12);text((delta>=0?"+":"")+delta.toFixed(3),238,158,17,delta>0?pink:mint,"right")}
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
 g.font='italic 900 51px Arial';g.fillStyle=c.rpm>.966?pink:mint;g.textAlign='center';g.fillText(label31(c),0,-10)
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
 if(!map8||map8scale!==scale||map8z!==mz){map8=new Path2D();map8scale=scale;map8z=mz;for(let i=0;i<N;i+=8){if(!i)map8.moveTo(mx+route[i][0]*scale,mz+route[i][1]*scale);else map8.lineTo(mx+route[i][0]*scale,mz+route[i][1]*scale)}map8.closePath()}
 g.strokeStyle='#d2e0eb';g.lineWidth=2.8;g.stroke(map8)
 for(let a of [...traffic,c]){let [x,z]=xy(a.d);g.beginPath();g.arc(mx+x*scale,mz+z*scale,c===a?5:3,0,TAU);g.fillStyle=c===a?mint:'#ff6a53';g.fill()}
 text('T'+(next+1)+'   /   '+Math.round(wrap(turns[next]-c.d))+' m',44,h-44,15,mint)
 text(place+'   •   GP',44,h-217,14,ice)

 text(rows.length&&!rows[0][1]?"ANUL.":clock(lastLap),242,h-44,14,rows.length&&!rows[0][1]?pink:ice,'right')
 g.restore()
 info7(c,box,text,w,h);hud9(c,box,text,w,h);hud10(c,box,text,w,h);const tx=28,ty=h-219
 box(tx,ty,184,36)
 text("GAZ",tx+9,ty+15,10,ice);text("HAM.",tx+9,ty+28,10,ice)
 for(let i=0;i<2;i++){box(tx+47,ty+9+13*i,127,6,"#3d474e");box(tx+47,ty+9+13*i,127*(i?c.pedal||0:c.load||0),6,i?"#ff3e47":mint)}
 if(c.tcActive||c.absActive){const frac=c.tcActive?c.driveCut:clamp(1-c.skidF,0,1);box(tx+47,ty+(c.tcActive?15:28),127*frac,2,"#ffab47")}
 for(let a of traffic)if(abs(gap(a.d,c.d))<5){let t=a.x<c.x?22:w-32;box(t,h/2-35,10,70,'#ff9944')}
 g.restore()
}
const saveOpts=()=>{try{localStorage.s17Opt16=JSON.stringify(['field','auto','tc','abs','tune','quality'].map(id=>$(id).selectedIndex))}catch{}}
;['field','auto','tc','abs','tune','quality'].forEach((id,i)=>{
 try{const opt=JSON.parse(localStorage.s17Opt16)[i];if(Number.isInteger(opt)&&opt>=0&&opt<$(id).options.length)$(id).selectedIndex=opt}catch{}
 $(id).onchange=()=>{
 if(id==='tune')preset($(id).selectedIndex);saveOpts();if(id==='quality')resize()
 if(started&&id!=='quality'){car.valid=false;keys.clear();trace=[]}
 if((id==='field'||id==='tune'||demo&&id!=='quality')&&started&&!(id==='tune'&&car.pit&&car.service>0))pending=true;else if(id==='tune'&&car.pit&&car.service>0)gears.splice(0,9,...box24(gearVals));if(pending){$('repairs').hidden=true;$('go').textContent='Nowa sesja'}
 loadRecords();render()
 }
})
function pause(){
 if(!started)return
 report9();if(car.service>0&&car.pit){$('compound').selectedIndex=car.pit.target}
 if($('archives').open)showHistory6();inspection();finishVideo();$('dataCSV').hidden=demo||!traceRing.length;paused=true;sound();keys.clear();$('panel').hidden=false;$('restart').hidden=false;$('go').textContent='Kontynuuj';loadRecords()
}
let pending=false;function run(restart=false){if(car?.finished||car?.out31){restart=true} $('finish10').hidden=true;if(pending&&!restart)demo=false;restart=restart||pending;pending=false;
 if(!started||restart||traffic.length!==set('field')){reset();accum=0;if(!demo)view=1}
 liveCar6=null;startRS=skipRS=0;mirrorAt=-1000;engineStart();paused=false;$('panel').hidden=true;last=performance.now();keys.clear();document.activeElement?.blur()
}
$('fixCar').onclick=()=>{if(!pending&&!car.pit&&!car.plan&&!car.out31)requestPit7();run()}
$('go').onclick=()=>run();$('restart').onclick=()=>{demo=false;run(true)}
$('demo').onclick=()=>{demo=true;run(true);Object.assign(car,{d:-160,gear:6,v:65});hold=0}
$('movie').onclick=()=>{view=2;display=true;muted=false;$('demo').click();startVideo(true)}
$('vol').oninput=()=>{muted=false}
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('err').textContent='Pełny ekran możesz też włączyć klawiszem F11.'}}
onkeydown=e=>{
 if(e.target.closest?.('#account')||catalog7.open||bindDialog.open||document.getElementById('rankDialog')?.open)return
 let k=logical7(e.code)
 if($('drawer').open||$('analysis10').open)return
 if(e.altKey||e.metaKey)return
 if(e.ctrlKey&&!paused&&['ControlLeft','ArrowUp','ArrowDown','ArrowRight','ArrowLeft','KeyA','KeyS','ShiftLeft'].includes(e.code))e.preventDefault();else if(e.ctrlKey)return; if(!paused&&e.ctrlKey&&['KeyN','KeyA','KeyS','KeyR','KeyD','KeyH','KeyT','KeyB','KeyM','KeyU','KeyV','KeyC','KeyG','KeyP','ArrowLeft','ArrowUp','ArrowDown','ArrowRight'].includes(k))e.preventDefault()
 if(e.repeat)return
 if(k==='KeyP'||k==='Escape'){if(!paused)pause();else if(started)run();return}
 if(paused&&k==='Enter'&&!["SELECT","BUTTON","INPUT"].includes(e.target.tagName)){$('go').click();return}
 if(paused)return
 if(k==='KeyF'){view=view===3?4:view===4?5:view===5?1:3;return}
 if(k==='KeyN'){startVideo();return}
 if(k==='KeyU'){muted=!muted;say(muted?'Wyciszono':'Dźwięk V8');return}
 if(demo&&!['KeyI','KeyF','KeyC','KeyH','KeyV','KeyR'].includes(k))return
 if(k.startsWith('Arrow')||k==='Space')e.preventDefault()
 if(!k)return;keys.add(k);if(k==='KeyQ')requestPit7()
 if(k==='KeyA')shift(1);if(k==='KeyS')shift(-1)
 if(k==='KeyG')recover();if(k==='KeyC')view=view>2?1:(view+1)%3
 if(k==='KeyR'){finishVideo();demo=false;run(true);return}
 
 if(k==='KeyI')showMeter=!showMeter
 if(k==='KeyH'){if(!display){display=true;compact12=true}else if(compact12)compact12=false;else display=false}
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
 const line=[place,session,c.lap,c.time,wrap(c.d),c.x,c.v*3.6,c.gear,c.rpm*18000,c.rawTurn,c.steer,(c.steeringAngle||0)*180/PI,(c.steerRad||0)*180/PI,c.throttle,c.requestBrake,c.pedal,+c.boost,c.energy,+c.tcActive,+c.absActive,c.spinAmt,c.skidF,c.skidR,c.yawRate*57.296,c.slip*57.296,+c.valid,set('tc'),set('abs'),set('auto'),c.compound,c.contact,c.frontDamage,c.rearDamage,c.motorDamage,...c.arms,...c.flat.map(Number),...tune,...gears.slice(1),c.fuel,+c.drs,...c.heat,...c.wear,set("weather9"),set("psiF9"),set("psiR9")]
 traceRing[Math.floor((tickCount-1)/4)%7200]=line.map(x=>typeof x==='number'?Math.round(x*1000)/1000:x).join(';')
}
$('dataCSV').onclick=()=>{
 const next=Math.ceil(tickCount/4)%7200
 const fields='tor;s;okr;czas;metry;bok_m;kmh;bieg;rpm;skret_we;skret;kierownica_deg;kola_deg;gaz;ham_we;ham;kers;kers_s;TC_aktywny;ABS_aktywny;uslizg;blok_przod;blok_tyl;obrot_deg_s;poslizg_deg;wazne;TC;ABS;automat;opony;kontakt;usz_P;usz_T;usz_silnik;zLP;zPP;zLT;zPT;defLP;defPP;defLT;defPT;skrzydlo_P;skrzydlo_T;sprez_P;sila_ham;balans;dyfer_gaz;czulosc;FOV;sprez_T;stab_P;stab_T;wys_P;wys_T;kat_P;kat_T;toe_P;toe_T;dyfer_bez;g1;g2;g3;g4;g5;g6;g7;g8;paliwo_kg;DRS;tempLP;tempPP;tempLT;tempPT;stanLP;stanPP;stanLT;stanPT;mokro;psiP;psiT'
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
 poll();window.poll28?.()
 if(!paused){
  tickMeter(t);accum+=clamp((t-last)/1000,0,.10)
  while(!paused&&accum>=1/120){snapshot6();step(1/120);sampleLap();accum-=1/120}
  sound();render(blend6(accum*120))
 }
 last=t;requestAnimationFrame(frame)
}
$('hour').selectedIndex=readLocal('light'+circuit21,climate23?0:[0,0,2,1,0,2,3,0,1,3][raceID])
lightTime($('hour').selectedIndex)
$('hour').onchange=()=>{lightTime($('hour').selectedIndex);storeLocal('light'+circuit21,$('hour').selectedIndex);render()}
resize();reset();started=false;Promise.all([...pendingTextures,new Promise(ok=>addEventListener("DOMContentLoaded",ok))]).then(()=>{render();$('wait').hidden=true;requestAnimationFrame(frame)}).catch(e=>{$('wait').textContent=String(e);console.error(String(e),e.stack)})

function clean12(c,w,h,box,text){
 const large=(value,x,y,size,align='left')=>{g.fillStyle='#fff';g.textAlign=align;g.font='italic 800 '+size+'px Arial';g.fillText(value,x,y)}
 const band32=(x,size,color)=>{
  g.fillStyle='#06101ef0';g.beginPath();g.moveTo(x,18);g.lineTo(x+size,18);g.lineTo(x+size,56);g.lineTo(x+size-14,70);g.lineTo(x,70);g.fill()
  g.fillStyle=color;g.fillRect(x,18,5,52)
 }
 band32(22,256,'#ff334a');band32(w-226,204,mint)
 large(c.sprint?'P'+position10(c)+' / 8':demo?'POKAZ':'SESJA',42,54,24)
 text('OKR. '+max(1,c.lap)+(c.sprint?' / 3':''),253,52,16,ice,'right')
 large(clock(c.time),w-44,53,28,'right')
 for(let i=0;i<3;i++){
  const split=c.valid&&c.splits[i]
  g.fillStyle=split?(bests[i]&&split>bests[i]?'#ffb732':mint):'#4b5864'
  g.fillRect(w-211+i*56,61,52,4)
 }
 if(!c.valid&&!c.pit){box(23,78,226,32,'#861d3deb');text(c.reason||'CZAS SKREŚLONY',36,100,14,ice)}
 if(cos(c.err)<-.15&&!c.pit)text('JAZDA POD PRĄD',w/2,104,19,pink,'center')
 if(c.sprint&&c.lights>0){box(w/2-142,90,284,64);for(let j=0;j<5;j++){g.fillStyle=c.lights<3.6-j*.55?'#ff2537':'#392831';g.beginPath();g.arc(w/2+(j-2)*52,122,19,0,TAU);g.fill()}}
 if(!demo&&c.valid&&benchmark.length&&trace.length>1){
 const j=trace.length-1,delta=(trace[j]-benchmark[j])/1000
 if(Number.isFinite(delta)){box(w-160,77,125,30);text((delta>=0?'+':'')+delta.toFixed(3),w-47,99,19,delta>0?pink:mint,'right')}
 }
 if(c.pit||c.plan||down('KeyD'))info7(c,box,text,w,h)
 if(c.service>0)hud9(c,box,text,w,h)
 if(!c.pit&&!c.plan&&(c.frontDamage>.25||c.rearDamage>.25||c.flat.some(Boolean)||c.motorDamage>.25)){
 box(w/2-148,68,296,31,'#410b1ee8');text('USZKODZENIA   •   '+keyName7('KeyQ')+'  SERWIS',w/2,89,15,'#ffb3c1','center')
 }
 const phone=!!window.poll28
 g.save();if(phone){g.translate(0,148);g.scale(.72,.72);g.translate(0,190-h)}
 const scale=min(205/bw7,140/bh7),mx=131-(bx7+bw7*.5)*scale,mz=h-106-(bz7+bh7*.5)*scale
 if(!map8||map8scale!==scale||map8z!==mz){map8=new Path2D();map8scale=scale;map8z=mz;for(let i=0;i<N;i+=6)map8.lineTo(mx+route[i][0]*scale,mz+route[i][1]*scale);map8.closePath()}
 g.strokeStyle='#04112088';g.lineWidth=7;g.stroke(map8);g.strokeStyle='white';g.lineWidth=3.5;g.stroke(map8)
 for(let a of [...traffic,c]){let [x,z]=xy(a.d);g.beginPath();g.arc(mx+x*scale,mz+z*scale,c===a?8:4,0,TAU);g.fillStyle=c===a?mint:'#ff6a53';g.fill();g.lineWidth=1;g.stroke()}
 g.restore();g.save();g.translate(phone?w/2:w-151,h-53);if(phone)g.scale(.84,.84)
 const accent=c.boost?'#ffc747':c.rpm>.966?'#ff3e53':'#66ffda'
 const grad=g.createLinearGradient(-126,-111,115,29)
 grad.addColorStop(0,'#1b2c3cf0');grad.addColorStop(1,'#040912f2')
 g.fillStyle=grad;g.beginPath();g.moveTo(-124,28);g.lineTo(-124,-72);g.lineTo(-97,-99);g.lineTo(124,-99);g.lineTo(124,28);g.closePath();g.fill()
 g.fillStyle=accent;g.beginPath();g.moveTo(-124,-74);g.lineTo(-97,-101);g.lineTo(-58,-101);g.lineTo(-62,-96);g.lineTo(-95,-96);g.lineTo(-124,-67);g.fill()
 for(let n=0;n<21;n++)box(-94+n*9.68,-87,8,7,n/21<c.rpm?(n<13?mint:n<17?'#ffbf3f':pink):'#36404f')
 g.fillStyle='#283544';g.fillRect(22,-67,1,69)
 large(Math.round(c.v*3.6),-3,-22,54,'right')
 text('KM/H',9,-4,12,'#bed2dc','right')
 text(Math.round(c.rpm*18000)+' RPM',-112,-4,11,'#bed2dc')
 g.font='italic 900 51px Arial';g.fillStyle=accent;g.textAlign='center';g.fillText(label31(c),70,-22)
 text(c.drs?'DRS  ●':c.gear<0?'WSTECZNY':c.gear===0?'LUZ':set('auto')?'AUTO':'MANUAL',71,-4,11,c.drs?mint:ice,'center')
 for(let j=0;j<2;j++){
  const val=clamp((j?c.throttle:c.pedal)||0,0,1)
  box(-108+j*111,9,104,4,'#344354');if(val)box(-108+j*111,9,104*val,4,j?mint:pink)
 }
 g.fillStyle='#23343e';g.fillRect(-124,22,248,6)
 g.fillStyle=c.boost?'#ffc341':'#6aaaff';g.fillRect(-124,22,248*clamp(c.energy/6.7,0,1),6)
 g.restore()
 if(c.fuel<3||c.life<28)text(c.fuel.toFixed(1)+' kg   •   OPONY '+Math.round(c.life)+'%',phone?w/2:w-151,h-193,15,pink,'center')
}
