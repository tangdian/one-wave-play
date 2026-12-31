import{m as C}from"./craft-CO0k2Esl.js";import{d as b}from"./town-paving-KyknJaiz.js";import{an as D,cq as P,ck as k,S as M,cY as T,a1 as N}from"./three-core-cwktTCUo.js";function _(){const l=document.createElement("canvas"),o=512,r=b(707);l.width=l.height=o;const t=l.getContext("2d");t.fillStyle="#808080",t.fillRect(0,0,o,o);for(const[p,n,v,g]of[[640,80,26,.17],[2600,34,10,.19],[4700,19,3,.15]])for(let d=0;d<p;d++){const a=o*r(),u=o*r(),i=n*(.32+r()),x=v*(.26+r()),S=.16*Math.sin(a*.0245)+.2*r()-.23;t.fillStyle=r()<.5?"#fff":"#000",t.globalAlpha=g*(.4+r());for(const w of a+i>o?[0,-o]:[0])for(const y of[0,u<o/2?o:-o]){if(y&&Math.abs(u+y-o/2)>o/2+v+n*.43)continue;const f=a+w,m=u+y,h=S*i;t.beginPath(),t.moveTo(f,m),t.lineTo(f+i*.23,m+h*.23-x*.31),t.lineTo(f+i,m+h),t.lineTo(f+i*.81,m+h*.81+x*.48),t.lineTo(f+i*.36,m+h*.36+x*.6),t.lineTo(f+i*.07,m+x*.44),t.fill()}}const c=document.createElement("canvas");c.width=c.height=o;const e=c.getContext("2d");e.filter="blur(2.2px)";for(const p of[-o,0,o])for(const n of[-o,0,o])e.drawImage(l,p,n);const s=new T(c);return s.wrapS=s.wrapT=N,s.anisotropy=2,s}function G(l,...o){const r=_(),t=new Set(o);l.traverse(e=>{e instanceof D&&e.material instanceof P&&!e.material.transparent&&!e.material.emissive.getHex()&&!e.userData.groundCover&&!e.userData.prop&&t.add(e.material)});const c=[...t].find(e=>e.userData.finish==="stone")?.map??new k().load(C);c.colorSpace=M,c.anisotropy=8;for(const e of t){const s=e.onBeforeCompile,p=e.customProgramCacheKey(),n=e.userData.finish,v=e.map&&n,g=e.map&&!e.vertexColors,d=e.userData.roadGrain??"";g&&(e.bumpMap=e.map,e.bumpScale=.29,e.map.anisotropy=8),e.customProgramCacheKey=()=>p+"-pigment-"+(n??"")+(g?"road":"")+d,e.onBeforeCompile=function(a,u){if(s.call(this,a,u),a.uniforms.pigment={value:r},a.uniforms.workshopAtlas={value:c},v){const i=n==="stone"?"vec2 uv=.51+.48*abs(fract(.5*vMapUv)*2.-1.);diffuseColor.rgb*=.56+.82*texture2D(map,uv).g;":n==="wood"?"vec2 uv=.009+.482*abs(fract(vMapUv*.5)*2.-1.);diffuseColor.rgb*=.35+2.08*texture2D(map,uv).r;":"vec2 uv=vec2(.009,.51)+.48*abs(fract(vMapUv*.5)*2.-1.);diffuseColor.rgb*=.86+1.6*texture2D(map,uv).g;";a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>","{"+i+"}")}a.vertexShader=`varying vec3 localPoint;
`+a.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        localPoint=position;
      `),a.fragmentShader=`uniform sampler2D pigment,workshopAtlas; varying vec3 localPoint;
`+a.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec3 N=abs(cross(dFdx(localPoint),dFdy(localPoint)));
        vec2 plane=N.y>max(N.x,N.z)?localPoint.xz:(N.x>N.z?localPoint.zy:localPoint.xy);
        vec2 coord=plane*.084;
        vec2 folded=.51+.48*abs(fract(plane*.087)*2.-1.);
        float mineral=texture2D(workshopAtlas,folded).g;
        diffuseColor.rgb*=.756+.46*mineral;
        float broad=texture2D(pigment,coord).r-.5;
        float fine=texture2D(pigment,coord*3.14+vec2(.13,.36)).r-.5;
        float stroke=broad*.57+fine*.46;
        diffuseColor.rgb*=1.+vec3(1.05,.89,.70)*stroke;
        diffuseColor.rgb+=vec3(.032,.024,.012)*max(0.,stroke);
        ${d}
        `)}}}export{G as p};
