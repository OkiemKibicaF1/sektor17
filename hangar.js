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
 $('panel').insertAdjacentHTML('beforeend','<div id="mark9"><span>SEKTOR 17　　 /　　 RS 26</span><strong>GENESIS</strong></div>')
 if(location.protocol==='file:')$('account').parentElement.insertAdjacentHTML('afterbegin','<p>Trening lokalny. Logowanie Google, e-mail i klasyfikacja są dostępne po otwarciu gry przez HTTPS.</p>')
})()
