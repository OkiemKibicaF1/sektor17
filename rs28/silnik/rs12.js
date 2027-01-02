const section10=k=>classic21?k.split(' · ')[1]:['Przesmyk','Kaskada','Iglica','Brama'][mixRS12[circuit21][0].findIndex(x=>x[0]===k)]
const position10=c=>1+traffic.filter(v=>v.total>c.d).length
function endSprint10(){
 car.finished=true
 const place10=position10(car)
 pause()
 $('finish10').hidden=false
 $('finish10').textContent='META     P'+place10+' / 8     •     '+clock(session)
 $('go').textContent='Powtórz sprint'
}
function hud10(c,box,text,w,h){
 if(c.sprint&&!c.pit){
 box(w/2-115,74,230,31)
 text('P'+position10(c)+' / 8     •     OKR. '+max(1,min(3,c.lap))+' / 3',w/2,95,16,mint,'center')
 if(c.lights>0){
 box(w/2-142,120,284,64,'#041020ed')
 for(let j=0;j<5;j++){g.fillStyle=c.lights<3.6-j*.55?'#ff2537':'#392831';g.beginPath();g.arc(w/2+(j-2)*52,152,19,0,TAU);g.fill()}
 }else if(session<1.1)text('START',w/2,149,26,mint,'center')
 }
 const meter=wrap(c.d)
 const sec=mixRS12[circuit21][0].find(([name,a,b])=>meter>=a&&meter<=b)
 if(sec&&!c.pit&&!classic21){box(28,212,248,32);text(sec[0].toUpperCase()+'   /   '+Math.ceil(sec[2]-meter)+' m',43,233,13,'#ffdb85')}
}
const key10=()=>(raceID?'laps17-':'laps12-')+place+'-'+set('weather9')
function saveLap10(c,t){
 if(!c.samples10||c.samples10.length<L/5-4)return
 const prev=readLocal(key10(),{})
 const run={lap:t,values:c.samples10,ms:trace.slice(),splits:c.splits.slice(),aero:tune.slice(0,2)}
 const pb=prev.best
 storeLocal(key10(),{last:run,best:!pb||t<pb.lap?run:pb,ref:pb||null})
}
function mount10(){
 $('go').insertAdjacentHTML('beforebegin','<div id="finish10" hidden></div>')
 $('meta').insertAdjacentHTML('afterend','<button id="review10">Mapa i telemetria　↗</button>')
 $('engineer9').insertAdjacentHTML('beforeend','<button id="driver10">Profil górski　9 / 2</button>')
 $('driver10').onclick=()=>{
 preset(0);[9,2,11,10,1,6,6,6,11,11,11,1,11].forEach((v,i)=>tune[i]=v)
 gearVals=[0,134,168,199,230,256,283,310,342]
 $('tune').selectedIndex=3;refresh();page(0)
 $('guide').textContent='Skrzydła 9 / 2 • balans 48 / 52 • sztywne zawieszenie. Przełożenia dopasowane do zakresów RS24.'
 }
 document.body.insertAdjacentHTML('beforeend','<dialog id="analysis10"><header><b>'+place+'　 /　 INŻYNIER</b><button onclick="this.closest(\'dialog\').close()">Zamknij ×</button></header><div class="grid10"><svg id="map10"></svg><div id="mix10"></div></div><div id="lines10"></div><input id="seek10" type="range" min="0" max="'+(L-1)+'" step="1" value="0" aria-label="Metr toru"><div id="live10"></div></dialog>')
 $('review10').onclick=analyse10
}
function analyse10(){
 const {last,best,ref}=readLocal(key10(),{})
 const map=$('map10'),sections=mixRS12[circuit21][0],colors=['#70f6d5','#ffae6c','#b9acff','#ff7b99']
 const path10=(a,b)=>route.slice(a,b).filter((_,j)=>!(j%4)).map((r,i)=>(i?'L':'M')+r[0]+' '+r[1]).join(' ')
 map.setAttribute('viewBox',[bx7-90,bz7-90,bw7+180,bh7+180].join(' '))
 map.innerHTML='<g fill="none" stroke-width="31" stroke-linecap="round"><path stroke="#607593" d="'+path10(0,L)+'Z"/>'+sections.map(([,a,b],i)=>'<path d="'+path10(a,b)+'" stroke="'+colors[i]+'"/>').join('')+'</g><circle r="42" fill="#fff" id="dot10"/>'
 $('mix10').innerHTML='<small>'+(classic21?'Sektory':'Połączone odcinki')+'　 /　 '+L+' m　 •　 '+turns.length+' zakr.</small>'+sections.map(([key,a,b],i)=>'<button data-m="'+a+'" style="border-left:4px solid '+colors[i]+'">'+(classic21?key:section10(key)+' · '+key)+'<span>'+a+' – '+b+' m</span></button>').join('')+'<p>'+[ 'Wytracaj prędkość przed zmianą kierunku. Na szczycie odpuść gaz, jeśli przód zaczyna uciekać.','Na prostej sprawdź różnicę między niskim dociskiem i ustawieniami bazowymi.','W łączonych łukach zostaw miejsce na drugie wyjście.','Bariery są blisko. Przed nawrotem spróbuj hamowania po prostej.','Na zjeździe zacznij hamować wcześniej. Różnica wysokości sięga 77 metrów.','Pilnuj trakcji na wyjściu z wolnych zakrętów.','Na mokrym torze przyspieszaj stopniowo.','Ustabilizuj bolid przed szczytem.','Zostaw miejsce na wyjściu z łuku.','Wyhamuj przed nawrotem.'][raceID]+'</p>'
 const seek=$('seek10')
 for(const button of $('mix10').querySelectorAll('button'))button.onclick=()=>{seek.value=button.dataset.m;seek.oninput()}
 const curve10=(r,key,y,scale,col)=>'<path fill="none" stroke="'+col+'" stroke-width="2.1" d="'+r.values.map((v,i)=>v?(i<=1?'M':'L')+(i*5000/L).toFixed(2)+' '+(y-v[key]*scale).toFixed(1):'').join(' ')+'"/>'
 $('lines10').innerHTML=last?'<p><b>Ostatnie '+clock(last.lap)+'</b>　'+(ref?'Poprzedni rekord '+clock(ref.lap):'Pierwsze ważne okrążenie')+'　 •　 '+(set('weather9')?'Mokro':'Sucho')+'</p><svg viewBox="0 0 1000 223"><path d="M0 150H1000 M0 220H1000" stroke="#516578"/>'+(ref?curve10(ref,0,150,.4,'#aea0ff'):'')+curve10(last,0,150,.4,'#64ffe2')+curve10(last,1,220,.57,'#62b6ff')+curve10(last,2,220,.57,'#ff695c')+'<path id="cursor10" stroke="white" d="M0 0V223"/></svg>':'<p>Przejedź ważne okrążenie w treningu. Zobaczysz tu prędkość, gaz i hamowanie co 5 m. Po drugim okrążeniu porównasz czasy.</p>'
 seek.oninput=()=>{
 const m=+seek.value,r=route[m],i=max(1,floor(m/5))
 $('dot10').setAttribute('cx',r[0]);$('dot10').setAttribute('cy',r[1])
 const row=last?.values[i],delta=ref&&last.ms[i]-ref.ms[i]
 if(last)$('cursor10').setAttribute('transform','translate('+m*1000/L+' 0)')
 $('live10').textContent=m+' m   ·   '+r[2].toFixed(1)+' m względem startu'+(row?'   /   '+row[0]+' km/h   ·   bieg '+row[3]+'   ·   gaz '+row[1]+'%   ·   hamulec '+row[2]+'%':'')+(Number.isFinite(delta)?'   Δ '+(delta>=0?'+':'')+(delta/1000).toFixed(3)+' s':'')
 }
 seek.oninput();$('analysis10').showModal()
}
// Curved illuminated ribs at the entry to the signature sections.
const aero10=[]
{
 const colors=[0x3dfadc,0xff882f,0xa794ff,0x77d6ff]
 mixRS12[circuit21][0].forEach(([src,start,end],index)=>{
 const d=start-21,stone=mat(0x293445,{metalness:.5}),stripe=flat(colors[index])
 
 if(!classic21&&[0,2,4,5].includes(raceID)){
 const basket=mat(0x513627)
 const fabric=mat(0xffffff,{map:tex(canvas(512,256,(c,w,h)=>{
 c.fillStyle=['#e5361a','#00a6ab','#ef9818'][index%3];c.fillRect(0,0,w,h)
 for(let k=0;k<16;k++) {c.fillStyle=k%2?'#ffffff30':'#0000001a';c.fillRect(k*32,0,32,h)}
 c.fillStyle='#fffbec';c.fillRect(0,103,w,45)

 })),side:T.DoubleSide})
 const air=group();air.position.copy(at(end+110,index%2?-111:99,66+index*11))
 mesh(air,new T.LatheGeometry([[.64,-11],[1.24,-10],[4.4,-5.7],[6.8,-2.5],[7.24,1],[6.58,4.1],[4.31,6.54],[0,7.5]].map(a=>new T.Vector2(...a)),48),fabric)
 box(air,basket,0,-13,0,1.81,1.34,1.81)
 for(const x of [-1,1])for(const z of [-1,1])tube(air,carbon,[x*.86,-12.5,z*.86],[x*.5,-10,z*.5],.038)
 aero10.push([air,air.position.y])
 }
 })
 // Sculpted light panels above the studio display.
 for(let i=0;i<8;i++){
 const bar=box(studio91,i%3?ice91:teal91,8.75,2.35,-6+i*1.59,.08,4.8,.14)
 bar.rotation.x=.44
 }
 for(const s of [-1,1]){
 const pad=mesh(studio91,unit,label91('SEKTOR  /  17','#60f8e4'),8.66*s,2.42,0)
 pad.rotation.y=-s*PI/2;pad.scale.set(6,1,1)
 const vane=box(wingF,accent9,.975*s,.302,-2.737,.024,.021,.47);vane.rotation.x=-.19
 for(let j=0;j<5;j++)box(sprung,carbon,s*(.555-j*.027),.67-j*.018,.22+.113*j,.136,.021,.04).rotation.y=-s*.48
 }
}
function air10(){for(const [o,y] of aero10){o.position.y=y+2.8*sin(session*.18+y);o.rotation.y=session*.027+y}}
