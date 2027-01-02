const keys=new Set(),down=k=>keys.has(k),gears=road24.slice(),set=id=>+$(id).value
let demo=false,car,traffic=[],started=false,paused=true,view=1,display=true,notice='',hold=0,lapBest=0,bests=[0,0,0],session=0,lastLap=0,rows=[],drivers=[],historyKey
const colors=[0x087dc1,0xeca712,0x138f7d,0x831adc,0xf4f5f7,0xf66329,0x509ab0,0x2d357c,0x8e111a,0xd95693,0x3965ed,0x98ca0e]
function say(msg,d=1.6){if(/Zatrzymaj bolid|CZAS SKREŚLONY|OKRĄŻENIE NIEWAŻNE/.test(msg)){notice=msg;hold=d}}
const zones=[floor(L*.326),floor(L*.662),L]
function clock(t){if(!t)return '—';let n=floor(t*1000);return floor(n/60000)+':'+String(floor(n/1000)%60).padStart(2,'0')+'.'+String(n%1000).padStart(3,'0')}
let benchmark=[],trace=[],hintBrake=false
function loadRecords(){
 historyKey='RS30-'+circuit21+'-'+[...tune.filter((_,i)=>i!==6&&i!==7),...gearVals,setup9(),$('compound').selectedIndex,set('tc'),set('abs'),set('auto'),$('field').selectedIndex].join('-')
 let old;try{old=JSON.parse(localStorage[historyKey])}catch{}
 benchmark=old?.trace||[];lapBest=old?.lap||0;bests=old?.sectors||[0,0,0]
 $('record').textContent='Rekord ustawień　'+clock(lapBest)
}
const pace=route.map((_,i)=>min(89,sqrt(14/max(.0001,abs(ctab[i])-.0038))))
for(let j=N*2-1;j>=0;j--){const i=j%N;pace[i]=min(pace[i],sqrt(2*21*L/N+pace[(i+1)%N]**2))}
const safe=d=>pace[floor(wrap(d)*N/L)]
// The white stripe extends 45 mm short of the road edge. Test in local
// road coordinates, including yaw, curvature and contact patch width.
function roadContact(c){
 const sn=sin(c.err),cs=cos(c.err),k=bend(c.d)
 const side=c.x>=0?1:-1
 if(abs(c.x)<half(c.d,side)-2.65)return 4
 let inside=0
 for(let j=0;j<4;j++){
  const front=j<2,dx=(j%2?1:-1)*(front?.846:.828),dz=front?1.69:-1.73
  const forward=cs*dz-sn*dx,across=c.x+sn*dz+cs*dx
  const s=c.d+forward/clamp(1-across*k,.55,1.7)
  const offset=across-.5*k*forward*(s-c.d)
  const sign=offset>=0?1:-1
  const u=wrap(s),i=floor(u/2)*2,end=min(i+2,L)
  const edge=mix(half(i,sign),half(end,sign),(u-i)/(end-i))-.045
  const steerAngle=front?(c.steerRad||0):0
  const contactAngle=c.err+steerAngle-k*(s-c.d)
  const patch=abs(cos(contactAngle))*(front?.1675:.21)+abs(sin(contactAngle))*.085
  if(abs(offset)-patch<=edge+.00001)inside++
 }
 return inside
}
function excludeLap(c,why){
 if(c.valid){trace=[];c.valid=false;c.reason=why;say('CZAS SKREŚLONY   •   '+why,2.4)}
}
function damageHit(c,side,speed,angle){
 const normal=speed*min(1,abs(sin(angle))+.04)
 const hit=clamp((normal-1.45)/20,0,1.35)
 if(hit<=0)return
 const nose=clamp(.53+side*sin(c.err)*1.12,.03,1)
 const j=(nose>.49?0:2)+(side>0?1:0)
 c.frontDamage=min(1,c.frontDamage+hit*nose*1.48)
 c.rearDamage=min(1,c.rearDamage+hit*(1-nose)*1.42)
 c.arms[j]=min(1,c.arms[j]+hit*(1.12-.33*nose))
 if(c.arms[j]>.57||hit>.77)c.flat[j]=true
 c.motorDamage=min(1,c.motorDamage+max(0,hit-.46)*(.31+.66*(1-nose)))
 c.hitSide=side;c.jolt=hit;c.hitSerial++
 if(normal>35&&!demo){c.out31=true;c.valid=false;c.v=0;c.gear=0;say('Koniec jazdy • R – restart',6)}
}
function restore(c){
 c.out31=false;c.wait31=0;c.back31=false;c.flat.fill(false);c.arms.fill(0);c.motorDamage=c.frontDamage=c.rearDamage=0
 c.wear.fill(100);c.life=100;c.heat.fill(79);c.gear=1;c.shift=0
 c.pedal=c.load=c.drive=c.spinAmt=c.skidF=c.skidR=c.jolt=c.err=c.x=0
 c.sideG=0;c.spin=c.lock=false;c.collision=.6;c.service=0;c.rpm=.18
 say('Serwis zakończony   •   ruszaj')
}

function reset(){
 trace=[];session=lastLap=0;rows=[];loadRecords();gears.splice(0,9,...box24(demo?ratios:gearVals))
 car={fuel:set("fuel9"),drs:false,reason:"",contact:4,jolt:0,hitSide:0,hitSerial:0,service:0,arms:[0,0,0,0],flat:[false,false,false,false],frontDamage:0,rearDamage:0,motorDamage:0,drive:0,driveCut:0,spinAmt:0,skidF:0,skidR:0,yawRate:0,discTemp:145,visualSteer:0,wear:[100,100,100,100],loads:[1,1,1,1],over:0,frontPhase:0,rearPhase:0,life:100,heat:[77,77,75,75],compound:demo?1:$('compound').selectedIndex,d:-35,x:0,v:0,err:0,slip:0,steer:0,gear:1,rpm:0,energy:6.7,boost:false,lap:0,time:0,splits:[],valid:true,shift:0,collision:0,last:0,slide:0}
 if($('field').selectedIndex===1)Object.assign(car,{d:-160,gear:6,v:65})
 if(!demo&&$('field').selectedIndex===2)Object.assign(car,{d:-24,x:19.4,pit:{start:-248,x:5,yaw:0,done:true},valid:false});for(let i=drivers.length;i<set('field');i++)drivers.push(typeof rival15==="function"?rival15(colors[i]):vehicle(mat(colors[i])))
 drivers.forEach((v,i)=>v.p.visible=i<set('field'))
 traffic=drivers.slice(0,set('field')).map((body,i)=>({body,d:100+i*L/set("field"),x:i%2?2.45:-2.45,v:35,pace:.8+.016*i,lane:i%2?2.45:-2.45,id:i}))
 if(!demo&&set('field')===7){
 Object.assign(car,{d:-35,x:2.55,lights:3.65,sprint:true})
 traffic.forEach((v,i)=>{const slot=i<3?i:i+1;v.d=-11-slot*8;v.total=v.d;v.v=0;v.lane=v.x=slot%2?2.55:-2.55;v.pace=.84-i*.018})
 }
 keys.clear();hold=0;started=true;say('SEKTOR 17   /   TRENING',2.6)
}
function label31(c){return c.gear<0?'R':c.gear||'N'}
function low31(c,dt,gas,brake,turn,off){
 const auto=!!set('auto')
 if(c.out31){c.v=0;c.rpm=0;c.load=c.drive=c.throttle=0;c.gear=0;c.boost=c.drs=false;ai(dt);return true}
 if(auto&&c.gear===0&&c.v<.1){c.gear=1;c.back31=false}
 if(auto&&c.gear===1&&c.v<.14&&brake>.25&&!down('Space')&&gas<.1){
  c.wait31=(c.wait31||0)+dt
  if(c.wait31>=.42){c.gear=-1;c.v=0;c.back31=true;c.wait31=0}
 }else c.wait31=0
 if(c.gear>0)return false
 const reverse=c.gear<0,back=reverse||c.back31
 const pedal=reverse&&auto?gas:brake
 const power=reverse&&auto?brake:gas
 const stop=down('Space')?1:pedal
 c.rawTurn=turn;c.pedal=stop;c.throttle=power;c.drive=c.load=stop>.05?0:power
 c.boost=c.drs=c.lock=c.spin=c.onKerb=c.tcActive=c.absActive=false
 c.pendingDown=c.over=c.slip=c.sideG=c.spinAmt=c.skidF=c.skidR=0
 c.steer=c.visualSteer=mix(c.visualSteer||0,turn,1-Math.exp(-dt*7))
 c.handLock=2.93;c.steeringAngle=c.steer*c.handLock;c.steerRad=c.steer*.43
 c.v=max(0,c.v+dt*((reverse?5.4*c.drive*(1-c.v/12)*(off?.55:1):0)-stop*12-(off?1.8:.62)))
 if(c.v<.08&&!c.drive)c.v=0
 c.rpm=mix(c.rpm,.18+(reverse?.64*c.v/12:.77*c.drive),1-Math.exp(-dt*9))
 const v=back?-c.v:c.v,ds=v*cos(c.err)*dt/clamp(1-c.x*bend(c.d),.57,1.7)
 if(v<0&&c.valid)excludeLap(c,'COFANIE')
 const prev=c.d
 c.frontPhase-=v*dt/.358;c.rearPhase-=v*dt/.358
 c.yawRate=v*Math.tan(c.steerRad)/3.3
 c.err+=c.yawRate*dt-ds*bend(c.d);c.x+=v*sin(c.err)*dt;c.d+=ds
 c.err=atan2(sin(c.err),cos(c.err))
 const side=Math.sign(c.x)||1,edge=profile(c.d,side)-1.16-1.74*abs(sin(c.err))
 if(abs(c.x)>edge){
  if(c.collision<=0)damageHit(c,side,c.v,c.err)
  c.x=side*(edge-.12);c.v=0;c.err=0;c.collision=.45;excludeLap(c,'KONTAKT')
 }
 c.contact=roadContact(c);if(!c.contact)excludeLap(c,'LIMIT TORU')
 crossing(prev,c.d,dt);ai(dt)
 if(auto&&c.v===0&&gas>.1&&!down('Space')){c.gear=1;c.back31=false;c.drive=0}
 return true
}
function shift(n,requested=true){if(car.pit||car.out31)return;
 if(requested&&!demo&&!set('auto')&&car.gear<=1&&car.gear+n<=1){
  const next=car.gear+n
  if(next< -1)return
  if(car.v>.14){say('Zatrzymaj bolid przed zmianą kierunku',1);return}
  car.v=0;car.gear=next;car.back31=next<0;car.shift=car.drive=car.pendingDown=0;return
 }
 if(car.gear<=0)return
 if(requested){
  car.pendingDown=0
  if(n<0&&!demo&&!set('auto')&&car.gear>1&&(car.shift>0||car.v*3.6>gears[car.gear-1]*1.085)){
   car.pendingDown=.16
   return
  }
 }
 let g=car.gear+n
 if(g>8||g<1||car.shift>0)return
 if(car.v*3.6>gears[g]*1.085){say('Za wysokie obroty',.7);return}
 car.blip=n<0;car.gear=g;car.shift=.079
}
function recover(){
 if(car.pit||car.service>0||car.out31)return;car.wait31=0;car.back31=false;excludeLap(car,"POWRÓT")
 Object.assign(car,{x:0,err:0,sideG:0,visualSteer:0,steerRad:0,steeringAngle:0,v:0,gear:1,yawRate:0,spinAmt:0,skidF:0,skidR:0,slip:0,over:0,steer:0,valid:false,collision:1});say('Powrót • kółko nieważne')
}
function crossing(a,b,dt){
 let c=car,gate=c.lap?(c.lap-1)*L+zones[c.splits.length]:0
 if(a>=gate||b<gate){if(c.lap)c.time+=dt;return}
 let tail=(b-gate)/(b-a)*dt
 if(c.lap){
  let lap=c.time+dt-tail,i=c.splits.length,t=lap-c.last
  c.splits.push(t);c.last=lap
  if(i<2){if(c.valid)say('S'+(i+1)+'   '+t.toFixed(3)+' s');c.time+=dt;return}
  lastLap=c.valid?lap:0;rows.unshift([lastLap,c.valid,c.reason]);rows.length=min(4,rows.length)
  if(c.valid&&!demo){
   saveLap10(c,lap);log9(lap,c.splits);window.dispatchEvent(new CustomEvent('s17lap',{detail:Math.floor(lap*1000)}))
   bests=bests.map((v,j)=>min(v||Infinity,c.splits[j]))
   let pb=!lapBest||lap<lapBest;lapBest=pb?lap:lapBest
   say((pb?'Rekord   ':'Okrążenie   ')+clock(lap),3)
   if(pb)benchmark=trace.slice()
   try{localStorage[historyKey]=JSON.stringify({lap:lapBest,sectors:bests,trace:benchmark})}catch{}
  }else say(c.valid?'Pokaz   '+clock(lap):'OKRĄŻENIE NIEWAŻNE   •   '+(c.reason||'ZMIANA USTAWIEŃ'),3)
 }
 c.samples10=[];trace=[0];c.lap++;c.valid=roadContact(c)>0;c.reason=c.valid?"":"LIMIT TORU";c.splits=[];c.time=tail;c.last=0;c.energy=6.7
}
function ai(dt){
 for(let a of traffic){
  let v=safe(a.d)*a.pace*(car.sprint&&set("weather9")?.81:1),target=a.lane
  for(let b of [car,...traffic]){
   if(b===a)continue
   let ds=gap(b.d,a.d)
   if(ds>0&&ds<36&&abs(a.x-b.x)<2.7){
    target=b.x>0?-3.2:3.2
    if(ds<18)v=min(v,max(0,b.v+(ds-9)*.8))
   }
  }
  a.x+=clamp(target-a.x,-3*dt,3*dt);a.v+=clamp(v-a.v,-34*dt,dt*11)
  if(car.sprint)a.total+=a.v*dt;a.d=wrap(a.d+a.v*dt)
  let dd=gap(a.d,car.d),dx=car.x-a.x
  if(!car.pit&&abs(dd)<4.8&&abs(dx)<1.93&&car.collision<=0){
   const closing=abs((car.gear<0?-car.v:car.v)-a.v)
   if(abs(dd)>3.8){
    if(dd>0)car.v=min(car.v,a.v*.88);else a.v=min(a.v,car.v*.8)
   }else{car.x=a.x+(dx<0?-2:2);car.slip=dx<0?-.08:.08}
   if(closing>5&&!demo&&!car.out31&&(abs(dd)<3.8||dd*((car.gear<0?-car.v:car.v)-a.v)>0))damageHit(car,dx>0?-1:1,closing*.56,dd>0?1.1:-1.1)
   car.collision=.55;car.valid=false;say('Kontakt z bolidem')
  }
 }
}
function pilot(c){
 const k=bend(c.d+c.v*.17),target=safe(c.d+8)*.928
 let a=k*c.v/max(.1,min(c.v*.082,(13.8+.00575*c.v*c.v)/max(c.v,5)*1.13))
 a-=c.err*3.1+c.x*.107
 for(let k of ['ArrowUp','ArrowDown','ArrowRight','ArrowLeft','ShiftLeft'])keys.delete(k)
 if(a-c.steer*.4>.02)keys.add('ArrowRight')
 if(a-c.steer*.4<-.02)keys.add('ArrowLeft')
 if(c.v<target)keys.add('ArrowUp')
 if(c.v>target+1)keys.add('ArrowDown')
 
 if(c.v>45&&c.v<74)keys.add('ShiftLeft')
}
function step(dt){
 if(car.lights>0){car.lights-=dt;return}
 if(car.sprint&&car.d>=L*3){endSprint10();return}
 if(!demo&&!car.out31&&car.gear>0&&pit7(car,dt))return;if(demo)pilot(car)
 const c=car,gas=down('ArrowUp')?(down('KeyZ')?.65:1):demo?0:controls.gas,brake=down('ArrowDown')||down('Space')?(down('KeyX')?.84:1):demo?0:controls.brake
 const keyTurn=+down('ArrowRight')-down('ArrowLeft'),turn=keyTurn||(demo?0:controls.steer),width=half(c.d,Math.sign(c.x)),off=abs(c.x)>width+.72
 c.drs=!demo&&(down('ControlLeft')||controls.drs)&&gas>.7&&!brake&&!off&&c.v>33&&straight9(c.d)&&!set('weather9')
 c.fuel=max(0,c.fuel-dt*(.004+.044*gas)*min(1.3,5350/L))
 const mass9=645/(645+c.fuel),wet9=demo?0:set('weather9')
 const z=demo?basic:tune
 const [fw,rw,sf,pressure,bal,lock,sens,fov,sr,af,ar,hf,hr,cf,cr,to,ti,coast]=z
 const tc=demo||set('tc'),absOn=demo||set('abs'),v=c.v,corner=bend(c.d),side=Math.sign(c.x)
 session+=dt;hold-=dt;c.jolt*=Math.exp(-dt*5.4)
 if(c.service>0)return
 c.shift-=dt;c.collision-=dt
 if(!demo&&low31(c,dt,gas,brake,turn,off))return
 if(c.pendingDown>0){
  c.pendingDown=max(0,c.pendingDown-dt)
  if(!brake||gas>.15||set('auto')||c.gear<=1)c.pendingDown=0
  else if(c.shift<=0&&v*3.6<=gears[c.gear-1]*1.085){c.pendingDown=0;shift(-1,false)}
 }
 if(demo||set('auto')){
  if(c.gear<8&&(demo||brake<=.2)&&v*3.6>gears[c.gear]*.974)shift(1,false)
  else if(c.gear>1&&v*3.6<gears[c.gear-1]*(brake>.2?(demo?.887:.978):.82))shift(-1,false)
 }
 c.rawTurn=turn;c.throttle=gas;c.requestBrake=brake
 const speedFactor=clamp((v-28)/50,0,1)
 const low20=clamp((v-28)/15,0,1)
 const response20=demo?0:1-low20*low20*(3-2*low20)
 const counter=c.steer*turn<0
 // Rate-controlled steering rack. Immediate reversal, shorter release for small taps.
 const slew=keyTurn?(counter?12+5*response20:(1+.31*response20)* (6.7-3.1*speedFactor)*(.56+.074*sens)):18
 const response=keyTurn&&!counter?1-.23*abs(c.steer)*speedFactor:1
 c.steer+=clamp(turn-c.steer,-dt*(turn?slew*response:12+4*response20),dt*(turn?slew*response:12+4*response20))
 c.visualSteer=mix(c.visualSteer||0,c.steer,1-Math.exp(-dt*36))
 c.pedal=(c.pedal||0)+clamp(brake-(c.pedal||0),-dt*7.9,dt*9.3)
 c.load=mix(c.load||0,gas*(1-brake),.113)
 c.drive=mix(c.drive||0,gas,1-Math.exp(-dt*(gas>(c.drive||0)?16:28)))
 const steer=c.steer,a=abs(steer),p=c.pedal
 c.onKerb=false;c.bump=0
 if(abs(c.x)>width-1.08&&abs(c.x)<width+2.9){
  for(const k of routeKerbs82[+(side>0)]){
   for(const axle of [1.69,-1.73]){
    const x=gap(c.d+axle,k.start)
    if(x<=0||x>=k.len)continue
    const w=half(c.d+axle,side),z=abs(c.x+axle*sin(c.err))-w
    const span=min(k.width,(profile(c.d+axle,side)-w)*.7)*curbFade82(x,k.len)
    for(const ty of [-.83,.83]){
     const u=z+ty
     if(u<-.16||u>span+.16||span<.03)continue
     c.onKerb=true
     c.bump=max(c.bump,clamp((u+.16)/.32,0,1)*clamp((span+.16-u)/.26,0,1)*(.18+.82*ridge82(x,k.period))*min(1,v/22)*min(1,k.h/.055))
    }
   }
  }
 }
 c.kerbRoll=mix(c.kerbRoll||0,side*c.bump*.032,.26)
 const bottom=c.bump*clamp((8-hf-hr)/5,0,1)
 const floorEff=1+.009*(10-hf-hr)+.006*(hr-hf-1)-.24*bottom
 const frontA=(1+.052*(fw-7))*(1-.88*c.frontDamage),rearA=(1+.052*(rw-7))*(1-.86*c.rearDamage)
 const crest=clamp((height(c.d+12)+height(c.d-12)-2*height(c.d))*v*v/144,-3.1,3.1);const downforce=.00575*v*v*floorEff*mass9*(c.drs?.89:1)*(1-.0016*abs(fw-rw)**2)+crest
 const limit=(demo?322:topLimit(z))/3.6
 const lat=clamp((c.sideG||0)/(13.8+downforce),-1,1)
 c.transfer=mix(c.transfer||0,.225*p-.125*c.load+.018*(1-gas),.086)
 const total=13.8+downforce
 let gf=0,gr=0
 for(let j=0;j<4;j++){
  const front=j<2,outside=j%2===0?1:-1
  const spring=front?sf:sr,bar=front?af:ar,cam=front?cf:cr,toe=front?to:ti
  const roll=lat*outside*(.29+.016*(bar-6)+.008*(spring-6))
  const load=(13.8*(1+c.transfer*(front?1:-1))+downforce*(front?frontA:rearA))*(1+roll)
  const surface=off?(street82?.73:dry82?.39:.52):c.onKerb&&outside===-side?1-c.bump*(.085+spring*.018):1
  const geo=1+(.008*abs(lat)-.004)*(cam-5)-.002*abs(cam-6)+.003*(toe-4)*abs(lat)-.007*max(0,bar-6)
  const compound=[1.055,1,.968][c.compound]
  const psi9=set(front?'psiF9':'psiR9')
  const optimum9=front?23:21
  const tyre=demo?1:compound*(1-wet9*.24)*(1-.003*(psi9-optimum9)**2)*(1-min(.19,abs(c.heat[j]-92)*.0025))*(.64+.36*min(1,c.wear[j]/55))
  const force=(c.flat[j]?.25:1)*(1-.67*c.arms[j])*load*(1-.12*(load/total-1))*tyre*surface*geo
  if(front)gf+=force*.5;else gr+=force*.5
  c.loads[j]=load/total
  const scrub=(front?c.skidF>.09:c.spin||c.skidR>.09)?1:0
  const target=58-16*wet9+1.6*(optimum9-psi9)+v*.328+14*p+10*c.load*(!front)+abs(lat)*16*(1+roll)+scrub*71+.72*(cam+toe-8)
  c.heat[j]+=dt*.17*(target-c.heat[j])
  c.wear[j]=max(0,c.wear[j]-dt*v/L*[10.9,7.9,5.9][c.compound]*(1+.73*a+4*scrub+(off?5:0)+max(0,c.heat[j]-105)*.027+.026*(cam+toe-9))*(1+roll))
 }
 c.life=c.wear.reduce((a,b)=>a+b)/4
 const grip=(.52*gf+.48*gr)*(1-.166*p*p)
 c.boost=gas>.1&&!brake&&!off&&(down('ShiftLeft')||(!demo&&controls.boost))&&c.energy>0
 if(c.boost)c.energy=max(0,c.energy-dt)
 const cap=min(c.flat.some(Boolean)?23:180,min(limit+(c.drs?4:0)+(c.boost?9.5:0),gears[c.gear]/3.6))
 const engine=.18+.82*v/(gears[c.gear]/3.6)
 const torque=clamp((engine-.18)/.55,0,1)
 const pull=(.23+.77*torque*(2-torque))*(1-.05*clamp((engine-.92)/.08,0,1))
 const recovery=clamp(1-c.shift/.079,0,1)
 const drivePower=c.shift<=0?1:c.blip?0:recovery*recovery*.74
 c.rpm=clamp(engine+(.11*c.spinAmt)+.17*max(0,c.shift)/.079*(c.blip?1:-.42),.18,1)
 const demand=min(grip*1.08,abs(c.sideG||0)*.81+a*.19*min(.085*v*v,grip))
 const available=gr*(.79+.012*(lock-6))*sqrt(max(.17,1-(demand/gr)**2))
 let thrust=c.drive&&brake<.08?max(0,(17.69-.107*v+1.6*clamp((39-v)/14,0,1)+.93*clamp((v-75)/14,0,1))*pull*drivePower*([0,1.22,1.08,1.015,.975,.955,.94,.935,.93][c.gear]))*c.drive*(road24[c.gear]/gears[c.gear])*(c.boost?1.23:1):0

 // The original torque curve rolls gradually into the power-limited region above 190 km/h.
 const blendPower=clamp((v-52)/22,0,1)
 const availablePower=(585+(c.boost?122:0))*(.64+.36*torque)*(1-.05*clamp((engine-.91)/.09,0,1))
 const highPull=availablePower/max(v,7)*drivePower*c.drive*clamp((gears[c.gear]/3.6-v)/1.35,0,1)
 thrust=mix(thrust,min(thrust,highPull),blendPower*blendPower*(3-2*blendPower))
 // Combined grip: torque competes with cornering, with relaxation after breakaway.
 const ratio=thrust/max(.1,available)
 const risk=clamp((ratio-1)*1.34,0,1)
 // A sustained low-speed burnout can develop into rotation. No binary yaw override.
 const burnout=!tc&&c.gear===1&&gas>.88&&a>.84&&v<11&&c.collision<=0&&!off
 c.breakTime=burnout?min(.95,(c.breakTime||0)+dt):max(0,(c.breakTime||0)-dt*4)
 const oversteer=clamp((c.breakTime-.38)/.48,0,1)*clamp(c.spinAmt*2.7,0,1)*clamp((14-v)/5,0,1)
 c.spinAmt=mix(c.spinAmt,tc?0:risk,1-Math.exp(-dt*(risk>c.spinAmt?10:5.7)))
 const tcLimit=available*(.92-.069*a)
 const requiredCut=max(0,1-tcLimit/max(.01,thrust))
 c.driveCut=tc?max(requiredCut,c.driveCut*Math.exp(-dt*15)):0
 c.spin=c.spinAmt>.085
 c.tcActive=c.driveCut>.012
 thrust=tc?thrust*(1-c.driveCut):min(thrust,available*(1-.32*c.spinAmt))
 const bias=(47+bal)/100
 const stopping=mass9*(15.9+.0058*v*v)*p*(61+4*pressure)/93
 const axleBudget=(g,share)=>g*share*sqrt(max(.23,1-(.89*demand/g)**2))
 const bf=axleBudget(gf,.562),br=axleBudget(gr,.49)
 function retard(want,cap,key){
  const excess=want/max(.01,cap)-1
  const target=absOn||v<4?0:clamp(excess*3.1,0,1)
  c[key]=mix(c[key],target,1-Math.exp(-dt*(target>c[key]?17:12)))
  if(absOn)return min(want,cap*(.925-.05*a))
  return min(want,cap*(1-.38*c[key]))
 }
 const baseScale=1+.24*clamp((34-v)/12,0,1)-.15*clamp((v-24)/20,0,1)-.28*clamp((v-53)/21,0,1)
 // Progressive high-speed braking. Keep the existing low-speed response.
 const fastBrake=clamp((v-30)/31,0,1)
 const brakeScale=baseScale+(demo?0:(1.025-baseScale)*fastBrake*fastBrake*(3-2*fastBrake))
 const stopF=brakeScale*retard(stopping*bias,bf,'skidF'),stopR=brakeScale*retard(stopping*(1-bias),br,'skidR'),braking=stopF+stopR
 c.lock=max(c.skidF,c.skidR)>.09
 c.absActive=absOn&&braking+.05<stopping*brakeScale
 c.discTemp+=dt*(braking/max(1,total)*v*3.65-(c.discTemp-40)*(.046+.00145*v))
 thrust*=1-.76*oversteer
 thrust*=mass9*(c.fuel>0?1:.48);thrust*=1-.76*c.motorDamage
 const punctures=c.flat.filter(Boolean).length
 const drag=.35+.19*v*oversteer+punctures*(1.8+.08*v)+(.00041*c.frontDamage+.0003*c.rearDamage+.00028*max(...c.arms))*v*v+(c.drs?.74:1)*(.000735+(fw+rw-14)*.000023+(to+ti-9)*.00001)*v*v+9.81*(height(c.d+3)-height(c.d-3))/6*min(1,v/3)+(off?(street82?1+v*.15:dry82?5+v*.59:3+v*.42):0)
 // Reduce only positive acceleration near the aerodynamic ceiling.
 // Mechanical gear limits, slope, coasting and braking remain independent.
 if(!demo&&!off&&gas>.1&&brake===0&&v>76&&thrust>0){
  const high30=clamp((v-76)/12,0,1),h30=high30*high30*(3-2*high30)
  const reserve30=clamp((limit+(c.drs?4:0)+(c.boost?9.5:0)-v)/8.5,0,1)
  const resistance30=max(0,drag-9.81*(height(c.d+3)-height(c.d-3))/6)
  thrust-=max(0,thrust-resistance30)*h30*(1-reserve30)*.95
 }
 if(v<cap)c.v=min(cap,v+thrust*dt)
 c.v=max(0,c.v-dt*(braking+drag+(.42+1.7*c.rpm)*(1-gas)*(1-p)*min(1,v/6)+(c.v>cap?2.5:0)))
 
 // Single-track dynamics. Axle forces generate lateral acceleration and yaw moment.
 const u=max(v,8),wheelbase=3.42,lf=1.77,lr=wheelbase-lf
 // Smooth transition to the dynamic tyre model from 47 to 90 km/h.
 const blend18=clamp((v-13)/(demo?12:29),0,1)
 const forward=blend18*blend18*(3-2*blend18)
 const kFront=14.85*(1+.022*(sf-6)+.026*(to-5)),kRear=14.1*(1+.029*(ti-5)-.017*(ar-6)+.021*(coast-6)*(1-gas))
 // Steering ratio opens up in slow hairpins. Retain the fine centre at high speed.
 const tight=1/(1+(u/32)**3)
 const rack=min(.463,3.42*total*(1.31+.22*tight)/(u*u)+.061+.014*speedFactor)
 c.handLock=(72+107/(1+(v/38)**2.6))*PI/180
 
 const steerRad=steer*rack*(.67+.33*a)
 const fyF=gf*(1+.085*tight)*sqrt(max(.105,1-(stopF/max(1,.59*gf))**2))*(1-.74*c.skidF)
 const fyR=gr*(1+.045*tight)*sqrt(max(.17,1-((stopR+thrust*.64)/max(1,.705*gr))**2))*(1-.58*c.skidR)*(1-.42*c.spinAmt)
 const alphaF=steerRad-Math.atan(c.slip+lf*c.yawRate/u)
 const alphaR=-Math.atan(c.slip-lr*c.yawRate/u)
 const tire=(angle,k,peak)=>peak*Math.tanh(angle*k)*(1-(.18-.16*response20)*clamp((abs(angle)-.12)/.28,0,1))
 const f=tire(alphaF,kFront,fyF)*lr/wheelbase,r=tire(alphaR,kRear,fyR)*lf/wheelbase
 const lift=clamp(((c.previousGas??c.drive)-c.drive)*9,0,1)
 c.previousGas=c.drive
 c.lift=mix(c.lift||0,lift,.09)
 const pullSide=c.arms[1]-c.arms[0]+.5*(c.arms[3]-c.arms[2])+.6*(+c.flat[1]-c.flat[0]+c.flat[3]-c.flat[2])
 const inertia=1.52-.018*(sf+sr-12)
 const torqueZ=(lf*f-lr*r)/inertia
 const stab=1.35+.82*speedFactor+.21*(ti-5)+.2*(coast-5)*(1-gas)
 const unwind=turn?0:6.7*(1-c.spinAmt)
 const rot=(.59*c.lift+.28*p+(.69+.048*max(0,sr-6))*c.spinAmt+.33*c.skidR)*steer
 const maxRate=min(2.7,total/u*(1.31+.85*c.spinAmt+.54*c.skidR))
 const rate=clamp(c.yawRate+dt*(torqueZ+rot+.55*pullSide-c.yawRate*(max(.35,stab+unwind)+abs(c.slip)*12)),-maxRate,maxRate)
 const kinematic=v*Math.tan(steerRad)/wheelbase
 // Low speed: bound the geometric curvature by available axle forces.
 // Steering past the peak cannot suddenly widen an otherwise steady turn.
 const available18=max(.1,min(fyF,fyR*1.08))
 const limit18=available18*(1+.21*clamp((16-v)/4,0,1)+(.06+.13*Math.exp(-(((v-20)/3.4)**2)))*response20*clamp((v-10)/6,0,1))/max(1,v)
 const norm18=kinematic/limit18
 const desired18=kinematic/Math.pow(1+norm18**8,1/8)
 const yaw18=mix(c.yawRate,desired18+min(1,v/5)*(rot*.076+.039*pullSide),1-Math.exp(-dt*(17+6*response20+22*clamp((16-v)/4,0,1))))
 c.yawRate=mix(yaw18,rate,forward)+oversteer*steer*min(1.38,v*.27)
 const betaLimit=.15+.21*c.spinAmt+.19*c.skidR
 const beta=c.slip+dt*((f+r)/u-c.yawRate-c.slip*(.86+1.62*speedFactor+4*abs(c.slip)))
 c.slip=mix(mix(c.slip,Math.atan(lr*yaw18/u),1-Math.exp(-dt*(17+6*response20+22*clamp((16-v)/4,0,1)))),clamp(beta,-betaLimit,betaLimit),forward)-oversteer*steer*.46
 c.sideG=f+r;c.over=0;c.steerRad=steerRad;c.steeringAngle=c.visualSteer*c.handLock
 c.roll=mix(c.roll||0,c.kerbRoll+lat*.029*(1.42-.037*(af+ar)),.114)
 c.pitch=mix(c.pitch||0,(c.load*.011-p*.02*min(1,c.v/3))*(1.47-.04*(sf+sr)),.13)
 const roll=c.v*dt/.358
 c.frontPhase=(c.frontPhase-(roll*(1-c.skidF)))%TAU
 c.rearPhase=(c.rearPhase-roll*((1-c.skidR)*(1+.44*c.spinAmt)))%TAU
 let ds=c.v*cos(c.err+c.slip)*dt/clamp(1-c.x*corner,.57,1.7)
 let prev=c.d
 c.d+=ds;c.x+=c.v*sin(c.err+c.slip)*dt
 c.err+=(c.yawRate+c.over)*dt-ds*corner
 c.err=atan2(sin(c.err),cos(c.err))
 c.contact=roadContact(c);if(!c.contact)excludeLap(c,"LIMIT TORU")
 let boundary=profile(c.d,Math.sign(c.x))-1.16-1.74*abs(sin(c.err))
 if(abs(c.x)>boundary){excludeLap(c,"KONTAKT");
  let side=Math.sign(c.x);c.x=side*(boundary-.16)
  if(c.collision<=0){
    damageHit(c,side,c.v,c.err+c.slip);c.v*=clamp(.86-.74*abs(sin(c.err+c.slip)),.09,.86)
    c.err=-side*(.04+min(.21,abs(c.err)*.33));c.sideG=c.slip=c.yawRate=c.over=0;c.collision=.52
    
   }
 }
 if(c.lap&&!demo&&c.valid&&c.d>prev){
 const u=c.d-(c.lap-1)*L
 while(trace.length*5<=u&&trace.length*5<L){if(c.samples10)c.samples10[trace.length]=[Math.round(c.v*3.6),Math.round(c.throttle*100),Math.round(c.pedal*100),c.gear];trace.push(Math.round(1000*(c.time+dt*(1-(u-trace.length*5)/(c.d-prev)))))}
 }
 crossing(prev,c.d,dt);ai(dt);if(!c.out31&&c.v<.14){c.gear=1;c.shift=0;c.rpm=.18;c.blip=false}
}
