(async function(){
 const status=document.getElementById('cloudStatus'),btn=document.getElementById('cloudBtn'),del=document.getElementById('cloudDelete')
 const msg=t=>status.textContent=t
 if(window.top!==window.self){msg('Konto działa po otwarciu gry w osobnej karcie.');return}
 if(location.protocol!=='https:'&&!['localhost','127.0.0.1'].includes(location.hostname))return
 try{
 const res=await fetch('./konto/konfiguracja.json',{cache:'no-store'})
 if(!res.ok)throw Error('config')
 const cfg=await res.json()
 if(!cfg.projectId||!cfg.apiKey)return;document.getElementById('account').hidden=false
 const {app,A,F}=await import('./padok.js')
 const project=app.initializeApp(cfg),auth=A.getAuth(project),db=F.getFirestore(project)
 const track=slugs[circuit21],noCloud='Brak synchronizacji. Nadal możesz trenować lokalnie.'
 let current=null,record=Infinity,ready=false,writing=false,driverNick='',waiting=Infinity,sessionId=0
 // One short-lived status per driver. Timing is independent of personal records.
 let seen30=null,report30='',sent30=0,lap30=0,best30=0,parts30=[0,0,0]
 function sync30(){
  if(seen30!==car){seen30=car;lap30=best30=0;parts30=[0,0,0];report30=''}
 }
 function pulse30(force=false){
  if(!current||!ready||!driverNick||document.hidden||!navigator.onLine||auth.currentUser?.uid!==current.uid)return
  sync30()
  const state=!started||demo?'garage':car.finished?'finish':paused?'pause':car.pit?'pit':'drive'
  const now=Date.now(),key=driverNick+state
  if(!force&&now-sent30<48000&&(key===report30||now-sent30<2500))return
  sent30=now;report30=key
  const data={state,track,seen:F.serverTimestamp(),lap:Math.max(0,car?.lap||0),last:lap30,best:best30,parts:parts30,compound:car?.compound??1}
  F.setDoc(F.doc(db,'s17Online3D',driverNick),data).catch(()=>{report30='';sent30=Date.now()+15000})
 }
 window.addEventListener('s17lap',event=>{
  const ms=event.detail
  if(demo||!current||!ready||!driverNick||!Number.isInteger(ms)||ms<15000||ms>3600000)return
  sync30()
  lap30=ms;best30=best30?Math.min(best30,ms):ms
  parts30=car.splits.slice(0,3).map(v=>Math.floor(v*1000))
  if(parts30.length!==3||parts30.some(v=>!Number.isInteger(v)||v<=0))parts30=[0,0,0]
  pulse30(true)
  if(navigator.onLine&&auth.currentUser?.uid===current.uid)F.addDoc(F.collection(db,'s17Laps3D'),{nick:driverNick,track,ms,parts:parts30,lap:car.lap,compound:car.compound,seen:F.serverTimestamp()}).catch(()=>{})
 })
 setInterval(()=>pulse30(),1800)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)pulse30(true)})
 window.addEventListener('online',()=>pulse30(true))
 const epoch='rs30',hist=document.getElementById('cloudTimes')
 const path=(uid,physics=epoch)=>F.doc(db,'trening',uid,physics,track)
 const profile=uid=>F.doc(db,'zawodnicy',uid)
 const claim=nick=>F.doc(db,'pseudonimy',nick)
 const target=nick=>F.doc(db,'klasyfikacja',epoch,'tory',track,'wyniki',nick)
 const fmt=ms=>clock(ms/1000+.0000001)
 auth.languageCode='pl'
 const el=id=>document.getElementById(id),panel=el('mailPanel'),mail=el('mailAddress'),pass=el('mailPassword'),send=el('verifyMail'),check=el('checkMail')
 const nickForm=el('nickForm'),nickInput=el('nickInput'),nickName=el('nickName'),nickSave=el('nickSave')
 const dialog=el('rankDialog'),rankRows=el('rankRows'),rankStatus=el('rankStatus'),rankOwn=el('rankOwn')
 const pending=u=>u?.providerData?.some(p=>p.providerId==='password')&&!u.emailVerified
 function show(){msg((driverNick?'Konto zawodnika':'Konto prywatne')+' • '+place+' • '+(record===Infinity?'bez rekordu':fmt(record)))}
 function renderName(){
  nickName.hidden=!driverNick;nickName.textContent=driverNick
  nickForm.hidden=!current||pending(current)||!!driverNick
  rankOwn.textContent=current&&driverNick?'Twój rekord • '+driverNick+' • '+(record===Infinity?'—':fmt(record)):'Zaloguj się i wybierz pseudonim, aby dołączyć.'
 }
 let rankRequest=0
 async function refreshRanking(){
  rankRows.replaceChildren();const req=++rankRequest
  el('rankRefresh').disabled=true;rankStatus.textContent='Wczytywanie…'
  try{
   const q=F.query(F.collection(db,'klasyfikacja',epoch,'tory',track,'wyniki'),F.orderBy('ms','asc'),F.limit(50))
   const result=await F.getDocs(q)
   if(req!==rankRequest)return
   rankRows.replaceChildren()
   let pos=0,displayPos=0,prior=null
   result.forEach(snap=>{
    const d=snap.data();pos++
    if(d.ms!==prior)displayPos=pos
    prior=d.ms
    const row=document.createElement('tr')
    if(d.nick===driverNick)row.className='mine'
    for(const value of [displayPos,d.nick,fmt(d.ms)]){
     const td=document.createElement('td');td.textContent=String(value);row.appendChild(td)
    }
    rankRows.appendChild(row)
   })
   rankStatus.textContent=pos?'Wyniki wczytane • '+pos+' zawodników':'Jeszcze brak czasów. Zostań pierwszym zawodnikiem!'
   renderName()
  }catch{if(req===rankRequest)rankStatus.textContent='Ranking niedostępny. Spróbuj odświeżyć.'}
  finally{if(req===rankRequest)el('rankRefresh').disabled=false}
 }
 el('rankTitle').textContent=place+' • TOP 50'
 el('rankLaunch').hidden=false
 el('rankLaunch').onclick=()=>{renderName();dialog.showModal();refreshRanking()}
 el('rankClose').onclick=()=>dialog.close()
 el('rankRefresh').onclick=refreshRanking

 // Public record mirrors the authenticated private record only after the driver chooses a nickname.
 async function saveRecord(user,nick,ms){
  return F.runTransaction(db,async tx=>{
   const ref=path(user.uid),priv=await tx.get(ref)
   const pubRef=nick?target(nick):null,pub=pubRef?await tx.get(pubRef):null
   const old=priv.exists()?priv.data().ms:Infinity
   // Preserve private and historical data on changes to the site, and don't import local guest records.
   const best=Math.min(old,ms)
   if(best===Infinity)return best
   if(best<old)tx.set(ref,{ms:best})
   if(pubRef&&(!pub.exists()||best<pub.data().ms))tx.set(pubRef,{nick,ms:best})
   return best
  })
 }

 let revision7=0
 for(const evt of ['input','change','click','close'])el('drawer').addEventListener(evt,()=>revision7++,true)
 async function garage7(save){
   if(!current||pending(current)||!ready||!el('drawer').open)return
   const id=sessionId,slot=el('slot').value,rev=revision7
   const ref=F.doc(db,'garaz',current.uid,'rs12',track,'zestawy',slot)
   const info=t=>{if(id===sessionId)el('status7').textContent=place+' • '+slot+' • '+t}
   if(save&&!confirm('Zapisać zestaw '+slot+' na koncie dla toru '+place+'? Poprzedni zestaw w tym miejscu zostanie zastąpiony.'))return
   el('up7').disabled=el('down7').disabled=true
   try{
    if(save){
     readGears();info('Zapisywanie…')
     await F.setDoc(ref,{extra:extras9(),setup:tune.slice(),gears:gearVals.slice(1),tyre:el('compound').selectedIndex})
     info('Zapisano na koncie.')
    }else{
     info('Odczyt…')
     const doc=await F.getDocFromServer(ref)
     if(id!==sessionId)return
     if(!doc.exists())return info('Puste miejsce na koncie.')
     if(rev!==revision7||!el('drawer').open)return info('Zmiana w garażu. Wczytaj ponownie.')
     const {setup,gears:g,tyre}=doc.data()
     if(!Array.isArray(setup)||setup.length!==defs.length||!setup.every(v=>Number.isInteger(v)&&v>=1&&v<=11)||
       !Array.isArray(g)||g.length!==8||!g.every((v,i)=>Number.isInteger(v)&&v>=ratios[i+1]-20&&v<=ratios[i+1]+15&&(!i||v>=g[i-1]+6))||![0,1,2].includes(tyre))return info('Nieprawidłowy zestaw.')
     apply9(doc.data().extra);tune=setup.slice();gearVals=[0,...g];el('compound').selectedIndex=tyre;el('tune').selectedIndex=3;refresh()
     info('Wczytano z konta.')
    }
   }catch{info('Brak synchronizacji. Sprawdź połączenie i reguły bazy.')}
   finally{if(id===sessionId)el('up7').disabled=el('down7').disabled=false}
 }
 el('up7').onclick=()=>garage7(true)
 el('down7').onclick=()=>garage7(false)
 async function session(user){
  el('private7').hidden=true
  el('status7').textContent='Zaloguj się i potwierdź konto, aby synchronizować zestawy.'
  const id=++sessionId
  hist.textContent='';current=user;ready=false;record=Infinity;driverNick='';waiting=Infinity
  btn.hidden=false;del.hidden=true;nickForm.hidden=true;nickName.hidden=true
  panel.hidden=!!user;send.hidden=check.hidden=!pending(user)
  if(user){panel.open=false;pass.value='';mail.value=''}
  btn.textContent=user?'Wyloguj':'Zaloguj przez Google'
  if(!user){msg('Gość • zaloguj się, aby zapisywać rekord toru na koncie.');renderName();return}
  if(pending(user)){msg('Potwierdź adres e-mail, aby zapisywać rekordy.');renderName();return}
  msg('Odczyt konta…')
  try{
   const [snap,prof]=await Promise.all([F.getDoc(path(user.uid)),F.getDoc(profile(user.uid))])
   if(id!==sessionId)return
   if(snap.exists())record=snap.data().ms
   if(prof.exists())driverNick=prof.data().nick
   el('private7').hidden=false
   el('up7').disabled=el('down7').disabled=false
   el('status7').textContent='Prywatny garaż • '+place+' • wybierz A, B lub C.'
   ready=true;pulse30(true);del.hidden=!snap.exists();show();renderName()
   // Only existing cloud times, and only for a driver who has opted in.
   if(id===sessionId&&driverNick&&record!==Infinity)queue(record)
  }catch{if(id===sessionId)msg(noCloud)}
 }
 nickForm.onsubmit=async e=>{
  e.preventDefault()
  const user=current,id=sessionId,nick=nickInput.value.trim().toUpperCase()
  if(!ready||!user||pending(user)||driverNick||!(/^[A-Z0-9_]{3,20}$/.test(nick)))return
  nickSave.disabled=true
  try{
   const chosen=await F.runTransaction(db,async tx=>{
    const ref=profile(user.uid),old=await tx.get(ref)
    if(old.exists())return old.data().nick
    const key=claim(nick),taken=await tx.get(key)
    if(taken.exists())throw Error('taken')
    tx.set(key,{uid:user.uid});tx.set(ref,{nick});return nick
   })
   if(id!==sessionId)return
   driverNick=chosen;pulse30(true);nickInput.value='';renderName();show()
   if(record!==Infinity)queue(record)
  }catch(e){if(id===sessionId)msg(e.message==='taken'?'Ten pseudonim jest zajęty. Wybierz inny.':'Nie udało się utworzyć pseudonimu. Sprawdź połączenie.')}
  finally{nickSave.disabled=false}
 }
 async function queue(ms){
  if(!ready||!current)return
  waiting=Math.min(waiting,ms)
  if(writing)return
  writing=true
  try{
   while(ready&&current&&waiting<Infinity){
    const user=current,id=sessionId,who=driverNick,next=waiting
    waiting=Infinity
    try{
     const best=await saveRecord(user,who,next)
     if(id===sessionId){
      record=best;show();renderName();del.hidden=record===Infinity
      if(dialog.open)refreshRanking()
      if(who!==driverNick&&record!==Infinity)waiting=Math.min(waiting,record)
     }
    }catch{if(id===sessionId)msg(noCloud)}
   }
  }finally{writing=false}
 }
 A.onAuthStateChanged(auth,session)
 async function action(button,task){
  button.disabled=true
  try{await task()}catch(e){
   msg(e.code==='auth/weak-password'||e.code==='auth/password-does-not-meet-requirements'?'Wybierz silniejsze hasło.':e.code==='auth/too-many-requests'?'Spróbuj ponownie później.':'Operacja nie powiodła się. Sprawdź dane i połączenie.')
  }finally{button.disabled=false}
 }
 async function verify(user){
  try{await A.sendEmailVerification(user);msg('Otwórz link w wiadomości, potem kliknij „Sprawdź potwierdzenie”.')}
  catch{msg('Nie wysłano linku. Spróbuj ponownie za chwilę.')}
 }
 send.onclick=()=>action(send,()=>verify(current))
 check.onclick=()=>action(check,async()=>{
  const user=current;await A.reload(user);await A.getIdToken(user,true);if(current===user)await session(user)
 })
 el('mailLogin').onsubmit=e=>{
  e.preventDefault()
  const register=e.submitter===el('registerMail'),address=mail.value.trim(),password=pass.value
  if(register&&password.length<8){msg('Przy rejestracji wpisz co najmniej 8 znaków.');return}
  action(e.submitter||el('registerMail'),async()=>{
   if(register){const result=await A.createUserWithEmailAndPassword(auth,address,password);await verify(result.user)}
   else await A.signInWithEmailAndPassword(auth,address,password)
  })
 }
 el('recoverMail').onclick=()=>{
  if(mail.reportValidity())action(el('recoverMail'),async()=>{
   try{await A.sendPasswordResetEmail(auth,mail.value.trim())}catch(e){if(e.code!=='auth/user-not-found')throw e}
   msg('Jeśli adres ma konto z hasłem, sprawdź pocztę i spam.')
  })
 }
 btn.onclick=async()=>{
  btn.disabled=true
  try{
   if(current)await A.signOut(auth)
   else await A.signInWithPopup(auth,new A.GoogleAuthProvider())
  }catch{msg('Nie udało się zmienić sesji. Sprawdź zgodę na wyskakujące okna i ustawienia logowania.')}
  finally{btn.disabled=false}
 }
 del.onclick=async()=>{
  if(!ready||!current||writing||!confirm('Usunąć rekord tego toru z konta i klasyfikacji? Lokalny czas pozostanie w przeglądarce.'))return
  const user=current,id=sessionId,who=driverNick;ready=false
  try{
   const batch=F.writeBatch(db);batch.delete(path(user.uid))
   if(who)batch.delete(target(who))
   await batch.commit()
   if(id!==sessionId)return
   record=Infinity;del.hidden=true;show();renderName()
   if(dialog.open)refreshRanking()
  }catch{if(id===sessionId)msg('Nie udało się usunąć wyniku.')}
  finally{if(id===sessionId)ready=true}
 }
 window.addEventListener('s17lap',e=>{
  const ms=e.detail
  if(!ready||!current||ms>=record||!Number.isInteger(ms)||ms<15000||ms>3600000)return
  queue(ms)
 })
 }catch{msg('Trening lokalny • synchronizacja niedostępna.')}
})()
