import{G as de}from"./three-renderer-DhwF2H2J.js";import{m as be}from"./sunlight-DKlIUG82.js";import{C as z}from"./land-DxucNTP8.js";import{V as O,M as oe,ch as W,bE as re,d4 as _e,i as we,aB as ye,cg as xe,c_ as ne,g as Me,ah as Se,ai as ke,an as Ce,cy as F}from"./three-core-CcEycMgp.js";const Ue=""+new URL("AppleBasket-N94Vw9Gv.glb",import.meta.url).href,De=""+new URL("Axe-CGk0beKG.glb",import.meta.url).href,Re=""+new URL("Banner-DZQwc9LG.glb",import.meta.url).href,je=""+new URL("Centurion-66c8FQlM.glb",import.meta.url).href,Be=""+new URL("Defender-D826OjTz.glb",import.meta.url).href,Le=""+new URL("FireStaff-C06ES9ZQ.glb",import.meta.url).href,Pe=""+new URL("FlourSack-DJDkgTOa.glb",import.meta.url).href,ze=""+new URL("FrostStaff-DAOzX-j-.glb",import.meta.url).href,Fe=""+new URL("Hammer-Boeph6kh.glb",import.meta.url).href,Te=""+new URL("Mallet-CJtbsrtq.glb",import.meta.url).href,Ae=""+new URL("Myrmidon-D2PLnEnG.glb",import.meta.url).href,Ge=""+new URL("Oar-DA_bHCXa.glb",import.meta.url).href,He=""+new URL("Pitchfork-OUjxoesv.glb",import.meta.url).href,Ee=""+new URL("Shield-D4l_T_PC.glb",import.meta.url).href,Ie=""+new URL("Sickle-Dl6X7xCn.glb",import.meta.url).href,Oe=""+new URL("Sorcerer-BDPBRbTC.glb",import.meta.url).href,qe=""+new URL("SpellBook-lDuqMPuI.glb",import.meta.url).href,$e=""+new URL("StrawHat-BZdqwBBD.glb",import.meta.url).href,Ve=""+new URL("Sword-CHjvaAF9.glb",import.meta.url).href,Ne=""+new URL("Wizard-BProoiJV.glb",import.meta.url).href,We=`
  uniform float playerDepth;
  float coverage(vec3 eye){
    return playerDepth<=0.?1.:smoothstep(.3,.8,eye.z);
  }
`;function Qe(t,e){t.uniforms.playerDepth=e,t.fragmentShader=We+t.fragmentShader.replace("#include <clipping_planes_fragment>",`
    #include <clipping_planes_fragment>
    if(playerDepth>0.){
      float threshold=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
      if(coverage(vViewPosition)<=threshold)discard;
    }`)}function mt(t){return t.armorChill>0||t.cold>0||t.storm>0}const Xe=`
  vec3 chilledColor(vec3 paint) {
    float lightness = dot(paint, vec3(.30, .59, .11));
    vec3 blue = vec3(.006, .05, .2) + lightness * vec3(.13, .66, 1.72);
    return mix(paint * vec3(.5, .8, 1.3), blue, .74);
  }
`,Ze=`
  vec3 iceHash(vec3 p){
    p=fract(p*vec3(.1031,.1030,.0973));
    p+=dot(p,p.yxz+33.33);
    return fract((p.xxy+p.yxx)*p.zyx);
  }
  // x is the distance to the nearest crack, y a value that is constant on each facet.
  vec2 iceCells(vec3 p){
    vec3 cell=floor(p),f=fract(p);
    float first=8.,second=8.,id=0.;
    for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
      vec3 o=vec3(x,y,z),h=iceHash(cell+o),d=o+h-f;
      float r=dot(d,d);
      if(r<first){second=first;first=r;id=h.x;}
      else second=min(second,r);
    }
    return vec2(sqrt(second)-sqrt(first),id);
  }
`,T=[[0,0,0],[.15,.36,0],[-.15,.36,0],[.32,.72,0],[-.32,.72,0]],ft=["Body","ThighL","ThighR","UpperL","UpperR","Head","ShinL","ShinR","ForeL","ForeR","Cape"],Q=[...T,T[0],[.18,.204,0],[-.18,.204,0],[.365,.585,0],[-.365,.585,0],T[0],T[0],T[0]],Je=[0,0,0,0,0,0,1,2,3,4,0,4,3],H=Q.length*3,E=H+2;function Ke(t){const e=[];t.updateMatrixWorld(!0),t.traverse(n=>{n instanceof Ce&&e.push(n)});for(const n of e)n.geometry.applyMatrix4(n.matrixWorld);const a=e.find(n=>!n.name.includes("_lod"))??e[0],r=e.find(n=>n.name.includes("_lod"))??a;return{near:a.geometry,far:r.geometry,material:a.material,farMaterial:r.material}}let Ye;const gt=()=>Ye??=et();async function et(){const t=Object.assign({"../../models/bestiary/AppleBasket.glb":Ue,"../../models/bestiary/Axe.glb":De,"../../models/bestiary/Banner.glb":Re,"../../models/bestiary/Centurion.glb":je,"../../models/bestiary/Defender.glb":Be,"../../models/bestiary/FireStaff.glb":Le,"../../models/bestiary/FlourSack.glb":Pe,"../../models/bestiary/FrostStaff.glb":ze,"../../models/bestiary/Hammer.glb":Fe,"../../models/bestiary/Mallet.glb":Te,"../../models/bestiary/Myrmidon.glb":Ae,"../../models/bestiary/Oar.glb":Ge,"../../models/bestiary/Pitchfork.glb":He,"../../models/bestiary/Shield.glb":Ee,"../../models/bestiary/Sickle.glb":Ie,"../../models/bestiary/Sorcerer.glb":Oe,"../../models/bestiary/SpellBook.glb":qe,"../../models/bestiary/StrawHat.glb":$e,"../../models/bestiary/Sword.glb":Ve,"../../models/bestiary/Wizard.glb":Ne}),e=new de;return new Map(await Promise.all(Object.entries(t).map(async([a,r])=>[a.split("/").pop().slice(0,-4),Ke((await e.loadAsync(r)).scene)])))}const R=(t,e,a,r)=>({rim:new O(...t),shadow:new O(...e),edge:a,lift:r}),A=({relief:t})=>R(t.rim,t.shadow,t.edge,t.lift),tt={town:R([1,.72,.42],[1,.95,.9],.25,.02),meadow:R([1,.78,.42],[1,.92,.8],.4,.035),rift:R([.42,.78,1],[.86,.9,1.2],.95,.12),abbey:R([1,.84,.56],[1,.94,1.08],.85,.11),sunstep:R([1,.86,.5],[.8,1,1.08],.95,.18),cinderwatch:R([.36,.95,1],[.5,1,1.3],1.15,.19),harbor:A(z.harbor),swamp:A(z.swamp),kite:A(z.kite),ice:A(z.ice),puppet:A(z.puppet)},at=`
  varying float vTall;
  uniform vec3 rimTint, shadowTint;
  uniform vec2 reliefPower;
  ${Xe}
  ${Ze}
  varying vec3 vBind;
  varying vec3 vUpward;
  varying vec4 vDye;
  varying vec4 vState;
  uniform vec3 skyRim;
`,N=`
  #include <map_fragment>
  float glowMask=0.;
  #ifdef USE_ROUGHNESSMAP
    glowMask=texture2D(roughnessMap,vRoughnessMapUv).r;
  #endif
  if(vDye.r>0.){
    vec3 cloth=diffuseColor.rgb;
    float red=smoothstep(3.6,6.5,cloth.r/(max(cloth.g,cloth.b)+.012))*smoothstep(.035,.11,cloth.r);
    diffuseColor.rgb=mix(cloth,vDye.rgb*(cloth.r*1.45+.02),red*.97);
  }
  {
    // Raise only the dark end of the paint, most at the head and shoulders.
    float value=dot(diffuseColor.rgb,vec3(.3,.59,.11));
    float high=smoothstep(.25,1.25,vTall);
    float dark=1.-smoothstep(0.,.3,value);
    diffuseColor.rgb*=1.+dark*reliefPower.y*14.*(.35+.65*high);
    diffuseColor.rgb+=shadowTint*dark*reliefPower.y*(.25+.75*high);
    diffuseColor.rgb*=mix(1.-reliefPower.y*3.,1.+reliefPower.y,high);
  }
  float iced=0.,rime=0.,crack=0.,glint=0.;
  if(vDye.w>0.){
    vec3 painted=diffuseColor.rgb;
    float upward=normalize(vUpward).y;
    float mottle=.5+.5*sin(vBind.x*23.+sin(vBind.y*17.+vBind.z*13.)*1.7)*sin(vBind.z*19.-vBind.y*11.);
    // Hoarfrost settles on whatever faces the sky.
    rime=smoothstep(.12,.88,upward+.42*(mottle-.5));
    diffuseColor.rgb=mix(chilledColor(painted),vec3(.5,.8,1.),rime*.36);
    if(vDye.w>1.){
      iced=smoothstep(-.16,.1,(vDye.w-1.)*2.15-vTall-.24*(mottle-.5));
      vec2 facet=iceCells(vBind*3.7+3.);
      vec2 fine=iceCells(vBind*10.3);
      crack=(1.-smoothstep(.015,.075,facet.x))+.4*(1.-smoothstep(.01,.09,fine.x));
      float value=pow(clamp(dot(painted,vec3(.36,.52,.12))*1.55,0.,1.),.8);
      vec3 ice=mix(vec3(.01,.075,.26),vec3(.035,.29,.66),smoothstep(0.,.5,value));
      ice=mix(ice,vec3(.33,.74,.98),smoothstep(.4,1.,value));
      ice*=.8+.38*facet.y;
      ice=mix(ice,vec3(.72,.93,1.),min(1.,crack)*.55);
      ice=mix(ice,vec3(.86,.96,1.),rime*.42);
      glint=step(.965,fine.y);
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(ice,painted,.1),iced);
    }
  }
  if(vState.w>0.)diffuseColor.rgb*=vec3(.53,.49,.52);
  else diffuseColor.rgb+=vState.rgb;
`,ie=(t,e)=>`
      ${t?"attribute vec4 _bones; attribute vec4 _weights;":""}
      ${e?"attribute vec2 _jointGlow;":"attribute vec2 _feet; attribute vec2 _arms;"}
      mat4 joint(int i){
        int row=gl_InstanceID;
        vec4 a=texelFetch(table,ivec2(i*3,row),0);
        vec4 b=texelFetch(table,ivec2(i*3+1,row),0);
        vec4 c=texelFetch(table,ivec2(i*3+2,row),0);
        return mat4(a.x,b.x,c.x,0.,a.y,b.y,c.y,0.,a.z,b.z,c.z,0.,a.w,b.w,c.w,1.);
      }`,se=(t,e)=>t?`
      mat4 rig = joint(int(_bones.x)) * _weights.x;
      if (_weights.y>0.) rig+=joint(int(_bones.y))*_weights.y;
      if (_weights.z>0.) rig+=joint(int(_bones.z))*_weights.z;
      if (_weights.w>0.) rig+=joint(int(_bones.w))*_weights.w;
`:e?`
      mat4 rig=joint(int(_jointGlow.x+.5));
`:`
      float trunk=max(0.,1.-_feet.x-_feet.y-_arms.x-_arms.y);
      mat4 rig=joint(0)*trunk;
      if(_feet.x>.002)rig+=joint(1)*_feet.x;
      if(_feet.y>.002)rig+=joint(2)*_feet.y;
      if(_arms.x>.002)rig+=joint(3)*_arms.x;
      if(_arms.y>.002)rig+=joint(4)*_arms.y;`,le=`
  float collapseEdge(vec3 bindPos, float height, float state) {
    float grain=sin(bindPos.x*24.+sin(bindPos.z*29.))*sin(bindPos.y*26.);
    return .15+.37*clamp(height,0.,1.85)+grain*.105-(state-1.);
  }
`;function ot(t,e,a,r){const n=new Se({depthPacking:ke});return n.customProgramCacheKey=()=>"bestiary-shadow-"+e+a+r,n.onBeforeCompile=i=>{i.uniforms.table=t;const o=e?se(a,r)+`
transformed=(rig*vec4(transformed,1.)).xyz;`:"",c=`varying vec4 vCollapse;
`;i.vertexShader=c+`uniform highp sampler2D table;
`+(e?ie(a,r):"")+`
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vCollapse=vec4(position,texelFetch(table,ivec2(${H+1},gl_InstanceID),0).w);
        ${o}`),i.fragmentShader=c+le+i.fragmentShader.replace("#include <alphatest_fragment>",`
      #include <alphatest_fragment>
      if(vCollapse.w>1. && collapseEdge(vCollapse.xyz,${e?"vCollapse.y":".8"},vCollapse.w)<0.)discard;`)},n}function rt(t,e,a,r,n){const i=tt[n],o=t.clone(),c=r&&t.vertexColors,g=c&&!!o.map;c||(o.metalness=.42),o.normalScale.set(.9,.9),o.vertexColors=c;for(const s of[o.map,o.normalMap])s&&(s.anisotropy=4);return o.customProgramCacheKey=()=>"bestiary-"+r+!!o.normalMap+c+g,o.onBeforeCompile=s=>{Qe(s,e),s.uniforms.skyRim={value:be},s.uniforms.table=a,s.uniforms.rimTint={value:i.rim},s.uniforms.shadowTint={value:i.shadow},s.uniforms.reliefPower={value:new Me(i.edge,i.lift)},s.vertexShader=`
      uniform highp sampler2D table;
      varying vec4 vDye;
      varying vec4 vState;
      varying float vTall;
      varying vec3 vBind;
      varying vec3 vUpward;
      ${r?ie(g,c)+(c?"varying float vGlow;":""):""}
      ${s.vertexShader}`,r&&(s.vertexShader=s.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
`+se(g,c)+(c?`
vGlow=_jointGlow.y;`:"")).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=normalize(mat3(rig)*objectNormal);`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed=(rig*vec4(transformed,1.)).xyz;`)),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vTall=${r?"position.y":".8"};
      vBind=position;
      vUpward=objectNormal;
      vDye=texelFetch(table,ivec2(${H},gl_InstanceID),0);
      vState=texelFetch(table,ivec2(${H+1},gl_InstanceID),0);`);const p=g?N.replace("#include <map_fragment>",`
      if (vMapUv.x >= 0.) {
        #include <map_fragment>
      }`).replace("float glowMask=0.;","float glowMask=vGlow;").replace(/#ifdef USE_ROUGHNESSMAP[\s\S]*?#endif/,`
        vec3 pigment=diffuseColor.rgb;
        float brightness=max(max(pigment.r,pigment.g),pigment.b);
        float saturation=brightness-min(min(pigment.r,pigment.g),pigment.b);
        if(vMapUv.x>=0.) glowMask+=smoothstep(.39,.86,brightness)*smoothstep(.29,.66,saturation)*.61;`):N.replace("float glowMask=0.;","float glowMask=vGlow;");s.fragmentShader=at+le+(c?`varying float vGlow;
`:"")+s.fragmentShader.replace("#include <color_fragment>",c?"":"#include <color_fragment>").replace("#include <map_fragment>",c?`#include <color_fragment>
`+p:N).replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        if(vState.w<=0.)totalEmissiveRadiance+=diffuseColor.rgb*mix(glowMask*.85+.045,.13+.1*glowMask,iced);`).replace("#include <opaque_fragment>",`
        // The same warm sky rim that separates the hero from the ground.
        float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);
        float lit=smoothstep(-.42,.45,dot(normal,mat3(viewMatrix)*skyRim));
        outgoingLight+=mix(rimTint*reliefPower.x,vec3(.42,.86,1.25),iced)*rim*(.2+.8*lit);
        // Signed state shares the existing per-instance texture with collapse progress.
        if(vState.w<0.)outgoingLight+=vec3(1.54,.89,.19)*smoothstep(.04,.62,rim);
        if(vState.w>1.){
          float edge=collapseEdge(vBind,vTall,vState.w);
          if(edge<0.)discard;
          outgoingLight+=vec3(.27,1.08,1.4)*(1.-smoothstep(0.,.07,edge));
        }
        if(iced>0.){
          // Light travels through the thin edges and catches a few loose crystals.
          float through=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),1.25);
          outgoingLight+=vec3(.05,.27,.44)*through*iced;
          vec3 halfway=normalize(normalize(vViewPosition)+normalize(mat3(viewMatrix)*skyRim));
          outgoingLight+=vec3(.8,.95,1.)*iced*(.55*pow(clamp(dot(normal,halfway),0.,1.),48.)+glint*.7*lit);
        }
        // Head and shoulders catch the sky, so overlapping bodies separate from above.
        float crest=smoothstep(.35,1.,dot(normal,mat3(viewMatrix)*vec3(0.,1.,0.)))*smoothstep(.55,1.1,vTall);
        outgoingLight+=rimTint*crest*reliefPower.x*(vState.w>0.?0.:.085);
        #include <opaque_fragment>`),g&&(s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_maps>",`
        if (vMapUv.x>=0.) {
          #include <normal_fragment_maps>
        }`).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=vMapUv.x<0. ? .48 : clamp(roughnessFactor,.42,.95);
        roughnessFactor=mix(roughnessFactor,.2+.45*rime,iced);`).replace("#include <metalnessmap_fragment>",`
        #include <metalnessmap_fragment>
        metalnessFactor=vMapUv.x<0. ? .2 : metalnessFactor*.35;`))},o}function ce(t,e,a,r,n,i,o="town"){const c=new Float32Array(E*4*r),g=new _e(c,E,r,we,ye),s={value:g},p=new xe(e,rt(a,n,s,i,o),r),b=new oe;for(let _=0;_<r;_++)p.setMatrixAt(_,b);i||p.instanceMatrix.setUsage(ne),p.count=0,p.frustumCulled=!1,p.castShadow=p.receiveShadow=!0;const x=i&&a.vertexColors;return p.customDepthMaterial=ot(s,i,x&&!!a.map,x),t.add(p),{mesh:p,data:c,texture:g}}function me({mesh:t,data:e},a,r,n,i=+!n){const o=(t.count*E+H)*4;e[o]=a?.r??0,e[o+1]=a?.g??0,e[o+2]=a?.b??0,e[o+3]=r,e[o+4]=n?.r??0,e[o+5]=n?.g??0,e[o+6]=n?.b??0,e[o+7]=i}function fe(t){for(const{mesh:e,texture:a}of t)e.visible=e.count>0,e.visible&&(e.instanceMatrix.usage===ne&&(e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,e.count*16),e.instanceMatrix.needsUpdate=!0),a.clearUpdateRanges(),e.count===1&&a.addUpdateRange(0,E*4),a.needsUpdate=!0)}function pt(t,e,a,r,n="town"){const i=[[e.near,e.material],[e.far,e.farMaterial]].map(([o,c])=>ce(t,o,c,a,r,!0,n));return{begin(){for(const{mesh:o}of i)o.count=0},add(o,c,g,s,p,b=+!p){const x=i[+c],{mesh:_,data:M}=x,L=e.near.hasAttribute("_bones")?Q.length:e.near.hasAttribute("_jointGlow")?6:5;for(let S=0;S<L;S++){const k=o[S]?S:Je[S],d=o[k].elements,[U,I,u]=Q[k];let m=(_.count*E+S*3)*4;for(let l=0;l<3;l++,m+=4)M[m]=d[l],M[m+1]=d[4+l],M[m+2]=d[8+l],M[m+3]=d[12+l]-d[l]*U-d[4+l]*I-d[8+l]*u}me(x,g,s,p,b),_.count++},end(){fe(i)}}}function ut(t,e,a,r){const n=[[e.near,e.material],[e.far,e.farMaterial]].map(([i,o])=>ce(t,i,o,a,r,!1));return{begin(){for(const{mesh:i}of n)i.count=0},add(i,o,c,g,s,p=+!s){const b=n[+o];b.mesh.setMatrixAt(b.mesh.count,i),me(b,c,g,s,p),b.mesh.count++},end(){fe(n)}}}const nt=[-.2,-.24,.16],G=[-.24,Math.PI/2,.58],y=(t,e=[.62,0,.2])=>({prop:t,joint:4,at:nt,turn:e}),vt={Myrmidon:[y("Axe",G)],Defender:[y("Sword"),{prop:"Shield",joint:3,at:[.2,-.2,.3],turn:[0,.16,0]}],Wizard:[y("FireStaff")],Sorcerer:[y("FrostStaff")],Centurion:[{...y("Hammer",G),at:[-.16,-.1,.18]}]},ae={prop:"StrawHat",joint:0,at:[0,1.5,-.05],turn:[-.12,0,0],dye:!0},ht={miller:{tool:y("Mallet",G),loads:[{prop:"FlourSack",joint:0,at:[0,.34,-.44],turn:[.08,Math.PI,0]}]},picker:{tool:y("Sickle",G),loads:[{prop:"AppleBasket",joint:0,at:[0,.32,-.44],turn:[.08,Math.PI,0]}]},boatman:{tool:y("Oar",G),loads:[ae]},reaper:{tool:y("Pitchfork",[.5,0,.2]),loads:[ae]},warden:{loads:[]},captain:{loads:[{prop:"Banner",joint:0,at:[.1,.4,-.42],turn:[-.1,0,-.08]}]},caller:{loads:[{prop:"SpellBook",joint:0,at:[0,.3,-.42],turn:[0,Math.PI,0]}]}},dt=t=>new oe().compose(new O(...t.at),new W().setFromEuler(new re(...t.turn,"YXZ")),new O(1,1,1)),bt=t=>t==="blink"||t==="cone"?.52:t==="snap"?.84:.73,_t=.36;function wt(t){let e;for(const a of t.effects)switch(a.name){case"blink":if(!a.blinkCue)return"blink";if(a.blinkCue==="veil")return"veil";break;case"cone":case"lance":case"nova":e=a.name;break;case"shattered":e??="nova";break;case"barrier":e??="guard";break;case"snap":e??="snap";break}return e}function yt(t,e,a=1,r=a){const n=new Map;t.rotation.order="YXZ";for(const[u,m]of Object.entries({Chest:0,Head:0,...e})){const l=t.getObjectByName(u);if(!l?.parent)continue;const v=l.parent.getWorldQuaternion(new W);n.set(u,{bone:l,frame:v,inverse:v.clone().invert(),clip:l.quaternion.clone(),follow:Array.isArray(m)?m:[m,m,0]})}const i=new W,o=new re;function c(u,m,l,v){const f=n.get(u);f&&(i.setFromEuler(o.set(m,l,v)).multiply(f.frame).premultiply(f.inverse),f.bone.quaternion.premultiply(i))}const g=(u,m)=>{let l=0,v=0;return{step(f,j){for(let C=j;C>0;C-=1/120){const w=Math.min(.008333333333333333,C);v+=(u*(f-l)-m*v)*w,l+=v*w}return l},kick(f){v+=f},reset(){l=v=0}}},s=g(120,17),p=g(110,16),b=g(70,8.5),x=g(75,8),_=g(420,24),M=g(260,18),L=g(260,18),S=[s,p,b,x,_,M,L];let k=0,d=0,U=!1,I=0;return{reset(u){for(const m of S)m.reset();d=u,U=!1,k=0},hurt({effects:u,maxHP:m},l){let v=0,f=0,j=0,C=!1;for(const h of u){if(h.name!=="hurt"||h.periodic||!(h.amount||h.absorbed))continue;C=!0;const D=(h.amount??0)+.35*(h.absorbed??0);j+=D,v-=D*(h.incoming===void 0?-1:Math.cos(h.incoming+l)),f+=D*(h.incoming===void 0?0:Math.sin(h.incoming+l))}if(!C||k>0)return 0;k=.32;const w=Math.min(1,.7+4*j/m),B=Math.hypot(v,f);return M.kick(-11*w*(B?v/B:1)),L.kick(-11*w*(B?f/B:0)),w},release(){for(const{bone:u,clip:m}of n.values())u.quaternion.copy(m)},apply({yaw:u,vy:m,up:l},v,f,j,C,w){for(const{bone:P,clip:V}of n.values())V.copy(P.quaternion);const B=Math.atan2(Math.sin(u-d),Math.cos(u-d));d=u;const h=f>0?F.clamp(B/f,-7,7):0;l&&(I=m),U!==l&&(U=l,_.kick(U?1.5:F.clamp(I*.34,-3.2,-1.2)));const D=F.clamp(j/7,-1,1.4),X=F.clamp(C/7,-1,1),Z=1-.75*Math.min(1,w),J=s.step(D*.105,f)*Z,K=p.step(X*.06+h*D*.022,f)*Z;k=Math.max(0,k-f);const Y=1-.45*Math.min(1,w),q=M.step(0,f)*Y,$=L.step(0,f)*Y;t.rotation.x=q*.38*r,t.rotation.z=$*.38*r;const ge=U?F.clamp(-m*.035,-.12,.34):0,pe=b.step(D*.2+ge,f),ee=x.step(X*.17+h*.032,f),te=.022*Math.sin(v*1.7)+.014*Math.sin(v*2.9+1.3);c("Chest",J*a+q*r,0,K*a+$*r),c("Head",-J*.62*a+q*.45*r,0,-K*.7*a+$*.45*r);for(const[P,V]of n)if(P!=="Chest"&&P!=="Head"){const[ue,ve,he]=V.follow;c(P,Math.max(-.07,pe+te)*ue,ee*he,(ee+te*.6)*ve)}return _.step(0,f)}}}export{We as a,vt as b,Xe as c,mt as d,dt as e,gt as f,ut as g,bt as h,yt as i,ft as j,wt as k,Qe as l,pt as p,_t as s,ht as t};
