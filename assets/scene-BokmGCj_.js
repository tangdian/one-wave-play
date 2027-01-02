import{c as Oe}from"./camera-DGq6EzZ0.js";import{at as _e}from"./scene-BHLEI96a.js";import{c as We}from"./lighting-CVR_gaRL.js";import{e as Q,d as ee}from"./land-Cwoo9puz.js";import{b as Ie,r as Xe,a as Ne}from"./springs-C78kcw18.js";import{b as $,g as ke,a as Ye,e as X,s as le,p as U,f as pe,c as xe,d as je,i as Le,r as Be,j as Se,k as Ue,m as Pe,n as Fe,o as Ze,w as $e,q as He,t as De,h as Ke}from"./layout-Dx00HTNR.js";import{d as Je}from"./dressing-BAzXwhY3.js";import{N as me}from"./language-preference-CAUXAmll.js";import{d as ze}from"./town-paving-eIBvXf15.js";import{l as te}from"./light-PrLqcpvD.js";import{p as ce,c as ye,a as Qe}from"./finish-Cq_Spagy.js";import{s as et}from"./floor-paint-DJe9LwO9.js";import{cy as Me,cL as N,cq as ne,an as oe,D as fe,C as ue,al as Te,dg as tt,av as Ce,a as ot,ak as Ae,bs as Ge,cw as at,cg as st,cW as rt,cj as nt,cZ as it,cQ as lt,cf as Re,cO as ct,bK as ft}from"./three-core-rP5VFwKs.js";import"./boom-D8gp-_JX.js";import"./three-renderer-CyiPFgX2.js";import"./preload-helper-PPVm8Dsz.js";import"./craft-BziWYeHy.js";import"./windmill-DU7in-OC.js";import"./gem-cut-KO7lI7bW.js";import"./aerial-perspective-BC79aq9v.js";import"./types-DDVZjXde.js";import"./i18n-CZw-8AD5.js";const we=[[0,0,.1,.26,.23,0],[.046,.03,.087,.22,.21,0],[.082,.09,.065,.11,.17,0],[.104,.18,.055,.09,.14,0],[.134,.25,.124,.17,.28,0],[.217,.29,.138,.16,.33,0],[.251,.38,.071,.08,.19,0],[.267,.42,.101,.36,.41,1],[.279,.43,.067,.12,.19,0],[.301,.38,.135,.18,.38,0],[.367,.45,.155,.21,.36,0],[.419,.59,.084,.14,.27,0],[.463,.73,.029,.06,.11,0],[.506,.76,.051,.08,.16,0],[.535,.68,.119,.14,.29,0],[.704,.67,.143,.19,.29,0],[.758,.74,.052,.09,.15,0],[.776,.79,.065,.19,.28,.6],[.801,.74,.083,.14,.23,0],[.861,.71,.09,.16,.23,0],[.967,.64,.046,.08,.14,0],[1.08,.69,.02,.036,.078,0]],ht=1;function mt(o,e,t){const n=1-Me.smoothstep(Math.abs($(o,e,t)),.01,.42);if(!n)return;const h=$(o,e+.04,t)-$(o,e-.04,t),d=$(o,e,t+.04)-$(o,e,t-.04),a=Math.hypot(h,d)||1,c=h/a,s=d/a,i=Math.sin(e*1.8-t*2.17)+.65*Math.cos(4.1*e+2.93*t),l=.54+.32*Math.sin(e*3.1+t*5.76)+.14*Math.sin(e*12-t*5.91),m=Math.atan(7*Math.sin(e*1.19-t*.92))*.091,f=.224*Math.sin(e*.994+t*.84)+.085*i+m;return{dx:c,dz:s,amount:n,r:i,wet:l,undulate:f,drop:o.from-o.to}}function pt(o,e,t,n,h,d,a){const c=n.length/3;for(const{x:s,y:i,z:l,edge:m}of[o,e]){const{dx:f=0,dz:M=0,amount:x=0,r:C=0,wet:T=0,undulate:g=0,drop:Y=0}=m??{};for(const[P,W,A,S,I,F]of we){const j=Math.min(1,P*4),_=Math.sin(s*2.38+l*3.84+2.18*P),V=C*.055+.074*_+.046*Math.cos(P*14+s*5.37),D=(W+j*V)*x,r=(g+.078*Math.cos(C+5*P)+.061*_)*j,u=Me.lerp((i-t)*P/1.08,Y*P+r,x),b=Me.lerp(1,1+.163*C-.26*T,x);n.push(s+f*D,i-u,l+M*D),h.push(A*b,S*b,I*b),d.push(F*x*T**2)}}for(let s=c;s<c+we.length-1;s++){const i=s+we.length;a.push(s,i,s+1,s+1,i,i+1)}}const Ve=Object.values(X),dt=[...pe.map(o=>[o.x,o.z,o.kind==="hut"?8:6,o.kind==="hut"?16094804:o.kind==="pillar"?12799985:2415554]),...U.map(o=>[o.x,o.z,o.r+3,3534520]),[-121,-55,7,4056524],[-103,-74,8,6088186],[-79,-68,7,16741502],[-48,-64,8,15046994],[-15,-58,9,2409706],[-110,14,9,5559551],[-61,6,8,14521220],[4,5,9,5821414],[12,-12,6,9725677],[38,-14,9,15696282],[54,-8,7,8762367],[74,-9,8,5758152],[102,-8,8,13532126],[94,19,8,15764336],[66,26,9,8162303],[34,21,7,6086399],[-17,65,8,12225759],[25,78,9,5037e3],[58,75,7,16692097]].map(([o,e,t,n])=>({x:o,z:e,radius:t,color:new ue(n)}));function Ee(o,e,t){let n=o==="mid"&&e<-38?Be("side",e,t):Be(o,e,t);if(o!=="low"){const a=o==="top"?U[0]:U[1];n=Math.max(n,.46-$(a,e,t))}o!=="top"&&(n=Math.min(n,$(o==="low"?U[1]:U[0],e,t)-ht));const h=Se[o==="top"?1:o==="mid"?0:2];Math.abs(e-h.x)<25&&Math.abs(t-h.z)<15&&(n=Math.max(n,-Ue(h,e,t)));let d=20;if(o!=="low")for(const a of o==="top"?[X.upper]:[X.lower,X.bridge,X.pier,X.near]){const{at:c,d:s,yaw:i}=je(a,e,t);let l=c-a.length;if(a===X.pier)l=t-a.points.at(-1)[1];else if(l>=-1e-6){const[m,f]=a.points.at(-1);l=(e-m)*Math.sin(i)+(t-f)*Math.cos(i)}d=Math.min(d,Math.max(s-ke(a,c),l+.245))}return{x:e,z:t,d:Math.min(n-.46,d-.32),bank:n,wood:d}}function vt(o){const e=[],t=[],n=[],h=[],d=[],a=[],c=[],s=[],i=[];function l(r,u,b,k,ie){const H=y=>{if(y.index!==void 0)return y.index;const{x:z,z:w,bank:L,wood:J}=y,q=le(r,z,w);y.index=e.length/3,e.push(z,q,w);const ae=Le(z,w),B=1-me((ae-1.5)/5,0,1),p=pe.reduce((O,re)=>Math.min(O,Math.hypot(re.x-z,re.z-w)-re.r),20),v=.41+B*.39-.29*Math.exp(-Math.max(0,p)*.74);let G=0,E=0,Z=0;for(const O of dt){const re=(O.x-z)**2+(O.z-w)**2;if(re>3*O.radius**2)continue;const be=Math.exp(-1.7*re/O.radius**2)*.28;G+=O.color.r*be,E+=O.color.g*be,Z+=O.color.b*be}d.push(G,E,Z,Ze(r,z,w));const se=me((L+4)/4,0,1),ge=me(.65*se+.21*Math.sin(z*.24+w*.36)+.62-B*.44,0,1),qe=r==="top"?[1,.91,1.1]:r==="mid"?[1.07,.8,1.14]:[.8,1.03,1.02];return t.push(...J<0&&L>-.2?[.24,.12,.07]:qe.map(O=>O*v)),h.push(ge,B),y.index};function R(y,z,w){if(y.d>0&&z.d>0&&w.d>0)return;if(y.d<=0&&z.d<=0&&w.d<=0){n.push(H(y),H(z),H(w));return}const L=[],J=[y,z,w],q=[];for(let p=0;p<3;p++){const v=J[p],G=J[(p+1)%3];if(v.d<=0&&q.push(H(v)),v.d<=0==G.d<=0)continue;const E=(se,ge)=>se+(ge-se)*v.d/(v.d-G.d),Z={x:E(v.x,G.x),z:E(v.z,G.z),bank:E(v.bank,G.bank),wood:E(v.wood,G.wood),d:0};v.d>0?L.unshift(Z):L.push(Z),q.push(H(Z))}for(let p=2;p<q.length;p++)n.push(q[0],q[p-1],q[p]);const ae=r==="top"?U[0]:r==="mid"?U[1]:void 0;if(ae&&L.length===2&&L.every(p=>p.bank<=.52)){const[p,v]=L.map(({x:G,z:E})=>({x:G,z:E,y:le(r,G,E),edge:mt(ae,G,E)}));if(p.edge||v.edge){pt(p,v,Pe,a,s,i,c);return}}const B=a.length/3;for(const p of L){const v=le(r,p.x,p.z),G=p.bank>.52;for(const[E,Z]of[[v,1],[G?v-.34:Pe,.28]])a.push(p.x,E,p.z),i.push(0),s.push(...(G?[.24,.11,.06]:[.14,.19,.32]).map(se=>se*Z))}c.push(B,B+2,B+1,B+1,B+2,B+3)}const he=y=>Array.from({length:b-u+1},(z,w)=>Ee(r,u+w,y));let K=he(k);for(let y=k;y<ie;y++){const z=he(y+1);for(let w=0;w<b-u;w++){const L=K[w],J=z[w],q=K[w+1],ae=z[w+1];if(r!=="low"&&Math.abs(L.d)<2&&U.some(B=>Math.abs($(B,L.x,y))<2)){const B=Array.from({length:9},(p,v)=>Array.from({length:9},(G,E)=>Ee(r,L.x+E/8,y+v/8)));for(let p=0;p<8;p++)for(let v=0;v<8;v++)R(B[p][v],B[p+1][v],B[p][v+1]),R(B[p][v+1],B[p+1][v],B[p+1][v+1])}else R(L,J,q),R(q,J,ae)}K=z}}l("low",-112,79,16,102),l("mid",-140,136,-55,94),l("top",-140,131,-97,-8);const m=(r,u,b)=>{const k=new Te;return k.setAttribute("position",new N(r,3)),k.setAttribute("color",new N(u,3)),k.setIndex(b),k.computeVertexNormals(),k},f=m(e,t,n);f.setAttribute("uv",new N(h,2)),f.setAttribute("spill",new N(d,4));const M=ce(new ne({vertexColors:!0,roughness:.71,map:et()}),"floor",`
    vec3 smear=texture2D(brush,vCave.xz*.066).rgb;
    vec3 fleck=texture2D(brush,mat2(.17,-.24,.24,.17)*vCave.xz+.11*(smear.rg-.5)).rgb;
    float turf=smoothstep(.67,1.02,vMapUv.x*.77+smear.r*.67+smear.g*.32+fleck.b*.21-.2);
    vec2 bend=.055*sin(vCave.zx*vec2(.38,.26)+.07*vCave.xz);
    vec3 slab=texture2D(map,vCave.xz/vec2(13.,10.)+bend+.018*(smear.rg-.5)).rgb;
    vec3 heath=mix(vec3(.018,.046,.071),vec3(.105,.286,.23),smoothstep(.22,.71,smear.g+.4*(fleck.b-.5)));
    float mineral=smoothstep(.68,.84,fleck.g+smear.r*.36);
    heath+=mix(vec3(.064,.184,.093),vec3(.19,.083,.21),smoothstep(.41,.65,fleck.r))*mineral;
    diffuseColor.rgb=vColor.rgb*mix(slab,heath,turf)*(.42+.63*smear.r+.45*smear.g+.24*(fleck.b-.5));
    diffuseColor.rgb+=vec3(.028,.022,.014)*vMapUv.y;
    float wet=vSpill.w+.136*(smear.g-.5)+.047*(fleck.b-.5);
    float pool=smoothstep(.608,.684,wet);
    float edge=smoothstep(.584,.622,wet)*(1.-smoothstep(.622,.67,wet));
    diffuseColor.rgb*=mix(vec3(1.),vec3(.49,.58,.72),smoothstep(.46,.74,wet));`,`
    vec3 glow=vSpill.rgb*(diffuseColor.rgb*3.+.11)*(.44+smear.r+.1*sin(caveTime*.8+vCave.x*.3));
    vec3 eye=normalize(cameraPosition-vCave);
    vec2 ray=vCave.xz-eye.xz*(2./max(.26,eye.y));
    float wav=.046*sin(dot(ray,vec2(.87,3.11))+.41*caveTime)+.14*(smear.b-.5);
    float ceiling=texture2D(brush,ray*.064+vec2(wav,.11*wav)).r;
    float sheen=pow(1.-clamp(eye.y,0.,1.),2.);
    vec3 light=mix(vec3(.064,.185,.25),vec3(.51,.38,.87),smoothstep(.27,.68,ceiling));
    totalEmissiveRadiance+=glow*(1.+pool*1.27*ceiling);
    totalEmissiveRadiance+=light*(pool*(.044+.52*sheen)*(.4+ceiling)+edge*.092);`),x=M.onBeforeCompile;M.onBeforeCompile=(r,u)=>{x.call(M,r,u),r.vertexShader=`attribute vec4 spill; varying vec4 vSpill;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSpill=spill;`),r.fragmentShader=`varying vec4 vSpill;
`+r.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.78,.409+.075*fleck.g,pool);`)};const C=new oe(f,M);C.name="Slate";const T=m(a,s,c);T.setAttribute("mineral",new N(i,1));const g=ce(new ne({vertexColors:!0,side:fe}),"bank",`
    vec3 axis=abs(normalize(cross(dFdx(vCave),dFdy(vCave))));
    vec3 stone=mix(texture2D(brush,vCave.zy*vec2(.21,.087)).rgb,
      texture2D(brush,vCave.xy*vec2(.21,.087)).rgb,axis.z/(.002+axis.x+axis.z));
    vec3 grain=texture2D(brush,vec2((vCave.x+vCave.z)*.93,vCave.y*.54)).rgb;
    diffuseColor.rgb*=.21+stone.r*.82+stone.g*.69+.24*(grain.g-.24);
    float ore=vMineral*smoothstep(.21,.63,grain.b+stone.r*.39);`,`
    totalEmissiveRadiance+=mix(vec3(.27,.54,1.),vec3(.08,1.,.86),stone.g)*ore*
      (.86+.14*sin(vCave.x+vCave.z-.66*caveTime));`),Y=g.onBeforeCompile;g.onBeforeCompile=(r,u)=>{Y.call(g,r,u),r.vertexShader=`attribute float mineral; varying float vMineral;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMineral=mineral;`),r.fragmentShader=`varying float vMineral;
`+r.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.88,.29,ore);`)};const P=new oe(T,g);P.name="Cliff",C.userData.solid=P.userData.solid=!0,C.receiveShadow=P.receiveShadow=!0,o.add(C,P);const W=ze(107),A=[],S=[],I=[],F=[];for(const r of Ve){const u=Math.ceil(r.length/.54);for(let b=0;b<u;b++){const k=A.length/3,ie=new ue([10707014,10973267,12025954,10314821,9197892][Math.floor(W()*5)]),H=.16+W()*.13;for(const R of[b*r.length/u,(b+1)*r.length/u-.024])for(const he of[-1,0,1]){const K=he*(ke(r,R)+H),y=Ye(r,R,K),{x:z}=y,w=r===X.pier?y.z-Math.sin(y.yaw)*K*me(1-(r.length-R)/5,0,1):y.z;A.push(z,le(r===X.upper?"top":"mid",z,w)+.041,w),F.push(K,R),S.push(ie.r,ie.g,ie.b)}for(const R of[k,k+1])I.push(R,R+1,R+3,R+1,R+4,R+3)}}const j=m(A,S,I);j.setAttribute("uv",new N(F,2));const _=ce(new ne({vertexColors:!0,side:fe,roughness:.78}),"plank",`
    vec3 marks=texture2D(brush,vec2(vGrain.x*.12,vGrain.y*.91)).rgb;
    float pin=length(vec2(abs(vGrain.x)-2.91,mod(vGrain.y+.27,.54)-.27));
    diffuseColor.rgb*=mix(.28,1.,smoothstep(.03,.055,pin))*(.28+marks.g*.81+marks.b*.63);
    diffuseColor.rgb*=1.-.42*smoothstep(2.8,4.,abs(vGrain.x));`),V=_.onBeforeCompile;_.onBeforeCompile=(r,u)=>{V.call(_,r,u),r.vertexShader=`varying vec2 vGrain;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vGrain=uv;`),r.fragmentShader=`varying vec2 vGrain;
`+r.fragmentShader};const D=new oe(j,_);return D.name="Boardwalk",D.receiveShadow=!0,o.add(D),ut(o),f}function ut(o){const e=ze(981),t=[],n=[],h=[],d=[],a=[2202253,7386754,3252138],c=[14170743,16349040,10434412];function s(f,M,x,C,T,g,Y){if(!g&&T<(te?.2:.137))return;const P=new ue(Y),W=Math.sin(C)*T,A=Math.cos(C)*T,S=(D,r,u,b,k=0)=>(t.push(f+W*D-A*r,M+u,x+A*D+W*r),n.push(P.r*b,P.g*b,P.b*b),te||d.push(g?k*127:127,g?Math.round(D*127):0),t.length/3-1),I=S(0,0,g?-.036:0,g?.16:.4),F=.14*Math.sin(C*3),j=S(1,F,g+.019,g?1.45:1);if(!g&&(T<.25||te)){h.push(I,S(.35,.38,.014,.63),j);return}const _=g?.091+g*.86:.03,V=.19+.036*Math.cos(C*4);if(!te&&g>.21){const D=S(.31,-.82*V,_*.66,.47,-1),r=S(.38,.91*V,_*.81,.71,1),u=S(.68,.36*F-V,_*1.13,.86,-1),b=S(.62,.36*F+.84*V,_,1.08,1);h.push(I,r,D,D,r,b,D,b,u,u,b,j)}else{const D=S(.46,-V,_*.89,.61,-1),r=S(.55,V,_,.94,1);h.push(I,r,j,I,j,D)}}for(let f=0;f<3750;f++){const M=f<570?pe[f%pe.length]:void 0,x=M?M.x+(e()-.5)*15:e()*269-135,C=M?M.z+(e()-.5)*15:e()*191-93,T=xe(x,C);if(!T||T in X||Ve.some(A=>{const S=je(A,x,C);return S.d<ke(A,S.at)+2}))continue;const g=Le(x,C),Y=Fe(T),P=e()<.37;if(g<2&&e()<.6)continue;const W=g<4?7:15+e()*21;for(let A=0;A<W;A++){const S=A/W,I=e()*6.28,F=x+S*Math.sin(I)*2.3,j=C+S*Math.cos(I)*2.3;if(xe(F,j)!==T)continue;const _=S<.33&&g>4,V=_?.13+e()*.23:0,D=_?.36+e()*.43:.09+e()*.23,r=_?x+(F-x)*.36:F,u=_?C+(j-C)*.36:j,b=le(Y,r,u)+.026;if(s(r,b,u,I,D,V,(P?c:a)[A%3]),A===0&&f%4===0&&g>6&&Ie.every(k=>Math.hypot(r-k.center.x,u-k.center.z)>Xe+1))for(let k=0;k<3;k++)s(r,b,u,I+k*2.1,.21+.08*k,.56-.077*k,P?16752278:5696725)}}const i=new Te().setAttribute("position",new N(t,3)).setAttribute("color",new N(n,3));i.setIndex(h),i.computeVertexNormals();const l=new ne({vertexColors:!0,side:fe,roughness:.72});te||(i.setAttribute("uv",new tt(d,2,!0)),l.customProgramCacheKey=()=>"swamp-fronds",l.onBeforeCompile=f=>{f.vertexShader=`varying vec2 vBlade;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vBlade=uv;`),f.fragmentShader=`varying vec2 vBlade;
`+f.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float vein=(1.-smoothstep(.024,.12,abs(vBlade.x)))*smoothstep(.13,.61,vBlade.y);
        vein*=1.-smoothstep(.22,1.,fwidth(vBlade.x));
        totalEmissiveRadiance+=diffuseColor.rgb*(.18*vein+.17*smoothstep(.67,.97,vBlade.y));`)});const m=new oe(i,l);m.name="Fallen leaves",m.receiveShadow=!0,m.userData.groundCover=!0,o.add(m)}const de=352,ve=264;function gt(o){const e=document.createElement("canvas"),t=e.getContext("2d");e.width=te?256:512,e.height=e.width*ve/de,t.fillRect(0,0,e.width,e.height),t.translate(e.width/2,e.height/2),t.scale(e.width/de,e.height/ve),t.lineJoin="round",t.globalCompositeOperation="lighter",t.beginPath();for(const a of Object.values(He)){t.moveTo(...a[0]);for(const c of a)t.lineTo(...c);t.closePath()}for(const a of Se)a.water&&(t.moveTo(a.x+a.a*Math.cos(a.turn),a.z-a.a*Math.sin(a.turn)),t.ellipse(a.x,a.z,a.a,a.b,-a.turn,0,Math.PI*2));for(const[a,c]of[[9,32],[5,57],[3,67],[1.8,88]])t.lineWidth=a,t.strokeStyle="rgb(0,"+c+",0)",t.stroke();const n=(a,c,s,i)=>{const l=t.createRadialGradient(a,c,s*.18,a,c,s);l.addColorStop(0,i),l.addColorStop(1,"#000000"),t.fillStyle=l,t.fillRect(a-s,c-s,s*2,s*2)},h={SwampGiantTeal:"#0000af",SwampGiantAzure:"#4600f5",SwampGiantViolet:"#d400af",SwampGiantCoral:"#bc0023",SwampCrystalAqua:"#0000ff",SwampCrystalViolet:"#ee00e1",SwampMother:"#0000ff"};for(const{name:a,matrices:c}of o.userData.solids??[]){const s=h[a];if(!(!s&&!["SwampBoat","SwampLily","SwampIslet","SwampSpireTall","SwampTrestle"].includes(a)))for(const i of c){const l=i.elements,m=l[12],f=l[14],M=i.getMaxScaleOnAxis();if(a==="SwampTrestle")for(const x of[-3.1,3.1])n(m+x*l[0],f+x*l[2],2.2,"#00ff00");else{const x=a.startsWith("SwampGiant")||a==="SwampMother";s&&n(m,f,(x?8.6:5.4)*M,s),n(m,f,(x?5.6:3.4)*M,a==="SwampLily"?"#006100":"#00df00")}}}const d=new it(e);return d.flipY=!1,d}function bt(o){const e=ce(new ne({roughness:.47,map:gt(o)}),"lake",`
    vec2 lake=vCave.xz;
    vec3 shoal=diffuseColor.rgb;
    vec3 ripple=texture2D(brush,mat2(.026,-.034,.034,.026)*lake+vec2(-.008,.011)*caveTime).rgb-.5;
    vec3 stroke=texture2D(brush,lake*vec2(.063,.084)+ripple.rg*.086+vec2(.006,-.025)*caveTime).rgb;
    float current=stroke.g;
    vec3 sight=normalize(vCave-cameraPosition);
    vec2 mirror=lake+sight.xz*(4.8/max(.25,-sight.y))+ripple.rg*6.+(stroke.rg-.5)*7.;
    vec2 color=texture2D(map,mirror/vec2(${de}.,${ve}.)+.5).rb;
    color=color*.68+shoal.rb*.56;
    vec3 reflected=color.r*vec3(.64,.091,.39)+color.g*vec3(.016,.33,.58);
    float bank=clamp(shoal.g+ripple.g*.34,0.,1.);
    float ebb=.52*sin(dot(lake,vec2(.68,2.01))+1.3*caveTime+ripple.r*4.)+
              .26*sin(dot(lake,vec2(2.1,-1.37))-.87*caveTime+stroke.r*3.);
    // Break the small crests against the shallows, with a few luminous
    // colonies drifting on the sheltered side of the waves.
    float trail=abs(ebb+.29*sin(dot(lake,vec2(3.12,1.4))+.47*caveTime)+.55*ripple.g);
    float width=clamp(fwidth(trail),.008,.13);
    float foam=(1.-smoothstep(.013,.051+width,trail))*smoothstep(.44,.66,stroke.r+.8*ripple.g);
    float wake=abs(fract(shoal.g*2.64+.3*caveTime+ripple.r*.49+.07*ebb)-.5);
    foam+=smoothstep(.42,.67,current+.11*ebb)*(1.-smoothstep(.018,.05+width,wake));
    foam*=1.-smoothstep(18.,47.,distance(vCave,cameraPosition));
    ${te?"float plankton=smoothstep(.59,.75,stroke.b)*smoothstep(.46,.68,ripple.r+.5+.16*ebb);":`
    vec2 dots=lake*1.31+.13*ripple.rg+.045*ebb;
    vec3 rand=fract(floor(dots).xyx*vec3(.1031,.11369,.13787));
    rand+=dot(rand,rand.yzx+19.19);
    rand=fract((rand.xxy+rand.yzz)*rand.zyx);
    vec2 spot=fract(dots)-.22-.56*rand.xy;
    float d=length(spot);
    float blur=min(.14,fwidth(d)*.44);
    float plankton=(1.-smoothstep(.021,.06+blur,d)+.16*(1.-smoothstep(.04,.24,d)))*
      step(.79,rand.z)*smoothstep(.15,.48,bank+.17*ebb)*(1.-smoothstep(.03,.14,blur));`}
    vec2 inlet=lake-vec2(-100.,52.87);
    float fall=length(inlet*vec2(.53,1.));
    float wave=sin(fall*4.1-caveTime*3.6+ripple.x*3.+stroke.r*3.3);
    float apron=length(vec2(max(0.,abs(inlet.x)-4.7),inlet.y));
    float froth=(.09+.31*smoothstep(.76,1.,wave)*smoothstep(.22,.58,current))*(1.-smoothstep(1.2,8.3,fall));
    froth+=(.41+.79*current)*(1.-smoothstep(.11,1.52,apron+.61*ebb+stroke.r-.5));
    float shoalLight=smoothstep(.21,.87,bank+.34*ebb+.38*ripple.r);
    diffuseColor.rgb=mix(vec3(.006,.037,.092),vec3(.017,.194,.224),smoothstep(.24,.73,stroke.r+ripple.r*.72+ebb*.2));
    diffuseColor.rgb*=.64+current*.63-.5*bank;
    diffuseColor.rgb+=reflected*(.08+.24*current);`,`
    totalEmissiveRadiance=diffuseColor.rgb*.31+reflected*(.16+current*.44);
    vec3 algae=mix(vec3(.08,.88,.76),vec3(.49,.44,1.),color.r);
    totalEmissiveRadiance+=algae*(.114*shoalLight+foam*(.08+.57*bank)+plankton*(.75+1.44*bank));
    totalEmissiveRadiance+=vec3(.47,.84,.93)*(froth+smoothstep(.68,.86,current)*.41);`);for(const[n,h,d,a,c]of[[0,0,$e,500,480],...Se.filter(s=>s.water).map(s=>[s.x,s.z,s.water,s.a*2.6,s.b*2.8])]){const s=new oe(new Ce(a,c),e),{position:i,uv:l}=s.geometry.attributes;for(let m=0;m<i.count;m++)l.setXY(m,.5+(n+i.getX(m))/de,.5+(h-i.getY(m))/ve);s.rotation.x=-Math.PI/2,s.position.set(n,d,h),s.receiveShadow=!0,s.name="Glow pools",o.add(s)}const t=ce(new ne({transparent:!0,depthWrite:!1,side:fe,vertexColors:!0}),"falls",`
    float x=vCave.x+.083*sin(vCave.y*1.12+caveTime*4.1+vCave.x);
    float y=vCave.y+caveTime*7.;
    vec3 spray=texture2D(brush,vec2(y*.033,x*.087)).rgb;
    float stream=texture2D(brush,vec2(y*.016,x*.116+.024*spray.r)).g;
    float flutes=.5+.26*sin(x*6.73+spray.r*1.33)+.19*cos(x*17.28+stream*.91);
    float foam=1.-smoothstep(.26,1.83,vCave.y+spray.g*.91-.4*flutes);
    float strand=smoothstep(.47,.69,.34*flutes+.32*spray.g+.22*stream+.12*spray.b);
    float fringe=smoothstep(.22,.74,vColor.r+.26*flutes+.29*spray.r);
    diffuseColor.rgb=mix(vec3(.024,.116,.197),vec3(.21,.63,.72),flutes);
    diffuseColor.a=fringe*clamp(.46+.32*flutes+.22*strand+.31*foam,0.,1.);
    diffuseColor.a*=smoothstep(.19,.84,vCave.y+.29*(spray.g-.5));`,`
    totalEmissiveRadiance=vec3(.19,.64,.84)*(.14+foam*.64+strand*.54)+vec3(.42,.77,.88)*strand*spray.r;`);t.forceSinglePass=!0;for(const[n,h,d]of[[-104.5,2.1,15.2],[-100,5.7,15.2],[-96,1.7,14.8]]){const a=new Ce(h,d,14,23),c=a.attributes.position,s=[];for(let l=0;l<c.count;l++){const m=c.getY(l)+d/2,f=c.getX(l),M=.85+.076*Math.cos(m*.46)+.046*Math.sin(m*1.7+n);s.push(Math.min(1,(h/2-Math.abs(f))*2.7),1,1),c.setX(l,f*M+.12*Math.sin(m+n)+.056*Math.sin(3*m+f)),c.setZ(l,-10.4*Math.pow(m/d,7)-.2*m+Math.sin(f*4+n)*.17)}a.setAttribute("color",new N(s,3)),a.computeVertexNormals();const i=new oe(a,t);i.position.set(n,d/2,53),o.add(i)}}function wt(o){const e=ze(988),t=720,n=new ot,h=new Te;h.setAttribute("position",new N(Array.from({length:t*3},e),3));const d=new Ae({transparent:!0,blending:Ge,depthWrite:!1,uniforms:{caveTime:ye,focus:{value:n}},vertexShader:`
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
      }`}),a=new at(h,d);a.frustumCulled=!1,o.add(a);const c=[[-106,12,-72],[-51,11,-67],[-13,11,-58],[28,11,-69],[-89,7,12],[-39,6,9],[8,6,-11],[61,5,2],[99,6,16],[-100,0,53],[-25,1,65],[29,1,78],[79,1,80]],s=new st(new rt(2.2,7.4,36,24,1,!0),new Ae({uniforms:{caveTime:ye},transparent:!0,depthWrite:!1,blending:Ge,side:fe,vertexShader:`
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
        }`}),c.length),i=new nt;return c.forEach(([l,m,f],M)=>{i.rotation.z=.28,i.position.set(l-5,m+16,f),i.updateMatrix(),s.setMatrixAt(M,i.matrix)}),o.add(s),n}function xt(){const o=document.createElement("canvas"),e=o.getContext("2d");o.width=Q*4,o.height=ee*4,e.scale(2,2),e.translate(Q,ee),e.fillStyle="#142942",e.fillRect(-Q,-ee,Q*2,ee*2);for(let t=-Q;t<Q;t+=.5)for(let n=-ee;n<ee;n+=.5){const h=xe(t,n);if(!h||De.floor(t,n)<0)continue;const d=[0,1,2,3].some(a=>De.floor(t+Math.cos(a*Math.PI/2),n+Math.sin(a*Math.PI/2))<0);e.fillStyle=d?"#bcfff1":["upper","lower","bridge","near","pier"].includes(h)?"#d29b6d":{top:"#ad87ce",mid:"#5d9aa9",low:"#31827b"}[Fe(h)],e.fillRect(t,n,.5,.5)}e.lineWidth=1.7,e.strokeStyle="#94ffce";for(const t of U)e.beginPath(),e.arc(t.x,t.z,t.r,Math.PI,2*Math.PI),e.moveTo(t.x-3,t.z-1),e.lineTo(t.x,t.z+2),e.lineTo(t.x+3,t.z-1),e.stroke();for(const t of[...Ne,...Ie.map(n=>n.center)])e.fillStyle="pit"in t?"#ff644e":"#e390ff",e.beginPath(),e.arc(t.x,t.z,2.2,0,Math.PI*2),e.fill();return e.fillStyle="#9bffdd",e.beginPath(),e.moveTo(-83,83),e.lineTo(-75,83),e.lineTo(-79,90),e.fill(),o}function Wt(o){o.background=new ue(2180965),o.fog=new lt(2180965,.0105);const t=new Re(12647167,2.21);t.position.set(-52,112,40),t.castShadow=!0;const n=new Re(13275391,1.26);n.position.set(60,30,-90),o.add(t,n,new ct(11653887,8684198,1.18));const h=new oe(new Ce(460,380,28,24),new ft({color:1119791}));h.rotation.x=Math.PI/2,h.position.y=47,o.add(h);const d=vt(o),a=_e(o,.65),c=_e(o,.25);Je(a,c);const s=c.finish(),i=o.userData.solids,l=a.finish();o.userData.solids.push(...i),bt(o),Qe(o);const m=We(o,t,"swamp"),f=wt(o);let M,x;return{ground:d,get map(){return x??=xt()},get boom(){return M??=Oe(o,Ke,Q+20,ee+20,!0)},update(C,T,g,Y){ye.value=Y?0:C,f.copy(g),m(T,g),s(T),l(T)}}}export{Wt as createScene};
