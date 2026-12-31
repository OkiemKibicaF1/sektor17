const place=titles[circuit21]
document.querySelector('#title').innerHTML=place+'<em>.</em>'
document.querySelector('#meta').textContent=bios[circuit21]+'　/　'+(route.length/1000).toFixed(3).replace('.',',')+' km　/　'+turns.length+' zakr.'
function bounds7(p){
 const x=p.map(v=>v[0]),z=p.map(v=>v[1]),a=Math.min(...x),b=Math.min(...z)
 return [a,b,Math.max(...x)-a,Math.max(...z)-b]
}
if(classic21)document.getElementById('title').style.fontSize='clamp(17px,2.2vw,29px)'
const [bx7,bz7,bw7,bh7]=bounds7(route)
const catalog7=document.createElement('dialog')
catalog7.id='catalog7'
document.body.append(catalog7)
catalog7.innerHTML='<header><b>KALENDARZ　/　17 TORÓW</b><button onclick="catalog7.close()">Zamknij ×</button></header><div></div>'
;[10,11,12,13,14,15,16,0,1,2,3,4,5,6,7,8,9].forEach(n=>{
 const {points:p,length}=legend4[n]
 if(n===10||n===0){
 const h=document.createElement('h3');h.textContent=n===10?'SEKTOROWE TORY   /   07':'TRASY AUTORSKIE   /   10'
 catalog7.lastChild.append(h)
 }
 const el=document.createElement('button'),[a,b,w,h]=bounds7(p)
 const svg='<svg viewBox="'+[a-65,b-65,w+130,h+130].join(' ')+'"><path d="M'+p.map(v=>v.slice(0,2).map(Math.round).join(',')).join(' ')+' Z" fill="none" stroke="currentColor" stroke-width="36" stroke-linejoin="round"/><circle cx="0" cy="0" r="48" fill="#ff3455"/></svg>'
 el.className=(circuit21===n?'current ':'')+(n>=10?'classic21':'')
 if(n>=10)el.style.setProperty('--title22','13px')
 el.innerHTML=svg+'<b style="font-size:var(--title22,inherit)">'+titles[n]+'</b><small>'+bios[n]+'<br>'+(length/1000).toFixed(3)+' km</small>'
 el.onclick=()=>{if(n!==circuit21){if(typeof started!='undefined'&&started&&!confirm('Zakończyć sesję i zmienić tor?'))return;location.hash=slugs[n]}catalog7.close()}
 if(n<10){const small=document.createElement('small');small.className='sources21';small.textContent=mixRS12[n][0].map(([key])=>({brazil:'Interlagos',SPA:'Spa',Abu_Dhabi:'Abu Dhabi'}[key]||key[0].toUpperCase()+key.slice(1))).join(' · ');el.append(small)}
 catalog7.lastChild.append(el)
 if(n===circuit21)document.getElementById('switcher').innerHTML='<button onclick="catalog7.showModal()">'+svg+'<span>WYBIERZ TOR　/　'+String(n+1).padStart(2,'0')+' z 17</span>　⌄</button>'
})
onhashchange=()=>location.reload()
