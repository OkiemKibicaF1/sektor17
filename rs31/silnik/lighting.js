const rsBlue={value:0},rsLamps=[],rsLed=flat(0xffffff,{toneMapped:false}),rsTrim=flat(0x5beaff)
for(const m of [sky.material,asphalt]){
 const previous=m.onBeforeCompile
 m.onBeforeCompile=function(shader){
  previous(shader);shader.uniforms.rsBlue=rsBlue
  let code=shader.fragmentShader
  if(m===asphalt)code=code.replace('#include <opaque_fragment>',`
   float phase=vMapUv.y*1.84799568;
   float xroad=vMapUv.x-.5;
   float pool=pow(.5+.5*cos(phase),3.)*(.46+xroad*.82*cos(phase*.5));
   float streak=pow(max(0.,1.-abs(xroad)*1.95),3.)*.06;
   outgoingLight+=rsBlue*(vec3(.39,.67,1.)*diffuseColor.rgb*(.25+pool*3.35)+vec3(.32,.44,.69)*streak);
   #include <opaque_fragment>`)
  else code=code.replace('diffuseColor.rgb=mix(diffuseColor.rgb,warm,uHour);',`
   diffuseColor.rgb=mix(diffuseColor.rgb,warm,uHour);
   float altitude=max(0.,vMapUv.y-.325);
   vec3 blue=mix(vec3(.32,.17,.27),vec3(.014,.055,.21),smoothstep(.0,.19,altitude));
   blue=mix(blue,vec3(.002,.007,.037),smoothstep(.15,.55,altitude));
   blue+=vec3(.95,.28,.072)*exp(-altitude*33.);
   diffuseColor.rgb=mix(diffuseColor.rgb,blue*(.5+skyLuma*1.28),rsBlue);`)
  shader.fragmentShader='uniform float rsBlue;\n'+code
 }
}
const rsFlare=new T.SpriteMaterial({map:haloTex,transparent:true,blending:T.AdditiveBlending,depthWrite:false,color:0xb4e3ff,fog:false,opacity:.75})
for(let i=0;i<L;i+=68){
 const pit=abs(gap(i,0))<250
 for(const s of pit?[-1,1]:[i%136?1:-1]){
 const x=pit&&s>0?24:s*(profile(i,s)+2.4)
 block(i,x,6.65,.18,14.61,.18,steel);block(i+.17,x,14,2.77,.68,.26,graphite);block(i,x,13.43,1.43,.13,.22,steel)
 for(let j=-2;j<=2;j++)block(i,x+j*.492,14,.39,.45,.28,rsLed)
 const lamp=new T.Sprite(rsFlare);lamp.position.copy(at(i,x,14.4));lamp.scale.set(12,9,1);scene.add(lamp);rsLamps.push(lamp)
 }
}
for(let i=0;i<L;i+=17)for(let s of [-1,1])if(s<0||abs(gap(i,0))>265)block(i,s*(profile(i,s)-.1),.59,.08,.115,1.05,rsTrim)
bake()
function rsHour(v,hemi){
 floodlights(false)
 const dusk=v===2;rsBlue.value=+dusk
 rsLed.color.setScalar(dusk?4:.78);rsTrim.color.setRGB(...(dusk?[.23,1.36,2.1]:[.67,.77,.85]))
 if(!dusk){if(v===3)floodlights(true);return}
 sunAxis.copy(V(-35,27,-120));glow.position.copy(sunAxis).normalize().multiplyScalar(1180);glow.material.opacity=.29
 sun.color.setHex(0xffb499);sun.intensity=1.38;hemi.color.setHex(0x98baff);hemi.intensity=1.49
 fillLight.intensity=.87;scene.fog.color.setHex(0x8881ac);scene.fog.density=.00214
 for(const m of trees)m.color.setHex(0xa6b6d6)
}
const sparksRS=Array.from({length:26},(_,j)=>{
 const o=mesh(shell,cube,j%3?rsLed:flat(0xff9023));o.visible=false;o.scale.set(.011,.01,.15);return o
})
function updateRS(c){
 for(const lamp of rsLamps)lamp.visible=!!rsBlue.value&&lamp.position.distanceToSquared(shell.position)<340*340
 for(const [w,d] of [[wingF,c.frontDamage],[wingR,c.rearDamage]]){
 w.visible=d<.76;w.rotation.z=-c.hitSide*d*.105;w.position.y=-d*.069;w.rotation.y=c.hitSide*d*.033
 }
 for(const w of wheels){
 const j=(w.position.z<0?0:2)+(w.position.x>0?1:0)
 w.scale.y=c.flat[j]?.75:1;if(c.flat[j])w.position.y-=.088
 w.rotation.z+=c.arms[j]*Math.sign(w.position.x)*.16
 w.rotation.y+=c.arms[j]*.067
 }
 sparksRS.forEach((o,j)=>{
 o.visible=c.jolt>.08+j*.011
 if(o.visible){let t=1-c.jolt;o.position.set(c.hitSide*(1+.21*sin(j*77)),.05+(.55+.55*sin(j*32))*t,2*t+((session*13+j*.28)%3)-1);o.rotation.x=.22*sin(j)}
 })
}
function inspection(){
 const c=car,parts=[c.frontDamage,c.rearDamage,max(...c.arms),c.motorDamage]
 $('repairs').hidden=demo||c.service>0||(!max(...parts)&&c.life>=99.9)
 $('dmgText').textContent=parts.map((d,i)=>['Przednie skrzydło','Tylne skrzydło','Zawieszenie','Silnik'][i]+' '+Math.round(d*100)+'%').join(' · ')+' · Przebite opony '+c.flat.filter(Boolean).length+' · Serwis unieważni bieżące okrążenie.'
}
