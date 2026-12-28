(async function(){
 const status=document.getElementById('cloudStatus'),btn=document.getElementById('cloudBtn'),del=document.getElementById('cloudDelete')
 const msg=t=>status.textContent=t
 if(window.top!==window.self){msg('Konto działa po otwarciu gry w osobnej karcie.');return}
 if(location.protocol!=='https:')return
 try{
 const res=await fetch('./konto/konfiguracja.json',{cache:'no-store'})
 if(!res.ok)throw Error('config')
 const cfg=await res.json()
 if(!cfg.projectId||!cfg.apiKey)return;document.getElementById('account').hidden=false
 const sdk='https://www.gstatic.com/firebasejs/13.5.1/firebase-'
 const [app,A,F]=await Promise.all(['app','auth','firestore'].map(k=>import(sdk+k+'.js')))
 const project=app.initializeApp(cfg),auth=A.getAuth(project),db=F.getFirestore(project)
 const track=['gran','wir','turnia'][raceID],noCloud='Brak synchronizacji. Nadal możesz trenować lokalnie.'
 let current=null,record=Infinity,ready=false,writing=false
 const epoch='rs6',archive=['rs5','rs4'],hist=document.getElementById('cloudTimes')
 const path=(uid,physics=epoch)=>F.doc(db,'trening',uid,physics,track)
 function show(){msg('Konto RS6 • '+place+' • '+(record===Infinity?'bez rekordu':clock(record/1000+.0000001)))}
 auth.languageCode='pl'
 const el=id=>document.getElementById(id),panel=el('mailPanel'),mail=el('mailAddress'),pass=el('mailPassword'),send=el('verifyMail'),check=el('checkMail')
 const pending=u=>u?.providerData?.some(p=>p.providerId==='password')&&!u.emailVerified
 async function session(user){
  hist.textContent="";current=user;ready=false;record=Infinity;btn.hidden=false;del.hidden=true
  panel.hidden=!!user;send.hidden=check.hidden=!pending(user)
  if(user){panel.open=false;pass.value='';mail.value=''}
  btn.textContent=user?'Wyloguj':'Zaloguj przez Google'
  if(!user){msg('Gość • zaloguj się, aby zapisywać rekord toru na koncie.');return}
  if(pending(user)){msg('Potwierdź adres e-mail, aby zapisywać rekordy.');return}
  msg('Odczyt rekordu…')
  try{
   const snap=await F.getDoc(path(user.uid))
   if(user!==current)return
   if(snap.exists())record=snap.data().ms
   ready=true;del.hidden=!snap.exists();show()
   try{
    const times=await Promise.all(archive.map(async k=>{
     const prior=await F.getDoc(path(user.uid,k))
     return prior.exists()?k.toUpperCase()+'  '+clock(prior.data().ms/1000+.0000001):''
    }))
    if(user===current)hist.textContent=times.some(Boolean)?'Konto • '+times.filter(Boolean).join('   •   '):''
   }catch{if(user===current)hist.textContent='Archiwum konta niedostępne.'}
  }catch{if(user===current)msg(noCloud)}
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
  if(!ready||!current||writing||!confirm('Usunąć rekord tego toru z konta? Lokalny rekord pozostanie w przeglądarce.'))return
  const user=current;ready=false
  try{await F.deleteDoc(path(user.uid));if(user!==current)return;record=Infinity;del.hidden=true;show()}
  catch{msg('Nie udało się usunąć wyniku.')}
  finally{if(user===current)ready=true}
 }
 window.addEventListener('s17lap',async e=>{
  const ms=e.detail,user=current
  if(!ready||!user||writing||ms>=record||!Number.isInteger(ms)||ms<15000||ms>3600000)return
  const ref=path(user.uid);writing=true
  try{
   const best=await F.runTransaction(db,async tx=>{
    const snap=await tx.get(ref)
    if(snap.exists()&&snap.data().ms<=ms)return snap.data().ms
    tx.set(ref,{ms});return ms
   })
   if(user===current){record=best;show();del.hidden=false}
  }catch{if(user===current)msg(noCloud)}
  finally{writing=false}
 })
 }catch{msg('Trening lokalny • synchronizacja niedostępna.')}
})()
