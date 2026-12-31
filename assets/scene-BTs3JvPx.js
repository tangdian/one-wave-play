import{c as Re}from"./camera-BouEedou.js";import{aq as ke}from"./scene-yUiojIxf.js";import{c as qe}from"./lighting-C0UvghMZ.js";import{e as Z,d as K}from"./land-y0WqRx0x.js";import{a as Le,b as Ve}from"./springs-fIplIvuQ.js";import{b as O,g as ye,a as Oe,e as R,s as se,p as L,f as me,c as ge,d as Be,i as Ge,r as Se,j as je,k as We,m as ze,n as Ee,o as Ne,w as Ue,q as De,h as He}from"./layout-DitdJvuz.js";import{d as Xe}from"./dressing-DcgVIBWh.js";import{L as fe}from"./enemies-DNbet1pE.js";import{d as Me}from"./town-paving-KyknJaiz.js";import{p as ie,c as xe,a as Ze}from"./finish-Ljaefd_q.js";import{s as Ke}from"./floor-paint-Bmt-xxKN.js";import{cy as be,cL as q,cq as ae,an as Y,D as ce,C as he,al as Ce,av as we,a as Ye,ak as Te,bs as _e,cw as Je,cg as Qe,cV as $e,cj as et,cP as tt,cf as Pe,cO as ot,bK as at}from"./three-core-cwktTCUo.js";import"./boom-DeCScr1Q.js";import"./three-renderer-DjCNnOUR.js";import"./preload-helper-PPVm8Dsz.js";import"./light-PrLqcpvD.js";import"./craft-CO0k2Esl.js";import"./windmill-Dw8Kdzyz.js";import"./gem-cut-DkZ4D30b.js";import"./types-DDVZjXde.js";import"./i18n-DinzuOwW.js";const ue=[[0,0,.1,.26,.23,0],[.046,.03,.087,.22,.21,0],[.082,.09,.065,.11,.17,0],[.104,.18,.055,.09,.14,0],[.134,.25,.124,.17,.28,0],[.217,.29,.138,.16,.33,0],[.251,.38,.071,.08,.19,0],[.267,.42,.101,.36,.41,1],[.279,.43,.067,.12,.19,0],[.301,.38,.135,.18,.38,0],[.367,.45,.155,.21,.36,0],[.419,.59,.084,.14,.27,0],[.463,.73,.029,.06,.11,0],[.506,.76,.051,.08,.16,0],[.535,.68,.119,.14,.29,0],[.704,.67,.143,.19,.29,0],[.758,.74,.052,.09,.15,0],[.776,.79,.065,.19,.28,.6],[.801,.74,.083,.14,.23,0],[.861,.71,.09,.16,.23,0],[.967,.64,.046,.08,.14,0],[1.08,.69,.02,.036,.078,0]],nt=1;function rt(t,e,o){const n=1-be.smoothstep(Math.abs(O(t,e,o)),.01,.42);if(!n)return;const m=O(t,e+.04,o)-O(t,e-.04,o),h=O(t,e,o+.04)-O(t,e,o-.04),s=Math.hypot(m,h)||1,l=m/s,a=h/s,i=Math.sin(e*1.8-o*2.17)+.65*Math.cos(4.1*e+2.93*o),p=.54+.32*Math.sin(e*3.1+o*5.76)+.14*Math.sin(e*12-o*5.91),u=Math.atan(7*Math.sin(e*1.19-o*.92))*.091,g=.224*Math.sin(e*.994+o*.84)+.085*i+u;return{dx:l,dz:a,amount:n,r:i,wet:p,undulate:g,drop:t.from-t.to}}function st(t,e,o,n,m,h,s){const l=n.length/3;for(const{x:a,y:i,z:p,edge:u}of[t,e]){const{dx:g=0,dz:T=0,amount:_=0,r:S=0,wet:x=0,undulate:b=0,drop:P=0}=u??{};for(const[M,I,G,W,J,Q]of ue){const ne=Math.min(1,M*4),N=Math.sin(a*2.38+p*3.84+2.18*M),pe=S*.055+.074*N+.046*Math.cos(M*14+a*5.37),$=(I+ne*pe)*_,r=(b+.078*Math.cos(S+5*M)+.061*N)*ne,C=be.lerp((i-o)*M/1.08,P*M+r,_),B=be.lerp(1,1+.163*S-.26*x,_);n.push(a+g*$,i-C,p+T*$),m.push(G*B,W*B,J*B),h.push(Q*_*x**2)}}for(let a=l;a<l+ue.length-1;a++){const i=a+ue.length;s.push(a,i,a+1,a+1,i,i+1)}}const Fe=Object.values(R),it=[...me.map(t=>[t.x,t.z,t.kind==="hut"?8:6,t.kind==="hut"?16094804:t.kind==="pillar"?12799985:2415554]),...L.map(t=>[t.x,t.z,t.r+3,3534520]),[-121,-55,7,4056524],[-103,-74,8,6088186],[-79,-68,7,16741502],[-48,-64,8,15046994],[-15,-58,9,2409706],[-110,14,9,5559551],[-61,6,8,14521220],[4,5,9,5821414],[12,-12,6,9725677],[38,-14,9,15696282],[54,-8,7,8762367],[74,-9,8,5758152],[102,-8,8,13532126],[94,19,8,15764336],[66,26,9,8162303],[34,21,7,6086399],[-17,65,8,12225759],[25,78,9,5037e3],[58,75,7,16692097]].map(([t,e,o,n])=>({x:t,z:e,radius:o,color:new he(n)}));function Ae(t,e,o){let n=t==="mid"&&e<-38?Se("side",e,o):Se(t,e,o);if(t!=="low"){const s=t==="top"?L[0]:L[1];n=Math.max(n,.46-O(s,e,o))}t!=="top"&&(n=Math.min(n,O(t==="low"?L[1]:L[0],e,o)-nt));const m=je[t==="top"?1:t==="mid"?0:2];Math.abs(e-m.x)<25&&Math.abs(o-m.z)<15&&(n=Math.max(n,-We(m,e,o)));let h=20;if(t!=="low")for(const s of t==="top"?[R.upper]:[R.lower,R.bridge,R.pier,R.near]){const{at:l,d:a,yaw:i}=Be(s,e,o);let p=l-s.length;if(s===R.pier)p=o-s.points.at(-1)[1];else if(p>=-1e-6){const[u,g]=s.points.at(-1);p=(e-u)*Math.sin(i)+(o-g)*Math.cos(i)}h=Math.min(h,Math.max(a-ye(s,l),p+.245))}return{x:e,z:o,d:Math.min(n-.46,h-.32),bank:n,wood:h}}function ct(t){const e=[],o=[],n=[],m=[],h=[],s=[],l=[],a=[],i=[];function p(r,C,B,j,re){const U=v=>{if(v.index!==void 0)return v.index;const{x:w,z:d,bank:A,wood:X}=v,E=se(r,w,d);v.index=e.length/3,e.push(w,E,d);const ee=Ge(w,d),y=1-fe((ee-1.5)/5,0,1),c=me.reduce((F,oe)=>Math.min(F,Math.hypot(oe.x-w,oe.z-d)-oe.r),20),f=.41+y*.39-.29*Math.exp(-Math.max(0,c)*.74);let k=0,D=0,V=0;for(const F of it){const oe=(F.x-w)**2+(F.z-d)**2;if(oe>3*F.radius**2)continue;const ve=Math.exp(-1.7*oe/F.radius**2)*.28;k+=F.color.r*ve,D+=F.color.g*ve,V+=F.color.b*ve}h.push(k,D,V,Ne(r,w,d));const te=fe((A+4)/4,0,1),de=fe(.65*te+.21*Math.sin(w*.24+d*.36)+.62-y*.44,0,1),Ie=r==="top"?[1,.91,1.1]:r==="mid"?[1.07,.8,1.14]:[.8,1.03,1.02];return o.push(...X<0&&A>-.2?[.24,.12,.07]:Ie.map(F=>F*f)),m.push(de,y),v.index};function z(v,w,d){if(v.d>0&&w.d>0&&d.d>0)return;if(v.d<=0&&w.d<=0&&d.d<=0){n.push(U(v),U(w),U(d));return}const A=[],X=[v,w,d],E=[];for(let c=0;c<3;c++){const f=X[c],k=X[(c+1)%3];if(f.d<=0&&E.push(U(f)),f.d<=0==k.d<=0)continue;const D=(te,de)=>te+(de-te)*f.d/(f.d-k.d),V={x:D(f.x,k.x),z:D(f.z,k.z),bank:D(f.bank,k.bank),wood:D(f.wood,k.wood),d:0};f.d>0?A.unshift(V):A.push(V),E.push(U(V))}for(let c=2;c<E.length;c++)n.push(E[0],E[c-1],E[c]);const ee=r==="top"?L[0]:r==="mid"?L[1]:void 0;if(ee&&A.length===2&&A.every(c=>c.bank<=.52)){const[c,f]=A.map(({x:k,z:D})=>({x:k,z:D,y:se(r,k,D),edge:rt(ee,k,D)}));if(c.edge||f.edge){st(c,f,ze,s,a,i,l);return}}const y=s.length/3;for(const c of A){const f=se(r,c.x,c.z),k=c.bank>.52;for(const[D,V]of[[f,1],[k?f-.34:ze,.28]])s.push(c.x,D,c.z),i.push(0),a.push(...(k?[.24,.11,.06]:[.14,.19,.32]).map(te=>te*V))}l.push(y,y+2,y+1,y+1,y+2,y+3)}const le=v=>Array.from({length:B-C+1},(w,d)=>Ae(r,C+d,v));let H=le(j);for(let v=j;v<re;v++){const w=le(v+1);for(let d=0;d<B-C;d++){const A=H[d],X=w[d],E=H[d+1],ee=w[d+1];if(r!=="low"&&Math.abs(A.d)<2&&L.some(y=>Math.abs(O(y,A.x,v))<2)){const y=Array.from({length:9},(c,f)=>Array.from({length:9},(k,D)=>Ae(r,A.x+D/8,v+f/8)));for(let c=0;c<8;c++)for(let f=0;f<8;f++)z(y[c][f],y[c+1][f],y[c][f+1]),z(y[c][f+1],y[c+1][f],y[c+1][f+1])}else z(A,X,E),z(E,X,ee)}H=w}}p("low",-112,79,16,102),p("mid",-140,136,-55,94),p("top",-140,131,-97,-8);const u=(r,C,B)=>{const j=new Ce;return j.setAttribute("position",new q(r,3)),j.setAttribute("color",new q(C,3)),j.setIndex(B),j.computeVertexNormals(),j},g=u(e,o,n);g.setAttribute("uv",new q(m,2)),g.setAttribute("spill",new q(h,4));const T=ie(new ae({vertexColors:!0,roughness:.71,map:Ke()}),"floor",`
    vec3 smear=texture2D(brush,vCave.xz*.086).rgb;
    vec3 fleck=texture2D(brush,vCave.xz*.37).rgb;
    float turf=smoothstep(.69,1.04,vMapUv.x*.77+smear.r*.67+smear.g*.32+fleck.b*.21-.2);
    vec3 slab=texture2D(map,vCave.xz/vec2(13.,10.)+.021*(smear.rg-.5)).rgb;
    vec3 heath=mix(vec3(.023,.053,.077),vec3(.13,.33,.23),smoothstep(.22,.71,smear.g+.4*(fleck.b-.5)));
    float mineral=smoothstep(.68,.84,fleck.g+smear.r*.36);
    heath+=vec3(.09,.18,.07)*mineral;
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
    totalEmissiveRadiance+=light*(pool*(.044+.52*sheen)*(.4+ceiling)+edge*.092);`),_=T.onBeforeCompile;T.onBeforeCompile=(r,C)=>{_.call(T,r,C),r.vertexShader=`attribute vec4 spill; varying vec4 vSpill;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSpill=spill;`),r.fragmentShader=`varying vec4 vSpill;
`+r.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.78,.236,pool);`)};const S=new Y(g,T);S.name="Slate";const x=u(s,a,l);x.setAttribute("mineral",new q(i,1));const b=ie(new ae({vertexColors:!0,side:ce}),"bank",`
    vec3 axis=abs(normalize(cross(dFdx(vCave),dFdy(vCave))));
    vec3 stone=mix(texture2D(brush,vCave.zy*vec2(.21,.087)).rgb,
      texture2D(brush,vCave.xy*vec2(.21,.087)).rgb,axis.z/(.002+axis.x+axis.z));
    vec3 grain=texture2D(brush,vec2((vCave.x+vCave.z)*.93,vCave.y*.54)).rgb;
    diffuseColor.rgb*=.21+stone.r*.82+stone.g*.69+.24*(grain.g-.24);
    float ore=vMineral*smoothstep(.21,.63,grain.b+stone.r*.39);`,`
    totalEmissiveRadiance+=mix(vec3(.27,.54,1.),vec3(.08,1.,.86),stone.g)*ore*
      (.86+.14*sin(vCave.x+vCave.z-.66*caveTime));`),P=b.onBeforeCompile;b.onBeforeCompile=(r,C)=>{P.call(b,r,C),r.vertexShader=`attribute float mineral; varying float vMineral;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMineral=mineral;`),r.fragmentShader=`varying float vMineral;
`+r.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.88,.29,ore);`)};const M=new Y(x,b);M.name="Cliff",S.userData.solid=M.userData.solid=!0,S.receiveShadow=M.receiveShadow=!0,t.add(S,M);const I=Me(107),G=[],W=[],J=[],Q=[];for(const r of Fe){const C=Math.ceil(r.length/.54);for(let B=0;B<C;B++){const j=G.length/3,re=new he([10707014,10973267,12025954,10314821,9197892][Math.floor(I()*5)]),U=.16+I()*.13;for(const z of[B*r.length/C,(B+1)*r.length/C-.024])for(const le of[-1,0,1]){const H=le*(ye(r,z)+U),v=Oe(r,z,H),{x:w}=v,d=r===R.pier?v.z-Math.sin(v.yaw)*H*fe(1-(r.length-z)/5,0,1):v.z;G.push(w,se(r===R.upper?"top":"mid",w,d)+.041,d),Q.push(H,z),W.push(re.r,re.g,re.b)}for(const z of[j,j+1])J.push(z,z+1,z+3,z+1,z+4,z+3)}}const ne=u(G,W,J);ne.setAttribute("uv",new q(Q,2));const N=ie(new ae({vertexColors:!0,side:ce,roughness:.78}),"plank",`
    vec3 marks=texture2D(brush,vec2(vGrain.x*.12,vGrain.y*.91)).rgb;
    float pin=length(vec2(abs(vGrain.x)-2.91,mod(vGrain.y+.27,.54)-.27));
    diffuseColor.rgb*=mix(.28,1.,smoothstep(.03,.055,pin))*(.28+marks.g*.81+marks.b*.63);
    diffuseColor.rgb*=1.-.42*smoothstep(2.8,4.,abs(vGrain.x));`),pe=N.onBeforeCompile;N.onBeforeCompile=(r,C)=>{pe.call(N,r,C),r.vertexShader=`varying vec2 vGrain;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vGrain=uv;`),r.fragmentShader=`varying vec2 vGrain;
`+r.fragmentShader};const $=new Y(ne,N);return $.name="Boardwalk",$.receiveShadow=!0,t.add($),lt(t),g}function lt(t){const e=Me(981),o=[],n=[];function m(l,a,i,p,u,g,T){const _=new he(T),S=Math.sin(p)*u,x=Math.cos(p)*u,b=(P,M,I,G)=>{o.push(l+S*P-x*M,a+I,i+x*P+S*M),n.push(_.r*G,_.g*G,_.b*G)};for(const P of[-1,1])b(0,0,0,.27),b(.47,.22*P,.045+g*.68,.75),b(1,0,.03+g,1.3)}for(let l=0;l<3750;l++){const a=l<570?me[l%me.length]:void 0,i=a?a.x+(e()-.5)*15:e()*269-135,p=a?a.z+(e()-.5)*15:e()*191-93,u=ge(i,p);if(!u||u in R||Fe.some(x=>{const b=Be(x,i,p);return b.d<ye(x,b.at)+2}))continue;const g=Ge(i,p),T=Ee(u),_=e()<.37;if(g<2&&e()<.6)continue;const S=g<4?7:15+e()*21;for(let x=0;x<S;x++){const b=x/S,P=e()*6.28,M=i+b*Math.sin(P)*2.3,I=p+b*Math.cos(P)*2.3;if(ge(M,I)!==u)continue;const G=se(T,M,I),W=b<.33&&g>4,J=W?.13+e()*.23:0,Q=_?[14369397,16348268,10431848]:[4290937,7450496,4365213];m(M,G+.026,I,P,W?.26+e()*.39:.09+e()*.23,J,Q[x%3])}}const h=new Ce().setAttribute("position",new q(o,3)).setAttribute("color",new q(n,3));h.computeVertexNormals();const s=new Y(h,new ae({vertexColors:!0,side:ce,roughness:.72}));s.name="Fallen leaves",s.receiveShadow=!0,s.userData.groundCover=!0,t.add(s)}function ft(t){const e=ie(new ae({roughness:.53,color:1464166}),"lake",`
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
    totalEmissiveRadiance+=vec3(.47,.84,.93)*(froth+smoothstep(.64,.88,current)*.56);`);for(const[n,m,h,s,l]of[[0,0,Ue,500,480],...je.filter(a=>a.water).map(a=>[a.x,a.z,a.water,a.a*2.6,a.b*2.8])]){const a=new Y(new we(s,l),e);a.rotation.x=-Math.PI/2,a.position.set(n,h,m),a.receiveShadow=!0,a.name="Glow pools",t.add(a)}const o=ie(new ae({transparent:!0,depthWrite:!1,side:ce,color:7192028}),"falls",`
    vec2 uv=vCave.xy*vec2(.25,.044);
    float spray=texture2D(brush,uv+vec2(0.,caveTime*.71)).g;
    float stream=texture2D(brush,uv*vec2(2.,.26)+.04*spray).r;
    float foam=1.-smoothstep(.0,.13,abs(vCave.y)/16.);
    diffuseColor.a=clamp(.12+stream*.7+spray*.48+foam,0.,1.);`,`
    totalEmissiveRadiance=vec3(.21,.76,.92)*(.28+foam*.5+2.8*max(0.,spray-.49));`);for(const[n,m,h]of[[-104.5,2.1,15.2],[-100,5.7,15.2],[-96,1.7,14.8]]){const s=new we(m,h,14,23),l=s.attributes.position;for(let i=0;i<l.count;i++){const p=l.getY(i)+h/2;l.setZ(i,-10.4*Math.pow(p/h,7)-.2*p+Math.sin(l.getX(i)*4+n)*.17)}s.computeVertexNormals();const a=new Y(s,o);a.position.set(n,h/2,53),t.add(a)}}function mt(t){const e=Me(988),o=720,n=new Ye,m=new Ce;m.setAttribute("position",new q(Array.from({length:o*3},e),3));const h=new Te({transparent:!0,blending:_e,depthWrite:!1,uniforms:{caveTime:xe,focus:{value:n}},vertexShader:`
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
      }`}),s=new Je(m,h);s.frustumCulled=!1,t.add(s);const l=[[-106,12,-72],[-51,11,-67],[-13,11,-58],[28,11,-69],[-89,7,12],[-39,6,9],[8,6,-11],[61,5,2],[99,6,16],[-100,0,53],[-25,1,65],[29,1,78],[79,1,80]],a=new Qe(new $e(2.2,7.4,36,24,1,!0),new Te({uniforms:{caveTime:xe},transparent:!0,depthWrite:!1,blending:_e,side:ce,vertexShader:`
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
        }`}),l.length),i=new et;return l.forEach(([p,u,g],T)=>{i.rotation.z=.28,i.position.set(p-5,u+16,g),i.updateMatrix(),a.setMatrixAt(T,i.matrix)}),t.add(a),n}function ht(){const t=document.createElement("canvas"),e=t.getContext("2d");t.width=Z*4,t.height=K*4,e.scale(2,2),e.translate(Z,K),e.fillStyle="#142942",e.fillRect(-Z,-K,Z*2,K*2);for(let o=-Z;o<Z;o+=.5)for(let n=-K;n<K;n+=.5){const m=ge(o,n);if(!m||De.floor(o,n)<0)continue;const h=[0,1,2,3].some(s=>De.floor(o+Math.cos(s*Math.PI/2),n+Math.sin(s*Math.PI/2))<0);e.fillStyle=h?"#bcfff1":["upper","lower","bridge","near","pier"].includes(m)?"#d29b6d":{top:"#ad87ce",mid:"#5d9aa9",low:"#31827b"}[Ee(m)],e.fillRect(o,n,.5,.5)}e.lineWidth=1.7,e.strokeStyle="#94ffce";for(const o of L)e.beginPath(),e.arc(o.x,o.z,o.r,Math.PI,2*Math.PI),e.moveTo(o.x-3,o.z-1),e.lineTo(o.x,o.z+2),e.lineTo(o.x+3,o.z-1),e.stroke();for(const o of[...Le,...Ve.map(n=>n.center)])e.fillStyle="pit"in o?"#ff644e":"#e390ff",e.beginPath(),e.arc(o.x,o.z,2.2,0,Math.PI*2),e.fill();return e.fillStyle="#9bffdd",e.beginPath(),e.moveTo(-83,83),e.lineTo(-75,83),e.lineTo(-79,90),e.fill(),t}function jt(t){t.background=new he(2180965),t.fog=new tt(2180965,.0105);const o=new Pe(12647167,2.21);o.position.set(-52,112,40),o.castShadow=!0;const n=new Pe(13275391,1.26);n.position.set(60,30,-90),t.add(o,n,new ot(11653887,8684198,1.18));const m=new Y(new we(460,380,28,24),new at({color:1119791}));m.rotation.x=Math.PI/2,m.position.y=47,t.add(m);const h=ct(t);ft(t);const s=ke(t,.65),l=ke(t,.25);Xe(s,l);const a=l.finish(),i=t.userData.solids,p=s.finish();t.userData.solids.push(...i),Ze(t);const u=qe(t,o,"rift"),g=mt(t);let T,_;return{ground:h,get map(){return _??=ht()},get boom(){return T??=Re(t,He,Z+20,K+20,!0)},update(S,x,b,P){xe.value=P?0:S,g.copy(b),u(x,b),a(x),p(x)}}}export{jt as createScene};
