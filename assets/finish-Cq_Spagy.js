import{k}from"./scene-BHLEI96a.js";import{m as A}from"./three-renderer-CyiPFgX2.js";import{cg as D,cq as w,D as M,a as C,M as T,cy as F,al as R,am as _,cZ as I,a1 as B}from"./three-core-rP5VFwKs.js";let d;function G(){if(d)return d;const e=512,i=document.createElement("canvas");i.width=i.height=e;const t=i.getContext("2d");let c=7;const s=()=>(c=c*1664525+1013904223>>>0)/4294967296;t.fillStyle="rgb(128,128,128)",t.fillRect(0,0,e,e),t.globalCompositeOperation="overlay";const u=(m,a,r,p)=>{for(let g=0;g<m;g++){const n=s()*e,v=s()*e,h=(s()-.5)*1.3,l=a*(.5+s()),y=r*(.5+s());t.fillStyle=p(s());for(const b of[-e,0,e])for(const x of[-e,0,e])n+b<-a*2||n+b>e+a*2||v+x<-a*2||v+x>e+a*2||(t.save(),t.translate(n+b,v+x),t.rotate(h),t.beginPath(),t.moveTo(-l,0),t.quadraticCurveTo(-l*.3,-y,l,-y*.3),t.quadraticCurveTo(l*.4,y,-l,0),t.fill(),t.restore())}};t.globalCompositeOperation="source-over";const o=(m,a)=>{const r=t.getImageData(0,0,e,e);t.fillStyle="rgb(128,128,128)",t.fillRect(0,0,e,e),a();const p=t.getImageData(0,0,e,e);for(let g=m;g<r.data.length;g+=4)r.data[g]=p.data[g];t.putImageData(r,0,0)},f=m=>a=>`rgba(${a>.5?"255,255,255":"0,0,0"},${m*(.4+.6*Math.abs(a-.5)*2)})`;return o(0,()=>u(260,90,34,f(.16))),o(1,()=>u(1500,30,7,f(.2))),o(2,()=>u(5200,8,2.4,f(.28))),d=new I(i),d.wrapS=d.wrapT=B,d.anisotropy=8,d}const O=`
  vec4 caveAt=vec4(transformed,1.);
  #ifdef USE_INSTANCING
  caveAt=instanceMatrix*caveAt;
  #endif
  vCave=(modelMatrix*caveAt).xyz;`;function S(e,i,t,c="",s={}){const u=e.onBeforeCompile;return e.customProgramCacheKey=()=>"swamp-"+i,e.onBeforeCompile=(o,f)=>{u.call(e,o,f),Object.assign(o.uniforms,{brush:{value:G()},caveTime:q},s),o.vertexShader=`varying vec3 vCave;
`+o.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>"+O),o.fragmentShader=`varying vec3 vCave;
uniform sampler2D brush;
uniform float caveTime;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+t).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+c)},e.userData.prop=!0,e}const q={value:0},E=`
  vec3 facing=abs(normalize(cross(dFdx(vCave),dFdy(vCave))));
  facing/=facing.x+facing.y+facing.z;
  vec3 mark=texture2D(brush,vCave.zy*.11).rgb*facing.x+texture2D(brush,vCave.xz*.11).rgb*facing.y+texture2D(brush,vCave.xy*.11).rgb*facing.z;`,z=E+`
  float dab=mark.r*.55+mark.g*.75-.65;
  diffuseColor.rgb*=1.+1.1*dab;
  // Cooler in the light strokes, more violet in the dark ones.
  diffuseColor.rgb*=mix(vec3(1.1,.92,1.12),vec3(.93,1.07,1.02),smoothstep(-.12,.12,dab));`;function $(e=!1){const i=S(new w({vertexColors:!0,roughness:.78}),e?"capstone":"cutrock",z+`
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
    totalEmissiveRadiance+=vRock.w*vec3(3.1,.57,.031)*(fissure+.039);`),t=i.onBeforeCompile;return i.onBeforeCompile=(c,s)=>{t.call(i,c,s),c.vertexShader=`varying vec4 vRock;
`+(e?`attribute float ember;
`:"")+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vRock=vec4(position,${e?"ember":"0."});`),c.fragmentShader=`varying vec4 vRock;
`+c.fragmentShader},i}function j(e){const i=new Map;e.traverse(a=>{if(!(a instanceof D)||!a.name.startsWith("Swamp")||a.name.endsWith("shadow")||a.material.userData.finish==="sculpt")return;const r=i.get(a.name)??[];r.push(a),i.set(a.name,r)});const t=S(new w({side:M,vertexColors:!0,roughness:.7}),"kit",z+`
    if(vFinish.x>.5) diffuseColor.rgb*=.61+.73*texture2D(brush,vec2(vFinish.y*.19,vFinish.z*1.3)).g;
    if(vFinish.x>1.5) diffuseColor.rgb*=vec3(1.24,1.03,.82);`,`
    if(vFinish.x<-.5){
      totalEmissiveRadiance=diffuseColor.rgb*(1.23+.1*sin(caveTime+vCave.x*.28+vCave.z*.2));
      diffuseColor.rgb*=.2;
    }`),c=t.onBeforeCompile;t.onBeforeCompile=(a,r)=>{c.call(t,a,r),a.vertexShader=`attribute float finishId; varying vec3 vFinish;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vFinish=vec3(finishId,uv);`),a.fragmentShader=`varying vec3 vFinish;
`+a.fragmentShader};const s={SwampGiantViolet:12148991,SwampGiantTeal:3342276,SwampGiantAzure:4360959,SwampGiantCoral:16737667,SwampTrioViolet:13786367,SwampTrioAzure:4443135,SwampTrioCoral:16742999,SwampCrystalAqua:2356223,SwampCrystalViolet:10643967},u=new C,o=new C,f=new C,m=new T;for(const[a,r]of i){const p=s[a]&&r.find(n=>n.material.userData.finish==="light");if(p){const n=p.geometry.boundingBox;n.getCenter(u),n.getSize(o);const v=a.startsWith("SwampGiant");v&&(u.y=n.max.y-o.y*.29);for(let h=0;h<p.instanceMatrix.count;h++){p.getMatrixAt(h,m),f.copy(u).applyMatrix4(m);const l=F.clamp(o.x*m.getMaxScaleOnAxis(),5,23);k(e,f.x,f.y,f.z,l,s[a],v?.86:.52)}}const g=A(r.map(n=>{const v=n.material.userData.finish,h=v==="light"?-1:v==="wood"?1:v==="brass"?2:0,l=new R;for(const[y,b]of Object.entries(n.geometry.attributes))l.setAttribute(y,b);return l.setIndex(n.geometry.index),l.setAttribute("finishId",new _(new Float32Array(l.attributes.position.count).fill(h),1))}));r[0].geometry=g,r[0].material=t;for(const n of r.slice(1))e.remove(n)}}export{j as a,$ as b,q as c,G as d,S as p};
