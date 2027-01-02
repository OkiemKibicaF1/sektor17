// Parametric shell in metres. The three rigid nodes retain independent crash and suspension motion.
const foil81=pearl.clone(),rim81=machined.clone()
{
for(const o of [...sprung.children])if(o.isMesh&&o.material.map!==mirrorRT.texture)sprung.remove(o)
wingF.clear();wingR.clear()
const skin81=(p,m,f,a=40,b=16)=>{let o=skin(m,a,b,f);p.add(o);return o}
const form=(m,rows,n=.58,p=sprung)=>{
 const cr=new T.CatmullRomCurve3(rows.map(([z,y,w])=>V(z,y,w)),false,'catmullrom',.31)
 const cr2=new T.CatmullRomCurve3(rows.map(([z,y,w,h,x=0])=>V(h,x,0)),false,'catmullrom',.31)
 const f=x=>Math.sign(x)*abs(x)**n
 function surface(u,v){
 const k=cr.getPoint(u),b=cr2.getPoint(u)
 return [b.y+k.z*f(cos(v*TAU)),k.y+b.x*f(sin(v*TAU)),k.x]
 }
 skin81(p,m,surface,rows.length*5,40)
 return surface
}
const beam=(m,a,b,r)=>tube(sprung,m,a,b,r,12)
const line=(m,a,r)=>sprung.add(cord(m,a,r))
const nose=form(pearl,[[-2.866,.396,.001,.001],[-2.856,.404,.126,.063],[-2.829,.41,.151,.078],[-2.72,.423,.157,.082],[-2.15,.471,.18,.091],[-1.88,.481,.193,.094],[-1.823,.488,.196,.1],[-1.754,.558,.207,.139],[-1.695,.57,.213,.147],[-1.24,.583,.239,.159],[-.81,.577,.285,.178],[-.56,.55,.335,.207],[-.479,.538,.337,.206],[-.467,.525,.33,.2]],.43)
form(carbon,[[-2.21,.29,.12,.021],[-1.4,.267,.16,.03],[-.58,.223,.275,.065],[-.22,.13,.357,.076],[1.3,.16,.23,.09],[2.18,.245,.15,.12]])
form(polar,[[-.51,.515,.32,.196],[-.38,.486,.338,.164],[.25,.481,.328,.165],[.54,.48,.298,.182]])
form(pearl,[[.269,.641,.274,.14],[.35,.67,.316,.172],[.61,.683,.33,.207],[1.01,.604,.296,.22],[1.48,.494,.214,.193],[1.93,.412,.132,.124],[2.04,.399,.108,.103]])
const spine=form(pearl,[[.342,1.094,.143,.126],[.42,1.091,.167,.155],[.62,1.033,.174,.198],[.93,.92,.16,.25],[1.18,.86,.129,.232],[1.45,.747,.086,.209],[1.76,.573,.052,.151],[1.94,.488,.025,.073]],.81)
skin81(sprung,pearl,(u,v)=>{let x=sin(TAU*u),y=cos(TAU*u);return [x*(.147-y*.039)*(1-.22*v),1.093+.136*y*(1-.23*v),.34-.031*sin(v*PI)]},56,8)
oval(sprung,jet,0,1.083,.34,.124,.113,.016)
beam(black,[0,1.23,.48],[0,1.312,.48],.026)
beam(foil81,[-.193,1.306,.48],[.193,1.306,.48],.033)
beam(carbon,[0,.721,-1.34],[0,.959,-1.36],.0035)
beam(black,[0,.735,-1.34],[0,.754,-1.34],.012)
const blade=(p,m,width,z,y,chord,lift,camber=0,inside=0)=>{
 for(const s of [-1,1])skin81(p,m,(u,v)=>{
 const a=v*TAU,t=(1-cos(a))/2
 return [s*(inside+(width-inside)*u),y+lift*t*t+camber*u*u+sin(a)*.009,z+chord*t+.038*u*u]
 },32,20)
}
const wrap11=(surface,m,s,a,b,c,d,thick=.005)=>skin81(sprung,m,(u,v)=>{
 let [x,y,z]=surface(a+(b-a)*(s<0?u:1-u),(s>0?0:.5)+s*(c+(d-c)*v))
 return [x+s*thick,y,z]
},54,24)
for(let s of [-1,1]){
 wrap11(spine,redTrim,s,.015,.87,.129,.15)
 wrap11(spine,carbon,s,.29,.88,-.118,-.09)
 for(let j=0;j<4;j++)skin81(sprung,black,(u,v)=>[s*(.322+.042*v-.035*u),.657+.068*v-.018*j,.54+.074*j+.033*u+.08*v],12,4)
 for(let j=0;j<3;j++)skin81(wingF,j===1?pearl:polar,(u,v)=>[s*(.496+.446*u),.213+.046*j+.023*u+.047*v-.047*sin(PI*u),-3.001+.032*j+.102*v+.052*u],32,8)
 for(let j=0;j<4;j++)skin81(wingF,carbon,(u,v)=>[s*(.36+j*.154+.03*u),.047+.066*v+.066*u*u,-2.974+.405*u],18,4)
 skin81(wingF,pearl,(u,v)=>[s*(.921-.056*v-.034*u),.18+.205*v-.034*u,-2.974+.31*u+.036*v],24,8)
 skin81(wingF,polar,(u,v)=>[s*(.447+.241*u),.238+.099*v-.038*sin(u*PI),-2.838+.079*v],32,6)
 skin81(wingR,carbon,(u,v)=>[s*(.571+.013*v),.351+.185*v,2.025+.32*u-.118*v],24,8)
 beam(carbon,[.143*s,.45,1.81],[.085*s,.931,2.066],.021)
 beam(black,[.079*s,.906,2.03],[.055*s,1.048,2.143],.012)
 for(let j=0;j<3;j++)skin81(sprung,carbon,(u,v)=>[s*(.482+j*.108+.041*u),.106+.274*v*(1-.5*u),-.85+.386*u+.085*v+.05*j],22,6)
}
for(let s of [-1,1])skin81(sprung,redTrim,(u,v)=>{let [x,y,z]=nose(.06+.81*u,.25+s*(.164+.024*v));return [x+.003*s,y+.003,z]},90,6)

blade(wingF,carbon,.976,-3.035,.089,.51,.048,.016)
blade(wingF,foil81,.954,-3.013,.111,.33,.042,.026,.186)
blade(wingF,foil81,.952,-2.81,.152,.181,.06,.027,.221)
blade(wingF,foil81,.938,-2.69,.211,.12,.054,.041,.262)
blade(wingF,carbon,.942,-2.609,.251,.049,.022,.04,.282)
blade(wingR,carbon,.587,1.948,.547,.325,.099)
blade(wingR,carbon,.591,1.939,.914,.289,.132)
blade(wingR,carbon,.591,2.104,1.022,.127,.146)
blade(wingR,carbon,.6,2.214,1.154,.02,.023)
for(let s of [-1,1]){
 form(pearl,[[-2.837,.24,.011,.145,s*.137],[-2.796,.238,.017,.15,s*.14],[-2.53,.239,.013,.13,s*.143],[-2.5,.251,.002,.122,s*.146]],.32,wingF)
 skin81(wingF,pearl,(u,v)=>[s*(.954+.025*sin(PI*u)),.094+v*(.135+.11*u+.052*sin(PI*u)),-3.019+u*.557+.026*v])
 skin81(wingF,carbon,(u,v)=>[s*(.946+v*.063),.092+.015*u,-3.03+.581*u])
 for(let i=0;i<2;i++)skin81(wingF,foil81,(u,v)=>[s*(.642+.299*u),.261+.05*i+.068*v-.058*sin(PI*u),-2.962+.146*v+.055*u])
 beam(carbon,[s*.116,.394,1.75],[s*.14,.595,2.117],.028)
 skin81(wingR,pearl,(u,v)=>[s*(.594+.008*sin(u*PI)),.384+.803*v,2.086+.25*u-.226*v+.16*u*v+.085*(1-v)**3])
 for(let i=0;i<4;i++)skin81(wingR,carbon,(u,v)=>[s*.605,1.144-.039*i+.01*v-.035*u,1.928+.234*u+.015*i])
 for(let i=0;i<5;i++)skin81(wingR,carbon,(u,v)=>[s*.6,.281+.209*v,2.154+.042*i+.014*u-.033*v])
 for(const z of [-1.69,1.73]){
  for(let y of [.244,.465])for(let f of [-1,1])beam(carbon,[s*.145,y+.071,z+f*.46],[s*.728,y,z],.019)
  beam(carbon,[s*.172,.278,z+.278],[s*.702,.495,z],.016)
  beam(machined,[s*.151,.424,z+.18],[s*.689,.381,z+.063],.01)
 }
 beam(carbon,[s*.149,.374,1.73],[s*.78,.36,1.73],.039)
 line(pearl,[[.283*s,.693,-.667],[.316*s,.707,-.405],[.315*s,.711,.069],[.292*s,.754,.31],[.209*s,.78,.453]],.062)
 line(foil81,[[s*.212,.711,-1.68],[s*.269,.716,-.826],[s*.33,.76,-.424],[s*.34,.778,.153]],.009)
 beam(pearl,[s*.297,.669,-.47],[s*.558,.807,-.752],.018)
 oval(sprung,pearl,s*.591,.785,-.766,.142,.062,.072)
 box(sprung,black,s*.591,.787,-.701,.225,.098,.03)
 const side=form(pearl,[[-.388,.492,.239,.167,s*.57],[-.318,.482,.281,.21,s*.568],[-.103,.458,.304,.245,s*.563],[.242,.439,.321,.263,s*.548],[.684,.391,.297,.243,s*.501],[1.135,.299,.229,.173,s*.387],[1.48,.268,.181,.145,s*.277],[1.844,.259,.093,.092,s*.212]],.59)
 skin81(sprung,pearl,(u,v)=>{let a=u*TAU,f=x=>Math.sign(x)*abs(x)**.59;return [s*.57+.227*f(cos(a))*(1-.13*v),.498+.157*f(sin(a))*(1-.22*v),-.388-.019*sin(v*PI)]},48,9)
 form(jet,[[-.412,.498,.001,.001,s*.57],[-.408,.498,.198,.124,s*.57],[-.35,.498,.208,.129,s*.57]],.6)
 wrap11(side,redTrim,s,.16,.795,-.044,.018)
 wrap11(side,redTrim,s,.065,.855,-.111,-.081)
 wrap11(side,carbon,s,.07,.907,-.176,-.114)
 wrap11(side,redTrim,s,.109,.762,.113,.126)
 for(let j=0;j<3;j++)wrap11(side,jet,s,.498+.046*j,.52+.046*j,.143,.233)
 skin81(sprung,carbon,(u,v)=>[s*(.804+.064*u-.099*v),.244+.447*v,-.559+.184*u+.206*v],24,16)
 skin81(sprung,pearl,(u,v)=>[s*(.739-.389*u),.688+.036*sin(PI*u),-.356+.11*v+.096*u],32,6)
 tube(sprung,titanium,[s*.449,.408,1.052],[s*.423,.418,1.325],.05,32)
 tube(sprung,jet,[s*.423,.418,1.32],[s*.422,.418,1.331],.042,32)

 skin81(sprung,carbon,(u,v)=>[s*(.29+(.58-.23*u)*v),.104+.078*u**4,-.746+u*2.39+.124*v])
 skin81(sprung,pearl,(u,v)=>[s*(.849-.117*v+.063*sin(v*PI)),.109+v*.518,-.555+.205*u+.098*v])
 for(let i=0;i<5;i++)skin81(sprung,polar,(u,v)=>[s*(.315+.109*v),.702-.016*i+.02*sin(v*PI),.407+.065*i+.028*u+.037*v])
}
for(let j=-4;j<=4;j++)skin81(sprung,carbon,(u,v)=>[j*(.124+.011*u),.072+v*(.068+.147*u*u),1.61+.671*u])
skin81(sprung,carbon,(u,v)=>[(v-.5)*1.13,.14+.147*u*u,1.61+.671*u])
tube(sprung,titanium,[0,.42,1.86],[0,.465,2.246],.073,48)
tube(sprung,jet,[0,.461,2.229],[0,.465,2.25],.065,48)
box(sprung,polar,0,.259,2.279,.127,.188,.072)
for(let i=-2;i<=2;i++)for(let j=0;j<7;j++)oval(sprung,ledTail,i*.021,.198+j*.021,2.319,.008,.008,.005)
for(const w of wheels){
 let side=Math.sign(w.position.x),x=side*((w.position.z<0?.335:.42)/2+.033)
 for(let o of w.userData.spokes.children)o.material=rim81
 for(let o of w.userData.blur.children)if(o.material===black)o.material=rim81
 for(let o of w.userData.rotor.children)if(o.material===gold)o.material=machined
 hoop(w,rim81,x,0,0,.198,.007).rotation.y=PI/2
}
for(const v of [.36,.65]){line(polar,Array.from({length:28},(_,k)=>{let [x,y,z]=nose(v,k/54);return [x,y+.001,z]}),.0014)}
for(let s of [-1,1]){for(let j=0;j<4;j++)oval(sprung,machined,s*.144,.53+.01*j,-2.61+.102*j,.004,.004,.004)
 line(carbon,[[.687*s,.268,-.641],[.77*s,.238,-.495],[.82*s,.191,-.255],[.834*s,.164,.16]],.011)
 skin81(sprung,carbon,(u,v)=>[s*(.214+.68*v),.078+.033*v,-.596+u*1.72+.102*v])}
{
const side11=tex(canvas(1024,1024,g=>{
 g.translate(512,512);g.textAlign='center'
 for(let r of [326,339,449,466]){g.strokeStyle=r==449?'#e4bc35':'#4a4947';g.lineWidth=r==449?6:3;g.beginPath();g.arc(0,0,r,0,TAU);g.stroke()}
 for(let j=0;j<4;j++){
 g.rotate(PI/2);
 g.fillStyle='#ffd44c';g.font='italic 1000 59px Arial'
 g.fillStyle='#e7e1d7';g.fillRect(208,-346,20,20)
 }
}),false)
for(let w of wheels){
 let s=Math.sign(w.position.x),d=w.userData,r=w.position.z<0?.1675:.21
 d.ring.material.map=side11;d.ring.material.needsUpdate=true
 d.ring.position.x=s*(r+.021);d.ring.scale.set(.716,.716,1)
 d.spokes.clear()
 for(let j=0;j<12;j++){
  const a=j*TAU/12
  for(let f of [-1,1])tube(d.spokes,rim81,[s*(r+.054),.05*cos(a),.05*sin(a)],[s*(r+.035),.212*cos(a+f*.102),.212*sin(a+f*.102)],.008,8)
  oval(d.spokes,machined,s*(r+.045),.187*cos(a),.187*sin(a),.005,.006,.006)
 }
 hoop(d.rotor,rim81,s*(r+.036),0,0,.207,.009).rotation.y=PI/2
 hoop(d.rotor,black,s*(r+.057),0,0,.052,.009).rotation.y=PI/2
 const nut=mesh(d.rotor,cube,black)
 nut.geometry=new T.CylinderGeometry(.036,.036,.047,6);nut.material=s<0?scarlet:aqua;nut.position.x=s*(r+.052);nut.rotation.z=PI/2
 oval(d.rotor,jet,s*(r+.077),0,0,.002,.019,.019)
}
}

slick.roughness=.65
}