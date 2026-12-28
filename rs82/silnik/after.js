// Floodlit valley, with cool and amber strips fixed to the pit buildings.
const night5={value:0},led5=flat(0xffffff),hot5=flat(0xffffff),cool5=flat(0xffffff)
for(let d=-220;d<215;d+=15){
 block(d,-15.99,13.43,.16,.135,14.96,cool5)
 block(d,-17.17,2.77,.16,.16,14.93,hot5)
 for(let j=0;j<6;j++)block(d+j*2.35-6,-16.31,13.17,.33,.16,1.62,led5)
 for(let j=0;j<4;j++)block(d+j*3.7-5,22.58,3.21,.22,.11,3.1,led5)
 block(d,17.87,10.43,.11,.14,14.95,hot5)
 block(d,20.36,5.38,.11,.16,14.94,cool5)
}
for(let s of [-1,1])for(let i=0;i<L;i+=8){
 const t=s*(profile(i,s)-.28)
 if(s>0&&abs(gap(i,0))>164&&abs(gap(i,0))<275)continue; if(abs(gap(i,0))<218)block(i,t,.8,.09,.08,7.89,s<0?cool5:hot5)
 else if(i%24===0){block(i,t,.63,.1,.18,1.26,cool5);block(i+1.6,t,.63,.1,.18,.5,led5)}
}
bake()
const duskMaterials=[gallery,crowd,canopy,white,steel,cement,stone,grass,turf,sand,aluminium,redBand,graphite,runoff,glass,facade,stripPaint,...ads,...pines]
const palette5=duskMaterials.map(m=>m.color.clone())
const shadows5=flat(0x040913,{transparent:true,opacity:.38,depthWrite:false,map:tex(canvas(128,128,(g,w,h)=>{
 const a=g.createRadialGradient(64,64,5,64,64,64);a.addColorStop(0,'#000');a.addColorStop(.49,'#000b');a.addColorStop(1,'#0000');g.fillStyle=a;g.fillRect(0,0,w,h)
}))})
const contact5=mesh(shell,unit,shadows5,0,.044,-.19);contact5.rotation.x=-PI/2;contact5.scale.set(3.35,7.55,1)
function floodlights(on){
 night5.value=+on
 led5.color.setScalar(on?4:.83);cool5.color.setRGB(...(on?[.035,1.67,2.75]:[.06,.34,.39]));hot5.color.setRGB(...(on?[3,.24,.055]:[.78,.09,.01]))
 duskMaterials.forEach((m,i)=>{m.color.copy(palette5[i]);if(on)m.color.multiplyScalar(m===gallery?.103:m===crowd?.12:m===facade?.58:.51)})
 rsFlare.opacity=on?.78:.66
 for(const l of rsLamps)l.scale.set(on?13:10,on?9:7,1)
 pearl.envMapIntensity=on?1.14:.7;lagoon.envMapIntensity=on?1.37:.91
 if(!on)return
 sunAxis.copy(V(-35,92,-42));sun.color.setHex(0xc5deff);sun.intensity=2.21;glow.material.opacity=0
 const hemi=scene.children.find(o=>o.isHemisphereLight)
 hemi.color.setHex(0x738dd0);hemi.intensity=.91
 fillLight.intensity=.96;scene.fog.color.setHex(0x17223f);scene.fog.density=.0035
 for(const m of trees)m.color.setHex(0x4c5c7a)
 rsBlue.value=1;rsLed.color.setScalar(5);rsTrim.color.setRGB(.2,1.05,1.3)
}
for(const m of [sky.material,asphalt]){
 const previous=m.onBeforeCompile
 m.onBeforeCompile=function(shader){
 previous(shader);shader.uniforms.night5=night5
 let src='uniform float night5;\n'+shader.fragmentShader
 if(m===sky.material){
 src=src.replace('#include <opaque_fragment>',`
 float h5=max(0.,vMapUv.y-.333);
 vec3 twilight=mix(vec3(.35,.06,.021),vec3(.019,.027,.10),smoothstep(.0,.109,h5));
 twilight=mix(twilight,vec3(.001,.002,.018),smoothstep(.074,.36,h5));
 vec3 sky5=twilight*(.28+skyLuma*1.6);
 outgoingLight=mix(outgoingLight,sky5,night5);
 #include <opaque_fragment>`)
 }else{
 src=src.replace('#include <opaque_fragment>',`
 if(night5>.5){
 float lane5=abs(vMapUv.x-.5)*2.;
 float stone5=clamp(a1.g*5.+a2.r*5.,.04,1.);
 float sweep5=.5+.5*cos(vMapUv.y*1.848);
 float lamps5=.15+.85*pow(sweep5,3.);
 float gloss5=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),4.);
 float trace5=abs(lane5-.67+.04*a2.r);
 vec3 ends5=mix(vec3(.04,.62,.94),vec3(1.,.165,.04),step(.5,vMapUv.x));
 vec3 light5=vec3(.48,.68,1.)*lamps5*(.011+.067*lane5);
 light5+=ends5*(.19*exp(-trace5*6.)+.23*pow(lane5,7.))*(.33+.67*sweep5);
 float glint6=pow(max(0.,1.-abs(lane5-.68+.28*(stone5-.5))),18.);
 outgoingLight=outgoingLight*.29+light5*stone5*(.44+gloss5)+glint6*lamps5*gloss5*stone5*vec3(.195,.204,.24);
 }
 #include <opaque_fragment>`)
 }
 shader.fragmentShader=src
 }
}
