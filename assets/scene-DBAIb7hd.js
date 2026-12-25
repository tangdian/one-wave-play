import{c as Ge}from"./camera-BpbnPpgt.js";import{b as xe}from"./boom-C1h06BI5.js";import{c as Re}from"./lighting-CJcALjoi.js";import{aO as je,j as he,v as X,w as Z}from"./land-DxucNTP8.js";import{i as Ee,d as Oe,b as We}from"./dressing-Dznv7T9Z.js";import{g as be,c as qe,e as ne,b as N,d as $,s as de,f as se,p as pe,a as ke,r as we,i as ze,j as Ne,k as Ve,m as Te,n as ie,w as Le,h as Ue}from"./layout-CbtHPIfa.js";import{t as He,d as le}from"./sunlight-DKlIUG82.js";import{m as Ke}from"./three-renderer-DhwF2H2J.js";import{cg as De,cq as Y,D as oe,al as fe,am as Xe,cW as Ae,a1 as _e,S as Ze,cL as V,an as J,C as ve,av as ge,V as $e,ak as ye,bs as Ce,cw as Ye,cO as Je,cj as Qe,cS as et,cf as Me,cN as tt,bK as ot}from"./three-core-CcEycMgp.js";import"./craft-DgSD0pe_.js";import"./types-bsSvkZP7.js";let K;function rt(){if(K)return K;const t=512,e=document.createElement("canvas");e.width=e.height=t;const o=e.getContext("2d");let r=7;const a=()=>(r=r*1664525+1013904223>>>0)/4294967296;o.fillStyle="rgb(128,128,128)",o.fillRect(0,0,t,t),o.globalCompositeOperation="overlay";const c=(i,n,l,v)=>{for(let d=0;d<i;d++){const T=a()*t,x=a()*t,w=(a()-.5)*1.3,u=n*(.5+a()),p=l*(.5+a());o.fillStyle=v(a());for(const y of[-t,0,t])for(const g of[-t,0,t])T+y<-n*2||T+y>t+n*2||x+g<-n*2||x+g>t+n*2||(o.save(),o.translate(T+y,x+g),o.rotate(w),o.beginPath(),o.moveTo(-u,0),o.quadraticCurveTo(-u*.3,-p,u,-p*.3),o.quadraticCurveTo(u*.4,p,-u,0),o.fill(),o.restore())}};o.globalCompositeOperation="source-over";const s=(i,n)=>{const l=o.getImageData(0,0,t,t);o.fillStyle="rgb(128,128,128)",o.fillRect(0,0,t,t),n();const v=o.getImageData(0,0,t,t);for(let d=i;d<l.data.length;d+=4)l.data[d]=v.data[d];o.putImageData(l,0,0)},f=i=>n=>`rgba(${n>.5?"255,255,255":"0,0,0"},${i*(.4+.6*Math.abs(n-.5)*2)})`;return s(0,()=>c(260,90,34,f(.16))),s(1,()=>c(1500,30,7,f(.2))),s(2,()=>c(5200,8,2.4,f(.28))),K=new Ae(e),K.wrapS=K.wrapT=_e,K.anisotropy=8,K}const at=`
  vec4 caveAt=vec4(transformed,1.);
  #ifdef USE_INSTANCING
  caveAt=instanceMatrix*caveAt;
  #endif
  vCave=(modelMatrix*caveAt).xyz;`;function te(t,e,o,r="",a={}){const c=t.onBeforeCompile;return t.customProgramCacheKey=()=>"swamp-"+e,t.onBeforeCompile=(s,f)=>{c.call(t,s,f),Object.assign(s.uniforms,{brush:{value:rt()},caveTime:ce},a),s.vertexShader=`varying vec3 vCave;
`+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>"+at),s.fragmentShader=`varying vec3 vCave;
uniform sampler2D brush;
uniform float caveTime;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+o).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+r)},t.userData.prop=!0,t}const ce={value:0},nt=`
  vec3 facing=abs(normalize(cross(dFdx(vCave),dFdy(vCave))));
  facing/=facing.x+facing.y+facing.z;
  vec3 mark=texture2D(brush,vCave.zy*.11).rgb*facing.x+texture2D(brush,vCave.xz*.11).rgb*facing.y+texture2D(brush,vCave.xy*.11).rgb*facing.z;`,st=nt+`
  float dab=mark.r*.55+mark.g*.75-.65;
  diffuseColor.rgb*=1.+1.1*dab;
  // Cooler in the light strokes, more violet in the dark ones.
  diffuseColor.rgb*=mix(vec3(1.1,.92,1.12),vec3(.93,1.07,1.02),smoothstep(-.12,.12,dab));`;function it(t){const e=new Map;t.traverse(a=>{if(!(a instanceof De)||!a.name.startsWith("Swamp")||a.name.endsWith("shadow"))return;const c=e.get(a.name)??[];c.push(a),e.set(a.name,c)});const o=te(new Y({side:oe,vertexColors:!0,roughness:.7}),"kit",st+`
    if(vFinish.x>.5) diffuseColor.rgb*=.61+.73*texture2D(brush,vec2(vFinish.y*.19,vFinish.z*1.3)).g;
    if(vFinish.x>1.5) diffuseColor.rgb*=vec3(1.24,1.03,.82);`,`
    if(vFinish.x<-.5){
      totalEmissiveRadiance=diffuseColor.rgb*(1.23+.1*sin(caveTime+vCave.x*.28+vCave.z*.2));
      diffuseColor.rgb*=.2;
    }`),r=o.onBeforeCompile;o.onBeforeCompile=(a,c)=>{r.call(o,a,c),a.vertexShader=`attribute float finishId; varying vec3 vFinish;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vFinish=vec3(finishId,uv);`),a.fragmentShader=`varying vec3 vFinish;
`+a.fragmentShader};for(const a of e.values()){const c=Ke(a.map(s=>{const f=s.material.userData.finish,i=f==="light"?-1:f==="wood"?1:f==="brass"?2:0,n=new fe;for(const[l,v]of Object.entries(s.geometry.attributes))n.setAttribute(l,v);return n.setIndex(s.geometry.index),n.setAttribute("finishId",new Xe(new Float32Array(n.attributes.position.count).fill(i),1))}));a[0].geometry=c,a[0].material=o;for(const s of a.slice(1))t.remove(s)}}function ct(){const t=document.createElement("canvas"),e=t.getContext("2d"),o=le(873),r=1024,a=128;t.width=t.height=r,e.fillStyle="#263a52",e.fillRect(0,0,r,r);const c=Array.from({length:64},(n,l)=>[l%8,l>>3].map(v=>(v+.1+o()*.8)*a)),s=[-r,0,r].flatMap(n=>[-r,0,r].flatMap(l=>c.map(([v,d])=>[n+v,l+d]))),f=n=>{e.beginPath();for(const[l,v]of n)e.lineTo(l,v);e.closePath()};for(const[n,l]of c){let v=[[-r,-r],[r,-r],[r,r],[-r,r]];for(const[x,w]of s){const u=x-n,p=w-l,y=(u*u+p*p)/2;if(!y||y>7*a**2)continue;const g=([z,_])=>u*z+p*_-y;v=v.flatMap((z,_)=>{const P=v[(_+1)%v.length],R=g(z)/(g(z)-g(P)),q=R>0&&R<1?[[z[0]*(1-R)+P[0]*R,z[1]*(1-R)+P[1]*R]]:[];return g(z)<=0?[z,...q]:q})}const d="hsl("+(193+o()*32)+",26%,"+(46+o()*12)+"%)",T=v.flatMap(([x,w],u)=>{const[p,y]=v[(u+1)%v.length],g=.03+o()*.13;return[[x*(1-g)+p*g,w*(1-g)+y*g],[x*g+p*(1-g),w*g+y*(1-g)]]});for(const x of[-r,0,r])for(const w of[-r,0,r])n+x<-200||n+x>r+200||l+w<-200||l+w>r+200||(e.save(),e.translate(n+x,l+w),e.scale(.976,.976),f(T),e.fillStyle="#49516a",e.fill(),e.clip(),e.translate(-4,-5),e.fillStyle="#a4cfd6",e.fill(),e.translate(7,7),e.fillStyle=d,e.fill(),e.restore())}for(let n=0;n<14500;n++)e.fillStyle=o()<.45?"#dfffff20":"#13183224",e.beginPath(),e.ellipse(o()*r,o()*r,1+7*o()**5,.5+o()*1.4,o()*.4-.5,0,He),e.fill();const i=new Ae(t);return i.wrapS=i.wrapT=_e,i.colorSpace=Ze,i.anisotropy=8,i}const lt=[2,3].flatMap(t=>ie.route(t).slice(1).map((e,o)=>[ie.route(t)[o],e])),Pe=Object.values(N),ft=[...se.map(t=>[t.x,t.z,t.kind==="hut"?8:6,t.kind==="hut"?16094804:t.kind==="pillar"?12799985:2415554]),...$.map(t=>[t.x,t.z,t.r+3,3534520]),[-121,-55,7,4056524],[-103,-74,8,6088186],[-79,-68,7,16741502],[-48,-64,8,15046994],[-15,-58,9,2409706],[-110,14,9,5559551],[-61,6,8,14521220],[4,5,9,5821414],[12,-12,6,9725677],[38,-14,9,15696282],[54,-8,7,8762367],[74,-9,8,5758152],[102,-8,8,13532126],[94,19,8,15764336],[66,26,9,8162303],[34,21,7,6086399],[-17,65,8,12225759],[25,78,9,5037e3],[58,75,7,16692097]].map(([t,e,o,r])=>({x:t,z:e,radius:o,color:new ve(r)})),Ie=(t,e)=>{let o=40;for(const[r,a]of lt)o=Math.min(o,je(t,e,r.x,r.z,a.x,a.z).d);return o};function Se(t,e,o){let r=t==="mid"&&e<-38?we("side",e,o):we(t,e,o);if(t!=="low"){const s=t==="top"?$[0]:$[1];r=Math.max(r,.46-de(s,e,o))}t!=="top"&&(r=Math.min(r,de(t==="low"?$[1]:$[0],e,o)));const a=ze[t==="top"?1:t==="mid"?0:2];Math.abs(e-a.x)<25&&Math.abs(o-a.z)<15&&(r=Math.max(r,-Ne(a,e,o)));let c=20;if(t!=="low")for(const s of t==="top"?[N.upper]:[N.lower,N.bridge,N.pier,N.near]){const{at:f,d:i}=ke(s,e,o);c=Math.min(c,Math.max(i-be(s,f),f-s.length+.1))}return{x:e,z:o,d:Math.min(r-.46,c-.32),bank:r,wood:c}}function vt(t){const e=[],o=[],r=[],a=[],c=[],s=[],f=[],i=[];function n(m,A,W,I,re){const L=M=>{if(M.index!==void 0)return M.index;const{x:k,z:S,bank:F,wood:U}=M,B=ne(m,k,S);M.index=e.length/3,e.push(k,B,S);const j=Ie(k,S),h=1-he((j-1.5)/5,0,1),b=se.reduce((G,ee)=>Math.min(G,Math.hypot(ee.x-k,ee.z-S)-ee.r),20),C=.41+h*.39-.29*Math.exp(-Math.max(0,b)*.74);let E=0,O=0,H=0;for(const G of ft){const ee=(G.x-k)**2+(G.z-S)**2;if(ee>3*G.radius**2)continue;const me=Math.exp(-1.7*ee/G.radius**2)*.28;E+=G.color.r*me,O+=G.color.g*me,H+=G.color.b*me}c.push(E,O,H);const ue=he((F+4)/4,0,1),Fe=he(.65*ue+.21*Math.sin(k*.24+S*.36)+.62-h*.44,0,1),Be=m==="top"?[1,.91,1.1]:m==="mid"?[1.07,.8,1.14]:[.8,1.03,1.02];return o.push(...U<0&&F>-.2?[.24,.12,.07]:Be.map(G=>G*C)),a.push(Fe,h),M.index};function D(M,k,S){if(M.d>0&&k.d>0&&S.d>0)return;if(M.d<=0&&k.d<=0&&S.d<=0){r.push(L(M),L(k),L(S));return}const F=[],U=[M,k,S],B=[];for(let h=0;h<3;h++){const b=U[h],C=U[(h+1)%3];if(b.d<=0&&B.push(L(b)),b.d<=0==C.d<=0)continue;const E=(H,ue)=>H+(ue-H)*b.d/(b.d-C.d),O={x:E(b.x,C.x),z:E(b.z,C.z),bank:E(b.bank,C.bank),wood:E(b.wood,C.wood),d:0};b.d>0?F.unshift(O):F.push(O),B.push(L(O))}for(let h=2;h<B.length;h++)r.push(B[0],B[h-1],B[h]);const j=s.length/3;for(const h of F){const b=ne(m,h.x,h.z),C=h.bank>.46;for(const[E,O]of[[b,1],[C?b-.34:Ve,.28]])s.push(h.x,E,h.z),i.push(...(C?[.24,.11,.06]:[.14,.19,.32]).map(H=>H*O))}f.push(j,j+2,j+1,j+1,j+2,j+3)}const ae=M=>Array.from({length:W-A+1},(k,S)=>Se(m,A+S,M));let Q=ae(I);for(let M=I;M<re;M++){const k=ae(M+1);for(let S=0;S<W-A;S++){const F=Q[S],U=k[S],B=Q[S+1],j=k[S+1];if(m!=="low"&&Math.abs(F.d)<2&&$.some(h=>Math.abs(de(h,F.x,M))<2)){const h=Array.from({length:9},(b,C)=>Array.from({length:9},(E,O)=>Se(m,F.x+O/8,M+C/8)));for(let b=0;b<8;b++)for(let C=0;C<8;C++)D(h[b][C],h[b+1][C],h[b][C+1]),D(h[b][C+1],h[b+1][C],h[b+1][C+1])}else D(F,U,B),D(B,U,j)}Q=k}}n("low",-112,79,16,102),n("mid",-140,136,-55,94),n("top",-140,131,-97,-8);const l=(m,A,W)=>{const I=new fe;return I.setAttribute("position",new V(m,3)),I.setAttribute("color",new V(A,3)),I.setIndex(W),I.computeVertexNormals(),I},v=l(e,o,r);v.setAttribute("uv",new V(a,2)),v.setAttribute("spill",new V(c,3));const d=te(new Y({vertexColors:!0,roughness:.71,map:ct()}),"floor",`
    vec3 smear=texture2D(brush,vCave.xz*.086).rgb;
    vec3 fleck=texture2D(brush,vCave.xz*.37).rgb;
    float turf=smoothstep(.69,1.04,vMapUv.x*.77+smear.r*.67+smear.g*.32+fleck.b*.21-.2);
    vec3 slab=texture2D(map,vCave.xz/vec2(13.,10.)+.021*(smear.rg-.5)).rgb;
    vec3 heath=mix(vec3(.023,.053,.077),vec3(.13,.33,.23),smoothstep(.22,.71,smear.g+.4*(fleck.b-.5)));
    float mineral=smoothstep(.68,.84,fleck.g+smear.r*.36);
    heath+=vec3(.09,.18,.07)*mineral;
    diffuseColor.rgb=vColor.rgb*mix(slab,heath,turf)*(.42+.63*smear.r+.45*smear.g+.24*(fleck.b-.5));
    diffuseColor.rgb+=vec3(.028,.022,.014)*vMapUv.y;`,`
    totalEmissiveRadiance+=vSpill*(diffuseColor.rgb*3.+.11)*(.44+smear.r+.1*sin(caveTime*.8+vCave.x*.3));`),T=d.onBeforeCompile;d.onBeforeCompile=(m,A)=>{T.call(d,m,A),m.vertexShader=`attribute vec3 spill; varying vec3 vSpill;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSpill=spill;`),m.fragmentShader=`varying vec3 vSpill;
`+m.fragmentShader};const x=new J(v,d);x.name="Slate";const w=new J(l(s,i,f),te(new Y({vertexColors:!0,side:oe}),"bank",`
    vec3 stone=texture2D(brush,vec2((vCave.x+vCave.z)*.19,vCave.y*.061)).rgb;
    diffuseColor.rgb*=.25+stone.r*.9+stone.g*.72;`));w.name="Cliff",x.receiveShadow=w.receiveShadow=!0,t.add(x,w);const u=le(107),p=[],y=[],g=[],z=[];for(const m of Pe){const A=Math.ceil(m.length/.54);for(let W=0;W<A;W++){const I=p.length/3,re=new ve([10707014,10973267,12025954,10314821,9197892][Math.floor(u()*5)]),L=.16+u()*.13;for(const D of[W*m.length/A,(W+1)*m.length/A-.024])for(const ae of[-1,0,1]){const Q=ae*(be(m,D)+L),{x:M,z:k}=qe(m,D,Q);p.push(M,ne(m===N.upper?"top":"mid",M,k)+.041,k),z.push(Q,D),y.push(re.r,re.g,re.b)}for(const D of[I,I+1])g.push(D,D+1,D+3,D+1,D+4,D+3)}}const _=l(p,y,g);_.setAttribute("uv",new V(z,2));const P=te(new Y({vertexColors:!0,side:oe,roughness:.78}),"plank",`
    vec3 marks=texture2D(brush,vec2(vGrain.x*.12,vGrain.y*.91)).rgb;
    float pin=length(vec2(abs(vGrain.x)-2.91,mod(vGrain.y+.27,.54)-.27));
    diffuseColor.rgb*=mix(.28,1.,smoothstep(.03,.055,pin))*(.28+marks.g*.81+marks.b*.63);
    diffuseColor.rgb*=1.-.42*smoothstep(2.8,4.,abs(vGrain.x));`),R=P.onBeforeCompile;P.onBeforeCompile=(m,A)=>{R.call(P,m,A),m.vertexShader=`varying vec2 vGrain;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vGrain=uv;`),m.fragmentShader=`varying vec2 vGrain;
`+m.fragmentShader};const q=new J(_,P);return q.name="Boardwalk",q.receiveShadow=!0,t.add(q),ut(t),v}function ut(t){const e=le(981),o=[],r=[];function a(f,i,n,l,v,d,T){const x=new ve(T),w=Math.sin(l)*v,u=Math.cos(l)*v,p=(y,g,z,_)=>{o.push(f+w*y-u*g,i+z,n+u*y+w*g),r.push(x.r*_,x.g*_,x.b*_)};for(const y of[-1,1])p(0,0,0,.27),p(.47,.22*y,.045+d*.68,.75),p(1,0,.03+d,1.3)}for(let f=0;f<3750;f++){const i=f<570?se[f%se.length]:void 0,n=i?i.x+(e()-.5)*15:e()*269-135,l=i?i.z+(e()-.5)*15:e()*191-93,v=pe(n,l);if(!v||v in N||Pe.some(u=>{const p=ke(u,n,l);return p.d<be(u,p.at)+2}))continue;const d=Ie(n,l),T=Te(v),x=e()<.37;if(d<2&&e()<.6)continue;const w=d<4?7:15+e()*21;for(let u=0;u<w;u++){const p=u/w,y=e()*6.28,g=n+p*Math.sin(y)*2.3,z=l+p*Math.cos(y)*2.3;if(pe(g,z)!==v)continue;const _=ne(T,g,z),P=p<.33&&d>4,R=P?.13+e()*.23:0,q=x?[14369397,16348268,10431848]:[4290937,7450496,4365213];a(g,_+.026,z,y,P?.26+e()*.39:.09+e()*.23,R,q[u%3])}}const c=new fe().setAttribute("position",new V(o,3)).setAttribute("color",new V(r,3));c.computeVertexNormals();const s=new J(c,new Y({vertexColors:!0,side:oe,roughness:.72}));s.name="Fallen leaves",s.receiveShadow=!0,s.userData.groundCover=!0,t.add(s)}function mt(t){const e=te(new Y({roughness:.53,color:1464166}),"lake",`
    vec2 lake=vCave.xz;
    vec2 ripple=texture2D(brush,lake*.043+vec2(-.024,.027)*caveTime).rg-.5;
    float current=texture2D(brush,lake*vec2(.072,.38)+ripple*.22+vec2(.012,-.09)*caveTime).g;
    vec3 sight=normalize(vCave-cameraPosition);
    vec2 mirror=lake+sight.xz*(8./max(.21,-sight.y))+ripple*9.;
    vec3 crown=texture2D(brush,mirror*.013).rgb;
    float glow=1.-smoothstep(0.,25.,distance(mirror,vec2(-32.,32.)));
    float fall=length((lake-vec2(-100.,53.))*vec2(.55,1.));
    float wave=sin(fall*3.-caveTime*4.+ripple.x*4.);
    float froth=(.8+.24*wave)*(1.-smoothstep(1.,11.,fall));
    diffuseColor.rgb=mix(vec3(.013,.097,.17),vec3(.07,.48,.48),smoothstep(.31,.68,crown.r));
    diffuseColor.rgb*=.64+current*.77;`,`
    totalEmissiveRadiance=diffuseColor.rgb*(.24+.23*current)+vec3(.08,.43,.33)*glow*current;
    totalEmissiveRadiance+=vec3(.47,.84,.93)*(froth+smoothstep(.64,.88,current)*.56);`);for(const[r,a,c,s,f]of[[0,0,Le,500,480],...ze.filter(i=>i.water).map(i=>[i.x,i.z,i.water,i.a*2.6,i.b*2.8])]){const i=new J(new ge(s,f),e);i.rotation.x=-Math.PI/2,i.position.set(r,c,a),i.receiveShadow=!0,i.name="Glow pools",t.add(i)}const o=te(new Y({transparent:!0,depthWrite:!1,side:oe,color:7192028}),"falls",`
    vec2 uv=vCave.xy*vec2(.25,.044);
    float spray=texture2D(brush,uv+vec2(0.,caveTime*.71)).g;
    float stream=texture2D(brush,uv*vec2(2.,.26)+.04*spray).r;
    float foam=1.-smoothstep(.0,.13,abs(vCave.y)/16.);
    diffuseColor.a=clamp(.12+stream*.7+spray*.48+foam,0.,1.);`,`
    totalEmissiveRadiance=vec3(.21,.76,.92)*(.28+foam*.5+2.8*max(0.,spray-.49));`);for(const[r,a,c]of[[-104.5,2.1,15.2],[-100,5.7,15.2],[-96,1.7,14.8]]){const s=new ge(a,c,14,23),f=s.attributes.position;for(let n=0;n<f.count;n++){const l=f.getY(n)+c/2;f.setZ(n,-10.4*Math.pow(l/c,7)-.2*l+Math.sin(f.getX(n)*4+r)*.17)}s.computeVertexNormals();const i=new J(s,o);i.position.set(r,c/2,53),t.add(i)}}function ht(t){const e=le(988),o=720,r=new $e,a=new fe;a.setAttribute("position",new V(Array.from({length:o*3},e),3));const c=new ye({transparent:!0,blending:Ce,depthWrite:!1,uniforms:{caveTime:ce,focus:{value:r}},vertexShader:`
      uniform float caveTime; uniform vec3 focus; varying vec3 tint; varying float strength;
      void main(){
        vec3 space=vec3(68.,23.,68.), pos=position*space;
        pos+=vec3(sin(caveTime*.31+position.z*71.),caveTime*.23,cos(caveTime*.29+position.x*44.));
        vec3 d=mod(pos-focus,space)-space*.5;
        strength=(1.-smoothstep(22.,34.,length(d)))*(1.-smoothstep(8.,11.,abs(d.y)))*(.68+.32*cos(caveTime+position.y*78.));
        vec4 eye=modelViewMatrix*vec4(d+focus+vec3(0.,5.,0.),1.);
        strength*=smoothstep(3.,8.,-eye.z);
        tint=mix(vec3(.28,1.,.84),vec3(.93,.5,1.),step(.67,position.x));
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp(127./max(3.,-eye.z),1.,11.);
      }`,fragmentShader:`varying vec3 tint; varying float strength;
      void main(){
        float d=2.*length(gl_PointCoord-.5);
        gl_FragColor=vec4(tint,strength*(1.-smoothstep(.08,.89,d))*.66);
        #include <colorspace_fragment>
      }`}),s=new Ye(a,c);s.frustumCulled=!1,t.add(s);const f=[[-106,12,-72],[-51,11,-67],[-13,11,-58],[28,11,-69],[-89,7,12],[-39,6,9],[8,6,-11],[61,5,2],[99,6,16],[-100,0,53],[-25,1,65],[29,1,78],[79,1,80]],i=new De(new Je(2.2,7.4,36,24,1,!0),new ye({uniforms:{caveTime:ce},transparent:!0,depthWrite:!1,blending:Ce,side:oe,vertexShader:`
        varying vec2 sheet; varying float weight;
        void main(){
          vec4 eye=modelViewMatrix*instanceMatrix*vec4(position,1.);
          sheet=uv; weight=smoothstep(5.,21.,-eye.z)*(1.-smoothstep(58.,109.,-eye.z));
          weight*=abs(dot(normalize(eye.xyz),normalize(normalMatrix*mat3(instanceMatrix)*normal)));
          gl_Position=projectionMatrix*eye;
        }`,fragmentShader:`
        uniform float caveTime; varying vec2 sheet; varying float weight;
        void main(){
          float phase=sheet.x*6.283185;
          float light=.64+.18*sin(phase*12.+caveTime*.41)+.19*sin(phase*5.-caveTime*.14);
          float edge=smoothstep(.0,.18,sheet.y)*(1.-smoothstep(.65,1.,sheet.y));
          gl_FragColor=vec4(.21,.85,1.,weight*light*edge*.084);
          #include <colorspace_fragment>
        }`}),f.length),n=new Qe;return f.forEach(([l,v,d],T)=>{n.rotation.z=.28,n.position.set(l-5,v+16,d),n.updateMatrix(),i.setMatrixAt(T,n.matrix)}),t.add(i),r}function dt(){const t=document.createElement("canvas"),e=t.getContext("2d");t.width=Z*4,t.height=X*4,e.scale(2,2),e.translate(Z,X),e.fillStyle="#142942",e.fillRect(-Z,-X,Z*2,X*2);for(let o=-Z;o<Z;o+=.5)for(let r=-X;r<X;r+=.5){const a=pe(o,r);if(!a||ie.floor(o,r)<0)continue;const c=[0,1,2,3].some(s=>ie.floor(o+Math.cos(s*Math.PI/2),r+Math.sin(s*Math.PI/2))<0);e.fillStyle=c?"#bcfff1":["upper","lower","bridge","near","pier"].includes(a)?"#d29b6d":{top:"#ad87ce",mid:"#5d9aa9",low:"#31827b"}[Te(a)],e.fillRect(o,r,.5,.5)}e.lineWidth=1.7,e.strokeStyle="#94ffce";for(const o of $)e.beginPath(),e.arc(o.x,o.z,o.r,Math.PI,2*Math.PI),e.moveTo(o.x-3,o.z-1),e.lineTo(o.x,o.z+2),e.lineTo(o.x+3,o.z-1),e.stroke();for(const o of[...Oe,...We.map(r=>r.center)])e.fillStyle="pit"in o?"#ff644e":"#e390ff",e.beginPath(),e.arc(o.x,o.z,2.2,0,Math.PI*2),e.fill();return e.fillStyle="#9bffdd",e.beginPath(),e.moveTo(-83,83),e.lineTo(-75,83),e.lineTo(-79,90),e.fill(),t}function Tt(t){t.background=new ve(2180965),t.fog=new et(2180965,.0105);const o=new Me(12647167,2.21);o.position.set(-52,112,40),o.castShadow=!0;const r=new Me(13275391,1.26);r.position.set(60,30,-90),t.add(o,r,new tt(11653887,8684198,1.18));const a=new J(new ge(460,380,28,24),new ot({color:1119791}));a.rotation.x=Math.PI/2,a.position.y=47,t.add(a);const c=vt(t);mt(t);const s=xe(t,.65),f=xe(t,.25);Ee(s,f);const i=f.finish(),n=t.userData.solids,l=s.finish();t.userData.solids.push(...n),it(t);const v=Re(t,o,"rift"),d=ht(t),T=Ge(t,Ue,Z+20,X+20,!0);return{ground:c,map:dt(),boom:T,update(x,w,u,p){ce.value=p?0:x,d.copy(u),v(w,u),i(w),l(w)}}}export{Tt as createScene};
