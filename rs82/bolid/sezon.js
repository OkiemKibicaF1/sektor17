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
const nose=form(pearl,[[-2.866,.442,.001,.001],[-2.856,.448,.126,.063],[-2.829,.451,.151,.078],[-2.72,.462,.157,.082],[-2.15,.502,.18,.091],[-1.88,.518,.193,.094],[-1.823,.526,.196,.1],[-1.754,.566,.207,.139],[-1.695,.576,.213,.147],[-1.24,.583,.239,.159],[-.81,.577,.285,.178],[-.56,.55,.335,.207],[-.479,.538,.337,.206],[-.467,.525,.33,.2]],.43)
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
blade(wingF,carbon,.976,-3.035,.089,.51,.048,.016)
blade(wingF,foil81,.954,-3.013,.111,.33,.042,.026,.186)
blade(wingF,foil81,.952,-2.81,.152,.181,.06,.027,.221)
blade(wingF,foil81,.938,-2.69,.211,.12,.054,.041,.262)
blade(wingF,carbon,.942,-2.609,.251,.049,.022,.04,.282)
blade(wingR,carbon,.587,1.948,.547,.325,.099)
blade(wingR,foil81,.591,1.939,.914,.289,.132)
blade(wingR,foil81,.591,2.104,1.022,.127,.146)
blade(wingR,carbon,.6,2.214,1.154,.02,.023)
for(let s of [-1,1]){
 form(pearl,[[-2.837,.271,.011,.158,s*.137],[-2.796,.264,.017,.167,s*.14],[-2.53,.252,.013,.142,s*.143],[-2.5,.251,.002,.122,s*.146]],.32,wingF)
 skin81(wingF,pearl,(u,v)=>[s*(.954+.025*sin(PI*u)),.094+v*(.135+.11*u+.052*sin(PI*u)),-3.019+u*.557+.026*v])
 skin81(wingF,carbon,(u,v)=>[s*(.946+v*.063),.092+.015*u,-3.03+.581*u])
 for(let i=0;i<2;i++)skin81(wingF,foil81,(u,v)=>[s*(.642+.299*u),.261+.05*i+.068*v-.058*sin(PI*u),-2.962+.146*v+.055*u])
 beam(carbon,[s*.116,.394,1.75],[s*.14,.595,2.117],.028)
 skin81(wingR,pearl,(u,v)=>[s*(.594+.008*sin(u*PI)),.384+.803*v,2.086+.25*u-.226*v+.16*u*v+.085*(1-v)**3])
 for(let i=0;i<4;i++)skin81(wingR,polar,(u,v)=>[s*.605,1.144-.039*i+.01*v-.035*u,1.928+.234*u+.015*i])
 for(let i=0;i<5;i++)skin81(wingR,polar,(u,v)=>[s*.6,.281+.209*v,2.154+.042*i+.014*u-.033*v])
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
 const side=form(pearl,[[-.388,.498,.227,.157,s*.57],[-.318,.482,.276,.209,s*.568],[-.103,.458,.304,.245,s*.563],[.242,.439,.321,.263,s*.548],[.684,.391,.297,.243,s*.501],[1.135,.299,.229,.173,s*.387],[1.48,.268,.181,.145,s*.277],[1.844,.259,.093,.092,s*.212]],.59)
 skin81(sprung,pearl,(u,v)=>{let a=u*TAU,f=x=>Math.sign(x)*abs(x)**.59;return [s*.57+.227*f(cos(a))*(1-.13*v),.498+.157*f(sin(a))*(1-.22*v),-.388-.019*sin(v*PI)]},48,9)
 form(jet,[[-.412,.498,.001,.001,s*.57],[-.408,.498,.198,.124,s*.57],[-.35,.498,.208,.129,s*.57]],.6)
 skin81(sprung,foil81,(u,v)=>{let [x,y,z]=side(.113+.646*u,(s===1?0:.5)+s*(.068-.13*u+.017*v));return [x+s*.003,y,z]},50,4)
 skin81(sprung,carbon,(u,v)=>[s*(.29+(.58-.23*u)*v),.104+.078*u**4,-.746+u*2.39+.124*v])
 skin81(sprung,foil81,(u,v)=>[s*(.849-.117*v+.063*sin(v*PI)),.109+v*.518,-.555+.205*u+.098*v])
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
slick.roughness=.69
}
