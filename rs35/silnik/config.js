const readLocal=(k,fb)=>{try{return JSON.parse(localStorage['s17GP12'+k])??fb}catch{return fb}}
function storeLocal(k,v){try{localStorage['s17GP12'+k]=JSON.stringify(v);return true}catch{return false}}
const defs=[['Skrzydło przednie',1,11,7],['Skrzydło tylne',1,11,7],['Sprężyny przednie',1,11,6],['Siła hamulców',1,11,8],['Balans hamulców',1,11,7],['Blokada na gazie',1,11,6],['Czułość klawiatury',1,11,6],['Pole widzenia',1,11,6],['Sprężyny tylne',1,11,5],['Stabilizator przedni',1,11,6],['Stabilizator tylny',1,11,5],['Prześwit przedni',1,11,4],['Prześwit tylny',1,11,5],['Pochylenie przód',1,11,6],['Pochylenie tył',1,11,5],['Rozbieżność przód',1,11,4],['Zbieżność tył',1,11,5],['Blokada bez gazu',1,11,5]]
const basic=defs.map(k=>k[3]),ratios=[0,119,153,184,215,244,272,301,335],short24=circuit21===11,offset24=short24?[0,42,56,64,64,46,22,0,0]:ratios.map(()=>0),box24=list=>{const out=[0];for(let i=1;i<=8;i++)out.push(max(out[i-1]+6,list[i]-offset24[i]));return out},road24=box24(ratios)
let tune=readLocal('tune',basic.slice()),gearVals=readLocal(short24?'ratios24br':'ratios',ratios.slice())
$('compound').selectedIndex=readLocal('compound',1)
const pages=[
 ['Aero',[0,1,11,12],'Większe skrzydła pomagają w szybkich łukach i zwiększają opór. Niski prześwit poprawia docisk podłogi, ale grozi dobiciem na tarkach.'],
 ['Zawieszenie',[2,8,9,10],'Wyżej oznacza sztywniej. Twardy przód reaguje szybciej, ale łatwiej wypycha go na zewnątrz. Sztywny tył ułatwia rotację i utrudnia wyjście pod gazem.'],
 ['Geometria',[13,14,15,16],'Silniejsze pochylenie poprawia pracę opon w łuku kosztem hamowania i zużycia. Rozbieżność wyostrza reakcję przodu. Zbieżność tyłu stabilizuje wyjście kosztem prędkości.'],
 ['Napęd',[3,4,5,17],'Wysokie ciśnienie ułatwia blokowanie kół bez ABS. Balans podano dla przodu. Mocniejsza blokada na gazie może zerwać przyczepność tyłu. Bez gazu stabilizuje wejście.'],
 ['Kierowca',[6,7],'Czułość zmienia tempo ruchu kierownicy na klawiaturze. Pole widzenia dotyczy kokpitu i kamery nad kaskiem.'],
 ['Skrzynia',[],'Prędkości graniczne w km/h. Krótsze biegi poprawiają przyspieszenie. Dłuższy ósmy bieg daje zapas na prostej. KERS odnawia się na linii mety.']]
function unitText(i,v){
 return ({3:(61+v*4)+'%',4:(47+v)+'%',5:(22+v*6)+'%',6:(40+10*v)+'%',7:(44+v*3)+'°',11:(13+v*2)+' mm',12:(23+v*2)+' mm',13:(-2-.15*v).toFixed(2)+'°',14:(-.65-.15*v).toFixed(2)+'°',15:(.02+.025*v).toFixed(3)+'°',16:(.06+.03*v).toFixed(2)+'°',17:(18+v*6)+'%'})[i]||''
}
$('sliders').innerHTML=defs.map(([label,lo,hi],i)=>'<label>'+label+'<output id="n'+i+'"></output><input id="u'+i+'" type="range" min="1" max="11"></label>').join('')
$('gearbox').innerHTML=road24.slice(1).map((v,i)=>'<label>Bieg '+(i+1)+'<input type="number" step="1" min="'+(v-20)+'" max="'+(v+15)+'" id="g'+(i+1)+'"></label>').join('')
function page(j){
 pages.forEach((p,i)=>$('tabs').children[i].classList.toggle('chosen',i===j))
 defs.forEach((_,i)=>$('u'+i).parentElement.hidden=!pages[j][1].includes(i))
 $('gearbox').hidden=j!==5;$('sliders').hidden=j===5
 $('guide').textContent=pages[j][2]+(short24&&j===5?' Interlagos • krótkie przełożenia. Przycisk ustawień bazowych przywraca zestaw 77 / 97 / 120 / 151 / 198 / 250 / 301 / 335.':'')
}
pages.forEach(([name],i)=>{let b=document.createElement('button');b.textContent=name;b.onclick=()=>page(i);$('tabs').append(b)})
page(0)
function refresh(){
 tune.forEach((v,i)=>{$('u'+i).value=v;$('n'+i).textContent=(unitText(i,v)?unitText(i,v)+'   ·   ':'')+v+'/11'})
 box24(gearVals).forEach((v,i)=>{if(i)$('g'+i).value=v})
 $('handling').textContent=['Docisk  '+Math.round((tune[0]+tune[1])*100/22)+'%','V maks. ~'+Math.round(Math.min(gearVals[8],topLimit(tune)))+' km/h','KERS  6,7 s'].join('     /     ')
}
function topLimit(t){return 340-1.52*(t[0]+t[1]-2)-.43*(t[15]+t[16])-Math.max(0,t[11]+t[12]-10)*.46}
function preset(i){
 if(i<0||i>2)return
 tune=[basic.slice(),[10,11,5,8,7,5,6,6,4,6,4,5,6,8,7,6,6,4],[3,4,8,9,8,7,6,6,7,7,6,3,4,4,4,2,3,6]][i]
 gearVals=ratios.slice();if(i===1)gearVals=[0,105,135,163,192,220,251,281,318]
 refresh();saveSet()
}
function saveSet(){
 storeLocal('tune',tune);storeLocal(short24?'ratios24br':'ratios',gearVals);storeLocal('compound',$('compound').selectedIndex)
}
refresh()
defs.forEach((v,i)=>$('u'+i).oninput=()=>{tune[i]=+$('u'+i).value;$('tune').selectedIndex=3;refresh()})
function readGears(){
 const was=box24(gearVals)
 for(let i=1;i<=8;i++){
  const e=$('g'+i),km=Math.round(+e.value||road24[i])
  const raw=km===was[i]?gearVals[i]:km+offset24[i]
  gearVals[i]=clamp(raw,max(ratios[i]-20,gearVals[i-1]+6),ratios[i]+15)
 }
 refresh()
}
$('gearbox').onchange=()=>{readGears();$('tune').selectedIndex=3}
$('base').onclick=()=>{$('tune').selectedIndex=0;preset(0);$('compound').selectedIndex=1}
const garageKey=()=>circuit21+'slot'+$('slot').value
$('store').onclick=()=>{readGears();$('guide').textContent=storeLocal(garageKey(),[tune,gearVals,$('compound').selectedIndex,extras9()])?'Zapisano zestaw '+$('slot').value+' dla toru '+place+'.':'Zapis niedostępny w tej przeglądarce.'}
$('fetchSet').onclick=()=>{let t=readLocal(garageKey(),null);if(!t){$('guide').textContent='Puste miejsce dla tego toru.';return}
 apply9(t[3]);tune=t[0];gearVals=t[1];$('compound').selectedIndex=t[2];$('tune').selectedIndex=3;refresh();$('guide').textContent='Wczytano zestaw '+$('slot').value+' dla toru '+place+'.'}
const layout={steer:{a:0,rest:0,sign:1},gas:{b:7},brake:{b:6},up:{b:5},down:{b:4},drs:{b:11},boost:{b:0},camera:{b:3},back:{b:2},rescue:{b:1},pit:{b:8},pause:{b:9}}
const commands={steer:'Skręt',gas:'Gaz',brake:'Hamulec',up:'Bieg +',down:'Bieg −',drs:'DRS',boost:'KERS',camera:'Kamera',back:'Widok w tył',rescue:'Powrót',pit:'Zgłoś boks',pause:'Pauza'}
let bindings=layout,padName=readLocal('device','auto'),waiting=null,prior={},activePad=null,deviceKey='',lastDevices='',inPad=false
const controls={steer:0,gas:0,brake:0,boost:false,drs:false,back:false}
for(let id of ['dz','sens']){$(id).value=readLocal(id,$(id).value);$(id).oninput=()=>{$(id+'Val').value=$(id).value+'%';storeLocal(id,$(id).value)};$(id).oninput()}
function labelPad(){
 $('mapkeys').innerHTML=''
 for(let [k,name] of Object.entries(commands)){
 const v=bindings[k],b=document.createElement('button')
 b.textContent=name+'  ·  '+(waiting?.k===k?'…':!v?'wybierz':v.a!=null?'oś '+v.a+(v.sign<0?' −':' +'):'przycisk '+v.b)
 b.onclick=()=>{if(!activePad)return;waiting={k,axes:Array.from(activePad.axes),buttons:activePad.buttons.map(x=>x.value)};labelPad()}
 $('mapkeys').appendChild(b)
 }
}
$('defpad').onclick=()=>{bindings={...layout};waiting=null;storeLocal(deviceKey,bindings);labelPad()}
$('pad').onchange=()=>{padName=$('pad').value;storeLocal('device',padName);waiting=null}
function poll(){
 let ps=[];try{ps=Array.from(navigator.getGamepads?.()||[]).filter(Boolean)}catch{}
 const ids=JSON.stringify(ps.map(p=>p.id))
 if(ids!==lastDevices){
 lastDevices=ids;$('pad').replaceChildren(new Option('Automatycznie','auto'),new Option('Tylko klawiatura','off'),...ps.map(p=>new Option(p.id,p.id)));$('pad').value=padName
 }
 let p=padName==='auto'?ps[0]:ps.find(v=>v.id===padName)
 if(!p){
 if(activePad&&!paused&&!demo)pause()
 activePad=null;Object.assign(controls,{gas:0,steer:0,brake:0,boost:false,drs:false,back:false})
 if(inPad)$('padinfo').textContent=padName==='off'?'Sterowanie klawiaturą':'Oczekiwanie na urządzenie. Jeśli jest niewidoczne, spróbuj połączenia USB lub HTTPS.'
 return}
 if(activePad?.id!==p.id){deviceKey='mapping'+p.id;bindings=readLocal(deviceKey,p.mapping==='standard'?{...layout}:{});prior={};waiting=null;labelPad()}
 activePad=p
 if(waiting&&inPad){
 let {k,axes,buttons}=waiting,i=p.axes.findIndex((v,i)=>abs(v-axes[i])>.38),j=p.buttons.findIndex((v,i)=>v.value-buttons[i]>.47)
 if(i>=0||j>=0&&k!=='steer'){
 bindings[k]=i>=0?{a:i,rest:axes[i],sign:Math.sign(p.axes[i]-axes[i])}:{b:j}
 waiting=null;storeLocal(deviceKey,bindings);labelPad()
 }}
 function value(k){
 let v=bindings[k];if(!v)return 0
 if(v.a==null)return p.buttons[v.b]?.value||0
 let q=((p.axes[v.a]??v.rest)-v.rest)*v.sign
 return clamp(q/max(.25,1-v.rest*v.sign),k==='steer'?-1:0,1)
 }
 let x=value('steer'),dead=+$('dz').value/100
 controls.steer=Math.sign(x)*max(0,(abs(x)-dead)/(1-dead))**(100/+$('sens').value)
 for(let k of ['gas','brake'])controls[k]=clamp((value(k)-.035)/.965,0,1)
 controls.drs=value('drs')>.45;controls.boost=value('boost')>.45;controls.back=value('back')>.45
 if(inPad)$('padinfo').textContent='Skręt '+Math.round(controls.steer*100)+'%　 Gaz '+Math.round(controls.gas*100)+'%　 Hamulec '+Math.round(controls.brake*100)+'%'
 for(let k of ['pause','camera','up','down','rescue','pit']){
 let now=value(k)>.55
 if(now&&prior[k]===false&&!$('drawer').open){
 if(k==='pause'&&started)paused?run():pause()
 else if(!paused){if(k==='camera')view=(view+1)%3;else if(!demo){if(k==='pit')requestPit7();else if(k==='rescue')recover();else if(k==='up'||k==='down')shift(k==='up'?1:-1)}}
 }
 prior[k]=now
 }
}
let originalSetup=null
const signatureRS=()=>JSON.stringify([tune,gearVals,$('compound').selectedIndex])
function dialog(p){
 originalSetup=signatureRS()
 inPad=p;$('setPage').hidden=p;$('padPage').hidden=!p;labelPad();$('drawer').showModal()
}
$('device').onclick=()=>dialog(true);$('setup').onclick=()=>dialog(false)
$('done').onclick=()=>{commitRS();$('drawer').close()}
$('drawer').onclose=()=>{if(!$('drawer').open)commitRS()}
function commitRS(){
 if(originalSetup===null)return
 waiting=null
 if(!inPad){
 readGears()
 saveSet();saveOpts();loadRecords();refresh()
 if(started&&car.pit&&car.service>0&&!pending){
 gears.splice(0,9,...box24(gearVals));car.pit.target=$('compound').selectedIndex;car.service+=1.2;car.pit.duration=car.service;$('go').textContent='Zakończ serwis i wyjedź'
 }else if(started&&originalSetup!==signatureRS()){$('repairs').hidden=true;pending=true;$('go').textContent='Nowa sesja   →'}
 }
 originalSetup=null;inPad=false
}
