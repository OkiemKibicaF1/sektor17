// Atmosphere in linear colour. Use the same panorama for the bodywork and sky.
for(const bay of bays)bay.map=workshop16
sky.material.customProgramCacheKey=()=>'sky16-'+env16
sky.material.onBeforeCompile=sh=>{
 Object.assign(sh.uniforms,{nimbus25:{value:noise25},dusk16:skyUniform,blue16:rsBlue,dark16:night5,base16:{value:skyTex.offset.y+skyTex.repeat.y/3}})
 sh.fragmentShader='uniform sampler2D nimbus25;uniform float dusk16,blue16,dark16,base16;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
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
 `)
}
