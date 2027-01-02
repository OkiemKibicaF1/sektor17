(()=>{
 const root=document.querySelector('main'),nav=document.createElement('nav'),pages=[]
 nav.id='nav9';$('meta').after(nav)
 const content=document.createElement('div')
 nav.after(content)
 const add=(name,items)=>{
 const btn=document.createElement('button'),p=document.createElement('div')
 btn.textContent=name;nav.append(btn);content.append(p);pages.push(p)
 p.append(...items);btn.onclick=()=>{pages.forEach(a=>a.hidden=a!==p);for(const b of nav.children)b.classList.toggle('on',b===btn)}
 }
 const bar=$('setup').parentElement,light=$('hour').parentElement.parentElement
 add('Sesja',[$('session9'),bar])
 add('Lakier',[$('paint6'),light])
 add('Kierowca',[$('account'),$('rankLaunch'),$('record'),$('archives')])
 add('Serwis',[$('pit7'),$('vol').parentElement,$('repairs'),$('dataCSV')])
 nav.firstChild.click()
 const dest=new URLSearchParams(location.search).get('panel')
 if(dest==='lakier')nav.children[1].click()
 if(dest==='konto')nav.children[2].click()
 for(const id of ['home26','tracks26'])$(id).onclick=e=>{if(started&&!confirm('Zakończyć bieżącą sesję i wrócić do padoku?'))e.preventDefault()}
 mount10()
 $('archives').insertAdjacentHTML('afterend','<div id="sheet9"></div>');report9()
 $('paint6').insertAdjacentHTML('beforeend','<section><label>Wykończenie<select id="coat9"><option>Satyna</option><option>Metaliczne</option><option>Mat</option></select></label><label>Numer<input type="number" id="num9" min="1" max="99"></label></section><button id="angle9">Obróć bolid　↻</button>')
 $('angle9').onclick=()=>{if(started){$('angle9').textContent='Podgląd dostępny przed pierwszą sesją';return}window.orbitIndex9=((window.orbitIndex9||0)+1)%4;render()}
 $('coat9').selectedIndex=readLocal('coat9',1);$('num9').value=readLocal('num9',17)
 const change=()=>{
  const idx=$('coat9').selectedIndex,n=clamp(Math.round(+$('num9').value)||17,1,99)
  $('num9').value=n;storeLocal('num9',n);storeLocal('coat9',idx)
  for(const a of [pearl,paint,lagoon]){a.metalness=[.22,.55,.09][idx];a.roughness=[.34,.2,.77][idx]}
  const ctx=plate9.map.image.getContext('2d');ctx.clearRect(0,0,256,256);ctx.fillStyle='white';ctx.textAlign='center';ctx.font='italic 1000 168px Arial';ctx.lineWidth=13;ctx.strokeStyle='#081629';ctx.strokeText(n,128,185);ctx.fillText(n,128,185);plate9.map.needsUpdate=true
 }
 $('coat9').onchange=$('num9').onchange=()=>{change();render()};change()
 $('fixCar').addEventListener('click',()=>nav.firstChild.click())
 $('go').insertAdjacentElement('afterend',$('actions'))
 $('hint').innerHTML='GX　 /　 V8　　 •　　 '+place+'　　 /　　 '+Math.round(Math.max(...route.map(a=>a[2]))-Math.min(...route.map(a=>a[2])))+' M RÓŻNICY WYSOKOŚCI'
 $('panel').insertAdjacentHTML('beforeend','<div id="mark9"><span>SEKTOR 17　　 /　　 RS 34</span><strong>GENESIS</strong></div>')
 if(location.protocol==='file:')$('account').parentElement.insertAdjacentHTML('afterbegin','<p>Trening lokalny. Logowanie Google, e-mail i klasyfikacja są dostępne po otwarciu gry przez HTTPS.</p>')
})()

;(()=>{
 const session=$('session9'),panel=session.parentElement
 $('brand').hidden=true
 const top=$('home26').parentElement
 top.id='strip27';top.append($('switcher'))
 $('nav9').children[0].textContent='Start'
 const controls=document.createElement('div')
 controls.id='quick27'
 controls.innerHTML='<div id="info27" role="status"></div><div class="pair27"><button id="auto27">Dopasuj do toru</button><button id="undo27" hidden>Cofnij</button></div>'
 panel.prepend(controls)
 $('setup').textContent='Ustaw ręcznie'
 controls.querySelector('.pair27').append($('setup'))
 const more=document.createElement('details')
 more.id='extra27';more.innerHTML='<summary>Więcej ustawień</summary><section></section><p id="preset27"></p><div class="pair27"></div>'
 panel.append(more)
 for(const id of ['tune','quality','line19','weather9','service9'])more.querySelector('section').append($(id).parentElement)
 more.lastChild.append($('device'),$('review10'))
 $('tune').parentElement.firstChild.textContent='Gotowy profil'
 $('tune').options[3].textContent='Indywidualny'
 $('pro9').textContent='Dopasuj do toru'
 $('field').parentElement.firstChild.textContent='Tryb jazdy'
 $('pitHelp7').before($('go'),$('actions'))
 const foot=document.createElement('details')
 foot.id='guide27';foot.innerHTML='<summary>Sterowanie, cofanie i pit stop</summary><p>Automat – po zatrzymaniu przytrzymaj hamulec, aby cofać. Gaz zatrzyma bolid i włączy pierwszy bieg. Ręczna – na postoju zredukuj z 1 przez N do R, następnie dodaj gazu.</p>'
 $('pitHelp7').before(foot);foot.append($('pitHelp7'),$('keys'))
 const hints=['Profil ogólny dla różnych typów zakrętów.','Większy docisk pomaga w szybkich łukach. Na prostych rośnie opór.','Mniejszy opór na prostych. W zakrętach możesz potrzebować niższej prędkości.','Własne parametry. Wybór gotowego profilu zastępuje ustawienia bolidu.']
 let backup=null,own=null
 function update(){
  const match=own===signatureRS(),locked=started&&!!car?.pit
  $('auto27').disabled=locked
  $('undo27').hidden=!match||!backup||locked
  $('auto27').hidden=!$('undo27').hidden
  $('info27').innerHTML='<b>'+(match?'Dopasowano do toru':locked?'Serwis w toku':'Ustawienia bolidu')+'</b><span>Skrzydła '+tune[0]+' / '+tune[1]+'</span><small>'+(locked?'Podczas serwisu skorzystaj z ustawień ręcznych.':match?'Aktywny zestaw inżyniera dla '+place+'.':"Na pierwszy przejazd wybierz „Dopasuj do toru” lub ruszaj z obecnymi ustawieniami.")+'</small>'
  $('preset27').textContent=hints[$('tune').selectedIndex]+' Zmiana profilu zastępuje bieżącą konfigurację.'
 }
 $('auto27').onclick=()=>{
  if(started&&car.pit)return
  backup=[tune.slice(),gearVals.slice(),$('tune').selectedIndex]
  dialog(false);$('pro9').click();$('done').click();own=signatureRS();update()
 }
 $('undo27').onclick=()=>{
  if(!backup||started&&car.pit)return
  dialog(false);tune=backup[0];gearVals=backup[1];$('tune').selectedIndex=backup[2]
  refresh();$('done').click();backup=own=null;update()
 }
 $('drawer').addEventListener('close',update)
 $('tune').addEventListener('change',()=>{backup=own=null;update()})
 new MutationObserver(update).observe($('panel'),{attributes:true,attributeFilter:['hidden']})
 update()
})()

;(()=>{
 if(!matchMedia('(pointer:coarse)').matches&&!navigator.maxTouchPoints)return
 document.body.classList.add('phone28')
 const group=$('session9'),panel=$('panel'),quality=$('quality'),prefs=readLocal('mobile28',{})||{}
 const create=(id,tag,html)=>{const a=document.createElement(tag);a.id=id;a.innerHTML=html;return a}
 const picker=create('phonePick','div','<label>Sterowanie<select id="steer28"><option>Przechył + pedały</option><option>Przechył + auto gaz</option><option>Strzałki + pedały</option></select></label><label id="sense28">Czułość<select id="gain28"><option>Łagodna</option><option>Normalna</option><option>Sportowa</option></select></label>')
 group.before(picker);$('auto').options[0].textContent='Ręczna · − / +'
 const mode=$('steer28'),gain=$('gain28')
 mode.selectedIndex=prefs.m??0;gain.selectedIndex=prefs.g??1
 const sync=()=>{$('sense28').style.visibility=mode.selectedIndex===2?'hidden':'visible';storeLocal('mobile28',{m:mode.selectedIndex,g:gain.selectedIndex})}
 mode.onchange=gain.onchange=sync;sync()
 ;['Mobile Auto','Mobile Low','Mobile Ultra'].forEach((s,i)=>quality.options[i].textContent=s)
 quality.add(new Option('Mobile High','1.12'))
 quality.selectedIndex=readLocal('mobileQuality28',0)
 quality.addEventListener('change',()=>storeLocal('mobileQuality28',quality.selectedIndex))
 const start=create('ready28','div','<section><b>SEKTOR <i>17</i>　 /　 START</b><h2 id="head28"></h2><p id="desc28"></p><div id="track28"><i></i></div><button id="launch28">Kalibruj i jedź</button><button id="arrows28">Jedź ze strzałkami</button><button id="back28">Wróć do garażu</button></section>')
 const touch=create('touch28','div','<div class="top28"><button data-k="KeyP">Ⅱ</button><button data-k="KeyC">KAM</button><button data-k="KeyQ">BOX</button><button id="zero28">CENTRUJ</button></div><div class="left28"><button data-k="ArrowLeft">◀</button><button data-k="ArrowRight">▶</button></div><div class="right28"><button data-k="ArrowUp">GAZ</button><button data-k="ShiftLeft">KERS</button></div><button data-k="ArrowDown">HAMUJ</button><div class="gear28"><button data-k="KeyS">−</button><button data-k="KeyA">+</button></div><div id="notice28"></div>')
 start.hidden=touch.hidden=true;document.body.append(start,touch)
 const landscape=()=>innerWidth>innerHeight,held=new Map()
 let axis=0,zero=0,lastSample=-1e6,filtered=0,lastFrame=0,armed=false,tilt=false,auto=false,after=null,fail='',since=0,token=0,noticeUntil=0,autotier=1,bad=0,good=0,lastMeter=0
 const msg=s=>{$('notice28').textContent=s;noticeUntil=performance.now()+2400}
 const angle=()=>screen.orientation?.angle??window.orientation??90
 function sensor(e){
  if(!landscape()||!Number.isFinite(e.beta)||!Number.isFinite(e.gamma))return
  const a=angle()*Math.PI/180,b=e.beta*Math.PI/180,d=e.gamma*Math.PI/180
  axis=Math.asin(Math.max(-1,Math.min(1,Math.sin(b)*Math.sin(a)+Math.sin(d)*Math.cos(b)*Math.cos(a))))*180/Math.PI
  lastSample=performance.now()
 }
 let heartbeat=-1e6,misses=0
 function pulse(e){if(Number.isFinite(e.accelerationIncludingGravity?.y))heartbeat=performance.now()}
 function listen(){window.addEventListener('deviceorientation',sensor);window.addEventListener('devicemotion',pulse)}
 function unlisten(){window.removeEventListener('deviceorientation',sensor);window.removeEventListener('devicemotion',pulse)}
 const validSignal=()=>lastSample>0&&performance.now()-Math.max(lastSample,heartbeat)<3000
 function release(id){
  const k=held.get(id);held.delete(id)
  if(k&&![...held.values()].includes(k)){keys.delete(k);touch.querySelector('[data-k="'+k+'"]').classList.remove('lit')}
 }
 function clear(){for(const id of [...held.keys()])release(id);filtered=0}
 function disarm(){armed=false;touch.hidden=true;clear();unlisten()}
 function displayReady(){
  const wide=landscape(),want=mode.selectedIndex!==2,now=performance.now(),ok=validSignal()
  const problem=fail||(!ok&&now-since>3200?'Brak sygnału z czujnika. Wybierz strzałki lub sprawdź dostęp do ruchu w przeglądarce.':'')
  $('head28').textContent=!wide?'Obróć telefon poziomo':!want?'Sterowanie strzałkami':problem?'Sterowanie zastępcze':'Ustaw telefon na wprost'
  $('desc28').textContent=!wide?'Jeśli ekran się nie obraca, wyłącz blokadę obrotu telefonu.':!want?'Skręcaj lewym kciukiem. Gaz i hamulec są po prawej.':problem||(ok?'Trzymaj telefon wygodnie, jak kierownicę. '+(mode.selectedIndex===1?'Gaz jest automatyczny. Hamuj lewym kciukiem.':'Hamuj lewym kciukiem, dodawaj gazu prawym.'):'Czekam na sygnał z czujnika ruchu…')
  $('track28').hidden=!wide||!want||!ok
  $('track28').firstChild.style.left=clamp(50+axis*1.5,1,99)+'%'
  $('launch28').hidden=!wide||(want&&(!ok||!!fail));$('launch28').textContent=want?'Kalibruj i jedź':'Wyjedź na tor'
  $('arrows28').hidden=!wide||!want
 }
 function prepare(fn){
  disarm();after=fn;const t=++token;fail='';since=performance.now();lastSample=-1e6
  start.hidden=false;displayReady()
  if(mode.selectedIndex!==2){
   const D=window.DeviceOrientationEvent
   if(!D)fail='Czujnik niedostępny. Otwórz grę w osobnej karcie lub użyj strzałek.'
   else if(typeof D.requestPermission==='function'){
    try{D.requestPermission().then(v=>{if(t!==token)return;if(v==='granted')listen();else fail='Brak zgody na dostęp do ruchu telefonu.'}).catch(()=>{if(t===token)fail='Brak dostępu do ruchu telefonu.'})}catch{fail='Czujnik niedostępny.'}
   }else listen()
  }
  ;(async()=>{try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen?.()}catch{}
   if(t===token)try{await screen.orientation?.lock?.('landscape')}catch{}
  })()
 }
 function launch(arrows){
  if(!landscape()||(!arrows&&!validSignal()))return
  touch.classList.remove('demo28');tilt=!arrows;auto=tilt&&mode.selectedIndex===1;zero=axis;filtered=0;lastFrame=performance.now()
  if(!tilt)unlisten()
  touch.classList.toggle('arrows28',!tilt);touch.classList.toggle('auto28',auto)
  touch.querySelector('.gear28').hidden=!!set('auto');$('zero28').hidden=!tilt
  start.hidden=true;armed=true;after();touch.hidden=paused||demo
 }
 $('launch28').onclick=()=>launch(mode.selectedIndex===2)
 $('arrows28').onclick=()=>launch(true)
 $('back28').onclick=()=>{token++;start.hidden=true;disarm();try{screen.orientation.unlock()}catch{}}
 $('zero28').onclick=()=>{if(validSignal()){zero=axis;filtered=0;msg('Ustawiono środek')}}
 for(const id of ['go','restart','fixCar']){
  const fn=$(id).onclick
  $(id).onclick=()=>{if(demo&&id==='go'&&!pending)fn();else prepare(fn)}
 }
 for(const btn of touch.querySelectorAll('[data-k]')){
  btn.onpointerdown=e=>{
   e.preventDefault();if(!armed||paused)return
   btn.setPointerCapture(e.pointerId)
   const k=btn.dataset.k
   if(k==='KeyP'){pause();disarm();return}
   if(k==='KeyC'){view=view>2?1:(view+1)%3;return}
   if(k==='KeyQ'){requestPit7();msg(car.plan?'Zgłoszono boks':'Boks');return}
   if(k==='KeyA'||k==='KeyS'){shift(k==='KeyA'?1:-1);return}
   held.set(e.pointerId,k);keys.add(k);btn.classList.add('lit')
  }
  for(const name of ['pointerup','pointercancel','lostpointercapture'])btn.addEventListener(name,e=>release(e.pointerId))
 }
 touch.querySelector('[data-k="KeyP"]').setAttribute("aria-label","Pauza");touch.oncontextmenu=e=>e.preventDefault()
 function stop(){clear();if(armed&&!paused)pause();disarm()}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 window.addEventListener('blur',stop)
 function rotate(){zero=0;lastSample=-1e6;since=performance.now();if(armed)stop()}
 screen.orientation?.addEventListener?.('change',rotate);window.addEventListener('orientationchange',rotate)
 const tier=()=>{quality.options[0].value=['.72','1','1.4'][autotier];quality.options[0].textContent='Mobile Auto · '+['Low','High','Ultra'][autotier];resize()}
 tier()
 window.poll28=()=>{
  const now=performance.now()
  if(!start.hidden){if(!paused)pause();displayReady();return}
  if(paused){if(armed)disarm();return}
  if(demo){
   if(!armed||touch.hidden){touch.classList.add('demo28');touch.hidden=false;armed=true}
   return
  }
  if(!armed)return
  if(!landscape()){stop();return}
  if(tilt&&!validSignal())misses++;else misses=0
  if(misses>=3){misses=0;stop();after=()=>run();fail='Utracono sygnał. Wróć do garażu lub użyj strzałek.';start.hidden=false;displayReady();return}
  if(tilt){
   const d=axis-zero,raw=Math.sign(d)*clamp((abs(d)-2)/[40,29,20][gain.selectedIndex],0,1)
   filtered+=(raw-filtered)*(1-Math.exp(-clamp(now-lastFrame,1,100)/58))
   controls.steer=abs(filtered)<.002?0:filtered
  }
  lastFrame=now
  if(auto)controls.gas=keys.has('ArrowDown')||controls.brake>.03?0:1
  $('notice28').hidden=now>noticeUntil
  if(quality.selectedIndex===0&&avgFPS&&startRS!==lastMeter&&startRS){
   lastMeter=startRS;bad=avgFPS<35?bad+1:0;good=avgFPS>=57&&zoomRS>.94?good+1:0
   if((bad>=3&&autotier>0)||(good>=12&&autotier<2&&hdrOK)){autotier+=bad>=3?-1:1;bad=good=0;tier()}
  }
 }
})()
