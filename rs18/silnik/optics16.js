// Atmosphere in linear colour. Use the same panorama for the bodywork and sky.
for(const bay of bays)bay.map=workshop16
sky.material.customProgramCacheKey=()=>'sky16-'+env16
sky.material.onBeforeCompile=sh=>{
 Object.assign(sh.uniforms,{dusk16:skyUniform,blue16:rsBlue,dark16:night5,base16:{value:skyTex.offset.y+skyTex.repeat.y/3}})
 sh.fragmentShader='uniform float dusk16,blue16,dark16,base16;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
 #include <map_fragment>
 vec3 src16=diffuseColor.rgb;
 float h16=vMapUv.y-base16;
 float line16=1.-smoothstep(.0,.245,abs(h16));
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
