const place=titles[raceID]
document.querySelector('#title').innerHTML=place+'<em>.</em>'
document.querySelector('#meta').textContent=bios[raceID]+'　/　'+(route.length/1000).toFixed(3).replace('.',',')+' km　/　'+turns.length+' zakr.'
function bounds7(p){
 const x=p.map(v=>v[0]),z=p.map(v=>v[1]),a=Math.min(...x),b=Math.min(...z)
 return [a,b,Math.max(...x)-a,Math.max(...z)-b]
}
const [bx7,bz7,bw7,bh7]=bounds7(route)
const catalog7=document.createElement('dialog')
catalog7.id='catalog7'
document.body.append(catalog7)
catalog7.innerHTML='<header><b>KALENDARZ　/　10 TORÓW</b><button onclick="catalog7.close()">Zamknij ×</button></header><div></div>'
legend4.forEach(({points:p,length},n)=>{
 const el=document.createElement('button'),[a,b,w,h]=bounds7(p)
 const svg='<svg viewBox="'+[a-65,b-65,w+130,h+130].join(' ')+'"><path d="M'+p.map(v=>v.slice(0,2).map(Math.round).join(',')).join(' ')+' Z" fill="none" stroke="currentColor" stroke-width="36" stroke-linejoin="round"/><circle cx="0" cy="0" r="48" fill="#ff3455"/></svg>'
 el.className=raceID===n?'current':''
 el.innerHTML=svg+'<b>'+titles[n]+'</b><small>'+bios[n]+'<br>'+(length/1000).toFixed(3)+' km</small>'
 el.onclick=()=>{if(n!==raceID){if(typeof started!='undefined'&&started&&!confirm('Zakończyć sesję i zmienić tor?'))return;location.hash=slugs[n]}catalog7.close()}
 catalog7.lastChild.append(el)
 if(n===raceID)document.getElementById('switcher').innerHTML='<button onclick="catalog7.showModal()">'+svg+'<span>WYBIERZ TOR　/　'+String(n+1).padStart(2,'0')+' z 10</span>　⌄</button>'
})
onhashchange=()=>location.reload()
