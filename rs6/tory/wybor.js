const titles=['GRAŃ','WIR','TURNIA'], place=titles[raceID]
document.querySelector('#title').innerHTML=place+'<em>.</em>'
document.querySelector('#meta').textContent=['Alpejska pętla','Dolina prędkości','Górskie serpentyny'][raceID]+'　/　'+(route.length/1000).toFixed(3).replace('.',',')+' km　/　'+turns.length+' zakr.'
legend4.forEach(({points:route},n)=>{
 const el=document.createElement('button')
 const pts=route.map(p=>p.slice(0,2).map(Math.round).join(',')).join(' ')
 el.className=raceID===n?'current':''
 el.innerHTML='<svg viewBox="-80 -890 1080 1390"><path d="M'+pts+' Z" fill="none" stroke="currentColor" stroke-width="57" stroke-linejoin="round"/><circle cx="0" cy="0" r="73" fill="#ff3455"/></svg>'+titles[n]
 el.onclick=()=>{if(n!==raceID){location.hash=['gran','wir','turnia'][n];location.reload()}}
 document.getElementById('switcher').appendChild(el)
})
onhashchange=()=>location.reload()
