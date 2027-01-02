const actions7={ControlLeft:'DRS • przytrzymaj',ArrowUp:'Gaz',ArrowDown:'Hamulec',ArrowLeft:'W lewo',ArrowRight:'W prawo',KeyA:'Wyższy bieg',KeyS:'Niższy bieg',ShiftLeft:'KERS',KeyQ:'Zgłoś / odwołaj boks',KeyD:'Stan bolidu',KeyZ:'Delikatny gaz',KeyX:'Lżejszy hamulec',KeyV:'Spójrz w tył',KeyC:'Kamera',KeyF:'Widoki TV',KeyP:'Pauza',KeyR:'Restart',KeyG:'Powrót na tor',KeyH:'HUD',KeyB:'ABS',KeyT:'Kontrola trakcji',KeyM:'Automat',KeyI:'FPS',KeyU:'Wyciszenie',KeyN:'Nagrywanie',Space:'Drugi hamulec'}
let custom7=readLocal('rs7keys',{}),capture7=''
const physical7=k=>custom7[k]||k,logical7=k=>Object.keys(actions7).find(a=>physical7(a)===k)||(['Escape','Enter'].includes(k)?k:'')
const names7=['Miękkie','Pośrednie','Twarde'],keyName7=a=>physical7(a).replace(/^Key|^Digit/,'').replace('ArrowUp','↑').replace('ArrowDown','↓').replace('ArrowLeft','←').replace('ArrowRight','→').replace('ShiftLeft','Shift').replace('Space','Spacja')
const bindDialog=document.createElement('dialog')
bindDialog.id='keys7';document.body.appendChild(bindDialog)
bindDialog.innerHTML='<header>KLAWIATURA<button id="close7">Gotowe</button></header><p>Wybierz funkcję i naciśnij klawisz. Zajęte klawisze zamienią się miejscami. Esc anuluje.</p><div></div><button id="defaults7">Przywróć domyślne</button>'
function label7(){
 $('auto').options[0].text='Ręczna · '+keyName7('KeyA')+' / '+keyName7('KeyS')
 const grid=bindDialog.querySelector('div');grid.replaceChildren()
 for(const a in actions7){
 const b=document.createElement('button');b.innerHTML=actions7[a]+'　<b></b>';b.lastChild.textContent=capture7===a?'…':keyName7(a)
 b.onclick=()=>{capture7=a;label7()};grid.append(b)
 }
 $('keys').textContent=Object.entries(actions7).filter(([k])=>k!=='ControlLeft').map(([k,v])=>keyName7(k)+' · '+v).join('　 /　 ')
 $('pitHelp7').textContent=keyName7('KeyQ')+' • zgłoś boks wcześniej. Automat przejmie jazdę przy wjeździe. '+keyName7('KeyD')+' • stan bolidu. Esc • pauza.'
}
$('bind7').onclick=()=>bindDialog.showModal()
$('close7').onclick=()=>bindDialog.close()
bindDialog.onclose=()=>{capture7='';label7()}
$('defaults7').onclick=()=>{custom7={};capture7='';storeLocal('rs7keys',custom7);label7()}
addEventListener('keydown',e=>{
 if(!bindDialog.open)return
 e.stopImmediatePropagation()
 if(!capture7)return
 e.preventDefault()
 const k=e.code
 if(k==='Escape')capture7=''
 else if(!e.repeat&&/^(Key[A-Z]|Digit[0-9]|Space|ControlLeft|ShiftLeft|ShiftRight|Arrow(Up|Down|Left|Right)|Numpad[0-9]|Comma|Period|Slash|Minus|Equal)$/.test(k)){
 const prev=logical7(k)
 if(prev)custom7[prev]=physical7(capture7)
 custom7[capture7]=k;capture7='';storeLocal('rs7keys',custom7)
 }
 label7()
},true)
label7()
$('rubber7').selectedIndex=readLocal('rubber7',1)
$('rubber7').onchange=()=>storeLocal('rubber7',$('rubber7').selectedIndex)
function requestPit7(){
 if(demo||car.pit)return
 car.plan=!car.plan
 say(car.plan?'BOKS • '+names7[$('rubber7').selectedIndex]+' • wjazd po prawej':'Odwołano postój',3)
}
function pit7(c,dt){
 let s=gap(c.d,0)
 if(!c.pit){
 const entry=s>=-410&&s<-240
 // Request from the racing line, or deliberately drive across the pit mouth.
 const manual=s>=-310&&s<-240&&c.x>=half(c.d,1)+.35
 if(!entry||(!c.plan&&!manual)||c.v<.5||Math.abs(c.err)>1.35)return false
 c.pit={start:s,x:c.x,yaw:c.err,target:$('rubber7').selectedIndex}
 c.valid=false;c.reason='ALEJA';trace=[];keys.clear();hold=0
 }
 const p=c.pit
 session+=dt;hold-=dt;c.drs=false;if(c.service<=0)ai(dt);c.boost=c.lock=c.spin=c.onKerb=c.tcActive=c.absActive=false
 c.bump=c.spinAmt=c.skidF=c.skidR=c.slip=c.sideG=c.pitch=c.roll=c.yawRate=c.shift=0
 c.valid=false;c.reason='ALEJA';c.plan=false;c.jolt=0;c.requestBrake=0;c.throttle=0;c.kerbRoll=0
 if(c.service>0){
 c.service-=dt;ai(dt)
 if(c.service<=0){
 const x=c.x;restore(c);c.fuel=set("fuel9");c.x=x;c.compound=p.target;$('compound').selectedIndex=p.target;loadRecords();p.done=true;hold=0
 }
 return true
 }
 const stop=-24,v=c.v,limit=p.done?22.22:min(22.22,sqrt(max(0,(stop-s)*15)))
 c.v+=clamp(limit-v,-dt*32,dt*5.2)
 c.pedal=+(c.v<v);c.drive=c.load=+(c.v>v);c.gear=c.v>16?2:1;c.rpm=.18+.69*c.v/(gears[c.gear]/3.6)
 const ease=t=>.5-.5*cos(PI*clamp(t,0,1))
 const line=u=>mix(p.x,15.95,ease((u-p.start)/max(10,-177-p.start)))+3.45*ease((u+62)/34)*(1-ease((u+21)/38))-15.95*ease((u-177)/103)
 // Stop precisely at the garage. Rejoin gradually and allow the next crossing to start a new measured lap.
 const ds=p.done?c.v*dt:min(c.v*dt,max(0,stop-s));c.d+=ds;s+=ds
 c.x=line(s);c.err=mix(p.yaw,Math.atan(line(s+.5)-line(s-.5)),ease((s-p.start)/12))
 c.visualSteer=clamp((line(s+4)-2*c.x+line(s-4))*1.6,-1,1);c.steeringAngle=c.visualSteer*1.6
 c.steerRad=c.visualSteer*.19;c.frontPhase-=ds/.358;c.rearPhase-=ds/.358
 if(!p.done&&s>=stop-.03){
 c.d+=stop-s;c.x=19.4;c.err=0
 c.service=p.duration=2.65+Math.ceil((c.frontDamage+c.rearDamage)*3+c.motorDamage*6+5*max(...c.arms));c.v=0;c.gear=1;c.rpm=.18;c.pedal=0;c.drive=c.load=c.throttle=0
 if(set('service9')&&typeof pause==='function'){pause();$('go').textContent='Zakończ serwis i wyjedź';dialog(false)}
 }
 if(s>=280){
 c.pit=null;c.steerRad=c.err=c.visualSteer=c.steeringAngle=c.pedal=0;c.x=0;c.lap=floor(c.d/L)+1;c.last=c.time=0;c.samples10=[];c.drive=c.load=c.throttle=c.steer=0;c.splits=[];c.energy=6.7;c.reason='WYJAZD';keys.clear()
 }
 return true
}
function info7(c,box,text,w,h){
 const mode=c.pit?(c.service>0?'SERWIS  /  '+names7[c.pit.target]:c.pit.done?'WYJAZD   •   AUTOMAT':'ALEJA SERWISOWA'):c.plan?'BOX • ZGŁOSZONO':''
 if(mode){box(w/2-167,20,334,40,'#052d34ee');text(mode,w/2,46,16,'#77ffdf','center')}
 if(!c.service){box(w-256,340,228,28);text(names7[c.compound].toUpperCase()+'   '+Math.round(c.life)+'%',w-242,359,14,['#ff7373','#ffda4b','#fff'][c.compound])}
 if(down('KeyD')){
 box(w/2-159,100,318,160);text('STAN OPON     /     '+names7[c.compound],w/2,133,16,'#79fee0','center')
 c.wear.forEach((v,j)=>text(['LP','PP','LT','PT'][j]+'   '+Math.round(v)+'%  '+Math.round(c.heat[j])+'°',w/2-138+j%2*149,173+floor(j/2)*39,16,v<25?'#ff5362':'#fff'))
 }
}
