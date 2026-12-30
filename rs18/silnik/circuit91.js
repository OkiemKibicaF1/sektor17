// Trackside infrastructure, with braking-zone runoff distinct from the white limit.
{
 const colours=['#10c6ab','#f9b914','#9165ff','#00b9e8','#ef4534','#ec4795','#ffc746','#449968','#1797cc','#ffc54a'],accent=colours[raceID]
 const bright=mat(accent),pale=mat(0xecefe6),ink=mat(0x192132)
 const sponsors=[stone,stone,stone]
 const zonePaint=mat(0xffffff,{map:tex(canvas(512,512,(g,w,h)=>{
 g.fillStyle='#283948';g.fillRect(0,0,w,h)
 for(let y=-512;y<=1024;y+=128){
 g.fillStyle=accent;g.beginPath();g.moveTo(0,y);g.lineTo(512,y+275);g.lineTo(512,y+355);g.lineTo(0,y+80);g.fill()
 g.fillStyle='#e3eef1';g.beginPath();g.moveTo(0,y+90);g.lineTo(512,y+365);g.lineTo(512,y+376);g.lineTo(0,y+101);g.fill()
 }
 })),roughness:.72})
 const seams=flat(0x111417,{transparent:true,opacity:.32,depthWrite:false})
 for(const [j,t] of turns.entries()){
 const side=-Math.sign(bend(t))||1
 const edge=d=>side*(half(d,side)+2.25)
 if(!street82&&[1,5,6].includes(raceID)){
  const outer=d=>edge(d)+side*max(0,profile(d,side)-half(d,side)-2.9)*.86*max(0,sin(PI*(d-t+71)/136))**.64
  ribbon(t-71,136,edge,outer,-.004,zonePaint,19,1).receiveShadow=true
  ribbon(t-71,136,d=>outer(d)-side*.14,outer,.001,pale,14,1)
 }
 const braking=abs(bend(t))>.012
 if(braking)for(let k of [-1,1]){
 const mark=d=>racingLine(d)+k*.86+sin(d*.13)*.045
 ribbon(t-104,62,d=>mark(d)-.105,d=>mark(d)+.105,.016,seams,24,1)
 }
 for(let s=t-69;s<t+56;s+=6){
 const x=side*(profile(s,side)-.48)
 if(abs(pitD(s))<426||abs(bend(s))>.016)continue
 if(profile(s,side)-half(s,side)<6)block(s,x,1.18,.24,1.52,6.12,ink)

 }
 const pos=t-35,x=side*(profile(pos,side)+1.2)
 block(pos,x,2.1,.16,4.2,.16,steel)
 block(pos,x,3.8,2.6,1.76,.25,ink)
 billboard(pos-.145,x,3.8,2.46,1.44,sign16('T '+String(j+1).padStart(2,'0'),'#10192b',accent))
 }
 for(let side of [-1,1])for(let s=440;s<L-450;s+=8){
 if(abs(bend(s))>.005||abs(bend(s+8))>.005)continue
 const x=side*(max(profile(s,side),profile(s+8,side),profile(s+4,side))+1.1)
 block(s+4,x,2.32,.028,3.08,8.05,meshFence)
 block(s,x,2.33,.115,3.38,.115,steel)
 block(s+4,x,3.97,.1,.08,8.08,steel)
 if((s-440)%56===0)block(s,x,2.04,.16,.78,.16,bright)
 }
 for(let j=0;j<turns.length;j+=4){
 const s=turns[j]-134,side=bend(turns[j])>0?-1:1
 if(s<440||s>L-442)continue
 const off=side*(profile(s,side)+19),pt=at(s,off)
 if(route.some(([x,z],i)=>i%8===0&&hypot(pt.x-x,pt.z-z)<30))continue
 const p=group();p.position.copy(pt);p.rotation.y=path(s).ang+side*PI/2
 box(p,stone,0,.7,0,43,5,12)
 const stands=mesh(p,unit,crowd,0,6.6,0);stands.scale.set(42,15,1);stands.rotation.x=-.96
 box(p,ink,0,12,-2,44,.68,18);box(p,bright,0,11.87,7,44,.73,.22)
 for(let k=-20;k<=20;k+=5){
 box(p,white,k,6,-6.5,.34,15,.34);tube(p,steel,[k,13.4,-6.5],[k,11.98,7],.08)
 }
 for(let k=-14;k<=14;k+=14)mesh(p,unit,sponsors[j%3],k,2.1,6.2).scale.set(14,1.7,1)
 }
 bake()
}
