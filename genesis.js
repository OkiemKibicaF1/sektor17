const prefs9=['fuel9','psiF9','psiR9','weather9','service9']
function setup9(){return prefs9.slice(0,4).map(set).join('_')}
$('engineer9').innerHTML='<small>Inżynier　 /　 '+place+'</small><button id="pro9">Ustaw pod tor</button><section></section>'
for(const [id,title,options,def] of [
 ['fuel9','Paliwo • kg',[5,10,20,35,50,80],10],['psiF9','Przód • psi',[20,21,22,23,24,25,26],23],['psiR9','Tył • psi',[18,19,20,21,22,23,24],21],
 ['weather9','Nawierzchnia',['Sucha','Mokra'],0],['service9','Pit stop',['Automatyczny','Z ustawieniami'],0]]){
 let label=document.createElement('label'),sel=document.createElement('select')
 label.append(title,sel);sel.id=id
 options.forEach((v,i)=>sel.add(new Option(v,typeof v==='string'?i:v)))
 sel.value=readLocal(id,def)
 sel.onchange=()=>{storeLocal(id,sel.value);if(started&&id!=='service9'&&!car.service){pending=true;$('go').textContent='Nowa sesja'}loadRecords();if(paused)render()}
 ;(prefs9.indexOf(id)<3?$('engineer9').lastChild:$('session9')).append(label)
}
$('pro9').onclick=()=>{
 const [f,r,br,bias]=[[8,5,9,5],[3,3,10,8],[9,8,8,6],[11,11,7,7],[10,8,8,6],[7,6,9,7],[5,4,10,8],[9,4,9,6],[5,4,9,7],[11,10,8,7]][raceID]
 preset(raceID===3?1:0);const offset=Math.round((mixRS12[circuit21][1]-.55)*6);tune[0]=clamp(f+offset,1,11);tune[1]=clamp(r+offset,1,11);tune[3]=br;tune[4]=bias
 $('tune').selectedIndex=3;refresh();page(0)
}
const drs9=ctab.map((k,i)=>[0,20,45,75,105].every(off=>abs(ctab[(i+off)%N])<.0016))
function straight9(d){return drs9[floor(wrap(d))]}
function hud9(c,box,text,w,h){
 box(28,175,226,32)
 text(c.fuel.toFixed(1)+' kg',43,196,14,c.fuel<3?'#ff674e':'#ffffff')
 text(c.drs?'DRS  ●':!demo&&set('weather9')?'MOKRO':straight9(c.d)?'DRS  ○':'DRS  —',236,196,14,c.drs?'#7effbd':'#c6dae3','right')
 if(c.service>0){
 const t=1-c.service/c.pit.duration
 const label=c.service<.3?'WYJAZD':t<.1?'PODNOŚNIK':c.service>2.65?'NAPRAWA':c.service>1?'ZMIANA KÓŁ':'KONTROLA'
 box(w/2-167,63,334,39,'#06131fed');text(label,w/2-148,87,14,'white');text(c.service.toFixed(2)+' s',w/2+148,87,17,mint,'right');box(w/2-167,99,334*t,3,'#47f3ce')
 }
}
function visual9(c){
 const wet=demo?0:set('weather9');moisture91.value=wet
 flap13.rotation.x=c.drs?.68:0;accent9.color.copy(redTrim.color);rain9.visible=!!wet;rain9.position.copy(camera.position);rain9.position.y-=session*19%5;rain9.rotation.y=camera.rotation.y
 asphalt.roughness=wet?.23:.88;asphalt.color.setHex(wet?0x8ca0b1:climate23?climate23[3]:0xffffff)
}
const plate9=flat(0xffffff,{map:tex(canvas(256,256,()=>{}),false),transparent:true,side:T.DoubleSide,depthWrite:false})
const number9=mesh(sprung,unit,plate9,0,.59,-1.974)
number9.scale.set(.265,.35,1);number9.rotation.x=-PI/2-.16;number9.rotation.z=PI
const accent9=mat(0xffcc66,{metalness:.28,roughness:.27,side:T.DoubleSide,envMap:reflections})
const blade9=box(wingR,accent9,0,1.169,2.185,1.16,.024,.153)
for(const side of [-1,1]){

 const pod=mesh(wingF,unit,plate9,side*.995,.221,-2.74);pod.scale.set(.23,.18,1);pod.rotation.y=side*PI/2
 tube(sprung,accent9,[side*.227,.733,-1.28],[side*.319,.752,-.65],.014)
 for(let i=0;i<4;i++)box(wingF,accent9,side*(.66+i*.063),.269+i*.009,-2.805,.018,.095,.246).rotation.x=-.14
 for(let i=0;i<6;i++)box(sprung,carbon,side*(.49-.021*i),.691-.021*i,.31+i*.107,.16,.022,.053).rotation.y=-side*.32
}
const gateColor9=[0x54fcd2,0xfac931,0xa7a0ff,0x39ccff,0xff653b,0xf174ff,0x69efff,0x68b888,0x23bece,0xf5a559][raceID]
const neon9=flat(gateColor9),alloy9=mat(0x162336,{metalness:.49,roughness:.32})
for(const [sector,d] of [L*.326,L*.662].entries()){
 const gate=group();gate.position.copy(at(d));gate.rotation.y=path(d).ang
 for(const sign of [-1,1]){
 const w=profile(d,sign)+.72
 for(const z of [-1,1]){
 tube(gate,alloy9,[sign*w,-1,z],[sign*8.6,8.5,z],.41)
 tube(gate,neon9,[sign*(w-.4),0,z],[sign*8.18,8.5,z],.09)
 }
 }
 box(gate,alloy9,0,8.6,0,18,1.81,2.5)
 box(gate,neon9,0,7.68,0,18,.12,2.52)
 const sign=ad('SEKTOR17','#104630','#ffffff')
 mesh(gate,unit,sign,0,8.63,1.27).scale.set(11,1.58,1)
}
const spray9=new T.BufferGeometry(),drops9=new Float32Array(900*6)
for(let i=0;i<drops9.length;i+=6){
 const x=rnd()*34-17,y=rnd()*22-11,z=rnd()*34-17
 drops9.set([x,y,z,x+.018,y+.25,z+.02],i)
}
spray9.setAttribute('position',new T.BufferAttribute(drops9,3))
const rain9=new T.LineSegments(spray9,new T.LineBasicMaterial({color:0xd9edff,transparent:true,opacity:.32,depthWrite:false}))
scene.add(rain9)
function extras9(){return prefs9.slice(0,3).map(set)}
function apply9(arr){
 if(!Array.isArray(arr))return
 prefs9.slice(0,3).forEach((id,i)=>{if([...$(id).options].some(o=>+o.value===arr[i])){$(id).value=arr[i];$(id).onchange()}})
}
function log9(lap,splits){
 let k=(raceID?'laps17log':'laps9')+place
 storeLocal(k,[[lap,...splits,set('weather9'),...extras9()],...readLocal(k,[])].slice(0,500))
}
function report9(){
 const data=readLocal((raceID?'laps17log':'laps9')+place,[]).filter(row=>row[4]===set('weather9'))
 const el=$('sheet9')
 if(!el)return
 if(!data.length){el.textContent='Po pierwszym ważnym okrążeniu zobaczysz tu porównanie sektorów.';return}
 const median=arr=>{const s=arr.slice().sort((a,b)=>a-b);return (s[floor((s.length-1)/2)]+s[floor(s.length/2)])/2}
 const best=[1,2,3].map(i=>min(...data.map(row=>row[i])))
 el.innerHTML='<b>'+data.length+' okr.　 /　 '+(set('weather9')?'Mokro':'Sucho')+'</b><p>Mediana　'+clock(median(data.map(r=>r[0])))+'<br>Idealne okrążenie　'+clock(best.reduce((a,b)=>a+b))+'</p><table><tr><th>Okr.</th><th>S1</th><th>S2</th><th>S3</th></tr>'+data.slice(0,5).map(row=>'<tr><td>'+clock(row[0])+'</td>'+row.slice(1,4).map((v,i)=>'<td style="color:'+(v===best[i]?'#79f8d4':'#fff')+'">'+Number(v).toFixed(3)+'</td>').join('')+'</tr>').join('')+'</table>'
}
// Landmarks are placed only where the full footprint clears every branch.
if(street82||raceID===6){
 const windows9=tex(canvas(512,1024,(g,w,h)=>{
 const gradient=g.createLinearGradient(0,0,0,h)
 gradient.addColorStop(0,'#527798');gradient.addColorStop(.52,'#2c4059');gradient.addColorStop(1,'#0c1826')
 g.fillStyle=gradient;g.fillRect(0,0,w,h)
 for(let i=0;i<16;i++)for(let j=0;j<33;j++){
 const x=i*32,y=j*31,lit=rnd()<.23
 g.fillStyle=lit?(rnd()<.6?'#efc67d':'#abdff6'):['#26384c70','#47638085','#38596a42'][floor(rnd()*3)]
 g.fillRect(x+1,y+1,30,27)
 g.fillStyle='#030d21';g.fillRect(x,y+26,32,5);g.fillRect(x,y,i%4?2:5,31)
 g.fillStyle='#b7d9e78a';g.fillRect(x,y+26,32,1);g.fillRect(x,y,1,29)
 g.fillStyle='#0c18286f';g.fillRect(x+17,y,2,28);g.fillRect(x,y+6,32,2)
 if(lit){for(let k=0;k<4;k++)g.fillRect(x+2,y+k*3,29,1);g.fillRect(x+4,y+21,8,6)}
 if(j%8===0){g.fillStyle='#08121c';g.fillRect(x,y,32,10);g.fillStyle='#92bed8';g.fillRect(x,y,32,2)}
 }
 }))
 const facade9=mat(0xc8d7f0,{map:windows9,emissiveMap:windows9,emissive:0x849bbc,roughness:.4})
 const sites=[]
 for(let i=435;i<L-455;i+=street82?69:155){
  const side=rnd()<.5?1:-1
  const b=site7(i,side,street82?39:83,39)
  if(!b)continue
  if(sites.some(a=>a.distanceTo(b.position)<46)){b.removeFromParent();continue}
  sites.push(b.position)
  const h=25+rnd()*72
  box(b,facade9,0,h/2-6,0,24,h+12,27)
  box(b,alloy9,0,h,0,25,2,28)
  box(b,neon9,0,h-1,0,25.2,.34,28.2)
  box(b,facade9,0,h+3,0,17,6,16)
  if(rnd()<.34)tube(b,steel,[0,h,0],[0,h+19,0],.25)
 }
}
if([2,5,6].includes(raceID)){
 for(const d of [turns[1],turns[6],turns[10]]){
 const site=site7(d,-Math.sign(bend(d)),58,42)
 if(!site)continue
 for(let i=0;i<3;i++){
 const ring=mesh(site,new T.TorusGeometry(21+i*3,i===1?.4:1,8,64),i===1?neon9:alloy9,0,25,0)
 ring.rotation.set(i*.29,.44+i*.65,i*.44)
 }
 oval(site,neon9,0,25,0,3,3,3)
 box(site,alloy9,0,0,0,14,17,16)
 }
}
