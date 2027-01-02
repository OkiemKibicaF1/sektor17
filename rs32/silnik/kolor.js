const styles6=[
 ['Rosso Veloce','#f40812','#fff5dc'],['Helios','#ff4423','#ffce46'],['Nebula','#5827df','#4cf2fa'],['Glacier','#e3f2ff','#ff3565'],['Vesper','#112340','#fac775'],['Laguna','#08bba8','#ff671c'],['Iskra','#ed233e','#ffdfb1'],['Arktyka','#e6f4ff','#2866ff'],['Zorza','#7d37e9','#ff6daf'],['Grafit','#24303e','#acff1b'],['Słońce','#ffb10a','#141c2c'],['Kobalt','#1664ef','#33ffc6']
]
const base6=$('basePaint'),trim6=$('trimPaint')
const color6=(value,fallback)=>/^#[0-9a-f]{6}$/i.test(value)?value:fallback
const local6=readLocal('paint6',[])||[]
base6.value=color6(local6[0],styles6[0][1]);trim6.value=color6(local6[1],styles6[0][2])
const wings81=$('foil81'),rims81=$('rim81')
wings81.value=color6(local6[2],'#fbfbf6')
rims81.value=color6(local6[3],'#434043')
function repaint6(live=true){
 foil81.color.set(wings81.value);rim81.color.set(rims81.value)
 const body=new T.Color(base6.value),accent=new T.Color(trim6.value)
 for(const m of [lagoon,pearl,paint])m.color.copy(body)
 for(const m of [amber,redTrim,blueRim,dayglow,stripe,goldStripe6])m.color.copy(accent)
 for(const m of [navy,enamel])m.color.copy(body).multiplyScalar(.075).addScalar(.003)
 for(let b of $('swatches').children)b.setAttribute('aria-pressed',String(b.dataset.paint===base6.value+trim6.value))
 if(live){storeLocal('paint6',[base6.value,trim6.value,wings81.value,rims81.value]);if(paused)render()}
}
for(const [name,b,t] of styles6){
 const btn=document.createElement('button');btn.type='button';btn.dataset.paint=b+t;btn.title=name;btn.setAttribute('aria-label',name)
 btn.style.background='linear-gradient(120deg,'+b+' 58%,'+t+' 59%)'
 btn.onclick=()=>{base6.value=b;trim6.value=t;repaint6()}
 $('swatches').appendChild(btn)
}
wings81.oninput=rims81.oninput=base6.oninput=trim6.oninput=()=>repaint6()
repaint6(false)
const history6=$('archives')
function showHistory6(){
 const archive={}
 try{
 for(const key of Object.keys(localStorage)){
 const item=/^RS(\d+)-(\d+)-/.exec(key)
 if(!item||item[1]!== (raceID?"17":"12")||Number(item[2])!==raceID)continue
 let t=JSON.parse(localStorage[key])?.lap
 if(t>0&&Number.isFinite(t))archive[item[1]]=Math.min(t,archive[item[1]]||Infinity)
 }
 }catch{}
 $('localTimes').textContent=Object.keys(archive).reverse().map(k=>'Czas  '+clock(archive[k])).join('   •   ')||'Brak ważnych czasów w tej przeglądarce.'
}
history6.ontoggle=()=>{if(history6.open)showHistory6()}
