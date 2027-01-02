(()=>{
'use strict'
const $=id=>document.getElementById(id), routes=['start','tory','bolid','wyniki','historia','czat','konto','pomoc']
const local=location.protocol==='file:', frame=top!==self
let A,F,auth,db,user,nick='',tab='',idx=0,stop,rev=0,profileRev=0,issue='',pending=false
const verified=()=>user&&(user.emailVerified||user.providerData.some(p=>p.providerId==='google.com'))
const read=(key,d)=>{try{return JSON.parse(localStorage['s17GP12'+key])??d}catch{return d}}
const pad=n=>String(n).padStart(2,'0'), title=i=>titles[i].toLowerCase().replace(/(^| )\S/g,c=>c.toUpperCase()),km=i=>(legend4[i].length/1000).toFixed(3).replace('.',',')+' km'
const clock=n=>Number.isFinite(n)?Math.floor(n/60000)+':'+pad(Math.floor(n/1000)%60)+'.'+String(n%1000).padStart(3,'0'):'—'
const laps=i=>{const rows=read(([0,12].includes(i)?'laps9':'laps17log')+titles[i],[]);return Array.isArray(rows)?rows.filter(r=>Array.isArray(r)&&r.slice(0,4).every(v=>Number.isFinite(v)&&v>0)&&r.length>=4):[]}
const best=(i,s=0)=>Math.min(...laps(i).map(r=>Math.floor(1000*r[s])))
const card=(h,s)=>'<article><h2>'+h+'</h2><div class="inner">'+s+'</div></article>'
const row=(k,v)=>'<div class="row"><span>'+k+'</span><b>'+v+'</b></div>'
const game=(i,mode='sesja')=>'gra.html?panel='+mode+'#'+slugs[i]
const launch=(i,label='Jazda swobodna')=>'<a class="btn green" href="'+game(i)+'">'+label+'</a>'
const pick=i=>'<select id="pick" aria-label="Wybór toru">'+titles.map((_,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+pad(j+1)+' · '+title(j)+'</option>').join('')+'</select>'
const note=s=>'<div class="note">'+s+'</div>'
const still=(v)=>rev===v
const map=i=>{
 const p=legend4[i].points,x=p.map(a=>a[0]),y=p.map(a=>a[1]),a=Math.min(...x),b=Math.min(...y),w=Math.max(...x)-a,h=Math.max(...y)-b,r=Math.max(w,h)*.029
 const d=(s,e)=>'M'+p.slice(s,e).map(q=>q.slice(0,2).map(Math.round).join(',')).join(' ')
 return '<svg class="map" role="img" aria-label="Mapa toru '+title(i)+'" viewBox="'+[a-2*r,b-2*r,w+4*r,h+4*r].join(' ')+'"><path stroke="#181c25" fill="none" stroke-linejoin="round" stroke-width="'+r+'" d="'+d(0)+'Z"/><circle cx="'+x[0]+'" cy="'+y[0]+'" r="'+r*1.35+'" stroke="white" stroke-width="'+r*.42+'" fill="#ef1231"/></svg>'
}
const identity=()=>nick||(user?'Kierowca':'Gość')
function status(){
 $('name').textContent=identity();document.querySelector('header i').classList.toggle('online',!!verified())
 for(let n of document.querySelectorAll('[data-nick]'))n.textContent=identity()
 for(let tr of document.querySelectorAll('#board tr'))tr.classList.toggle('mine',tr.cells[1].textContent===nick)
}
function board(i){return card('Najlepsze okrążenia　 /　 Globalne TOP 50','<div class="line"><h3>'+title(i)+'</h3><button id="refresh">Odśwież ↻</button></div><table><thead><tr><th>Poz.</th><th>Kierowca</th><th>Rekord</th><th>Do lidera</th></tr></thead><tbody id="board"></tbody></table><p id="result" role="status">Łączenie…</p>')}
function listen(i){
 if(stop)stop();stop=null
 const v=rev, state=t=>{if(!still(v))return;$('result').textContent=t;if($('leaders'))$('leaders').textContent=t}
 $('refresh').onclick=()=>listen(i)
 if(!db){state(issue||'Łączenie…');return}
 state('Pobieranie klasyfikacji…')
 const q=F.query(F.collection(db,'klasyfikacja',i===0?'rs12':'rs17','tory',slugs[i],'wyniki'),F.orderBy('ms','asc'),F.limit(50))
 stop=F.onSnapshot(q,{includeMetadataChanges:true},snap=>{
  if(!still(v))return
  const rows=snap.docs.map(d=>d.data()).filter(r=>typeof r.nick==='string'&&Number.isInteger(r.ms))
  if(!rows.length){$('board').replaceChildren();state(snap.metadata.fromCache?'Oczekiwanie na połączenie…':'Jeszcze bez wyników. Zdobądź pierwszy czas!');return}
  $('result').textContent=snap.metadata.fromCache?'Ostatnie dane z pamięci urządzenia':'Klasyfikacja na żywo • '+rows.length+' / 50'
  $('board').replaceChildren();$('leaders')?.replaceChildren()
  let pos=0
  rows.forEach((r,j)=>{
   if(r.ms!==rows[j-1]?.ms)pos=j+1
   const tr=$('board').insertRow()
   for(const a of [pos,r.nick,clock(r.ms),pos===1?'—':'+'+((r.ms-rows[0].ms)/1000).toFixed(3)])tr.insertCell().textContent=a
   if($('leaders')&&j<3){
    const l=document.createElement('div');l.className='row'
    const s=document.createElement('span'),b=document.createElement('b');s.textContent=pos+'. '+r.nick;b.textContent=clock(r.ms);l.append(s,b);$('leaders').append(l)
   }
  });status()
 },()=>state('Nie udało się odczytać rankingu. Sprawdź połączenie i spróbuj ponownie.'))
}
function home(){
 const counts=titles.map((_,j)=>laps(j).length)
 return '<div class="grid">'+card('Tor przedsezonowy　 /　 Sylvaris',map(0)+launch(0)+note(km(0)+'　•　Las i podjazdy'))+
 card('Liderzy　 /　 Sylvaris','<div id="leaders" class="note">Łączenie…</div><h3>Twój trening</h3><div class="time">'+clock(best(0))+'</div>'+note('Najlepszy czas na tym urządzeniu')+'<a class="link" href="#historia">Historia okrążeń →</a>')+
 card('Statystyki treningu',row('Okrążenia Sylvaris',counts[0])+row('W historii',counts.reduce((a,b)=>a+b,0))+row('Zaliczone tory',counts.filter(Boolean).length+' / 17')+note('Na tym urządzeniu, do 500 ostatnich okrążeń na tor.')+'<a class="link" href="#tory">Wszystkie tory →</a>')+
 card('Garaż　 /　 Genesis V8','<img src="sylvaris.jpg" width="100%" alt="Wyjazd na Sylvaris" style="border-radius:4px;display:block">'+note('Malowanie, ustawienia i serwis')+'<a class="btn" href="#bolid">Przejdź do garażu →</a>')+'</div>'+
 '<div class="bar">Testy przedsezonowe　 /　 01 · Sylvaris <a href="#wyniki">Wyniki</a><a href="#tory">Wszystkie tory →</a><a href="#czat">Czat 3D →</a></div><div class="bottom"><aside>'+
 card('Konto kierowcy','<h3 data-nick></h3>'+note('Google lub e-mail i hasło')+'<a class="btn" href="#konto">Moje konto →</a>')+
 '<div class="space">'+card('Sektory lokalne　 /　 Sylvaris',[1,2,3].map(j=>row('S'+j,clock(best(0,j)))).join(''))+'</div></aside>'+board(0)+'</div>'
}
function tracks(){
 return '<div class="bar">Trening swobodny　 /　 17 torów <a href="#start">Testy przedsezonowe →</a></div><div class="cards">'+titles.map((_,j)=>card(pad(j+1)+'　/　'+title(j),map(j)+row(km(j),clock(best(j)))+note(bios[j])+'<div class="line">'+launch(j,'Trenuj')+'<a class="btn" href="#wyniki/'+slugs[j]+'">TOP 50</a></div>')).join('')+'</div>'
}
function results(i){
 return '<div class="bottom"><aside>'+card('Wybierz tor',pick(i)+map(i)+launch(i))+'</aside>'+board(i)+'</div>'
}
function history(i){
 const list=laps(i)
 return '<div class="bottom"><aside>'+card('Historia treningu',pick(i)+map(i)+launch(i))+'</aside>'+card('Okrążenia na tym urządzeniu',note('Od najnowszego • maksymalnie 500 wpisów na tor, wszystkie warunki i ustawienia.')+(list.length?'<table><thead><tr><th>Okr.</th><th>Czas</th><th>S1</th><th>S2</th><th>S3</th></tr></thead><tbody>'+list.map((r,j)=>'<tr><td>'+(list.length-j)+'</td>'+r.slice(0,4).map(n=>'<td>'+clock(Math.floor(n*1000))+'</td>').join('')+'</tr>').join('')+'</tbody></table>':note('Po pierwszym ważnym okrążeniu zobaczysz tu czasy sektorów.')))+'</div>'
}
function garage(i){
 return '<div class="cols">'+card('Genesis V8　 /　 Wybierz tor',pick(i)+map(i)+launch(i,'Ustawienia sesji →'))+
 card('Bolid　 /　 Personalizacja','<img src="sylvaris.jpg" style="width:100%;max-height:168px;object-fit:cover;border-radius:4px" alt="Kokpit na Sylvaris">'+note('W garażu zmienisz kolory, numer, felgi i wykończenie nadwozia. Zestawy A, B i C znajdziesz w ustawieniach bolidu.')+'<a class="btn" href="'+game(i,'lakier')+'">Malowanie bolidu →</a>')+'</div>'
}
function account(){
 return '<div class="cols">'+card('Konto kierowcy','<div id="login" class="stack"></div>')+card('Twój profil　 /　 Genesis 3D','<h3 data-nick></h3>'+note('Użyj dotychczasowego konta. Po wybraniu pseudonimu Twoje najlepsze czasy mogą pojawić się w TOP 50. Pseudonim jest stały i wspólny dla obu gier. Czat i wyniki 3D są oddzielne.')+'<a class="btn" href="'+game(0,'konto')+'">Profil i pseudonim w garażu →</a>')+'</div>'
}
function login(){
 if(tab!=='konto')return
 const el=$('login')
 if(!auth){el.textContent=issue||'Łączenie…';return}
 el.innerHTML=(user?'<b data-nick></b>'+(!verified()?'<p>Potwierdź adres e-mail, a następnie odśwież stronę.</p><button id="sendVerify">Wyślij link ponownie</button>':'<p>Konto połączone.</p>')+'<button id="out">Wyloguj</button>':'<button id="google">Zaloguj przez Google</button><form id="mail" class="stack"><label for="email">E-mail</label><input id="email" type="email" autocomplete="email" required><label for="pwd">Hasło</label><input id="pwd" type="password" autocomplete="current-password" required><div class="flex"><button>Zaloguj</button><button id="reg">Załóż konto</button></div></form><button id="recover">Przypomnij hasło</button>')+'<p role="status" id="feedback"></p>'
 status()
 const action=async fn=>{const f=$('feedback');f.textContent='Proszę czekać…';try{f.textContent=await fn()||''}catch{f.textContent='Nie udało się wykonać operacji. Sprawdź dane, połączenie i zgodę na wyskakujące okna.'}}
 if(user){
  $('out').onclick=()=>action(()=>A.signOut(auth))
  if($('sendVerify'))$('sendVerify').onclick=()=>action(async()=>{await A.sendEmailVerification(user);return 'Sprawdź pocztę.'})
  return
 }
 $('google').onclick=()=>action(async()=>{await A.signInWithPopup(auth,new A.GoogleAuthProvider())})
 $('mail').onsubmit=e=>{e.preventDefault();const email=$('email').value.trim(),pass=$('pwd').value
  action(async()=>{if(e.submitter?.id==='reg'){if(pass.length<8)return 'Wpisz co najmniej 8 znaków.';const r=await A.createUserWithEmailAndPassword(auth,email,pass);await A.sendEmailVerification(r.user)}
  else await A.signInWithEmailAndPassword(auth,email,pass)})}
 $('recover').onclick=()=>{if($('email').reportValidity())action(async()=>{await A.sendPasswordResetEmail(auth,$('email').value.trim());return 'Sprawdź pocztę.'})}
}
function chat(){
 const info=$('chatNotice'),form=$('compose'),feed=$('feed')
 form.hidden=true
 if(!db||!verified()||!nick){info.textContent=issue||(!db||pending?'Łączenie…':!verified()?'Zaloguj się na potwierdzone konto, aby wejść na czat.':'Wybierz pseudonim w garażu, aby pisać na czacie.');return}
 const q=F.collection(db,'s17chat3d'),v=rev,id=user.uid
 const valid=()=>still(v)&&id===user?.uid
 info.textContent='Łączenie z czatem 3D…'
 stop=F.onSnapshot(F.query(q,F.orderBy('time','desc'),F.limit(60)),snap=>{
  if(!valid())return
  const down=feed.scrollHeight-feed.scrollTop-feed.clientHeight<50
  feed.replaceChildren()
  for(const doc of snap.docs.slice().reverse()){
   const m=doc.data(),line=document.createElement('div'),b=document.createElement('b'),t=document.createElement('time'),s=document.createElement('span')
   b.textContent=m.nick;t.textContent=m.time?.toDate?.().toLocaleString('pl-PL')||'Wysyłanie…';s.textContent=m.body
   line.append(b,t,s);feed.append(line)
  }
  info.textContent=snap.empty?'Rozpocznij rozmowę w padoku 3D.':'Padok 3D • ostatnie wiadomości'
  form.hidden=false;if(down)feed.scrollTop=feed.scrollHeight
 },()=>{if(valid()){info.textContent='Czat niedostępny. Sprawdź połączenie i regułę s17chat3d.';form.hidden=true}})
 form.onsubmit=async e=>{
  e.preventDefault();const input=$('body'),body=input.value.trim(),btn=$('send')
  if(!valid()||btn.disabled||!body||body.length>350)return
  btn.disabled=input.disabled=true
  try{await F.addDoc(q,{nick,body,time:F.serverTimestamp()});input.value='';feed.scrollTop=feed.scrollHeight}
  catch{info.textContent='Wysyłanie nie powiodło się. Spróbuj ponownie.'}
  finally{btn.disabled=input.disabled=false;input.focus()}
 }
}
function draw(){
 if(stop)stop();stop=null;rev++
 const [a,b]=location.hash.slice(1).split('/')
 if(slugs.includes(a)){location.replace(game(slugs.indexOf(a)));return}
 tab=routes.includes(a)?a:'start';idx=Math.max(0,slugs.indexOf(b))
 $('nav').innerHTML=routes.map(t=>'<a href="#'+t+'" '+(tab===t?'class="on" aria-current="page"':'')+'>'+t+'</a>').join('')
 const screens={start:home,tory:tracks,bolid:garage,wyniki:results,historia:history,konto:account,
 czat:()=>card('Czat　 /　 Wyłącznie Genesis 3D','<div class="line"><b id="chatNotice" role="status"></b><a class="link" href="#konto">Konto kierowcy →</a></div><div id="feed" role="log"></div><form id="compose" hidden><div class="flex"><input id="body" aria-label="Wiadomość" placeholder="Napisz wiadomość do kierowców 3D…" maxlength="350" required><button id="send">Wyślij</button></div></form>'+note('Do 350 znaków • ostatnie 60 wiadomości.')),
 pomoc:()=>'<div class="cols">'+card('Pierwsze okrążenie','<h3>Testy na Sylvaris</h3>'+note('Wybierz „Jazda swobodna”. Kliknij „Dopasuj do toru” albo „Ustaw ręcznie”, a potem „Wyjedź na tor”. Zaloguj się i ustaw pseudonim przed startem, żeby trafić do TOP 50. Przy pauzie przycisk Padok prowadzi z powrotem do menu.')+launch(0))+card('Domyślne sterowanie',row('Gaz i hamulec','↑ / ↓')+row('Skręt','← / →')+row('Wyższy i niższy bieg','A / S')+row('Kamera i pauza','C / P')+row('Zgłoszenie pit stopu','Q')+note('Wybierz Ultra w ustawieniach obrazu, aby zobaczyć pełne cieniowanie. Tryb Auto dostosowuje rozdzielczość.'))+'</div>'}
 $('page').innerHTML=screens[tab](idx);status()
 if($('pick'))$('pick').onchange=e=>location.hash=tab+'/'+slugs[e.target.value]
 if($('board'))listen(idx)
 if(tab==='czat')chat()
 login()
}
async function connect(){
 if(local||frame){issue=local?'Tryb lokalny. Funkcje online są dostępne na stronie gry.':'Otwórz grę w osobnej karcie, aby połączyć konto.';draw();return}
 try{
 const [sdk,cfg]=await Promise.all([import('./konto/padok.js'),fetch('./konto/konfiguracja.json',{cache:'no-store'}).then(r=>r.json())])
 const app=sdk.app.initializeApp(cfg);A=sdk.A;F=sdk.F;auth=A.getAuth(app);db=F.getFirestore(app);auth.languageCode='pl'
 A.onAuthStateChanged(auth,async u=>{
  const id=++profileRev;user=u;nick='';pending=!!verified();status()
  if(tab==='czat'||tab==='konto')draw()
  if(pending){
   try{const prof=await F.getDoc(F.doc(db,'zawodnicy',u.uid));if(id!==profileRev)return;nick=prof.data()?.nick||''}catch{if(id!==profileRev)return}
   pending=false;status();if(tab==='czat')draw()
  }
 });draw()
 }catch{issue='Połączenie niedostępne. Odśwież stronę, aby spróbować ponownie.';draw()}
}
$('carNo').textContent=Math.min(99,Math.max(1,parseInt(read('num9',17))||17))
addEventListener('hashchange',()=>{draw();scrollTo(0,0)})
addEventListener('pagehide',()=>{rev++;if(stop)stop()})
addEventListener('pageshow',e=>{if(e.persisted)draw()})
draw();connect()
})()
