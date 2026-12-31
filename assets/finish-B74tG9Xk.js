import{m as w}from"./three-renderer-C9Wml-GL.js";import{cg as k,cq as x,D,al as F,am as R,cY as _,a1 as I}from"./three-core-rPrUbU8l.js";let u;function A(){if(u)return u;const e=512,i=document.createElement("canvas");i.width=i.height=e;const r=i.getContext("2d");let o=7;const t=()=>(o=o*1664525+1013904223>>>0)/4294967296;r.fillStyle="rgb(128,128,128)",r.fillRect(0,0,e,e),r.globalCompositeOperation="overlay";const s=(f,n,l,m)=>{for(let v=0;v<f;v++){const d=t()*e,h=t()*e,z=(t()-.5)*1.3,g=n*(.5+t()),p=l*(.5+t());r.fillStyle=m(t());for(const b of[-e,0,e])for(const y of[-e,0,e])d+b<-n*2||d+b>e+n*2||h+y<-n*2||h+y>e+n*2||(r.save(),r.translate(d+b,h+y),r.rotate(z),r.beginPath(),r.moveTo(-g,0),r.quadraticCurveTo(-g*.3,-p,g,-p*.3),r.quadraticCurveTo(g*.4,p,-g,0),r.fill(),r.restore())}};r.globalCompositeOperation="source-over";const a=(f,n)=>{const l=r.getImageData(0,0,e,e);r.fillStyle="rgb(128,128,128)",r.fillRect(0,0,e,e),n();const m=r.getImageData(0,0,e,e);for(let v=f;v<l.data.length;v+=4)l.data[v]=m.data[v];r.putImageData(l,0,0)},c=f=>n=>`rgba(${n>.5?"255,255,255":"0,0,0"},${f*(.4+.6*Math.abs(n-.5)*2)})`;return a(0,()=>s(260,90,34,c(.16))),a(1,()=>s(1500,30,7,c(.2))),a(2,()=>s(5200,8,2.4,c(.28))),u=new _(i),u.wrapS=u.wrapT=I,u.anisotropy=8,u}const T=`
  vec4 caveAt=vec4(transformed,1.);
  #ifdef USE_INSTANCING
  caveAt=instanceMatrix*caveAt;
  #endif
  vCave=(modelMatrix*caveAt).xyz;`;function C(e,i,r,o="",t={}){const s=e.onBeforeCompile;return e.customProgramCacheKey=()=>"swamp-"+i,e.onBeforeCompile=(a,c)=>{s.call(e,a,c),Object.assign(a.uniforms,{brush:{value:A()},caveTime:B},t),a.vertexShader=`varying vec3 vCave;
`+a.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>"+T),a.fragmentShader=`varying vec3 vCave;
uniform sampler2D brush;
uniform float caveTime;
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+r).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+o)},e.userData.prop=!0,e}const B={value:0},M=`
  vec3 facing=abs(normalize(cross(dFdx(vCave),dFdy(vCave))));
  facing/=facing.x+facing.y+facing.z;
  vec3 mark=texture2D(brush,vCave.zy*.11).rgb*facing.x+texture2D(brush,vCave.xz*.11).rgb*facing.y+texture2D(brush,vCave.xy*.11).rgb*facing.z;`,S=M+`
  float dab=mark.r*.55+mark.g*.75-.65;
  diffuseColor.rgb*=1.+1.1*dab;
  // Cooler in the light strokes, more violet in the dark ones.
  diffuseColor.rgb*=mix(vec3(1.1,.92,1.12),vec3(.93,1.07,1.02),smoothstep(-.12,.12,dab));`;function q(e=!1){const i=C(new x({vertexColors:!0,roughness:.78}),e?"capstone":"cutrock",S+`
    // Faults live in the local stone, so they turn and tumble with it.
    vec3 chip=vRock.xyz;
    vec3 layer=vec3(chip.x+.37*chip.z,chip.y-.16*chip.x,chip.z-.39*chip.y);
    layer+=.037*sin(chip.zxy*9.2)+.061*sin(chip.yzx*4.7);
    layer+=.023*sin(layer.yzx*27.+layer.zxy*7.);
    vec3 dist=abs(fract(layer*vec3(1.14,1.46,.99)+.45)-.5);
    float fault=min(min(dist.x,dist.y),dist.z);
    float fracture=(1.-smoothstep(.005,.011+.58*fwidth(fault),fault))*
      smoothstep(-.15,.4,sin(4.3*chip.y+chip.z)+cos(8.*chip.x-3.4*chip.z));
    diffuseColor.rgb*=1.-.59*fracture;
    diffuseColor.rgb+=vec3(.024,.028,.047)*smoothstep(.76,.89,mark.b);
    diffuseColor.rgb*=.96+.1*sin(14.*layer.y+layer.z*3.);`,`
    float fissure=fracture*(.62+.44*sin(vRock.y*17.))+.177*exp(-32.*fault);
    totalEmissiveRadiance+=vRock.w*vec3(3.1,.57,.031)*(fissure+.039);`),r=i.onBeforeCompile;return i.onBeforeCompile=(o,t)=>{r.call(i,o,t),o.vertexShader=`varying vec4 vRock;
`+(e?`attribute float ember;
`:"")+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vRock=vec4(position,${e?"ember":"0."});`),o.fragmentShader=`varying vec4 vRock;
`+o.fragmentShader},i}function G(e){const i=new Map;e.traverse(t=>{if(!(t instanceof k)||!t.name.startsWith("Swamp")||t.name.endsWith("shadow")||t.material.userData.finish==="sculpt")return;const s=i.get(t.name)??[];s.push(t),i.set(t.name,s)});const r=C(new x({side:D,vertexColors:!0,roughness:.7}),"kit",S+`
    if(vFinish.x>.5) diffuseColor.rgb*=.61+.73*texture2D(brush,vec2(vFinish.y*.19,vFinish.z*1.3)).g;
    if(vFinish.x>1.5) diffuseColor.rgb*=vec3(1.24,1.03,.82);`,`
    if(vFinish.x<-.5){
      totalEmissiveRadiance=diffuseColor.rgb*(1.23+.1*sin(caveTime+vCave.x*.28+vCave.z*.2));
      diffuseColor.rgb*=.2;
    }`),o=r.onBeforeCompile;r.onBeforeCompile=(t,s)=>{o.call(r,t,s),t.vertexShader=`attribute float finishId; varying vec3 vFinish;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vFinish=vec3(finishId,uv);`),t.fragmentShader=`varying vec3 vFinish;
`+t.fragmentShader};for(const t of i.values()){const s=w(t.map(a=>{const c=a.material.userData.finish,f=c==="light"?-1:c==="wood"?1:c==="brass"?2:0,n=new F;for(const[l,m]of Object.entries(a.geometry.attributes))n.setAttribute(l,m);return n.setIndex(a.geometry.index),n.setAttribute("finishId",new R(new Float32Array(n.attributes.position.count).fill(f),1))}));t[0].geometry=s,t[0].material=r;for(const a of t.slice(1))e.remove(a)}}export{G as a,q as b,B as c,A as d,C as p};
