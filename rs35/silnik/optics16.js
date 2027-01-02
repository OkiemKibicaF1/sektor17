// Atmosphere in linear colour. Use the same panorama for the bodywork and sky.
for(const bay of bays)bay.map=workshop16
// A continuous panorama stores ridge height, snowline and broken cloud density.
// Only sampled as linear data. World directions keep the landscape fixed on camera cuts.
const weather32=(()=>{
 const W=isHandheld?1024:2048,H=W/4,pixels=new Uint8Array(W*H*4)
 let id=1831+circuit21*854
 const random=()=>((id=Math.imul(id,1664525)+1013904223>>>0)/4294967296)
 const r=new Float32Array(65536)
 for(let i=0;i<r.length;i++)r[i]=random()
 function value(x,y,n){
  const i=floor(x),j=floor(y),a=i%n,b=(i+1)%n,f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g)
  const l=(j&255)*256,h=((j+1)&255)*256
  return mix(mix(r[l+a],r[l+b],u),mix(r[h+a],r[h+b],u),v)
 }
 const ridges=[]
 for(let x=0;x<W;x++){
  const t=x/W
  for(let k=0;k<3;k++){
   let height=0
   for(let j=0;j<7;j++){
    const n=4<<j
    height+=(1-abs(value(t*n,10*k+j,n)*2-1))*.44*Math.pow(.57,j)
   }
   ridges[x*3+k]=height
  }
 }
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const t=x/W,h=y/H,i=(y*W+x)*4
  let v=0
  for(let j=0;j<6;j++){
   const n=8<<j
   v+=value(t*n,h*n*.82,n)*.514*Math.pow(.51,j)
  }
  pixels[i]=255*clamp(v,0,1)
  for(let k=0;k<3;k++)pixels[i+1+k]=255*clamp(ridges[x*3+k],0,1)
 }
 const tex=new T.DataTexture(pixels,W,H)
 tex.wrapS=T.RepeatWrapping;tex.magFilter=tex.minFilter=T.LinearFilter;tex.needsUpdate=true
 return tex
})()

sky.material.customProgramCacheKey=()=>'sky16-'+env16
sky.material.onBeforeCompile=sh=>{
 sh.vertexShader='varying vec3 dome32;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n dome32=mat3(modelMatrix)*position;')
 Object.assign(sh.uniforms,{key32:{value:sunAxis},weather32:{value:weather32},storm32:moisture91,nimbus25:{value:noise25},dusk16:skyUniform,blue16:rsBlue,dark16:night5,base16:{value:skyTex.offset.y+skyTex.repeat.y/3}})
 sh.fragmentShader='varying vec3 dome32;uniform vec3 key32;uniform float storm32;uniform sampler2D weather32,nimbus25;uniform float dusk16,blue16,dark16,base16;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
 #include <map_fragment>
 vec3 src16=diffuseColor.rgb;
 float h16=vMapUv.y-base16;
 float line16=1.-smoothstep(.0,.245,abs(h16));
 ${climate23?`
 vec3 haze23=vec3(${new T.Color(climate23[4]).toArray().join(',')});
 float cloud23=smoothstep(.04,.31,h16);
 src16=mix(haze23,src16,${[13,14].includes(circuit21)?'cloud23':'0.91'});
 ${circuit21===13?'src16=mix(src16,vec3(.54,.61,.69),.49);':''}
 `:''}
 float skyHeight25=max(0.,h16);
 vec2 sky25=vec2(vMapUv.x,skyHeight25*3.1);
 float clouds25=texture2D(nimbus25,sky25).r*.77+texture2D(nimbus25,sky25*3.).r*.23;
 vec2 detail26=sky25*vec2(12.,8.);
 float billow26=texture2D(nimbus25,detail26).r;
 float rim26=texture2D(nimbus25,detail26+vec2(.0,.032)).r;
 clouds25+=(billow26-.5)*.108;
 float veil25=smoothstep(.012,.091,skyHeight25);
 vec3 light25=mix(vec3(.37,.54,.74),vec3(.11,.33,.68),smoothstep(.0,.30,skyHeight25));
 vec3 cumulus25=mix(vec3(.52,.63,.75),vec3(1.38,1.31,1.21),smoothstep(.48,.81,clouds25));
 cumulus25*=clamp(1.+(billow26-rim26)*1.25,.78,1.32);
 vec3 atmosphere25=mix(light25,cumulus25,smoothstep(.414,.65,clouds25));
 src16=mix(src16,atmosphere25,veil25*${circuit21===13?'.32':circuit21===15?'.23':'.57'});
 src16=mix(src16,src16*vec3(.67,.85,1.09),.45*smoothstep(.03,.24,h16));
 float skyRamp31=smoothstep(.0,.17,h16);
 float wisps31=smoothstep(.45,.63,clouds25)*veil25;
 src16=mix(src16,vec3(.84,.9,1.),.14*wisps31);
 src16*=mix(vec3(1.07,1.024,.98),vec3(.84,.98,1.09),skyRamp31);
 float l16=dot(src16,vec3(.25,.65,.1));
 vec3 amber16=vec3(1.,.52,.23);
 vec3 gold16=src16*vec3(1.11,.80,.62)+line16*amber16*.43;
 vec3 violet16=mix(vec3(.032,.039,.159),vec3(.98,.26,.092),line16*line16)*(.23+1.38*l16);
 vec3 darkSky16=mix(vec3(.009,.021,.081),vec3(.62,.101,.038),pow(line16,5.))*(.13+l16*1.65);
 ${env16===14?`
 vec2 block16=vMapUv*vec2(1024.,392.);
 vec2 win16=abs(fract(block16)-.5);
 float bulb16=step(.73,fract(sin(dot(floor(block16),vec2(19.2,45.1)))*452.4));
 float window16=bulb16*(1.-smoothstep(.16,.42,max(win16.x,win16.y)))*(1.-smoothstep(.085,.20,h16))*(1.-smoothstep(.09,.29,l16));
 darkSky16+=window16*vec3(.91,.55,.24);
 violet16+=window16*vec3(.98,.78,.53);`:''}
 diffuseColor.rgb=mix(mix(mix(src16,gold16,dusk16),violet16,blue16),darkSky16,dark16);
 vec3 d32=normalize(dome32);
 vec3 light32=normalize(key32);
 float a32=atan(d32.x,d32.z)/6.2831853+.5;
 float h32=max(.0,d32.y);
 float sun32=max(0.,dot(d32,light32));
 float air32=exp(-h32*5.7);
 vec2 skyUV32=vec2(a32,clamp(.06+sqrt(h32)*.92,.0,1.));
 vec4 field32=texture2D(weather32,skyUV32);
 // Resolve two cloud decks. Stratocumulus at the horizon, smaller sunlit peaks above.
 vec2 flow35=vec2(a32*3.,.13+skyUV32.y*1.74);
 vec2 p35=texture2D(weather32,flow35).rr;
 float wispy35=texture2D(weather32,vec2(a32*7.,.21+.53*h32)).r;
 float density35=field32.r*.72+.22*p35.x+.06*wispy35;
 float top35=smoothstep(.374,.59,density35);
 float billow35=smoothstep(.435,.515,density35+.027*sin(h32*43.+wispy35*6.));
 float deck35=smoothstep(.008,.066,h32)*(1.-smoothstep(.59,.95,h32));
 float cloud32=mix(top35,billow35,.69)*deck35;
 vec2 beam35=vec2(dot(light32.xz,vec2(d32.z,-d32.x))*.013,.023);
 float lit35=texture2D(weather32,skyUV32+beam35).r;
 float rim35=smoothstep(.025,.19,field32.r-lit35+.041*(wispy35-.5));
 float shade35=smoothstep(.36,.65,density35);
 vec3 zen32=mix(vec3(.032,.163,.464),vec3(.554,.744,.952),exp(-h32*7.7));
 vec3 base35=mix(vec3(.55,.65,.79),vec3(.225,.305,.445),shade35);
 vec3 cloudLit32=mix(base35,vec3(1.34,1.31,1.24),clamp(.24+.54*rim35+.34*(1.-shade35)+.14*sun32,0.,1.));
 vec3 domeColor32=mix(zen32,cloudLit32,cloud32);
 domeColor32+=vec3(.94,.91,.85)*pow(sun32,6.)*rim35*.46*deck35;
 domeColor32+=vec3(1.,.83,.56)*(.55*pow(sun32,14.)+2.75*pow(sun32,185.)+8.*pow(sun32,2400.));
 domeColor32=mix(domeColor32,domeColor32*vec3(.57,.48,.60)+vec3(1.3,.51,.16)*air32*(.35+sun32),dusk16*.96);
 vec3 atm32=mix(diffuseColor.rgb,domeColor32,.86*(1.-max(dark16,blue16))*(1.-.6*storm32));
 float hills32=${[0,2,7,10,11,15].includes(circuit21)?'.34':[3,9,12,16].includes(circuit21)?'.049':'.133'};
 float grain32=texture2D(weather32,vec2(a32*16.,.2+h32*2.)).r;
 for(int k=0;k<3;k++){
  float layer32=float(k);
  float ht32=hills32*(.11+field32[k+1]+.077*(grain32-.5))*(1.-.275*layer32);
  float rock32=smoothstep(.003,.02,ht32-d32.y);
  float blend32=1.-smoothstep(-.001,.0017,d32.y-ht32);
  vec3 ridge32=mix(vec3(.31,.41,.54),vec3(.041,.114,.122),layer32*.415);
  float fold35=texture2D(weather32,vec2(a32*9.+.18*h32,.12+.71*h32)).r;
  float cliff35=texture2D(weather32,vec2(a32*9.+.18*h32+.013,.12+.71*h32)).r;
  ridge32*=.69+.22*grain32+.17*rock32+.28*fold35+.49*(fold35-cliff35);
  ridge32=mix(ridge32,vec3(.95,.94,.88),smoothstep(.141,.18,h32-.068*grain32)*.72);
  ridge32=mix(ridge32,vec3(.58,.42,.36),dusk16*.39);
  ridge32*=1.-.84*max(dark16,blue16);
  atm32=mix(atm32,ridge32,blend32*(.58+.18*layer32));
 }
 diffuseColor.rgb=atm32;

 `)
}
