// Two banks, one 720-degree cycle. Eight uneven exhaust pulses drive the harmonic spectrum.
let inlet81,flutter81,throat81,ac,master,muted=false,voices=[],pipes=[],prevGear=1,oldImpact=0,air,boxTone,roar,hiss,grind,kerbs,blast,lastGas=0,exhaust,boostMotor
function engineStart(){
 if(!window.AudioContext)return
 if(ac){ac.resume();return}
 ac=new AudioContext({latencyHint:'interactive'})
 const node=(n,dest)=>{n.connect(dest);return n}
 const gain=(d,v=0)=>{let g=node(ac.createGain(),d);g.gain.value=v;return g}
 const filter=(type,hz,q,d)=>{let f=node(ac.createBiquadFilter(),d);f.type=type;f.frequency.value=hz;f.Q.value=q;return f}
 let comp=node(ac.createDynamicsCompressor(),ac.destination)
 Object.assign(ac,{outputBus:comp})
 comp.threshold.value=-14;comp.knee.value=9;comp.ratio.value=5;comp.attack.value=.003;comp.release.value=.14
 master=gain(comp);let bus=filter('highpass',42,.66,master),mixBus=gain(bus,.92)
 let echo=node(ac.createDelay(),gain(bus,.068));echo.delayTime.value=.049;mixBus.connect(echo)
 let slap=node(ac.createDelay(),gain(bus,.062));slap.delayTime.value=.089;echo.connect(slap)
 function voice(re,im,dest){
  const g=gain(dest),o=node(ac.createOscillator(),g)
  o.setPeriodicWave(ac.createPeriodicWave(Float32Array.from(re),Float32Array.from(im)))
  o.frequency.value=32;o.start();return {o,g}
 }
 // Shared crank phase, independent manifold travel and induction noise.
 const turbulence=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate)
 let a=0
 const curve=turbulence.getChannelData(0)
 for(let i=0;i<curve.length;i++){a+=.014*(Math.random()*2-1-a);curve[i]=a*15}
 const flow=ac.createBufferSource();flow.buffer=turbulence;flow.loop=true;flow.start()
 flutter81=gain(bus,0);flutter81.disconnect();flow.connect(flutter81)
 for(let side of [-1,1]){
  const pan=node(ac.createStereoPanner(),mixBus);pan.pan.value=side*.39
  const chest=filter('peaking',490,1.35,pan);chest.gain.value=4
  const rasp=filter('peaking',side>0?2550:2840,1.7,chest);rasp.gain.value=3
  const horn=filter('peaking',1160,1.55,rasp);horn.gain.value=-3
  const delay=node(ac.createDelay(.05),horn);delay.delayTime.value=side>0?.0032:.00374
  let f=filter('lowpass',5200,.66,delay);pipes.push(f)
  let re=[0],im=[0]
  for(let n=1;n<=64;n++){
   let x=0,y=0
   for(let j=0;j<8;j++){
    const mag=(j%2===(side>0?1:0)?1:.14)*(1+.21*sin(j*8.15))
    const phase=n*(TAU*j/8+.031*sin(j*4.12)+side*.021)
    x+=mag*cos(phase);y+=mag*sin(phase)
   }
   const q=(1.61/(1+(n/19)**2)+.18*Math.exp(-(((n-28)/8)**2)))*(n===4?1.32:n===8?.83:1)
   re.push(q*x);im.push(q*y)
  }
  voices.push(voice(re,im,f))
 }
 const odd=(a,d)=>voice(a.map(()=>0),a,d)
 voices.push(odd([0,.31,.52,.16,.29,.12,.16,.11,.41,.13,.06,.02,.08,.08,.01,.03,.19],mixBus))
 for(const v of voices)flutter81.connect(v.o.detune)
 throat81=filter('bandpass',540,1.7,mixBus)
 inlet81=odd([0,.27,.54,.24,1,.1,.33,.15,.25,.07,.07,.09,.16],throat81)
 flutter81.connect(inlet81.o.detune)
 boxTone=odd([0,1,.27,.12,.04],bus);boostMotor=odd([0,1,.17,.08],bus)
 let buf=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),data=buf.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 function noise(hz,q,d=bus){
  const g=gain(d),f=filter('bandpass',hz,q,g),n=node(ac.createBufferSource(),f)
  n.buffer=buf;n.loop=true;n.start(0,Math.random()*2)
  return {g:g.gain,f:f.frequency}
 }
 air=noise(550,.61);hiss=noise(1350,3.8);kerbs=noise(125,1.1);blast=noise(148,.88);grind=noise(2280,1.24);roar=noise(670,1.9,mixBus);exhaust=noise(285,.53,mixBus)
 ac.resume()
}
function sound(){
 if(!ac)return
 let t=ac.currentTime,c=car,r=max(.19,c.rpm),load=c.shift>0?0:(c.load||0)*(1-.75*c.driveCut)
 const to=(p,v,tau=.018)=>p.setTargetAtTime(v,t,tau)
 to(master.gain,paused||muted?0:+$('vol').value/100)
 if(paused)return
 const hz=150*r*(1+.0017*sin(91*t)+.0023*sin(47*t)+.014*(1-r)*sin(21*t))
 to(flutter81.gain,3.8+load*2.7+11*(1-r)**3)
 to(throat81.frequency,290+350*r+202*load)
 to(inlet81.o.frequency,hz,.011)
 to(inlet81.g.gain,.07+.33*load,.014)
 const cut=r>.993&&load>.58?.72+.28*sin(106*t):1
 for(let [i,{o,g}] of voices.entries()){
  to(o.frequency,hz,.012)
  to(g.gain,(i===2?.19-.07*r:.12+.45*load+.052*r)*cut,.008)
  if(i<2)to(pipes[i].frequency,880+1700*r+load*4900)
 }
 to(boxTone.o.frequency,175+c.v*(16+5/Math.max(1,c.gear)));to(boxTone.g.gain,.012*min(1,c.v/23)*(1.4-load*.59))
 to(boostMotor.o.frequency,1000+c.v*20);to(boostMotor.g.gain,c.boost?.008:0)
 to(roar.f,340+8*hz);to(roar.g,(.066+.13*load)*r)
 to(air.g,.18*(c.v/92)**2+.008);to(hiss.g,c.lock?.32:c.spin?.24:.045*abs(c.steer)*min(1,c.v/25))
 to(grind.g,(c.onKerb?.17:abs(c.x)>roadW(c.d)?.38:0)*min(c.v/12,1))
 to(kerbs.f,70+c.v*.98);to(kerbs.g,c.onKerb?.41+c.bump*.34:.01)
 function burst(p,v,d){p.cancelScheduledValues(t);p.setValueAtTime(v,t);p.exponentialRampToValueAtTime(.0001,t+d)}
 if(c.gear!==prevGear||c.collision>oldImpact)burst(blast.g,c.collision>oldImpact?1.32:.42,.115)
 if(c.gear!==prevGear||lastGas>.6&&load<.42&&r>.59)burst(exhaust.g,c.gear<prevGear?.68:.34,c.gear<prevGear?.19:.097)
 prevGear=c.gear;oldImpact=c.collision;lastGas=load
}
