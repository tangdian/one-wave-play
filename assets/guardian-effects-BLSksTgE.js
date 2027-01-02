import{S as Ga,r as ra,t as gt,a3 as Ta,s as Ca,ae as Y0,af as Oa,ag as Qa,K as Ja,ah as qa,ai as Ma,I as vt,H as N,B as r0,N as Ka,J as bt,C as St}from"./spell-carvings-DTAPOFzK.js";import{j as Ct,bg as ta,bh as to,aG as ao,aD as xa,aE as oo,bf as eo}from"./scene-BHLEI96a.js";import{n as Fa,o as Va,p as la,h as so,k as ga,m as no}from"./inertia-BPyVFRL1.js";import{an as Ot,cT as _a,cX as T0,cs as Ua,al as n0,cm as io,cE as _0,ak as Zt,a as mt,bo as co,cZ as Xa,S as Wa,bK as fa,D as u0,bs as F0,cy as Wt,cx as ro,av as y0,am as Bt,cY as Ut,cg as Nt,cj as H0,g as Za,cL as c0,ch as B0,M as V0,c$ as lo,aG as fo,a3 as ho,C as ha,d0 as mo,ce as ya,cq as ma,ci as uo,V as po,cV as vo,d8 as Mo,d7 as xo,bE as go}from"./three-core-rP5VFwKs.js";import{M as yo,G as Tt,V as aa,ae as a0,ai as wo,bl as bo,bm as oa,H as ea,E as zo}from"./language-preference-CAUXAmll.js";import{c as Po}from"./gem-cut-KO7lI7bW.js";import{m as So}from"./three-renderer-CyiPFgX2.js";import{s as Ao,b as Io,a as wa}from"./armour-craft-BjOCt6rJ.js";const R0=2*Math.PI,ba=[.373,.556,0,.166],o0=.219,ko=4.18,d0=o0*ko/1.18/2,w0=.42,v0=.39,l0=t=>t*t*(3-2*t),za=new WeakMap;function jo(t){let a=za.get(t);return a||(a=[],za.set(t,a)),a}function ts(t,a=1,e=!1){const u=e?.18:1,c=Math.max(0,Math.cos(R0*(t-.878)))**4,r=a*(-.16+u*(.112*c-.019*Math.cos(R0*(t-.42)))),s=-.062*a*u*Math.cos(R0*(t-.114));return{cycle:t,amount:a,y:r,pitch:s}}function as(t,a,e=t.cycle){const{cycle:u,pitch:c,amount:r}=t,s=u-ba[a],n=s-Math.floor(s),v=Math.floor(s)>Math.floor(e-ba[a]),p=a<2,i=a%2?1:-1,o=p?-.58:.64,h=o*Math.cos(c)+.94*Math.sin(c),d=t.y+.94*Math.cos(c)-o*Math.sin(c),f=.117,m=p?.039:.054,y=p?m:.182,x=p?.215:m,g=2*f*d0/o0;let w=0,z=0,A=0;if(n<=o0)w=d0*(2*n/o0-1);else if(n<o0+f){const P=(n-o0)/f;w=d0+y*(1-(1-P)**(g/y)),z=(p?.24:.21)*l0(P),A=-.51*l0(P)}else if(n<1-f){const P=(n-o0-f)/(1-o0-2*f);w=d0+y-(2*d0+y+x)*l0(P)+(p?-.12:.12)*Math.sin(P*Math.PI)**2,z=(p?.24:.21)-.026*l0(P)+(p?.107:.042)*Math.sin(P*Math.PI)**2,A=-.51+.75*l0(P)-.17*Math.sin(P*R0)}else{const P=(n-1+f)/f;w=-d0-x*(1-P**(g/x)),z=(p?.214:.184)*(1-l0(P)),A=.24*(1-l0(P))}const l=A*r;return{x:i*.24,hipZ:h,hipY:d,base:o,front:p,side:i,landed:v,stance:n<=o0,ankleZ:o+r*w,ankleY:.13+r*z,toe:l}}function os(t,a=0){const e=t.hipZ-t.ankleZ,u=t.hipY-t.ankleY-a,c=Math.max(.07,Math.min(w0+v0,Math.hypot(e,u))),r=Math.acos(Math.min(1,(c*c-w0*w0-v0*v0)/(2*w0*v0)))*(t.front?-1:1),s=Math.atan2(e,u)-Math.atan2(v0*Math.sin(r),w0+v0*Math.cos(r));return{upper:s,knee:r,ankle:t.toe-s-r}}function Co(t){const{p:a,enemies:e,mobs:u}=t,c=s=>Math.abs(s.y-a.y)<3.5&&(s.x-a.x)**2+(s.z-a.z)**2<144,r=t.heroic?.sunder;if(r&&c(r.at)||e?.storms?.some(c))return!0;for(const s of u){const n=s.cast;if(n&&s.active&&s.hp>0&&(c(s)||n.art&&c(n.at)))return!0}return e?.arts?.pulses?.some(s=>!s.hits&&s.age<1.5&&(c(s.at)||c(s.from)))}const U0=t=>Math.max(0,Math.min(1,t)),sa=new WeakMap;function ua(t){const a=t.elapsed??0;let e=sa.get(t);(!e||e.time>a)&&(e={time:-1/0,storm:-1/0,danger:-1/0,detail:1},sa.set(t,e));const u=t.paladin;if(!u)return 1;const c=u.cues?.some(n=>n.name==="judgment");if(a===e.time&&(!c||e.storm===a))return e.detail;e.time=a,c&&(e.storm=a),Co(t)&&(e.danger=a);let r=Math.max(U0((e.danger+.38-a)*3),U0((e.storm+.59-a)*3.3));const s=yo(t);for(let n=s.length-1;n>=0;n--){const v=s[n],p=a-v.time;if(p>.68)break;p>=0&&["echoStorm","stampede","holyWave","bell"].includes(v.kind)&&(r=Math.max(r,.82*U0((.68-p)*2.7)))}return u.judgment&&(r=Math.max(r,U0((u.judgment.impact+.74-a)*2.6))),e.detail=1-.68*r,e.detail}function Fo(t){return ua(t),(t.elapsed??0)-(sa.get(t)?.danger??-1/0)<.18}const Vo=`
  uniform vec4 caster;
  float visibility(vec3 point) {
    if(caster.w<=0.)return 1.;
    vec3 start=(viewMatrix*vec4(caster.xyz,1.)).xyz;
    vec3 up=viewMatrix[1].xyz*1.19;
    vec3 ray=normalize(point);
    vec3 base=start-ray*dot(start,ray),axis=up-ray*dot(up,ray);
    float t=clamp(-dot(base,axis)/max(.00001,dot(axis,axis)),0.,1.);
    float ahead=dot(start+t*up-point,ray);
    float gap=length(base+t*axis)/caster.w;
    return 1.-smoothstep(.13,.64,ahead)*(1.-smoothstep(.48,1.12,gap));
  }
`,qt=16756762,Kt=16772505,b0=16777195,z0=7946690;function _o(){const t=new Ga;t.loft(8,[qt,-52,136,47],[Kt,-38,150,63],[z0,-29,150,63],[qt,32,150,63],[Kt,45,145,55],[qt,55,132,44]);for(const a of[-1,1]){t.loft(8,[Kt,-58,32,56,a*123],[qt,-45,40,68,a*123],[Kt,45,40,68,a*123],[b0,57,32,56,a*123]),t.gem(z0,0,0,57*a,77,67,21),t.gem(b0,0,0,75*a,20,58,8),t.gem(Kt,0,0,76*a,57,13,8);for(const e of[-1,1]){t.loft(8,[z0,-47,8,64,e*93],[qt,-40,10,67,e*93],[Kt,39,10,67,e*93],[b0,46,7,64,e*93]);for(const u of[-27,27])t.gem(b0,e*93,u,66*a,7,8,5)}}t.loft(8,[Kt,48,35,35],[qt,78,25,25],[z0,89,14,14],[qt,221,14,14],[Kt,231,25,25],[qt,245,25,25]),t.gem(b0,0,252,0,17,37,17);for(let a=0;a<7;a++){const e=96+17*a;t.loft(10,[z0,e,16,16],[Kt,e+3,17,17],[qt,e+6,16,16])}return t.geometry()}function Uo(t,a,e){let u,c;return()=>{if(u||(u=t.getObjectsByProperty("name",a).find(r=>r instanceof Ot&&!!r.geometry.attributes.color)),!(!u||c===u.geometry))return c=u.geometry,e(u.geometry.clone())}}const Xo=t=>Uo(t,"DawnHammer",a=>a.scale(8,8,8).rotateZ(Math.PI).translate(0,2.03,0));function Wo(){const t=Ao(!1),a=279386,e=624777,u=400700,c=2408612,r=8189901,s=16494393,n=16774332,v=16766820,p=13369328;t.cast(new _a(1,36,22),a,[0,0,.095],void 0,[.892,.872,.305]),t.cast(new T0(.776,.053,9,56),e,[0,0,-.049]),t.cast(new T0(.799,.014,6,56),r,[0,0,-.1]),t.cast(new T0(.755,.012,6,56),s,[0,0,-.111]),t.slab(u,[[-.305,-.162],[-.298,-.403],[-.158,-.656],[0,-.719],[.158,-.656],[.298,-.403],[.305,-.162],[0,-.071]],.105,[0,0,-.157]),t.facet(c,e,[0,-.648,-.219],[[0,-.578,-.211],[.14,-.602,-.211],[0,-.723,-.211],[-.14,-.602,-.211]]);for(const i of Io){let o=function(h,d,f,...m){const y=([x,g,w])=>[i*x,g,-w];t.facet(h,d,y(f),m.map(y))};t.ball(e,[.562*i,.505,.013],[.206,.221,.169]),t.ring(v,[.562*i,.505,-.086],.16,.026),t.ball(a,[.562*i,.505,-.11],[.127,.13,.053]),t.pipe(r,[[.619*i,.436,-.141],[.658*i,.544,-.149],[.586*i,.595,-.159],[.519*i,.528,-.16]],.005,.02),o(e,r,[.491,.326,.19],[.061,.55,.166],[.41,.592,.139],[.726,.313,.123],[.786,.06,.161],[.473,.18,.216]),o(c,a,[.644,.053,.241],[.409,.116,.218],[.679,.267,.119],[.955,-.071,.067],[.694,-.035,.117],[.833,-.263,.127],[.424,-.112,.172]),o(r,e,[.61,-.197,.237],[.268,-.125,.218],[.593,-.052,.179],[.864,-.369,.073],[.612,-.309,.138],[.723,-.513,.094],[.493,-.373,.183]),o(c,a,[.412,-.421,.224],[.267,-.211,.217],[.536,-.367,.179],[.559,-.606,.133],[.377,-.526,.161],[.19,-.75,.098]),o(e,r,[.148,-.693,.201],[.288,-.51,.163],[.364,-.737,.056],[0,-.932,.074],[0,-.751,.184]),o(s,v,[.305,.333,.291],[.014,.226,.245],[.213,.49,.181],[.562,.432,.163],[.338,.291,.26],[.091,.081,.246]),o(u,a,[.317,.134,.264],[.091,.07,.233],[.416,.277,.251],[.676,.237,.185],[.379,-.029,.232],[.116,-.074,.223]),o(n,v,[.294,.101,.297],[.142,.049,.261],[.533,.211,.241],[.346,.047,.267],[.205,.016,.26]),o(r,e,[.259,-.109,.271],[.13,-.021,.243],[.515,.025,.234],[.331,-.178,.251],[.084,-.233,.259]),o(r,c,[.293,-.236,.256],[.201,-.112,.244],[.491,-.144,.241],[.293,-.301,.214],[.126,-.277,.228]),wa(t,p,[.226*i,-.226,-.239],[.16*i,-.555,-.243],[[0,0],[.057,.105],[.061,.33],[.04,.64],[.023,.84],[0,1]]),wa(t,v,[.095*i,-.687,-.217],[.09*i,-.521,-.249],[[0,0],[.034,.22],[.027,.56],[0,1]])}return t.slab(u,[[0,-.267],[-.226,-.156],[-.135,-.055],[.135,-.055],[.226,-.156]],.077,[0,0,-.259]),t.facet(c,v,[0,-.176,-.355],[[0,-.251,-.296],[.195,-.159,-.298],[.123,-.074,-.301],[-.123,-.074,-.301],[-.195,-.159,-.298]]),t.facet(v,n,[0,.483,-.266],[[0,.778,-.108],[.152,.492,-.213],[0,.192,-.266],[-.152,.492,-.213]]),t.gem(e,[0,.461,-.264],[.091,.206,.053],0,[.23,0,0]),t.gem(p,[0,.461,-.313],[.026,.118,.025],0,[.23,0,0]),t.done().rotateX(.246).translate(0,.045,-.54)}const Pa=new WeakMap;function Zo(t){let a;return t.traverse(e=>{!a&&e instanceof Ua&&e.name==="Portrait"&&e.skeleton.getBoneByName("Jaw")&&(a=e)}),a}function Yo(t){const a=Zo(t);if(!a)return;const e=Pa.get(a.geometry);if(e)return e;const u=x=>{const g=a.skeleton.bones.findIndex(w=>w.name===x);return new mt().setFromMatrixPosition(a.skeleton.boneInverses[g].clone().invert())},c=u("Jaw"),r=u("Head");r.z+=.172;const s=[],n=[],v=a.parent;for(const[x,g]of["Portrait","Iris","FrostPin","Palate"].entries()){let w=function(_){if(F[_]!==-1)return F[_];F[_]=s.length/10;let V=0;for(let C=0;C<4;C++)S.getComponent(_,C)===U&&(V+=b.getComponent(_,C));const X=x===3&&A.color.getX(_)>.44?4:x;return s.push(P.getX(_),P.getY(_),P.getZ(_),M.getX(_),M.getY(_),M.getZ(_),k?.getX(_)??0,k?.getY(_)??0,V,X),F[_]};const z=v.getObjectByName(g);if(!(z instanceof Ua))continue;const{attributes:A,index:l}=z.geometry;if(!l)continue;const{position:P,normal:M,skinIndex:S,skinWeight:b,uv:k}=A,j=z.skeleton.bones.map(_=>["Head","Jaw","EarR","EarL"].includes(_.name)),U=z.skeleton.bones.findIndex(_=>_.name==="Jaw"),F=new Int32Array(P.count).fill(-1);for(let _=0;_<l.count;_+=3){const V=l.getX(_),X=l.getX(_+1),C=l.getX(_+2);!j[S.getX(V)]||!j[S.getX(X)]||!j[S.getX(C)]||n.push(w(V),w(X),w(C))}}if(!n.length)return;const p=Wo(),i=s.length/10,{position:o,normal:h,color:d}=p.attributes;for(let x=0;x<o.count;x++)s.push(o.getX(x),o.getY(x),o.getZ(x),h.getX(x),h.getY(x),h.getZ(x),d.getX(x),d.getY(x),d.getZ(x),5);for(const x of p.index.array)n.push(x+i);const f=new n0,m=new io(Float32Array.from(s),10);f.setAttribute("position",new _0(m,3,0)),f.setAttribute("normal",new _0(m,3,3)),f.setAttribute("uv",new _0(m,2,6)),f.setAttribute("feature",new _0(m,2,8)),f.setIndex(n);const y={mesh:f,map:a.material.map,jaw:c,centre:r};return Pa.set(a.geometry,y),y}function Ro(t){const a=new Zt({uniforms:{portrait:{value:t.map},hasPaint:{value:!!t.map},hinge:{value:t.jaw},pivot:{value:t.centre},age:{value:0},opacity:{value:0},mouth:{value:0}},transparent:!0,depthWrite:!0,vertexShader:`
      attribute vec2 feature;
      uniform float mouth,age;
      uniform vec3 hinge,pivot;
      varying vec2 tex;
      varying vec3 N,eye,local;
      varying float part,jaw;
      void main(){
        part=feature.y;
        jaw=feature.x;
        tex=uv;
        vec3 v=position,n=normal;
        if(part<4.5){
          float a=jaw*mouth;
          mat2 nod=mat2(cos(a),sin(a),-sin(a),cos(a));
          v.yz=hinge.yz+nod*(v.yz-hinge.yz);
          n.yz=nod*n.yz;
          v=(v-pivot)*3.55;
          // Let the animal throw its head back while the emblem stays legible.
          float b=-.07-.28*sin(3.141593*age);
          mat2 roar=mat2(cos(b),sin(b),-sin(b),cos(b));
          v.yz=roar*(v.yz+vec2(0.,.29))-vec2(0.,.29);
          n.yz=roar*n.yz;
        }
        N=normalMatrix*n;
        local=v;
        vec4 p=modelViewMatrix*vec4(local,1.);
        eye=-p.xyz;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec3 N,eye,local;
      varying vec2 tex;
      varying float part,jaw;
      uniform float opacity,age;
      uniform bool hasPaint;
      uniform sampler2D portrait;
      vec3 amber(vec2 p,float s){
        float u=p.x*s;
        vec2 iris=(p+vec2(.099*s,.011))*vec2(1.12,1.);
        float r=length(iris);
        float gap=min(.58+.33*u-p.y,p.y+.64-.21*u)-.33*u*u;
        float aa=clamp(.62*length(fwidth(iris)),.022,.22);
        vec3 shade=vec3(.003,.043,.073);
        vec3 honey=mix(vec3(1.68,1.05,.24),vec3(.79,.25,.019),smoothstep(-.49,.43,p.y));
        honey+=.23*vec3(1.,.86,.3)*(1.-smoothstep(.05,.16,aa))*sin(25.*atan(iris.y,iris.x+.00001)+r*3.);
        vec3 color=mix(honey,shade,smoothstep(.72-aa,.83+aa,r));
        color=mix(color,vec3(.28,.79,.54),smoothstep(.84-aa,.99+aa,r));
        color=mix(shade,color,smoothstep(.39-aa,.42+aa,length(iris*vec2(1.21,.95))));
        color+=vec3(1.7,1.76,1.24)*(1.-smoothstep(.133-aa,.165+aa,length(iris-vec2(-.18,.21))));
        return mix(shade,color,smoothstep(.01-aa,.08+aa,gap));
      }
      void main(){
        vec3 n=normalize(N),v=normalize(eye);
        float rim=pow(1.-clamp(dot(n,v),0.,1.),2.);
        vec3 paint=hasPaint?texture2D(portrait,tex).rgb:vec3(.23);
        float key=dot(n,normalize(vec3(.32,.76,.59)));
        float value=sqrt(dot(paint,vec3(.39,.5,.11)))*(.74+.29*key);
        vec3 edge=vec3(.23,1.34,.81);
        vec3 tint=mix(vec3(.003,.045,.09),vec3(.036,.68,.55),smoothstep(.07,.75,value));
        tint+=.67*edge*rim+vec3(.36,1.,.73)*pow(max(0.,key),18.)*.43;
        tint+=vec3(.4,.67,.31)*smoothstep(.61,.81,value);
        tint*=1.-.7*jaw;
        float mask=1.,body=.88+.12*rim;
        if(part>4.5){
          vec3 glaze=vec3(tex,jaw);
          float gleam=pow(max(0.,dot(n,normalize(v+vec3(.23,.86,.44)))),21.);
          tint=glaze*(.82+.39*key)+vec3(1.,1.13,.8)*gleam*.66+edge*rim*.33;
          tint+=max(0.,glaze.r-.52)*vec3(.47,.26,.036);
          body=.958;
        }else{
          if(part>3.5)tint=vec3(.85,1.12,.79)*(.92+.19*key)+edge*.37*rim;
          else if(part>2.5)tint=vec3(.002,.017,.049)+edge*.043*rim;
          else if(part>1.5)tint=vec3(1.14,.58,.085)*(.94+.42*key)+vec3(1.,.95,.69)*rim;
          else if(part>.5)tint=amber(tex,sign(local.x));
          float fade=smoothstep(.68,1.,length(local.xy));
          mask=smoothstep(-.62-.52*fade,-.19-.47*fade,local.z-.21*local.y);
          if(mask<.025)discard;
        }
        float pulse=abs(local.y+.77-age*3.6+.067*sin(local.x*6.2));
        tint+=edge*.37*(1.-smoothstep(.01,.13,pulse));
        gl_FragColor=vec4(tint,opacity*mask*body);
        #include <colorspace_fragment>
      }`}),e=new Ot(t.mesh,a);return e.name="Echo of the guardian",e.renderOrder=15,e.frustumCulled=!1,e.rotation.order="YXZ",e}function $o(t){let a;function e(){a&&(a.visible=!1)}function u(c,r,s,n,v,p,i){if(!a){const h=Yo(t);if(!h)return!1;a=Ro(h),t.add(a)}a.visible=i>.02,a.position.set(c.x+Math.sin(r)*n,c.y+s,c.z-Math.cos(r)*n),a.scale.setScalar(v),a.rotation.set(0,Math.PI-r,-.062*Math.sin(8*p));const o=a.material.uniforms;return o.age.value=p,o.opacity.value=i,o.mouth.value=.07+.54*Math.sin(Math.PI*Math.sqrt(p)),!0}return{clear:e,show:u}}const Xt=15663103,Ht=1393303,$t=4442111,kt=9633791,Dt=t=>Math.min(1,Math.max(0,t));function Bo(t,a){const e=ra(t,12800,"Ice tracery"),u=[],c=(o,h)=>{for(let d=0;d<=o;++d)u[d]=h(d/o);return d=>u[Math.round(d*o)]},r=new mt;function s(o,h,d,f,m){const y=Dt(d/.27);if(y>=1)return;const x=(1-y)**1.35;r.set(o.x,o.y+.93,o.z),e.face(r,h);const g=f?6:4;for(let w=0;w<g;w++){const z=gt*(w+.08)/g+(f?0:.17*Math.sin(w*7)),A=Math.cos(z),l=Math.sin(z),P=(f?1.83:1.24)*(.83+.17*Math.cos(w*2.1))*m,M=.39+.74*Math.sqrt(y),S=(F,_=0)=>[P*(A*F-l*_),P*(l*F+A*_),.05],b=S(.15+.49*y),k=S(M*.72,.064),j=S(M),U=[-.069*l,.069*A,0];if(f){const F=S(M*1.17),_=S(M*.8,-.043),V=S(M*.63,.039);e.facet(V,_,F,Ht,1513827,$t,x),e.facet(V,S(M*.82,.112),F,$t,kt,Xt,.88*x),e.facet(k,S(M*.84,.104),S(M*.94,.246),Ht,$t,kt,x)}e.beam(b,k,U,Ht,kt,.94*x,1.78),e.beam(j,k,U,Ht,Xt,x,.02),f&&(e.beam(S(M*.94,.246),k,[-l*.04,A*.04,0],Ht,Xt,x,.01),e.star(j,.44*m,kt,x),e.uprightArc([0,0,0],P*M*.85,z+.09,.37,.018,kt,.86*x))}}function n(o,h,d,f,m,y){const x=Dt((.53-m)*4)*(y?.45:1);if(!x)return;const g=f*ta(m);e.origin(o,h);const w=Math.sin(h),z=Math.cos(h),A=(l,P,M)=>{const S=P*Math.sin(l),b=P*Math.cos(l),k=a(o.x+S*z+b*w,o.z+S*w-b*z);return[S,(k<0?0:k-o.y)+M,b]};for(let l=0;l<(y?1:3);l++){const P=Dt((m-l*.044)/(to+.045));if(P<=0||P>=1)continue;const M=f*(1-(1-P)**2),S=Math.sin(Math.PI*P),b=x*Dt((1-P)*3)*(l?.76:1),k=c(36,U=>{const F=l?(l===1?-1:1)*(.91-1.07*U):2*U-1,_=M*(.966-.085*F*F-.021*Math.cos(F*9+l*2)-(l?.21*U*U:0));return A(F*d,_,.28+S*(.51+.34*Math.cos(F*6+P*4+l*1.7))+.12*l)}),j=U=>[.051*(2*U-1),S*(.109+.071*Math.cos(U*16+l)),.062*S];e.band(36,k,j,Ht,kt,b*.68),e.stream(36,k,()=>[0,.058,.103],$t,Xt,b*.93)}for(let l=-4;l<=4;++l){if(y&&l%4)continue;const P=l*d*.238,M=g*(.939+.047*Math.cos(l*4)),S=.41+g*(.19+.33*Dt(m/.32)+.14*Math.cos(l*7.321));if(M<=S)continue;const b=c(14,j=>A(P+Math.sin(j*Math.PI)*.026*Math.cos(l*11+m*13),S+(M-S)*j,.24+.59*(1-j)+.31*Math.sin(Math.PI*j)*Math.cos(l+m*7))),k=l%4===0?.62:.29;e.band(14,b,j=>[.108*k*Math.cos(P),.041*Math.cos(j*9),-.108*k*Math.sin(P)],Ht,kt,.78*k*x),e.stream(14,b,()=>[.058,.073,0],$t,Xt,(.45+k*.57)*x)}}function v(o,h,d,f,m){const y=Dt((.7-d)*2.9)*(m?.42:1);if(!y)return;const x=ta(d),g=x*h;e.origin(o);const w=f?17:6;for(let z=0;z<w;z++){const A=(z+.5)*gt/w+(f?Math.PI/2+.069*Math.cos(z*3.9):0),l=Math.sin(A),P=Math.cos(A),M=g*(f?.81+.15*Math.sin(z*4.83):.963),S=f?Math.max(.33,M-(.94+.83*Math.sin(z*4.31))*x*(1-.67*d)):g*.22;if(M<=S)continue;const b=f?Math.sin(Math.PI*Dt(d/.51))*(.79+.59*Math.cos(z*6.8)):0,k=f?.087+.036*Math.sin(2.4*z):.12,j=c(8,V=>{const X=S+(M-S)*V,C=a(o.x+l*X,o.z-P*X),W=f?.24+b*(.64+.57*V):.13+.139*Math.sin(Math.PI*V);return[l*X,(C<0?0:C-o.y)+W,P*X]});if(e.band(8,j,()=>[k*P,f?.11:.031,-k*l],Ht,kt,y*.85),e.stream(8,j,()=>[P*.068,.066,-l*.068],$t,Xt,y),f){!m&&z%2&&e.star(j(1),.44,kt,y*.74);continue}if(e.star(j(1),.73,$t,y*.94),m)continue;for(const V of[-1,1]){const X=j(.75),C=V*.148,W=[X[0]+(l*.11+C*P)*M,X[1]+.32,X[2]+(P*.11-C*l)*M];e.stroke(X,W,[0,.14,0],[P*.063,.037,-l*.063],$t,Xt,y*.87,5)}const U=Math.sin(Math.PI*Dt(d/.47));if(!U)continue;const F=V=>A+.077+V*(gt/6-.154),_=c(20,V=>{const X=F(V),C=g*(.91+.046*Math.cos(gt*V)+.012*Math.sin(19*V+z)),W=Math.sin(X)*C,Z=Math.cos(X)*C,B=a(o.x+W,o.z-Z);return[W,(B<0?0:B-o.y)+.1+(.24+.15*Math.cos(V*10+z))*U,Z]});e.band(20,_,V=>[.061*Math.sin(F(V)),.12*U,.061*Math.cos(F(V))],Ht,kt,.53*y*U),e.stream(20,_,V=>[.064*Math.sin(F(V)),.086,.064*Math.cos(F(V))],$t,Xt,.8*y*U)}if(!m&&d<.34){const z=Dt((.34-d)*5)*(.37+.37*x);for(let A=0;A<6;A++){const l=A*gt/6+Math.PI/6,P=o.x+Math.sin(l)*g*.73,M=o.z-Math.cos(l)*g*.73,S=a(P,M);S>=0&&Ct(t,P,S+.85,M,2.96,f?7699967:2669311,z)}}}function p(o,h,d){const{angle:f,lock:m,fade:y}=Fa(h,d);if(!y)return;const x=1.84+.21*m,g=.098,w=(z,A,l=g)=>[A*Math.sin(z),l,A*Math.cos(z)];e.origin(o),e.arc(x,g,0,gt,.048,Ht,kt,y*.75),e.arc(x*.84,g,0,gt,.026,$t,kt,y*.82);for(let z=0;z<4;z++){const A=z*gt/4,l=A-f,P=k=>w(l+(1-k)*1.26,x*(1.12-.109*k),g+.061+k*k*(d?.1:.34)),M=k=>w(l+(1-k)*1.26,.137,-.078);e.band(22,P,M,1460398,kt,y*.88),e.stream(22,P,()=>[0,.082,0],$t,Xt,y),e.star(P(1),.23+.23*m,kt,y);const S=w(A,x*1.23),b=w(A,x*.89);for(const k of[-1,1]){const j=w(A+k*.077,x*1.046,g+.08);e.beam(j,b,w(A,.046,.038),Ht,kt,y),e.beam(j,S,w(A,.039,.044),15373359,16775117,y)}m&&e.arc(x+.15*(1-m),g,A-.69,1.38,.087,$t,Xt,y*m)}d||Ct(t,o.x,o.y+1.34,o.z,3.1,7982079,(.47+.54*m)*y)}function i(o,h,d,f){const m=h.x-o.x,y=h.z-o.z,x=Math.hypot(m,y),g=Math.atan2(m,-y);for(const w of x<.4?[h]:[o,h]){const z=w===h,A=Dt((d-(z?.046:0))/.38),l=(1-A*A)*(f?.39:1);if(!l)continue;const P=f?1.17:z?.38+1.08*(1-(1-A)**3):1.27*(1-A)**1.48,M=z?1472747:5718222,S=z?kt:13346303;e.origin(w,g);for(let b=0;b<6;b++){const k=b*gt/6+(f?0:(z?-1:1)*A*1.08),j=C=>[P*Math.cos(k+.08+.89*C),1.29+1.28*Math.sin(k+.08+.89*C),0];if(e.band(14,j,C=>[.07*Math.cos(k+C),.07*Math.sin(k+C),.083],M,S,l),e.stream(14,j,C=>[.066*Math.cos(k+C),.066*Math.sin(k+C),0],S,Xt,l),f)continue;const U=Math.cos(k),F=Math.sin(k),_=z?1:-1,V=(C,W=0)=>[P*(U*C-F*W),1.29+1.28*(F*C+U*W),.1*_*(C-.74)],X=C=>V(.78+.56*C);e.band(4,X,()=>[-F*.124,U*.124,.035],M,S,l),e.stroke(X(0),X(1),[0,0,.014],[-F*.044,U*.044,0],S,Xt,l,4),e.stamp("flash",V(1.04),[.235,0,0],[0,.25,0],l,S);for(const C of[-1,1])e.beam(V(1.16,C*.19),V(.96),[-F*.06,U*.06,0],M,Xt,l,.05)}f||Ct(t,w.x,w.y+1.15,w.z,3.8,6587135,1.07*l)}if(!(x<.4||f)){e.origin(o,g);for(let w=0;w<4;w++){const z=Dt((d-w*.012)/.38),A=Dt(z*5.7),l=z*z,P=b=>w*2.51+b*4.07+z*3.14,M=b=>{const k=l+b*(A-l),j=Math.min(.73,x*.15)*(.9-.38*Math.sin(k*3.142));return[j*Math.sin(P(k)),1.16+(h.y-o.y)*k+j*Math.cos(P(k)),k*x]},S=(1-z)*Math.min(.107,x*.045);if(e.band(34,M,b=>[S*Math.sin(P(b)),S*Math.cos(P(b)),0],5650897,8781823,(1-z)*.81),e.stream(34,M,()=>[S*.56,S,0],w%2?$t:12823295,Xt,1-z),x>2)for(let b=0;b<4;b++){const k=(b*.25+.07*w+2.48*z)%1,j=M(k),U=(.14+.17*Math.sin(Math.PI*k))*(1-z);e.star(j,Math.min(U,j[2],x-j[2]),w%2?kt:12627455,1-z)}}}}return{cone:n,ring:v,snap:p,blink:i,contact:s,finish:e.finish}}function Ya(t,a,e){if(e===void 0)return;const u=t.mobs?.find(r=>r.id===e);if(!u||u.hp<=0)return;const c=Tt(u);if(Math.abs(c.y-a.y)<2.17&&Math.hypot(c.x-a.x,c.z-a.z)<3)return c}const x0=Math.PI*2,X0=t=>Wt.clamp(t,0,1);function Do(){const t=document.createElement("canvas");t.width=t.height=512;const a=t.getContext("2d");a.translate(256,256);function e(r,s,n,v,p){a.beginPath(),a.arc(0,0,r,s,n),a.lineWidth=v,a.strokeStyle=p,a.stroke()}function u(r,s){a.beginPath();for(const[n,v]of r)a.lineTo(n,v);a.closePath(),a.fillStyle=s,a.fill()}for(let r=0;r<4;r++){a.rotate(x0/4),e(193,.106,1.464,43,"rgba(18,76,156,.48)"),e(170,.083,1.488,5,"#75e5ff"),e(211,.113,1.458,3,"#ffe8a1"),e(221,.19,1.381,2,"#dcfdff");for(let s=1;s<15;s++){const n=s*x0/60;a.fillStyle=s%5?"#abf5ff":"#fff2b7",a.rotate(n),a.fillRect(-2,176,4,s%5?11:28),a.rotate(-n)}u([[-66,-215],[-39,-231],[-47,-216],[-42,-206]],"#ffe5a1"),u([[0,-252],[-24,-199],[0,-148],[24,-199]],"#593d2a"),u([[0,-249],[-21,-199],[0,-151],[21,-199]],"#ffe596"),u([[0,-238],[-16,-199],[0,-161],[16,-199]],"#208fff"),u([[0,-238],[-16,-199],[0,-205]],"#ecffff"),u([[0,-161],[0,-205],[16,-199]],"#1741ae"),u([[0,-161],[0,-205],[-16,-199]],"#69e4fe")}const c=new Xa(t);return c.colorSpace=Wa,c}function Lo(t,a,e,u,c){const r=Do(),s=new mt,n=new mt,v=new mt,p=new mt,i=new mt(0,1,0);function o(S){const b=new Ot(a,new fa({map:S,transparent:!0,depthWrite:!1,blending:F0,side:u0}));return t.add(b),b}const h=o(r),d=o(e),f=o(e),m=o(e);h.name="Cold Snap · rewind",h.material.blending=co,h.material.forceSinglePass=!0;let y=1,x=1,g=0,w,z,A=1;function l(){g=0,y=x=A=1,w=z=void 0,h.visible=m.visible=d.visible=f.visible=!1}l();function P(S,b,k,j,U,F){const _=Math.sin(Math.PI*j);S.position.set(b.x,b.y+1.19,b.z),S.rotation.set(0,k,(U?-1:1)*(F?0:1-j),"YXZ");const V=F?1:U?.54+.64*Math.sqrt(j):1.11-.92*j*j;S.scale.set(V*1.48,V*1.78,1),S.material.opacity=_*(F?.32:1),S.material.color.setHex(U?8585215:13016319),S.visible=_>.005}function M(S,b,k,j,U,F){g+=j;const _=F?0:g,V=F?.37:1;y+=j,A+=j,x+=j;let X;for(const C of S.effects)C.name==="snap"&&(y=0),C.name==="barrier"&&(x=0),C.name==="blink"&&!C.blinkCue&&(X?(w=X,z=C.at,A=0):X=C.at);if(h.visible=m.visible=d.visible=f.visible=!1,!(b.hp<=0)){if(y<Va){const{angle:C,lock:W,fade:Z}=Fa(y,F),B=2.02+.13*W;if(s.set(b.x,b.y+1.44,b.z).sub(U).normalize(),h.position.set(b.x,b.y+1.44,b.z).addScaledVector(s,.32),h.position.y=Math.max(h.position.y,b.y+.13+B*Math.hypot(s.x,s.z)),h.lookAt(U),h.rotateZ(C),h.visible=Z>0,h.material.opacity=Z*.94,h.scale.setScalar(B),!F)for(let I=0;I<4;I++){const Y=I*x0/4;p.set(.78*Math.cos(Y),.78*Math.sin(Y),0).multiplyScalar(B).applyQuaternion(h.quaternion).add(h.position),u(p.x,p.y,p.z,.44,.44,Z*(.37+.43*W),1,16772026),W&&c(p.x,p.y,p.z,.095*W,.19*W,11926271,Y)}}if(A<.56&&w&&z){const C=Math.atan2(z.x-w.x,z.z-w.z);if(P(f,w,C,X0(A/.44),!1,F),P(d,z,C,X0((A-.04)/.52),!0,F),!F){s.set(z.x-w.x,z.y-w.y,z.z-w.z).normalize(),n.crossVectors(i,s).normalize(),v.crossVectors(s,n);for(let W=0;W<72;W++){const Z=W%36/35,B=(W<36?0:Math.PI)+x0*Z*1.45-A*4,I=1.1-.57*Math.sin(Z*Math.PI);p.set(w.x,w.y+1.19,w.z).lerp(z,Z),p.y+=1.19*Z,p.addScaledVector(n,I*Math.cos(B)).addScaledVector(v,I*Math.sin(B));const Y=X0(1-Math.abs(Z-A*3.7)/.56);Y&&u(p.x,p.y,p.z,.49,.42,.55*Y,0,W<36?8690431:5500671)}}}if(b.block||x<.76&&b.shield>0){const C=b.block?1:Math.sin(Math.PI*x/.76);m.visible=!0,m.position.set(b.x,b.y+.088,b.z),m.rotation.set(-Math.PI/2,0,_*(b.block?.16:1.22)),m.scale.setScalar(b.block?1.79:1.42+.64*C),m.material.opacity=V*(b.block?.48:C);const W=b.block?1.24:1.51;for(let Z=0;Z<12;Z++){const B=Z*x0/12+_*.63,I=b.x+W*Math.cos(B),Y=b.z+W*Math.sin(B),q=b.y+(b.block?.45+1.45*((Z*.47+_*.22)%1):.12+2.18*x/.76),K=V*C;u(I,q,Y,.24,.34,K*.55,1,7531263),Z%2===0&&!F&&c(I,q,Y,.063*K,.163*K,8969727,.23*Math.sin(B))}}if(b.swift>0&&!b.block){const C=Math.hypot(S.travel.x,S.travel.z),W=V*X0(b.swift*2);for(let Z=0;Z<(F?4:24);Z++){const B=Z%12/12,I=Z<12?-1:1,Y=B*(C>0?1.85:0),q=b.x-S.travel.x*Y/(C||1)+I*.36*Math.cos(b.yaw),K=b.z-S.travel.z*Y/(C||1)+I*.36*Math.sin(b.yaw);u(q,b.y+.24+.13*Math.cos(_*8+5*B),K,.21,.18,(1-B)*W*(C>0?.61:.11),1,5570503)}}if(S.storm&&!F){const C=S.storm.time%1,W=Math.sin(C*Math.PI);for(let Z=0;Z<6;Z++){const B=Z*x0/6+_*2,I=.64+.32*(1-C),Y=k.tip.x+I*Math.cos(B),q=k.tip.z+I*Math.sin(B),K=k.tip.y+.58*(1-2*C);c(Y,K,q,.05*W,.14*W,9100287,.4*Math.sin(B))}}}}return{draw:M,reset:l}}const O0=2*Math.PI,No=t=>Wt.clamp(t,0,1);function Ho(){const t=document.createElement("canvas");t.width=t.height=512;const a=t.getContext("2d");a.translate(256,256),a.lineJoin="round",a.shadowColor="#018cff",a.shadowBlur=10;function e(c,r,...s){a.beginPath();for(let n=0;n<s.length;n+=2)a.lineTo(s[n],s[n+1]);a.strokeStyle=r,a.lineWidth=c,a.stroke()}for(let c=0;c<6;c++){a.rotate(O0/6);for(const r of[148,179,194])a.beginPath(),a.arc(0,0,r,.075,O0/6-.075),a.lineWidth=r===179?6:3,a.strokeStyle=r===179?"#cdffff":"#529cff",a.stroke();e(4,"#82ddff",-128,-74,0,-148,128,-74),e(6,"#e3ffff",0,-46,0,-165),e(5,"#81dbff",-34,-127,0,-96,34,-127),e(4,"#bdfaff",-26,-91,0,-68,26,-91),e(6,"#eaffff",0,-235,-16,-189,0,-155,16,-189,0,-235),e(5,"#8edaff",0,-207,0,-179);for(let r=1;r<12;r++)a.save(),a.rotate(r*O0/72),e(4,"#87ecff",0,-196,0,r===6?-222:-205),a.restore()}const u=new Xa(t);return u.colorSpace=Wa,u.anisotropy=4,u}function Eo(t){const e=new n0,u=new Bt(new Float32Array(738),3).setUsage(Ut),c=new Bt(new Float32Array(u.count*3),3),r=[];for(let f=0;f<3;f++)for(let m=0;m<=40;m++){const y=2*(f*41+m);c.setXYZ(y,m/40,0,f),c.setXYZ(y+1,m/40,1,f),m<40&&r.push(y,y+1,y+2,y+2,y+1,y+3)}e.setAttribute("position",u),e.setAttribute("flow",c),e.setIndex(r);const s=new Ot(e,new Zt({transparent:!0,depthWrite:!1,side:u0,forceSinglePass:!0,uniforms:{strength:{value:0},clock:{value:0},flight:{value:0}},vertexShader:`
        attribute vec3 flow;
        varying vec3 trail;
        void main(){
          trail=flow;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        uniform float strength,clock,flight;
        varying vec3 trail;
        void main(){
          float u=trail.x, v=trail.y;
          float core=step(1.5,trail.z);
          float t=u*21.-clock*14.+trail.z*5.;
          float d=mix(abs(v-.21-.06*sin(t)),abs(2.*v-1.),core);
          float aa=clamp(.61*fwidth(d),.012,.36);
          float filament=1.-smoothstep(.01,.066+aa,d);
          float fringe=1.-smoothstep(.01,.059+aa,abs(v-.73-.12*sin(.61*t)));
          float haze=1.-smoothstep(.0,.72,d);
          float race=.5+.5*cos(t+sin(t*.49)+3.*v);
          float edge=filament+.62*fringe*race*(1.-core);
          float taper=smoothstep(0.,.26,u)*(1.-smoothstep(.42,1.,u));
          float span=mix(taper,smoothstep(0.,.19,u)*(1.-smoothstep(.23,.98,u)),core);
          vec3 blue=mix(vec3(.016,.24,.81),vec3(.19,.76,1.),race*.5+core*.24);
          vec3 ice=mix(blue,vec3(.87,1.24,1.5),clamp(edge+.14*haze,0.,1.));
          float opacity=(edge*.83+haze*(.39+.18*race))*span;
          ice=mix(vec3(.41,.9,1.24),ice,flight);
          gl_FragColor=vec4(ice,min(.94,opacity)*strength);
          #include <colorspace_fragment>
        }`}));s.name="Ice Lance wake",s.frustumCulled=!1,s.visible=!1,t.add(s);const n=new mt,v=new mt,p=new mt,i=new mt,o=new mt,h=new mt(0,1,0),d=new mt(1,0,0);return(f,m,y,x,g,w)=>{if(s.visible=g>.01,!s.visible)return;const z=n.subVectors(m.point,m.origin).length(),A=Math.min(6.4,z),l=s.material.uniforms;l.strength.value=g*(w?Wt.smoothstep(A,.14,1.62):.79),l.clock.value=w?m.age:x*.33,l.flight.value=Number(w);const P=w?3:2;e.setDrawRange(0,P*40*6),w&&(n.normalize(),v.crossVectors(n,Math.abs(n.y)>.96?d:h).normalize(),p.crossVectors(v,n),i.subVectors(y,m.point).cross(n),i.lengthSq()<1e-5&&i.copy(p),i.normalize());for(let M=0;M<P;M++)for(let S=0;S<=40;S++){const b=S/40,k=2*(M*41+S),j=Math.sin(Math.PI*b),U=M*Math.PI+b*(w?6.9:4.6)-(w?m.age*11:x*2.55),F=Math.cos(U),_=Math.sin(U);if(w){o.copy(m.point).addScaledVector(n,-b*A);const V=b*A/(z||1);if(o.y+=m.bend*V*(1-V),M===2){const C=.13+.18*j;o.addScaledVector(i,-C),u.setXYZ(k,o.x,o.y,o.z),o.addScaledVector(i,2*C),u.setXYZ(k+1,o.x,o.y,o.z);continue}const X=(.12+.23*j)*(1-b*b);o.addScaledVector(v,F*X).addScaledVector(p,_*X),u.setXYZ(k,o.x,o.y,o.z),o.addScaledVector(v,F*.21*j).addScaledVector(p,_*.21*j),u.setXYZ(k+1,o.x,o.y,o.z)}else{const V=1.04+.37*j;o.set(f.x+F*V,f.y+.12+b*1.57,f.z+_*V),u.setXYZ(k,o.x,o.y,o.z),u.setXYZ(k+1,o.x+.08*j*F,o.y+.145*j,o.z+.08*j*_)}}u.needsUpdate=!0}}function Go(t,a,e,u){const c=new ro;t.add(c);const r=Ho(),s=new y0(2,2);function n(){const g=new Ot(s,new fa({map:r,transparent:!0,depthWrite:!1,blending:F0,side:u0}));return g.visible=!1,c.add(g),g}const v=n(),p=n(),i=n(),o=Lo(c,s,r,e,u),h=Eo(c),d=new mt,f=new mt(0,0,1),m=new mt;let y=0;function x(g,w,z,A,l,P,M,S,b,k,j=1){c.visible=!0,o.draw(g,w,z,l,A,M),y+=l;const U=M?0:y,F=w.hp>0&&!w.block,_=z.age-(z.delay??.087),V=k?1-Wt.smoothstep(Math.hypot(k.at.x-w.x,k.at.z-w.z),1.65,4.5):0,X=No(1-Math.abs(_)/(_<0?.122:.152))*(1-V*.73),C=F?Math.max(S,b,X):0,W=M?.38:1,Z=C*W;if(v.visible=F&&(S>0||b>0),v.visible){const I=1.48+.46*b+.09*S,Y=a(w.x,w.z-.7),q=a(w.x,w.z+.7),K=Y>=0&&q>=0&&Math.abs(q-Y)<.62?(Y-q)/1.4:0;v.position.set(w.x,w.y+.082,w.z),v.quaternion.setFromUnitVectors(f,d.set(0,1,K).normalize()),v.rotateZ(-U*.46),v.scale.setScalar(I),v.material.opacity=Z*.82}if(p.visible=C>.01,p.visible){if(p.position.copy(z.tip),p.lookAt(A),p.rotateZ(U*1.47),p.scale.setScalar((.31+.34*C)*(1-V*.23)),p.material.opacity=.88*Z,P.position.copy(z.tip),P.intensity=2.05*C,e(z.tip.x,z.tip.y,z.tip.z,.94,.94,.76*Z,1,4247551),e(z.tip.x,z.tip.y,z.tip.z,1.26,.061,.67*Z,0,12713983),m.copy(z.palm),e(m.x,m.y,m.z,.49,.49,Z*.89,1,5820415),!M)for(let I=0;I<16;I++){const Y=(I*.618+U*.94)%1,q=I*2.4+U*2.1,K=.22+(1-Y)*.85,rt=Math.sin(Math.PI*Y)*C;e(z.tip.x+Math.sin(q)*K,z.tip.y+Y-.66,z.tip.z+Math.cos(q)*K,.075,.11,rt*.9,1,11859967)}}else F&&e(z.tip.x,z.tip.y,z.tip.z,.23,.27,.28+.07*Math.sin(3*U),1,7593983);const B=z.wake??Number(z.released&&!k);if(h(w,z,A,U,M||!F?0:B||Math.max(S,b)*.9,B>0),i.visible=!!k&&j<.29,i.visible&&k){const I=j/.29;i.position.set(k.at.x,k.at.y+.92,k.at.z),i.lookAt(A),i.rotateZ(M?0:I*.42),i.scale.setScalar((k.critical?1.8:1.29)*(.48+.66*Math.sqrt(I))*(1-.31*V)),i.material.opacity=W*(k.critical?.64:.29)*(1-I)**1.42*(1-.29*V)}}return{draw:x,hide(){c.visible=!1,o.reset(),y=0}}}const W0=t=>Math.max(0,Math.min(1,t)),P0=t=>Wt.smoothstep(t,0,1);function To(){const t=[-.21,.26,.02],a=[.11,-.86,.035],e=[[-.51,-.03,0],[-.28,-.08,.28],[.08,-.07,.36],[.46,-.04,.05],[.22,.02,-.29],[-.26,-.03,-.23]],u=[[-.27,-.39,.02],[-.16,-.47,.19],[.07,-.44,.21],[.35,-.25,.015],[.13,-.36,-.19],[-.16,-.4,-.14]],c=[],r=[],s=[];function n(i,o,h,d){c.push(...i,...o,...h),r.push(1,0,0,0,1,0,0,0,1),s.push(d,d,d)}const v=e.map(([i,o,h])=>[i*.82-.038,o+.087,h*.82]);for(let i=0;i<6;i++){const o=(i+1)%6;n(t,v[i],v[o],.56+i*.079),n(v[i],e[i],e[o],.8),n(v[i],e[o],v[o],.92),n(e[i],u[i],e[o],i%2?.14:.59),n(e[o],u[i],u[o],i%2?.32:.74),n(u[i],a,u[o],i%2?.55:.87)}const p=new n0;return p.setAttribute("position",new c0(c,3)),p.setAttribute("bary",new c0(r,3)),p.setAttribute("tone",new c0(s,1)),p.computeVertexNormals(),p}const Q0=[[.75,.98,-.14,.13,.37,-.48],[.91,.95,.04,.24,.64,-.24],[1.12,.77,-.05,.19,.46,-.18],[1.29,.55,.02,.23,.72,-.11],[1.42,.29,-.1,.095,.38,-.18],[1.26,.21,.12,.094,.29,-.24],[1.02,.68,.19,.11,.29,-.28],[.63,1.19,.02,.064,.14,-.4],[1.15,1.03,.05,.052,.095,.12],[1.5,.48,.06,.064,.165,-.12],[.62,-.95,.11,.12,.35,2.05],[.81,-.83,.02,.16,.46,2.33],[.99,-.72,-.1,.12,.29,2.67],[.87,-.91,.1,.063,.23,2],[.53,-1.02,-.02,.05,.11,2.18],[1.21,-.47,.08,.058,.15,2.78]];function Oo(){return new Zt({transparent:!0,depthWrite:!1,uniforms:{age:{value:0},flash:{value:0},fade:{value:1},wear:{value:0}},vertexShader:`
      attribute vec3 bary;
      attribute float tone;
      varying vec3 uvw,n,local;
      varying float grade,id;
      void main(){
        uvw=bary;
        local=position;
        grade=tone;
        id=float(gl_InstanceID);
        mat3 basis=mat3(instanceMatrix);
        vec3 axis=vec3(length(basis[0]),length(basis[1]),length(basis[2]));
        n=normalMatrix*basis*(normal/max(vec3(.000001),axis*axis));
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 uvw,n,local;
      varying float grade,id;
      uniform float age,flash,fade,wear;
      void main(){
        vec3 N=normalize(n);
        vec3 dist=uvw/max(fwidth(uvw),vec3(.0001));
        float seam=1.-smoothstep(.0,.85,min(dist.x,min(dist.y,dist.z)));
        float ray=local.x*.82-local.y*.72+local.z*.27;
        float sweep=pow(max(0.,cos(6.2*ray+id*.93-age*2.25)),28.);
        float frost=smoothstep(-.135,.22,local.y)+1.-smoothstep(-.84,-.41,local.y);
        float silky=pow(max(0.,cos(37.*(local.x+.14*local.y)+id)),20.);
        float value=clamp(grade+.16*N.x+.1*N.y,0.,1.);
        vec3 ice=mix(vec3(.012,.065,.42),vec3(.022,.66,1.15),smoothstep(.07,.53,value));
        ice=mix(ice,vec3(.73,1.14,1.31),smoothstep(.52,1.,value));
        ice*=vec3(.79,.84,1.)*(1.-.41*wear);
        ice+=vec3(.54,.89,1.)*(.53*frost+.33*seam+.11*silky+.6*sweep+flash);
        float opacity=.68+.19*frost+.24*seam+.17*sweep+.2*flash;
        gl_FragColor=vec4(ice,fade*min(.99,opacity));
        #include <colorspace_fragment>
      }`})}function Qo(){return new Zt({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},onset:{value:0},fade:{value:1},wear:{value:0},impact:{value:new mt},contact:{value:new Za},hitAge:{value:1}},vertexShader:`
      varying vec3 n,world,view,local;
      void main(){
        local=position;
        world=mat3(modelMatrix)*normal;
        vec4 p=modelViewMatrix*vec4(position,1.);
        n=normalMatrix*normal;
        view=-p.xyz;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec3 n,world,view,local;
      uniform float time,onset,fade,wear,hitAge;
      uniform vec3 impact;
      uniform vec2 contact;
      float hash(vec2 p){
        vec3 q=fract(p.xyx*vec3(.103,.131,.187));
        q+=dot(q,q.yzx+31.);
        return fract((q.x+q.z)*q.y);
      }
      float frost(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      // Tilt the scales over the shoulder of the bubble. Only the rim
      // and the point of impact hold enough frost to reveal their seams.
      float plate(vec2 p){
        vec2 s=vec2(1.,1.73205);
        vec2 a=mod(p+s*.5,s)-.5*s;
        vec2 b=mod(p,s)-.5*s;
        vec2 q=abs(dot(a,a)<dot(b,b)?a:b);
        return .5-max(q.x,dot(q,vec2(.5,.866025)));
      }
      // Fork from the outer lip. Work in seven different sectors so the
      // cracks advance in place as health falls, independent of the clock.
      float fracture(float angle,float r,float pressure,float aa){
        float sector=angle*1.114085+.36;
        float seed=fract(floor(sector)*.714286+.04);
        float depth=1.-r;
        float reach=clamp(1.8*wear-1.09*seed+pressure,.0,1.);
        float lengthLimit=reach*(.32+.21*seed);
        float x=(fract(sector)-.5)*r+.19*(seed-.5);
        float y=depth*(1.+seed*.4);
        float tooth=abs(fract(y*7.+seed)-.5);
        float a=x-.101*tooth+.048-.135*y;
        float b=x+.79*y-.126-.047*tooth;
        float c=x-.57*y+.125+.045*tooth;
        float crack=min(abs(a),min(max(abs(b),.106-y),max(abs(c),.261-y)));
        float cut=1.-smoothstep(.002,.009+aa,crack);
        return cut*smoothstep(.03,.22,reach)*(1.-smoothstep(lengthLimit-.1,lengthLimit,depth));
      }
      void main(){
        float edge=1.-max(0.,dot(normalize(n),normalize(view)));
        vec2 p=local.xy;
        // Interrupted ribbons of frost, with a feathered outside edge.
        float a=atan(p.y,p.x+.000001);
        float r=length(p);
        float drift=frost(p*4.-vec2(time*.37,time*.61));
        float dust=frost(p*18.+drift*1.55-vec2(0.,time*1.6));
        float wisps=drift*.62+dust*.38;
        float side=smoothstep(.23,.94,abs(p.x));
        float falloff=smoothstep(.0,.35,1.-edge);
        float light=smoothstep(.12,.65,edge+.32*(wisps-.5))*falloff;
        float haze=light*(.055+.39*wisps)*(.27+.73*side);
        float trail=0.;
        for(int i=0;i<3;i++){
          float k=float(i);
          float phase=a*2.+time*(.84+k*.31)+k*1.93;
          float sweep=r-.84-.053*k-.053*sin(phase*2.)-.013*(drift-.5);
          float shape=1.-smoothstep(.0,.008+fwidth(r),abs(sweep));
          trail+=shape*pow(.5+.5*sin(phase+.2*k),4.);
        }
        haze+=falloff*trail*.56;
        float wave=abs(local.y+.14*drift+1.25-onset*2.75);
        float rise=exp(-wave*9.);
        float dist=length(normalize(world)-impact);
        float ring=abs(dist-hitAge*2.9+.14*(dust-.5));
        float force=1.-smoothstep(.0,.48,hitAge);
        float hit=force*(.88*exp(-ring*12.)+.62*exp(-dist*dist*4.));
        float gap=length(p-contact);
        float pressure=force*(1.-smoothstep(.02,.62,gap));
        float echo=force*(1.-smoothstep(0.,.063,abs(gap-hitAge*1.42)));
        float aa=clamp(.76*fwidth(r),.002,.042);
        float exposure=smoothstep(.53,.91,r);
        float plateDist=plate(p*(3.07+.91*(1.-local.z)));
        float seam=1.-smoothstep(.004,.026+aa*4.,plateDist);
        float lip=1.-smoothstep(.0,.015+aa,abs(r-.965));
        float plates=seam*(exposure*(.26+.37*wisps)+.71*pressure);
        float crack=fracture(a,r,pressure,aa)*smoothstep(.46,.66,r);
        float guard=exposure*(.15+.29*(1.-wear))*(.15+.85*wisps);
        float glass=smoothstep(.04,.46,onset);
        float grain=smoothstep(.6,.85,dust)*light;
        vec3 color=mix(vec3(.016,.166,.72),vec3(.12,.65,1.),wisps);
        color*=1.-wear*.44;
        color+=vec3(.49,.94,1.)*(grain+rise+hit+trail*.43+plates+.67*lip+echo+.5*pressure);
        color=mix(color,vec3(.77,1.36,1.62),crack);
        float shell=guard+.54*plates+.41*lip+.92*crack;
        float alpha=haze*(1.-wear*.52)+.42*rise+hit+glass*shell+.33*echo+.57*pressure;
        gl_FragColor=vec4(color,min(.94,alpha)*fade);
        #include <colorspace_fragment>
      }`})}function Jo(t,a,e){const u=new Ot(new _a(1,48,32),Qo()),c=new Nt(To(),Oo(),Q0.length*2),r=new H0,s=new mt,n=new mt(0,1,0),v=new B0,p=u.material.uniforms.impact.value;c.frustumCulled=!1,c.instanceMatrix.setUsage(Ut),u.name="Barrier wind",c.name="Hanging ice",u.visible=c.visible=!1,u.renderOrder=1,c.renderOrder=2,t.add(u,c);let i=0,o=1,h=0,d=1;const f=new mt,m=new mt;function y(){i=h=0,d=o=1,c.visible=u.visible=!1}function x(g,w,z,A,l){if(g.bear||g.paladin){y();return}o+=w,d+=w;let P=0;for(const C of g.effects){if(C.name==="barrier"&&A.shield>0&&(i=0,o=1),C.absorbed&&C.absorbed>P){P=C.absorbed;const W=C.incoming??Math.PI-A.yaw;p.set(Math.sin(W),-.12,Math.cos(W)).normalize(),f.copy(p).multiplyScalar(1.19).add(A),f.y+=1.17}(C.name==="shattered"||C.wardBroken&&C.defense==="ice")&&(m.copy(C.at),d=0)}if(P&&(o=0),d<.54){const C=d/.54;for(let W=0;W<(l?9:32);W++){const Z=W*2.4,B=1+C*(1.6+W%7*.42),I=.5+W%4*.42+C*(3.8+W%3*.44-6*C);if(I<0)continue;const Y=(1-C)*(.066+.03*(W%4));e(m.x+Math.sin(Z)*B,m.y+I,m.z+Math.cos(Z)*B,Y,Y*2.25,W%3?7722239:15269887,Z+C*9)}}const M=A.shield>0&&A.hp>0&&!A.block;M||(i=0);const S=s.copy(A).addScaledVector(n,1.16).distanceTo(z);if(u.visible=c.visible=M&&S>1.5,!M||(i+=w,l||(h+=w),!u.visible))return;const b=P0(i/.39),k=1-P0(o/.34),j=W0(A.shield/g.shieldHP),U=P0((S-1.5)/1.2)*W0(A.barrier*2),F=.72+.28*b+(l?0:.062*Math.sin(Math.PI*W0(i/.49))+.014*Math.sin(h*2));u.position.copy(s),u.lookAt(z),u.scale.set(1.54*F,1.43*F,1.25*F);const _=u.material.uniforms;_.time.value=h,_.onset.value=b,_.hitAge.value=l?1:o,_.fade.value=U,_.wear.value=1-j,s.copy(p).applyQuaternion(v.copy(u.quaternion).invert());const V=_.contact.value;V.set(s.x,s.y),V.lengthSq()<.001&&V.set(0,.01),V.setLength(.83);const X=c.material.uniforms;X.age.value=h,X.wear.value=1-j,X.fade.value=U*(.78+.22*j),X.flash.value=(1-b+k*.57)*(l?.28:1);for(let C=0;C<Q0.length*2;C++){const W=C>>1,Z=C%2?1:-1,[B,I,Y,q,K,rt]=Q0[W],ft=h*1.62+W*.73+Z*1.34,ht=P0((i-.053*(I+1)-.014*(W%4))/.24),lt=.046*Math.sin(ft)+.038*Math.sin(h+Z),T=(1-ht)*.44;s.set(Z*(B*F+.027*Math.cos(ft)+T),I+lt-.2*(1-ht),Y+.11*Math.sin(ft*.72)),s.applyQuaternion(u.quaternion);const it=k*Math.max(0,s.dot(p));r.position.copy(u.position).addScaledVector(s,1-.085*it),r.quaternion.copy(u.quaternion),r.rotateZ(Z*(rt+.052*Math.cos(ft)+T)),r.rotateY(.25*Math.cos(ft*.7)+Z*.13);const tt=(W*7+(Z===1?5:1))%16/16,ut=P0((j-tt+.12)/.18),It=ht*(1+it*.2)*(.24+.76*ut);if(r.scale.set(q*It,K*It*(.57+.43*j),q*It),r.updateMatrix(),c.setMatrixAt(C,r.matrix),q<.12||ht===0||ut<.5)continue;s.set(-.26,.22,.02).applyMatrix4(r.matrix),a(s.x,s.y,s.z,.37,.38,U*ht*(.34+.12*Math.cos(ft)),.06,2201343);const Vt=Math.max(0,Math.cos(ft*1.27))**22;a(s.x,s.y,s.z,.23,.34,Vt*U*ht*1.36,1,14680063)}c.instanceMatrix.needsUpdate=!0;for(let C=0;C<(l?6:22);C++){const W=(h*.26+C*.618)%1,Z=W*2-1,B=1.33*Math.sqrt(1-Z*Z),I=C*2.4+h*.76;s.set(B*Math.cos(I),Z*1.2,B*Math.sin(I)).applyQuaternion(u.quaternion);const Y=Math.sin(W*Math.PI)*U*W0(Math.abs(Math.cos(I))+.1)*b*(.35+.65*j);s.add(u.position),a(s.x,s.y,s.z,.07,.118,Y*.8,1,10878975)}if(k>0){const{x:C,y:W,z:Z}=f;if(a(C,W,Z,.63,.71,k*U*(l?.34:1),1),!l)for(let B=0;B<7;B++){const I=B*2.4;e(C+Math.cos(I)*o*2,W+o*(3+B*.44-o*13),Z+Math.sin(I)*o*2,.045*k,.13*k,B%2?12845055:6736895,I+o*8)}}}return{draw:x,reset:y}}function qo(){const t=[],a=[],e=[];function u(o,h,d,f,m=-1){for(const[y,x]of[o,h,d].entries())t.push(x.x,x.y,x.z),a.push(+(y===0||m===0),+(y===1||m===1),+(y===2||m===2)),e.push(f)}const c=(o,h,d,f,m)=>Array.from({length:o},(y,x)=>{const g=x*Math.PI*2/o+m,w=d*(1+.08*Math.cos(x*3.43));return new mt(w*Math.sin(g),h+f*(.71*Math.cos(g-.9)+.29*Math.sin(x*3.9)),w*Math.cos(g))}),r=new mt,s=c(7,.69,.234,.19,.07),n=c(7,1.09,.19,.12,.18),v=c(7,1.19,.119,.09,.25),p=new mt(-.03,1.59,.034);for(let o=0;o<7;o++){const h=(o+1)%7;u(r,s[h],s[o],o),u(s[o],s[h],n[o],o+10,0),u(s[h],n[h],n[o],o+10,1),u(n[o],n[h],v[o],o+20),u(n[h],v[h],v[o],o+30),u(v[o],v[h],p,o+40)}for(const[o,h]of[.01,2.28,4.02].entries()){const d=Math.sin(h),f=Math.cos(h),m=o===1?.57:.29,y=new mt(.11*d,.41+m*.33,.11*f),x=c(5,.58+m,.091,.093,h);for(const w of x)w.add(new mt(.223*d,0,.223*f));const g=new mt(.33*d,.88+m*1.54,.33*f);for(let w=0;w<5;w++){const z=(w+1)%5;u(y,x[z],x[w],50+w),u(x[w],x[z],g,60+w)}}const i=new n0;return i.setAttribute("position",new c0(t,3)),i.setAttribute("edge",new c0(a,3)),i.setAttribute("lode",new c0(e,1)),i.computeVertexNormals(),i}function Ko(){return new Zt({vertexShader:`
      attribute vec3 edge;
      attribute float lode;
      varying vec3 boundary,normalW,localP,toEye;
      varying float vein;
      void main(){
        mat4 m=modelMatrix*instanceMatrix;
        vec4 world=m*vec4(position,1.);
        gl_Position=projectionMatrix*viewMatrix*world;
        mat3 basis=mat3(m);
        normalW=normalize(basis*(normal/vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]))));
        toEye=cameraPosition-world.xyz;
        boundary=edge;
        vein=fract(lode*.618034);
        localP=position;
      }`,fragmentShader:`
      varying vec3 boundary,normalW,localP,toEye;
      varying float vein;
      void main(){
        vec3 n=normalize(normalW),v=normalize(toEye),sky=reflect(-v,n);
        float fresnel=pow(1.-max(0.,dot(n,v)),3.);
        vec3 d=boundary/max(fwidth(boundary),vec3(.0001));
        float ink=1.-smoothstep(.035,.78,min(d.x,min(d.y,d.z)));
        float facet=clamp(.37+.28*n.x+.44*sky.y+.36*vein,0.,1.);
        float wave=localP.y+.57*localP.x+.26*sin(localP.z*9.+vein*6.)+.3*sky.y;
        float caustic=pow(.5+.5*cos(wave*12.),5.)*(1.-smoothstep(.1,.46,fwidth(wave)));
        float edgeLight=pow(max(0.,dot(sky,normalize(vec3(.45,.62,.5)))),22.);
        float heart=1.-smoothstep(.06,.42,localP.y);
        // Layered blue planes, silver fissures and a compressed white tip.
        vec3 ice=mix(vec3(.005,.046,.24),vec3(.14,.84,1.37),facet*facet);
        float crack=localP.x*.73+localP.y*.33+localP.z*.43;
        crack+=.17*sin(localP.y*6.+sky.y)+.03*cos(wave*15.);
        float spacing=abs(fract(crack*3.8)-.5);
        float aa=max(.015,3.8*fwidth(crack));
        float silver=(1.-smoothstep(.005,.025+aa,spacing))*(1.-smoothstep(.06,.28,aa));
        float frost=1.-smoothstep(.01,.15,abs(localP.y-1.086+.104*cos(wave*7.)));
        float core=exp(-21.*length(localP.xz+sky.xz*.066));
        ice+=vec3(.33,.65,.86)*(.51*caustic+fresnel+.16*vein+.6*silver+.4*frost+core);
        ice=mix(ice,vec3(.94,1.5,1.86),clamp((.28+.25*facet)*ink+.78*heart+.87*edgeLight,0.,1.));
        gl_FragColor=vec4(ice,1.);
        #include <colorspace_fragment>
      }`})}function te(){return new Zt({blending:F0,transparent:!0,depthWrite:!1,side:u0,forceSinglePass:!0,vertexShader:`
      varying vec2 uvWake;
      varying float seed;
      void main(){
        mat4 m=modelMatrix*instanceMatrix;
        vec3 axis=m[1].xyz;
        float u=uv.y;
        vec3 path=m[3].xyz+axis*(.82+u*3.42);
        vec3 across=cross(cameraPosition-path,axis);
        float width=max(length(across),.0001);
        seed=m[0].x;
        float tail=position.x*(.29-.21*u)+u*u*seed*.09;
        path+=across/width*tail*length(m[0].xyz);
        gl_Position=projectionMatrix*viewMatrix*vec4(path,1.);
        uvWake=vec2(position.x,u);
      }`,fragmentShader:`
      varying vec2 uvWake;
      varying float seed;
      void main(){
        float t=uvWake.y,x=uvWake.x;
        float feather=(1.-smoothstep(.12,1.,t))*smoothstep(0.,.22,t);
        float core=1.-smoothstep(.03,.36,abs(x));
        float wisp=1.-smoothstep(.035,.16,abs(abs(x)-.52-.13*sin(t*6.+seed*3.)));
        vec3 color=mix(vec3(.04,.27,.93),vec3(.37,.86,1.05),core);
        gl_FragColor=vec4(color,feather*(1.-abs(x))*(.29+.26*core+.55*wisp));
        #include <colorspace_fragment>
      }`})}function ae(t){const e=new Nt(qo(),Ko(),72),u=new Nt(new y0(2,1,1,8),te(),72);e.name="Blizzard ice",u.name="Blizzard wakes",u.instanceMatrix=e.instanceMatrix,e.instanceMatrix.setUsage(Ut),e.visible=u.visible=!1,e.frustumCulled=u.frustumCulled=!1,t.add(e,u);const c=new mt,r=new mt(0,1,0),s=new mt,n=new mt,v=new B0,p=new B0,i=new V0;function o(){e.count=0,e.visible=u.visible=!1}function h(f,m,y,x,g,w,z,A){z<.004||e.count>=72||(c.set(-x,1,-g).normalize(),v.setFromUnitVectors(r,c).multiply(p.setFromAxisAngle(r,w)),i.compose(n.set(f,m,y),v,s.set(z,A,z)),e.setMatrixAt(e.count++,i))}function d(f){u.count=e.count,e.visible=e.count>0,u.visible=e.visible&&!f,e.visible&&(e.instanceMatrix.needsUpdate=!0)}return{begin:o,add:h,end:d}}const Gt=128,na=2.2;function oe(t,a,e,u){const c=Gt/(2*e),r=(u.x-a.x)*c+(Gt-1)/2,s=(u.z-a.y)*c+(Gt-1)/2,n=c*u.size*(u.accent?2.45:2.1),v=u.land*13,p=Math.cos(v),i=Math.sin(v);for(let o=Math.max(0,Math.ceil(s-n));o<=Math.min(Gt-1,s+n);o++)for(let h=Math.max(0,Math.ceil(r-n));h<=Math.min(Gt-1,r+n);h++){const d=(h-r)/n,f=(o-s)/n,m=d*d+f*f;if(m>=1)continue;const y=p*d+i*f,x=p*f-i*d,g=Math.min(Math.abs(x),Math.abs(.866*y-.5*x),Math.abs(.866*y+.5*x)),w=2*(h+o*Gt),z=Math.max(0,1-g*18)*(1-m);t[w]=Math.min(255,t[w]+Math.round((1-m)**2*104+18*z)),u.accent&&(t[w+1]=Math.max(t[w+1],Math.round(z*255)))}}function ee(t){const a=new n0,e=t.getAttribute("position"),u=t.getAttribute("normal"),c=t.getIndex(),r=c?.count??e.count,s=new Bt(e.count>65534?new Uint32Array(r):new Uint16Array(r),1);s.setUsage(Ut),a.setAttribute("position",e),a.setAttribute("normal",u),a.setIndex(s);function n(v,p,i){let o=0;const h=v-i,d=v+i,f=p-i,m=p+i,{start:y,count:x}=t.drawRange,g=Math.min(y+x,r);for(let w=y;w+2<g;w+=3){const z=c?c.getX(w):w,A=c?c.getX(w+1):w+1,l=c?c.getX(w+2):w+2,P=e.getX(z),M=e.getX(A),S=e.getX(l);if(Math.max(P,M,S)<h||Math.min(P,M,S)>d)continue;const b=e.getZ(z),k=e.getZ(A),j=e.getZ(l);Math.max(b,k,j)<f||Math.min(b,k,j)>m||(s.array[o++]=z,s.array[o++]=A,s.array[o++]=l)}a.setDrawRange(0,o),s.clearUpdateRanges(),o>0&&s.addUpdateRange(0,o),s.needsUpdate=!0}return{geometry:a,crop:n}}function se(t,a,e){const u=new Uint8Array(Gt*Gt*2),c=new lo(u,Gt,Gt,fo);c.minFilter=c.magFilter=ho;const r={coverHeight:{value:a.userData.coverHeight??0},coverage:{value:c},center:{value:new Za},radius:{value:1},channel:{value:0},thaw:{value:0},activeCast:{value:0},mirrorCast:{value:0},motion:{value:1},pulse:{value:0},waveAge:{value:-1},closing:{value:0}},s=new Zt({uniforms:r,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:Ta,fragmentShader:`
      varying vec3 surface;
      uniform sampler2D coverage;
      uniform vec2 center;
      uniform float radius,channel,thaw,activeCast,mirrorCast,motion;
      uniform float pulse,waveAge,closing;
      float hash(vec2 p) {
        vec3 v=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
        v+=dot(v,v.yzx+33.33);
        return fract((v.x+v.y)*v.z);
      }
      float grain(vec2 p) {
        vec2 i=floor(p), f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
                   mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec2 delta=surface.xy-center;
        float r=length(delta);
        float aa=max(.013,.65*fwidth(r));
        if(r>radius || surface.z<.65)discard;
        float u=r/radius;
        vec2 p=surface.xy;
        // Small facets break up the broad drifts in the same way as the cut gems.
        vec2 grid=vec2(p.x-p.y*.57735,p.y*1.1547)*1.58;
        float facet=hash(floor(grid)+.5*step(1.,dot(fract(grid),vec2(1.))));
        float fleck=grain(p*4.8);
        float drift=grain(p*1.45)*.58+fleck*.16+facet*.26;
        vec2 mark=texture2D(coverage,.5+delta/(radius*2.)+.009*(vec2(drift,fleck)-.5)).rg;
        float depth=max(0.,mark.r*(.42+.96*drift)-thaw*(1.13-.32*drift));
        float snow=smoothstep(.015,.78,depth);
        float dust=smoothstep(.14,1.18,depth+.06*fleck);
        float fade=(1.-smoothstep(.86,1.,u))*(1.-thaw);
        float age=smoothstep(.45,4.8,channel);
        float coverageAmount=(.74*snow+.2*age*mark.r)*fade;
        vec3 frost=mix(vec3(.047,.26,.54),vec3(.47,.82,.97),dust);
        float glimmer=motion*smoothstep(.88,.98,fleck)*(.5+.5*cos(4.*channel+9.*drift));
        frost+=vec3(.42,.36,.23)*(glimmer+.9*mark.g);
        // A line of blue ice races out under the scattering snow. The
        // boundary stays fixed, and disappears as soon as the cast stops.
        float beat=mix(.21,pulse,motion);
        float a=atan(delta.y,delta.x+.000001);
        float spoke=abs(fract(a*.95493+.5)-.5)*1.047198*r;
        float b=radius-r;
        float arrow=min(max(spoke-.052,abs(b-.81)-.56),
          max(abs(spoke+b-.97)*.707-.047,max(spoke-.46,.52-b)));
        float branch=min(arrow,max(abs(spoke+b-1.34)*.707-.044,max(spoke-.31,1.05-b)));
        float ring=min(abs(b-.13)-.083,abs(b-.48)-.031);
        float central=max(min(abs(r-.51)-.051,spoke-.046),r-.81);
        float profile=min(min(branch,central),ring);
        float rim=1.-smoothstep(-aa,aa,profile);
        float keyline=1.-smoothstep(.02,.125+aa,profile);
        float phase=clamp(waveAge/(.48+.13*closing),0.,1.);
        float front=1.-(1.-phase)*(1.-phase);
        float deltaR=(u-front)*radius+.29*(drift-.5);
        float band=1.-smoothstep(.0,.093+aa,abs(deltaR));
        float curl=1.-smoothstep(.0,.41+aa,abs(deltaR+.26+.11*cos(6.*a)));
        float beatFade=motion*smoothstep(0.,.054,waveAge)*(1.-smoothstep(.32,1.,phase));
        float wave=beatFade*(.79*band+.51*curl+.19*exp(-abs(deltaR)*.72))*(.71+.65*closing);
        float trough=(1.-smoothstep(.02,.36+aa,abs(deltaR-.17)))*beatFade*snow;
        float driftLine=u+.052*sin(4.*a-3.6*channel*motion+.31*drift)+.021*(fleck-.5);
        float bank=smoothstep(.64,.87,driftLine)*(1.-smoothstep(.88,1.,driftLine));
        float live=activeCast*smoothstep(0.,.18,channel);
        float ice=live*(.094+.15*u*u+.052*beat+.19*bank);
        float alpha=clamp(coverageAmount,0.,.82-.16*mirrorCast);
        vec3 tint=mix(vec3(.025,.27,.53),frost,smoothstep(0.,.31,alpha));
        vec3 edge=mix(vec3(.33,.93,1.19),vec3(.78,.53,1.27),mirrorCast);
        tint=mix(tint,edge,live*bank*(.19+.45*drift));
        tint=mix(tint,vec3(.012,.155,.415),trough*(.61+.28*closing));
        tint=mix(tint,vec3(.04,.095,.26),keyline*live*.68);
        tint=mix(tint,edge*(.81+.33*beat),live*rim);
        tint=mix(tint,edge+vec3(.15,.21,.24),min(1.,wave));
        gl_FragColor=vec4(tint,min(.94,alpha+ice+live*(.34*keyline+.51*rim)+wave*.61));
        #include <colorspace_fragment>
      }`}),n=ee(a),v=new Ot(n.geometry,s);v.frustumCulled=!1,v.name="Blizzard snow",v.visible=!1,v.renderOrder=-3,t.add(v);let p=null,i=[],o=0;function h(){v.visible=!1,p=null,i=[],o=0,r.thaw.value=0,r.channel.value=0,r.waveAge.value=-1,r.pulse.value=r.closing.value=0,r.activeCast.value=0,u.fill(0),c.needsUpdate=!0}function d(m,y,x){h(),p=m,i=[...x].sort((g,w)=>g.land-w.land),r.center.value.set(m.at.x,m.at.z),r.radius.value=y,n.crop(m.at.x,m.at.z,y),v.visible=!0}function f(m,y,x,g=!1){if(!p)return;r.channel.value=p.time,r.activeCast.value=m?1:0,r.mirrorCast.value=g?1:0,r.motion.value=x?0:1;const w=p.ticks*aa.mage.tick,z=w>=p.duration-1e-7;r.closing.value=Number(z),r.pulse.value=m?la(p):0,r.waveAge.value=w>0&&(m||z)?Math.max(0,p.time-w)+(m?0:r.thaw.value*na+y):-1;const A=o;for(;o<i.length&&i[o].land<=p.time+1e-8;){const l=i[o++];e(l.x,l.z)>=0&&oe(u,r.center.value,r.radius.value,l)}o!==A&&(c.needsUpdate=!0),m||(r.thaw.value+=y/na,(o===0||r.thaw.value>=1)&&h())}return{begin:d,update:f,reset:h}}function ne(t,a){const u=new y0(2,2),c=new Zt({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 p;
      varying float opacity,flake;
      void main(){
        p=position.xy;
        vec4 center=modelViewMatrix*instanceMatrix[3];
        center.xy+=mat2(instanceMatrix)*p;
        opacity=instanceMatrix[2].z;
        flake=instanceMatrix[2].y;
        gl_Position=projectionMatrix*center;
      }`,fragmentShader:`
      varying vec2 p;
      varying float opacity,flake;
      void main(){
        float r=length(p);
        float ink=1.-smoothstep(.08,.81,r);
        if(flake>.5){
          float a=mod(atan(p.y,p.x)+.523599,1.047198)-.523599;
          vec2 q=vec2(cos(a),abs(sin(a)))*r;
          float vein=min(q.y,max(abs(q.x-q.y-.46),q.y-.18));
          float aa=max(fwidth(r),.04);
          ink=(1.-smoothstep(.025,.065+aa,vein))*(1.-smoothstep(.72,.94,r));
        }
        gl_FragColor=vec4(mix(vec3(.09,.45,.93),vec3(.88,1.22,1.53),ink),opacity*(.12*(1.-smoothstep(.0,1.,r))+.84*ink));
        #include <colorspace_fragment>
      }`}),r=new Nt(u,c,300);r.visible=!1,r.frustumCulled=!1,r.instanceMatrix.setUsage(Ut),r.name="Blizzard spindrift",t.add(r);const s=new V0;let n=9381;const v=()=>(n=n*16807%2147483647)/2147483647,p=Array.from({length:300},(i,o)=>({spin:o*2.399963,speed:.48+.5*v(),start:v(),radius:Math.sqrt(v()),wide:o%13===0,lean:v()-.5}));return(i,o=0,h=0,d=0,f,m=!1,y=!1)=>{if(r.visible=!!i&&d>0,!i||!f||!r.visible)return;r.count=0;const x=m?56:y?166:300;for(let g=0;g<x;g++){const w=p[g],z=(h*w.speed*.78+w.start)%1,A=Math.sin(w.spin+z*4.9+h*.73),l=w.spin+h*.62*w.speed+z*z*.46+w.lean*A*.34,P=w.radius*o*(.94-.12*z+.052*A),M=i.at.x+Math.cos(l)*P,S=i.at.z+Math.sin(l)*P,b=a(M,S);if(b<0||Math.abs(b-i.at.y)>3)continue;const k=b+.14+6.6*(1-z),j=(M-f.x)**2+(k-f.y)**2+(S-f.z)**2,U=d*Math.min(1,z*7,(1-z)*6,h*5)*Wt.smoothstep(j,5,42);if(U<=0)continue;const F=w.wide?l+z*2.1:.28+.67*Math.sin(l)+.42*w.lean,_=w.wide?.22+.08*w.lean:.051+.047*w.speed,V=w.wide?_:_*(1.45+z*.91),X=Math.cos(F),C=Math.sin(F);s.set(X*_,-C*V,0,M,C*_,X*V,+w.wide,k,0,0,U,S,0,0,0,1),r.setMatrixAt(r.count++,s)}r.instanceMatrix.needsUpdate=!0}}function ie(t,a){const u=new Zt({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 p;
      varying float opacity,seed;
      void main(){
        p=position.xy;
        opacity=instanceMatrix[2].z;
        seed=instanceMatrix[2].y;
        vec4 center=modelViewMatrix*instanceMatrix[3];
        center.xy+=p*vec2(instanceMatrix[0].x,instanceMatrix[1].y);
        gl_Position=projectionMatrix*center;
      }`,fragmentShader:`
      varying vec2 p;
      varying float opacity,seed;
      void main(){
        float r=length(p);
        float lobes=.5+.5*sin(p.x*4.7+seed)*cos(p.y*3.9-seed*1.7);
        float body=(1.-smoothstep(.1,1.,r))*(.55+.45*lobes)*smoothstep(-1.,-.45,p.y);
        gl_FragColor=vec4(mix(vec3(.42,.7,.93),vec3(.86,.96,1.),lobes),opacity*body);
        #include <colorspace_fragment>
      }`}),c=new Nt(new y0(2,2),u,30);c.visible=!1,c.frustumCulled=!1,c.instanceMatrix.setUsage(Ut),c.name="Blizzard ground mist",t.add(c);const r=new V0;return(s,n=0,v=0,p=0,i,o=!1)=>{if(c.visible=!!s&&p>0,!(!s||!i||!c.visible)){c.count=0;for(let h=0;h<(o?12:30);h++){const d=o?.5:(v*.21+h*.61803)%1,f=h*2.4+(o?0:v*.16),m=n*(.16+.78*Math.sqrt(h*.38196%1))*(.72+.28*d),y=s.at.x+Math.cos(f)*m,x=s.at.z+Math.sin(f)*m,g=a(y,x);if(g<0||Math.abs(g-s.at.y)>3)continue;const w=1.5+.9*(h*.7548%1)+.7*d,z=.34+.16*(h*.5698%1),A=Math.hypot(y-i.x,g-i.y,x-i.z),l=.3*p*Math.min(1,v*1.4)*Math.sin(Math.PI*d)*Wt.smoothstep(A,3,9);l<=0||(r.set(w,0,0,y,0,z,h*1.9,g+z*.8,0,0,l,x,0,0,0,1),c.setMatrixAt(c.count++,r))}c.instanceMatrix.needsUpdate=!0}}}function ce(t,a){const c=new n0,r=new Bt(new Float32Array(485*3),3),s=new Bt(new Float32Array(r.count*2),2),n=new Bt(new Uint16Array(384*6),1);c.setAttribute("position",r),c.setAttribute("uv",s),c.setIndex(n);const v={clock:{value:0},gain:{value:0},pulse:{value:0},mirror:{value:0}},p=new Zt({transparent:!0,side:u0,depthWrite:!1,forceSinglePass:!0,uniforms:v,vertexShader:`
      uniform float clock,pulse;
      varying vec2 arc;
      varying float clearView;
      void main(){
        vec3 p=position;
        arc=uv;
        float a=uv.x-clock*.94;
        float gust=sin(a*3.+uv.y*2.4)+.36*sin(a*5.-clock*.81);
        p.y+=uv.y*(2.18+.65*pulse+.78*gust);
        p.xz*=1.+.021*gust*sin(uv.y*3.14);
        vec4 world=modelMatrix*vec4(p,1.);
        vec3 toEye=cameraPosition-world.xyz;
        vec2 toward=cameraPosition.xz-modelMatrix[3].xz;
        float nearSide=dot(normalize(p.xz),toward)/max(.01,length(toward));
        clearView=(1.-.68*smoothstep(-.23,.46,nearSide))*smoothstep(2.,5.,length(toEye));
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:`
      uniform float clock,pulse,mirror,gain;
      varying vec2 arc;
      varying float clearView;
      ${Ca}
      void main(){
        float h=arc.y;
        float a=arc.x-clock*1.17;
        vec2 around=vec2(cos(a),sin(a));
        float gust=.5+.5*cos(3.*a-2.7*h+sin(2.*a+.53*clock));
        float v=h+.085*sin(3.*a+2.*h)+.051*cos(5.*a+clock*.27);
        float mist=sNoise(around*5.6+vec2(v*6.,-v*8.+clock*.44));
        float dust=sNoise(around*17.+vec2(v*48.,-v*23.-clock*1.59));
        float curls=v*2.84+.48*sin(a*2.+clock*.39)+.06*(mist-.5);
        float aa=clamp(fwidth(curls),.005,.4);
        float wake=abs(fract(curls)-.5);
        float fibre=1.-smoothstep(.003,.02+aa,wake);
        float bank=1.-smoothstep(.0,.24,wake);
        float streak=(.62*fibre+.37*bank)*smoothstep(.31,.86,mist*.65+.35*gust)*(1.-smoothstep(.1,.4,aa));
        float veil=smoothstep(.25,.87,.6*mist+.23*gust+.17*dust);
        float envelope=smoothstep(.0,.15,h)*(1.-smoothstep(.38,1.,h));
        float wind=pow(gust,2.)*(.52+.48*dust);
        float opacity=envelope*(.35*veil+streak+.24*wind)*clearView;
        vec3 base=mix(vec3(.028,.37,.83),vec3(.31,.21,.96),mirror);
        vec3 ice=mix(base,vec3(.68,1.09,1.33),clamp(.51*veil+.35*wind+streak+.12*pulse,0.,1.));
        gl_FragColor=vec4(ice,min(.77,opacity)*gain);
        #include <colorspace_fragment>
      }`}),i=new Ot(c,p);i.name="Blizzard gust",i.visible=!1,i.frustumCulled=!1,t.add(i);function o(d,f){const{at:m}=d;i.position.copy(m);let y=0,x=-1;for(let g=0;g<=96;g++){const w=g*2*Math.PI/96,z=Math.cos(w)*f,A=Math.sin(w)*f,l=a(m.x+z*.89,m.z+A*.89),P=l>=0&&Math.abs(l-m.y)<=3;for(let M=0;M<=4;M++){const S=M/4,b=.79+S*.19,k=g*5+M;if(r.setXYZ(k,z*b,P?l-m.y:0,A*b),s.setXY(k,w,S),!M||!g||!P||x<0||Math.abs(l-x)>1.04)continue;const j=k-4-1;n.array.set([j-1,k-1,k,j-1,k,j],y),y+=6}x=P?l:-1}c.setDrawRange(0,y),r.needsUpdate=s.needsUpdate=n.needsUpdate=!0}function h(d=0,f=0,m=0,y=!1){i.visible=f>0&&d>0&&c.drawRange.count>0,i.visible&&(v.clock.value=d,v.gain.value=f*Wt.smoothstep(d,0,.36)*(.87+.29*m),v.pulse.value=m,v.mirror.value=Number(y))}return{begin:o,sample:h}}const re=Math.PI*2,f0=t=>Math.max(0,Math.min(1,t)),h0=t=>{const a=Math.sin(t*17.43+3.7)*43758.5453;return a-Math.floor(a)};function le(t,a){const u=[];for(let c=0;c<t.duration;c++){const r=c===Math.ceil(t.duration)-1,s=r?9:4,n=26+(r?5:0);for(let v=0;v<n;v++){const p=c*26+v,i=v<s,o=c+(i?1-v*(r?.012:.022):.05+(v-s)/(n-s)*.9+.03*h0(p)),h=.39+.14*h0(p+400);if(o<h)continue;const d=p*2.4,f=a*Math.sqrt(h0(p+800))*(i?r?.8:.58:.98);u.push({land:o,fall:h,accent:i,dx:.106+.135*(h0(p+360)-.5),dz:.164*(h0(p+362)-.5),spin:re*h0(p+291),x:t.at.x+Math.sin(d)*f,z:t.at.z+Math.cos(d)*f,size:i?r?1.85:1.34:.62+.46*h0(p+1200)})}}return u}function fe({scene:t,floor:a,ground:e,fieldLight:u,spikes:c,puffs:r,light:s,shard:n,ripple:v}){const p=ae(t);function i(){return{channel:null,radius:0,elapsed:0,released:0,mirror:!1,drops:[],drift:ne(t,a),fog:ie(t,a),gust:ce(t,a),snow:e?se(t,e,a):void 0}}const o=[],h=[];function d(g){g.drift(),g.fog(),g.gust.sample(),g.snow?.reset(),g.channel=null,g.drops=[]}function f(){p.begin();for(const g of o)d(g);h.length=0}function m(g,w,z){let A=o.find(l=>l.channel===g);if(!A){if(A=o.find(l=>!l.channel),!A&&o.length<3&&(A=i(),o.push(A)),!A)for(const l of o)l.channel&&!h.includes(l.channel)&&(!A||A.released<l.released)&&(A=l);if(!A)return;A.channel=g,A.radius=w,A.drops=le(g,w),A.gust.begin(g,w),A.snow?.begin(g,w,A.drops)}return A.mirror=z,A.elapsed=g.time,A.released=0,A}function y(g,w,z,A,l,P){const{channel:M,drops:S,radius:b,mirror:k}=g;if(!M)return;if(!w&&(g.released+=z,g.elapsed=Math.max(g.elapsed,M.time)+z,g.released>=na)){d(g);return}g.snow?.update(w,z,l,k);const{elapsed:j,released:U}=g,F=f0(1-U/so)*P,_=F*(k?.68:1),V=l?0:la(M);if(g.gust.sample(j,l||!w?0:_,V,k),g.drift(M,b,j,_,A,l,k),g.fog(M,b,j,_,A,l),!!F){if(w&&!u.intensity){const{x:X,y:C,z:W}=M.at;u.position.set(X,C+3.6,W),u.intensity=(30+39*V)*f0(M.time/.55)*F}for(const X of S){const{x:C,z:W,fall:Z,land:B,size:I}=X,Y=j-B;if(Y<-Z||Y>(X.accent?.8:.33)||B-Z>M.time)continue;const q=!w&&B>M.time+1e-7;if(q&&Y>=0||(k||l)&&!X.accent&&X.size<(l?.94:.79))continue;const K=a(C,W);if(!(K<0||Math.abs(K-M.at.y)>3))if(Y<0){const rt=1+Y/Z,ft=10.5*(1-rt**1.5),ht=K+ft,lt=C-ft*X.dx,T=W-ft*X.dz,it=f0((Math.hypot(lt-A.x,ht-A.y,T-A.z)-1.24)/4.5),tt=I*F*it*f0(rt*6)*(k?.87:1)*(q?f0(-Y*7):1);if(!tt)continue;p.add(lt,ht,T,X.dx,X.dz,X.spin+(l?0:rt*(1.3+.35*X.spin)),tt*(X.accent?1.06:.89),tt*(X.accent?1:.91)),s(lt-X.dx*.84*tt,ht+.84*tt,T-X.dz*.84*tt,.59*tt,.96*tt,X.accent?.22:.15,0,5946111),X.accent&&!l&&!q&&(v(C,K,W,I*(.23+.64*(1-rt)),tt*rt*.55),ft<2.63&&Ct(t,lt,ht+.3,T,2.36,7525119,tt*.45))}else{if(X.accent&&Y<.18&&!l&&Ct(t,C,K+.58,W,2.97,5291263,(1-Y/.18)*_),X.accent)for(let ht=0;ht<3;ht++){const lt=X.spin+ht*2.1,T=ht?.34*I:0;c.add(C+Math.sin(lt)*T,K,W+Math.cos(lt)*T,(ht?.34:.66)*I*F*Y0(Y,.3,.42),.5*I,lt,ht?.51:.12)}if((X.accent||I>.85)&&r.add(C,K+.26,W,(.5+Y*1.6)*I,(.3+Y*.7)*I,.42*_*f0(Y*14)*f0(1-Y/(X.accent?.7:.33)),B*9),Y>.33)continue;const rt=Y/.33,ft=(1-rt)*_;s(C,K+.18,W,1.23*I,.52*I,ft*(X.accent?.78:.37),1,8577023),v(C,K,W,I*(.12+rt*.81),ft);for(let ht=0;ht<(l?2:X.accent?7:4);ht++){const lt=X.spin+ht*2.4,T=rt*I*(.53+.16*ht),it=(.049+.031*(ht%3))*ft;n(C+T*Math.cos(lt)+rt*X.dx*I,K+.07+rt*(1-rt)*(1.36+.48*(ht%3))*I,W+T*Math.sin(lt)+rt*X.dz*I,it,it*(1.4+ht%3),ht%2?7004159:15006463,lt+rt*6)}}}}}function x(g,w,z,A,l){p.begin(),h.length=0,g.storm&&h.push(g.storm);for(const M of g.hero.images)M.storm&&!h.includes(M.storm)&&h.push(M.storm);const P=l?.38:1;for(const M of h){const S=m(M,g.radius,M!==g.storm);S&&y(S,!0,w,z,A,P)}for(const M of o)M.channel&&!h.includes(M.channel)&&y(M,!1,w,z,A,P);p.end(A)}return{draw:x,reset:f}}const he=5,me=.34;function ue(t){const a=t.filter(c=>c.name==="dead");if(a.length<he)return;const e={x:0,y:0,z:0};for(const{at:c}of a)e.x+=c.x/a.length,e.y+=c.y/a.length,e.z+=c.z/a.length;const u=Math.max(...a.map(({at:c})=>Math.hypot(c.x-e.x,c.z-e.z)));return{center:e,count:a.length,radius:u}}const es=(t,a)=>me*Math.min(1,Math.hypot(a.x-t.center.x,a.z-t.center.z)/Math.max(3,t.radius));function pe(t,a,e,u,c,r){const s=t.hero;if(!s?.rayReady||s.canShatterCrystal||a.hp<=0||a.block||t.outcome||t.paladin||t.bear)return;const n=a.shield>0,v=n?Math.atan2(a.x-e.x,e.z-a.z):a.yaw,p=n?Math.atan2(e.y-a.y-1.16,Math.hypot(e.x-a.x,e.z-a.z)):0,i=Math.cos(v),o=Math.sin(v),h=u?0:t.elapsed,d=Math.cos(p),f=Math.sin(p),m=Math.min(5,s.fingers);for(let A=0;A<m;A++){const l=(n?1.24:1.41)-A*(n?.213:.292),P=-Math.sin(l),M=Math.cos(l),S=u?0:.037*Math.sin(h*2.56-A*.88),b=((n?1.938:1.085)+S)*P,k=((n?1.85:1.19)+S)*M,j=n?k*f:-.16,U=a.x+b*i+j*o,F=a.z+b*o-j*i,_=a.y+(n?1.16:1.31)+k*d,V=P*i+M*f*o,X=M*d,C=P*o-M*f*i,W=u?0:Math.max(0,Math.cos(3.2*h-.6*A))**8;c(U,_,F,V,X,C,.109,.233,1216255),r(U,_,F,.266,.26,u?.14:.29+.15*W,0,4315903),r(U+.175*V,_+.175*X,F+.175*C,.136,.17,.45+.42*W,1,13565951)}if(!s.talents.salvoReady)return;const y=n?1.651:1.04,x=n?1.04*f:-.13,g=a.x+y*i+x*o,w=a.y+1.16+(n?1.04:.87)*d+(u?0:.043*Math.sin(3*h)),z=a.z+y*o-x*i;for(let A=-1;A<=1;A++){const l=A*.159;c(g+l*i,w-.045*Math.abs(A),z+l*o,A*.69*i+f*o,d,A*.69*o-f*i,.091,A?.19:.266,A?9527807:14987519)}r(g,w,z,.5,.44,u?.19:.43,0,12476671),r(g,w+.16,z,.21,.25,u?.36:.7,1,16768660)}const t0=Math.PI*2,wt=t=>Math.max(0,Math.min(1,t)),ot=t=>{const a=Math.sin(t*17.43+3.7)*43758.5453;return a-Math.floor(a)};function de(t){const a=new n0,e=36,u=6,c=new Bt(new Float32Array(u*(e+1)*6),3).setUsage(Ut),r=new Bt(new Float32Array(u*(e+1)*8),4).setUsage(Ut),s=[];for(let i=0;i<u;i++)for(let o=0;o<e;o++){const h=2*(i*(e+1)+o);s.push(h,h+1,h+2,h+2,h+1,h+3)}a.setIndex(s),a.setAttribute("position",c),a.setAttribute("color",r);const n=new Float32Array(u*(e+1)*6);for(let i=0,o=0;i<u;i++)for(let h=0;h<=e;h++,o+=6)n.set([h/e,0,i,h/e,1,i],o);a.setAttribute("flow",new Bt(n,3));const v=new Zt({side:u0,vertexColors:!0,transparent:!0,depthWrite:!1,forceSinglePass:!0,uniforms:{time:{value:0}},vertexShader:`
      attribute vec3 flow;
      varying vec3 vFlow;
      varying vec4 vPaint;
      void main(){
        vFlow=flow;
        vPaint=color;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 vFlow;
      varying vec4 vPaint;
      uniform float time;
      ${Ca}
      void main(){
        float across=vFlow.y;
        float torn=sCloud(vec2(vFlow.x*7.-time*9.+vFlow.z*5.3,across*3.6+vFlow.z*2.1));
        float fine=sNoise(vec2(vFlow.x*21.-time*17.,across*13.+vFlow.z*7.));
        float body=smoothstep(.36,.72,torn+.2*(fine-.5))*smoothstep(0.,.3,across)*(1.-smoothstep(.62,1.,across));
        vec3 cold=mix(vec3(.16,.5,.95),vec3(.8,1.05,1.15),smoothstep(.4,.95,torn*.7+fine*.4));
        gl_FragColor=vec4(cold,min(.9,vPaint.a*1.5)*body);
        #include <colorspace_fragment>
      }`}),p=new Ot(a,v);return p.frustumCulled=!1,p.visible=!1,t.add(p),(i,o=0,h=.59)=>{if(p.visible=!!i,!i)return;v.uniforms.time.value=o,p.position.copy(i.at),p.rotation.y=-i.yaw;let d=0;for(let f=0;f<u;f++){const m=.059*Math.floor(f/2),y=wt((o-m)/.51),x=wt(y*7)*wt((1-y)*3),g=f%2===0?1:-1;for(let w=0;w<=e;w++){const z=w/e,A=Math.sin(z*Math.PI),l=wt(y-.25*(1-z)),P=.45+(a0-.45)*(1-(1-l)**1.45),M=l*5.4+z*2.9+f*.78,S=h*Math.cos(M)*g,b=P*Math.sin(S),k=-P*Math.cos(S),j=.85+(.22+.048*P)*Math.sin(M),U=(.12+.05*P)*A;c.setXYZ(d,b,j+U,k),c.setXYZ(d+1,b*.96,j-U,k+.37*A),r.setXYZW(d,.68,.96,1,x*A*.82),r.setXYZW(d+1,.055,.22,1,x*A*.82),d+=2}}c.needsUpdate=r.needsUpdate=!0}}function ve(){const t=new fa({transparent:!0,blending:F0,depthWrite:!1});return t.onBeforeCompile=a=>{a.vertexShader=`varying vec2 rippleAt;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
rippleAt=position.xz;`),a.fragmentShader=`varying vec2 rippleAt;
`+a.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float d=length(rippleAt);
        float phase=atan(rippleAt.y,rippleAt.x);
        float w=max(.018,fwidth(d));
        float crest=1.-smoothstep(.008,.022+w,abs(d-.928));
        float echo=1.-smoothstep(.0,.013+w,abs(d-.78-.028*cos(6.*phase)));
        float mist=smoothstep(.64,.91,d)*(1.-smoothstep(.93,1.,d));
        diffuseColor.a*=min(1.,crest+.51*echo+.30*mist);
      `)},t}function ss(t,a,e){const u=de(t),c=Bo(t,a),r=e?Ma(t,e):void 0,s=new V0,n=new ha,v=new Nt(Po(!0),Oa(),896),p=new Nt(new y0(2,2),new Zt({transparent:!0,depthWrite:!1,blending:F0,vertexShader:`
      varying vec2 p;
      varying vec3 tint;
      varying float spark;
      void main(){
        p=position.xy;
        tint=instanceColor;
        spark=instanceMatrix[2].z;
        vec4 center=modelViewMatrix*instanceMatrix[3];
        center.xy+=p*vec2(instanceMatrix[0].x,instanceMatrix[1].y);
        gl_Position=projectionMatrix*center;
      }`,fragmentShader:`
      varying vec2 p;
      varying vec3 tint;
      varying float spark;
      void main(){
        float r=max(0.,1.-length(p));
        float flare=exp(-38.*abs(p.x*p.y));
        gl_FragColor=vec4(tint,r*r+spark*flare*r);
      }`}),960),i=new Nt(new mo(.64,1,48).rotateX(-Math.PI/2),ve(),96),o=[v,p,i],h=Qa(t,240),d=Ja(t,150);for(const R of o)R.setColorAt(0,n),R.frustumCulled=!1,R.instanceMatrix.setUsage(Ut),t.add(R);function f(R,Q,at,E,$,G,H=0,L=6938623){G<=0||p.count>=p.instanceMatrix.count||(p.setMatrixAt(p.count,s.makeScale(E,$,H).setPosition(R,Q,at)),p.setColorAt(p.count++,n.setHex(L).convertLinearToSRGB().multiplyScalar(G)))}function m(R,Q,at,E,$,G,H=0){v.count>=v.instanceMatrix.count||(s.makeRotationZ(H),s.scale(y.set(E,$,E)).setPosition(R,Q,at),v.setMatrixAt(v.count,s),v.setColorAt(v.count++,n.setHex(G)))}const y=new mt,x=new mt(0,1,0),g=new mt,w=new mt,z=new B0,A=(R,Q,at,E,$,G,H,L,J)=>{v.count>=v.instanceMatrix.count||L<=0||(z.setFromUnitVectors(x,g.set(E,$,G).normalize()),s.compose(w.set(R,Q,at),z,y.set(H,L,H)),v.setMatrixAt(v.count,s),v.setColorAt(v.count++,n.setHex(J)))},l=new ya(7727871,0,4.5),P=new ya(6736895,0,11);function M(R,Q,at,E,$){i.count>=i.instanceMatrix.count||(i.setMatrixAt(i.count,s.makeScale(E,1,E).setPosition(R,Q+.045,at)),i.setColorAt(i.count++,n.setHex(7458815).multiplyScalar($*$)))}function S(R,Q,at,E){u(E?void 0:R,Q,at),c.cone(R.at,R.yaw,at,a0,Q,E),r?.(R.at,a0,Q,!1,R.yaw,at,E);const $=wt(Q/.24),G=a0*(1-(1-$)**2),H=wt($*6)*wt((1-$)*4)*(E?.45:1),L=R.at.x+G*Math.sin(R.yaw),J=R.at.z-G*Math.cos(R.yaw),nt=a(L,J);if(nt>=0&&H&&(P.position.set(L,nt+2.1,J),P.intensity=24*H),!E)for(let D=-5;D<=5;D++){const O=R.yaw+at*(D+.13*Math.sin(D*23))/5.23,et=wt((Q-.025*Math.abs(D/5))/.31),st=(.16+.84*(1-(1-et)**2))*a0,ct=R.at.x+Math.sin(O)*st,pt=R.at.z-Math.cos(O)*st,yt=a(ct,pt);if(yt<0||et===0||et===1)continue;const Mt=Math.sin(Math.PI*et),xt=Mt*(.56+ot(D));f(ct,yt+xt,pt,.84,.57,Mt*(D%2?.46:.87),D%2?0:1,7262207);const Pt=Math.sin(O),Yt=-Math.cos(O),Rt=Mt*(.41+.41*ot(D+16));A(ct-Pt*Rt,yt+xt,pt-Yt*Rt,Pt,.19-.58*et,Yt,(.079+.062*ot(D+9))*Mt,Rt,D%2===0?5431039:3313663)}for(let D=0;D<5;D++){const O=4+D*3;for(let et=0;et<O;et++){const st=D*31+et;if(E&&et%2)continue;const ct=R.yaw+at*1.9*((et+.2+.6*ot(st+9))/O-.5),pt=Math.min(.965,(D+.55+.5*ot(st+60))/5),yt=(.32+1.12*pt*(.29+ot(st+25)))*Y0(Q-.24*(1-Math.sqrt(Math.max(0,1-pt))),.24+.23*ot(st),.36);if(yt<=0)continue;const Mt=R.at.x+Math.sin(ct)*a0*pt,xt=R.at.z-Math.cos(ct)*a0*pt,Pt=a(Mt,xt);Pt>=0&&h.add(Mt,Pt,xt,yt,.54+.67*yt,Math.PI-ct,.54+.38*ot(st+4))}}for(let D=0;D<(E?8:26);D++){const O=(Q-.16*ot(D+11))/(.62+.34*ot(D+31));if(O<=0||O>=1)continue;const et=a0*(.12+.86*ot(D+70))*(1-(1-O)**2.2),st=R.yaw+2*at*(ot(D+17)-.5),ct=R.at.x+Math.sin(st)*et,pt=R.at.z-Math.cos(st)*et,yt=a(ct,pt);if(yt<0)continue;const Mt=.5+.13*et+O*.7;d.add(ct,yt+Mt*.42,pt,Mt*1.35,Mt*.72,.5*wt(O*6)*(1-O),D*1.7)}for(let D=0;D<(E?22:88);D++){const O=(Q-.19*ot(D))/(.37+.17*ot(D+200));if(O<0||O>=1)continue;const et=.45+(a0-.45)*(1-(1-O)**1.35),st=R.yaw+2*at*(ot(D+300)-.5),ct=R.at.x+et*Math.sin(st),pt=R.at.z-et*Math.cos(st),yt=Math.max(a(ct,pt),R.at.y-et*.14)+.87+(.25+et*.07)*Math.sin(D+O*7),Mt=wt(O*9)*wt((1-O)*3.2);if(D<45){const xt=.48+.145*et;f(ct,yt,pt,xt,xt*.58,Mt*.093,0,D%2?4693759:6543103)}else{const xt=(.055+.07*ot(D+50))*Mt;m(ct,yt,pt,xt,xt*1.7,D%3?11402495:16777215,D+Q*17),D%3===0&&f(ct,yt,pt,.4,.46,Mt*.54,1)}}}let b,k=0;const j=fe({scene:t,floor:a,ground:e,fieldLight:P,spikes:h,puffs:d,light:f,shard:m,ripple:M}),U=Jo(t,f,m),F=qa(t),_=e?Ma(t,e):void 0;e&&t.add(l,P);let V,X=0,C,W=0,Z,B=0,I=1,Y;function q({at:R,radius:Q,age:at,broken:E},$){_?.(R,Q,at,E,0,0,$),c.ring(R,Q,at,E,$);const G=xa;for(let H=0;H<76;H++){if($&&H%2)continue;const L=H<36,J=H%6,nt=L&&J===0,D=L&&!E?Math.floor(H/6)*t0/6+Math.PI/6+(J===0?0:(J%2?-1:1)*J*(.035+.039*ot(H+4))):H*2.4,O=L?nt&&!E?.901:.66+.28*ot(H+3):Math.sqrt(.033+.52*ot(H+44)),st=(L?(nt?1.95:J<=2?.91:.34)+.63*ot(H+170):.17+.55*ot(H+90))*(E?nt?.75:1.24:1)*Y0(at-G(O),L?.26+.23*ot(H+12):.17+.32*ot(H+12),.44);if(st<=0)continue;const ct=R.x+Math.sin(D)*Q*O,pt=R.z-Math.cos(D)*Q*O,yt=a(ct,pt);yt>=0&&h.add(ct,yt,pt,st,L?.56+.82*st:.63,Math.PI-D+(ot(H+3)-.5)*.43,E?.97:.22+.27*ot(H))}for(let H=0;H<($?12:40);H++){const L=(at-.05-.12*ot(H+4))/(.75+.55*ot(H+21));if(L<=0||L>=1)continue;const J=(H+ot(H+8))*t0/($?12:40),nt=Q*(.3+.68*ot(H+66))*(1-(1-L)**3),D=R.x+Math.sin(J)*nt,O=R.z+Math.cos(J)*nt,et=a(D,O);if(et<0)continue;const st=.85+.5*ot(H+9)+L*.9;d.add(D,et+st*.3+L*.16,O,st*1.3,st*.52,.46*wt(L*7)*(1-L)**1.3,H*2.3)}}function K(R,Q,at,E){const $=ta(at);P.position.set(R.x,R.y+1.7+2*$,R.z),P.intensity=56*wt(at*18)*(1-at/.6)**2,f(R.x,R.y+.45,R.z,2.2,1.25,wt(1-at/.19)*(E?.29:1),1);for(let G=0;G<60;G++){if(E&&G%10!==5)continue;const H=G*t0/60,L=G%10===5,J=Q*$*(L?.99:.92+.08*ot(G+73)),nt=R.x+Math.sin(H)*J,D=R.z+Math.cos(H)*J,O=a(nt,D);if(O<0)continue;const et=wt(at*20)*wt((.43-at)*6);if(G%2&&f(nt,O+.24,D,.81,.53,et*(E?.18:L?.72:.21),L?1:0),E)continue;const st=Q*(.16+.79*ot(G+45)),ct=at-xa(st/Q);if(ct<0||ct>.42)continue;const pt=R.x+st*Math.sin(H),yt=R.z+st*Math.cos(H),Mt=a(pt,yt);if(Mt<0)continue;const xt=Math.sin(Math.PI*ct/.42);m(pt,Mt+.12+xt*ot(G+26)*1.4,yt,.09*xt,.23*xt,16777215,H+ct*8)}}function rt(R,Q,at,E){const $=wt(E/aa.mage.block);F(R,Q,at,!1,$);for(let G=0;G<13;G++){const H=(G+.53*ot(G+7))*t0/13,L=wt((Q-.06*ot(G+30))/.16),J=(.28+.53*ot(G+10)+(G%4===1?.4:0))*L*(.45+.55*wt($*4)),nt=R.x+Math.sin(H)*1.06,D=R.z+Math.cos(H)*1.02;if(h.add(nt,R.y,D,J,.64+.47*J,H,.31+.48*ot(G+71)),at)continue;const O=R.y+Math.min(2.84,Q*10.2);if(Q<.34)f(nt,O,D,.47,.55,wt((.34-Q)*10)*.57,1);else{const et=Math.max(0,Math.cos(Q*3+G*1.71))**16;f(nt,R.y+.33+ot(G+6)*1.72,D,.27,.42,.85*et,1)}}}function ft(R,Q,at){for(let $=0;$<(at?5:12);$++){const G=$*t0/12+ot($),H=.5+2.3*Math.sqrt(wt(Q/.64))*(.6+.5*ot($+3)),L=.7+Q*1.5;d.add(R.x+Math.sin(G)*H,R.y+.4+.5*ot($+7),R.z+Math.cos(G)*H,L*1.2,L*.8,.55*wt(Q*16)*wt(1-Q/.64),$*1.9)}const E=wt(1-Q/.56)*(V||at?.52:1);M(R.x,R.y,R.z,1+2.2*(1-E**3),E*.58),f(R.x,R.y+1.12,R.z,1.65,2.1,wt(1-Q/.21)*.5*E,1);for(let $=0;$<(at?14:34)&&E;$++){const G=$*2.4,H=2+ot($+5)*7,L=.65+Q*H,J=R.x+Math.sin(G)*L,nt=R.z+Math.cos(G)*L,D=R.y+.22+ot($+90)*2+Q*(2+ot($+73)*5-17*Q);if(D<a(J,nt))continue;const O=E*($%4===0?.25:.088);m(J,D,nt,O,O*(1.22+ot($+61)),$%3===0?15007743:6020863,G+Q*H*2),$%4===0&&f(J,D,nt,.52,.52,E*.49,1)}}function ht({from:R,to:Q,time:at},E){c.blink(R.at,Q.at,at,E);const $=R.at,G=Q.at,H=G.x-$.x,L=G.z-$.z,J=Math.hypot(H,L),nt=Math.atan2(H,L),D=E?.41:1;for(const O of J<.4?[G]:[$,G]){const et=wt((at-(O===$?0:.067))/.37),st=E?1.11:(O===$?1-et:et)*1.41+.12;f(O.x,O.y+1.14,O.z,st,2.65,D*.51*(1-et),1,O===$?8874751:3197439),M(O.x,O.y,O.z,st,D*(1-et));for(let ct=0;ct<(E?2:6);ct++){const pt=ct*t0/6+.4,yt=.3+et*1.05;d.add(O.x+Math.sin(pt)*yt,O.y+.32+.1*ct*et,O.z+Math.cos(pt)*yt,.7+et*.7,.42+et*.3,.48*wt(et*9)*(1-et),ct*2.7+O.x)}for(let ct=0;ct<18;ct+=E?3:1){const pt=t0*ct/18;f(O.x+st*Math.cos(pt)*Math.cos(nt),O.y+1.16+1.15*Math.sin(pt),O.z-st*Math.cos(pt)*Math.sin(nt),.32,.48,(1-et)*.46*D,1,O===$?11241471:6159103)}}if(!(J<.4||E))for(let O=0;O<26;O++){const et=ot(O+47),st=wt((at-.105*et)/.37);if(st>=1||st===0)continue;const ct=(ot(O+62)-.5)*1.6*(1-st),pt=$.x+et*H+ct*Math.cos(nt),yt=$.z+et*L-ct*Math.sin(nt),Mt=$.y+(G.y-$.y)*et+.25+1.65*ot(O+51),xt=(1-st)*wt(st*13),Pt=Math.min((.45+ot(O+113)*1.62)*xt,J*Math.min(et,1-et));if(v.count>=v.instanceMatrix.count)break;s.makeRotationY(nt).scale(y.set(.036*xt,.046*xt,Pt)).setPosition(pt,Mt,yt),v.setMatrixAt(v.count,s),v.setColorAt(v.count++,n.setHex(O%3?9172991:6463487)),f(pt,Mt,yt,.32,.32,xt*.58,1,7719679)}}let lt,T=0,it;function tt({at:R,age:Q,power:at},E){for(let $=0;$<(E?4:8);$++){const G=$*t0/8+ot($+2),H=.52+.3*ot($+5),L=R.x+Math.sin(G)*H,J=R.z+Math.cos(G)*H,nt=a(L,J);if(nt<0)continue;h.add(L,nt,J,at*(.36+.4*ot($+14))*Y0(Q-.02*$,.26,.42),.55,G,.62);const D=wt(Q/.8);d.add(R.x+Math.sin(G)*(.3+1.3*D),R.y+.3+.5*ot($),R.z+Math.cos(G)*(.3+1.3*D),.6+D,.42+.5*D,.5*wt(D*12)*(1-D)**1.5,$*3.1)}}let ut=1,It;function Vt(R,Q,at){ut+=Q;const E=ue(R.effects);if(E&&(It=E,ut=0),!It||ut>=.7)return;const{center:$,count:G,radius:H}=It,L=Math.min(1,.45+G/45)*(at?.4:1),J=ut/.7,nt=(1-J)**2,D=.6+(Math.max(3,H)+2.2)*(1-(1-J)**2.4);if(M($.x,$.y,$.z,D,nt*.8*L),at)return;M($.x,$.y,$.z,D*.72,nt*.5*L),P.position.set($.x,$.y+2.4,$.z),P.intensity=Math.max(P.intensity,26*L*nt);const O=Math.min(84,26+G);for(let st=0;st<O;st++){const ct=st*2.4,pt=D*(.35+.65*ot(st)),yt=$.x+pt*Math.sin(ct),Mt=$.z+pt*Math.cos(ct),xt=a(yt,Mt),Pt=$.y+.4+J*(3.4+ot(st+24)*6.5-8.5*J);if(xt<0||Pt<xt)continue;const Yt=(.7+.7*ot(st+51))*L;m(yt,Pt,Mt,.15*nt*Yt,.52*nt*Yt,st%3?6674687:14352383,ct+J*6),st%5===0&&f(yt,Pt,Mt,.8,.6,nt*.5,1)}const et=Math.min(26,10+Math.round(G/3));for(let st=0;st<et;st++){const ct=st*t0/et+ot(st)*.3,pt=D*(.86+.14*ot(st+9)),yt=$.x+pt*Math.sin(ct),Mt=$.z+pt*Math.cos(ct),xt=a(yt,Mt);if(xt<0)continue;const Pt=1.1+1.9*J;d.add(yt,xt+Pt*.3,Mt,Pt*1.3,Pt*.7,.55*L*wt(J*9)*(1-J)**1.4,st*1.9)}}function p0(R,Q,at,E,$){T+=Q,X+=Q,W+=Q,Z&&(Z.time+=Q),Y&&(Y.age+=Q),it&&(it.age+=Q),I+=Q;let G,H=!1,L;for(const J of R.effects)J.name==="snap"&&(I=0),J.name==="hit"&&J.lance&&(!L||J.selected)&&(L=J),(J.name==="nova"||J.name==="shattered")&&(H||=J.name==="shattered",V=J,X=oo,Y={at:{...J.at},radius:R.novaRange,age:X,broken:H}),J.name==="breakIce"&&(C=J,W=.028),J.name==="blink"&&!J.blinkCue&&(G?Z={from:G,to:J,time:.016}:G=J);if(L&&(lt={...L,origin:L.at,at:{...L.at}},T=0,it={at:{...L.at},age:0,power:L.critical?1.25:1}),I<Va&&at.hp>0&&c.snap(at,I,E),X>.6&&(V=void 0),V&&K(V.at,R.novaRange,X,E),Y&&Y.age>ao&&(Y=void 0),Y?q(Y,E):_?.(),it&&it.age>.95&&(it=void 0),it&&tt(it,E),B=R.p.block?B+Q:0,R.p.block?rt(at,B,E,R.p.block):C&&W<.52&&!E?F(C.at,W,!1,!0):F(),W>ga&&(C=void 0),C&&ft(C.at,W,E),Z&&Z.time>.48&&(Z=void 0),Z&&ht(Z,E),T>=.29&&(lt=void 0),lt){const J=Ya(R,lt.origin,lt.targetId);J&&(lt.at.x=J.x,lt.at.y=J.y,lt.at.z=J.z);const{x:nt,y:D,z:O}=lt.at,et=T/.29,st=1-Wt.smoothstep(Math.hypot(nt-at.x,O-at.z),1.53,3.4),ct=(1-et)*(lt.critical?1.04:.73)*(1-.21*st)*(E?.49:1),pt=Math.cos(lt.yaw),yt=Math.sin(lt.yaw);E||(Ct(t,nt,D+.9,O,3.9,5164031,ct*.8),c.contact(lt.at,$,T,!!lt.critical,1-.28*st)),f(nt,D+.86,O,1.37,1.16,ct*ct*.76,1),f(nt,D+.92,O,1.95,.085,ct,0,13040383);for(let Mt=0;Mt<(E?4:lt.critical?18:10)&&v.count<v.instanceMatrix.count;Mt++){const xt=Mt*2.4,Pt=.14+Math.sqrt(et)*(1.05+ot(Mt))*(E?.58:1),Yt=ot(Mt+2)-.49+(lt.critical?.24:.61),Rt=pt*Math.cos(xt)+yt*Yt,E0=yt*Math.cos(xt)-pt*Yt,va=Math.sin(xt),G0=D+.88+Pt*va-.82*et*et;if(G0<D+.03)continue;const Ea=(Mt%3===0?.113:.063)*ct;A(nt+Rt*Pt,G0,O+E0*Pt,Rt,va-1.14*et,E0,Ea,(.19+.34*ot(Mt+13))*ct,Mt%3?4770303:15597567),!E&&Mt%3===1&&f(nt+Rt*Pt,G0,O+E0*Pt,.21,.22,ct,1)}}}let Qt;function Jt(){Qt?.hide(),ut=1,l.intensity=P.intensity=0,j.reset(),U.reset(),F(),_?.(),r?.(),c.finish(),I=1,B=0,Z=V=C=lt=void 0,b=Y=it=void 0,u();for(const R of[h,d])R.begin(),R.end();for(const R of o)R.count=0}function Et(R,Q,at,E=R.p,$=!1,G){l.intensity=P.intensity=0;for(const L of o)L.count=0;h.begin(at,E,R.selected&&Tt(R.selected)),d.begin(),k+=Q,pe(R,E,at,$,A,f),U.draw(R,Q,at,E,$),p0(R,Q,E,$,at),Vt(R,Q,$),k>no&&(b=void 0);for(const L of R.effects)L.name==="cone"&&(b=L,k=.012);b?S(b,k,aa.mage.coneAngle*Math.PI/360,$):(u(),r?.()),j.draw(R,Q,at,$,!!(V||C||b&&k<.74));const H=R.storm?wt(R.storm.time*6)*($?.72:.61+.49*la(R.storm)):b?wt(1-k/.32):0;if(H&&!G){const L=E,J=Math.sin(L.yaw),nt=Math.cos(L.yaw),D=L.x-.36*nt+.66*J,O=L.z-.36*J-.66*nt;l.position.set(D,L.y+1.3,O),l.intensity=2.1*H,f(D,L.y+1,O,.72,.72,H,1),f(L.x+.99*nt+.57*J,L.y+1.96,L.z+.99*J-.57*nt,.49,.59,H,1)}else if(B||C){const L=B?E:C.at;l.position.set(L.x,L.y+1.55,L.z),l.intensity=B?9*wt(B*4):13*(1-W/ga)**2}if(G){Qt??=Go(t,a,f,m);const L=V&&Math.hypot(V.at.x-E.x,V.at.z-E.z)<5?wt((.6-X)*2.2):0;Qt.draw(R,E,G,at,Q,l,$,H,L,lt,T)}else Qt?.hide();$&&(l.intensity*=.5,P.intensity*=.4);for(const L of R.bolts){const{x:J,y:nt,z:D}=G?G.point:L;$||Ct(t,J,nt,D,3.2,5491455,.58);const O=Tt(L.target),et=J-O.x,st=nt-O.y-.8,ct=D-O.z,pt=Math.hypot(et,st,ct)||1,yt=G?G.point.distanceTo(G.origin):0,Mt=G?Math.min(12,Math.ceil(yt/.16)):12;for(let xt=0;xt<Mt;xt++){const Pt=xt*.16/pt,Yt=xt?.15:.42;if(G){const Rt=Math.min(1,xt*.16/(yt||1));f(J+(G.origin.x-J)*Rt,nt+(G.origin.y-nt)*Rt+G.bend*Rt*(1-Rt),D+(G.origin.z-D)*Rt,Yt*1.5,Yt*1.5,(1-xt/Mt)*.79,xt===0?1:0)}else f(J+et*Pt,nt+st*Pt,D+ct*Pt,Yt,Yt,(1-xt/Mt)*.7,xt===0?1:0)}}c.finish(),h.end(),d.end();for(const L of o)L.visible=L.count>0,L.visible&&(L.instanceMatrix.needsUpdate=L.instanceColor.needsUpdate=!0)}return{draw:Et,reset:Jt}}const Me=.55,J0=t=>t*(8.97-3.17*t),xe=t=>Math.PI*2*t/3+.29,e0=16759351,Ra=2114220,Sa=5504980,I0=t=>Math.min(1,Math.max(0,t)),j0=t=>1-(1-I0(t))**3,At=(t,a,e)=>[t*Math.sin(a),e,t*Math.cos(a)];function ge(t,a,e,u){const c=(1-a*a)*(e?.64:1),r=.32+(e?.68:.82*j0(a));t.arc(r,.165,-1.73,3.46,.111,vt,N,c),t.blade("crescent",r*.93,.68,u*-.57,u*2.83,.48,c,-.67,.3);const s=[u*.21,.74,0];if(t.star(s,.74*(1-a)+.24,e0,c),!e){t.mote("glow",s,1.17,0,c,e0);for(let n=0;n<7;n++){const v=u*(n*.51-.77),p=At((.79+n%3*.39)*j0(a*1.46),v,.22+(.38+n%4*.46)*Math.sin(Math.PI*(.19+a*.81)));t.stroke(s,p,[0,.36,0],At(.091,v+1.571,.064),n%2?e0:Ra,N,c,6),t.mote("flash",p,.21,n,c,N)}}}function ye(t,a,e,u,c){const r=a?6:Math.max(1,Math.min(5,u)),s=I0((1-e)*2.7)*(c?.59:1),n=c?.64:j0(e*.94);for(let v=0;v<r;v++){const p=v*gt/r+(c?0:e*1.65),i=a?Sa:e0,o=d=>{const f=n*d;return At((a?2.13:2.25)-f*(a?1.42:.51),p+f*(a?1.28:.55),.15+f*(a?2.68:2.25)+.16*Math.sin(f*Math.PI*2))},h=o(1);t.band(14,o,d=>At((a?.113:.08)*(.45+d*.55),p+d*1.18+Math.PI/2,.036),a?756873:Ra,N,s*.88),t.stream(14,o,()=>[.058,.056,0],i,N,s),a?t.stamp("feather",h,At(.21,p+2,0),At(.36,p+2.91,.53),s,12976110):(t.stamp("gem",h,At(.25,p+2,0),[0,.39,0],s),t.stamp("gem",h,At(.25,p+.43,0),[0,.39,0],s)),t.mote("glow",h,a?.64:.53,p,s*.61,i),c||t.star(h,.24,i,s)}a&&(t.mote("cross",[0,2.28+n*.86,0],.68,.01,s),t.arc(.67,2.42+n*.75,0,gt,.061,Sa,N,s))}function we(t,a,e=t){const u=new Nt(_o(),new ma({vertexColors:!0,emissive:2561283,roughness:.3,metalness:.25}),9);u.frustumCulled=u.visible=!1,u.name="Divine Storm · hammers",u.instanceMatrix.setUsage(Ut),u.count=0,t.add(u);const c=new H0,r=Xo(e),s=new mt,n=(i,o)=>.97+.29*Math.sin(i*2.15+o*8.7)+.42*(1-o);function v(i,o,h,d,f,m,y,x=!1,g=1,w){if(!u.count){const V=r();V&&(u.geometry.dispose(),u.geometry=V)}const z=I0((1-d)*2.26),A=z*(f?.48:.94),l=f?.48:d,P=x?Math.min(.6,Math.max(.27,3.73/h)):.27,M=V=>h*(P+(.94-P)*j0(V*2.71)+.06*V),S=J0(l),b=M(l),k=.485*g*z*(.76+.24*j0(l*5)),j=(V,X)=>{const C=M(X),W=V+J0(X),Z=i.x+Math.sin(W+o)*C,B=i.z-Math.cos(W+o)*C,I=y?.(Z,B)??i.y;return At(C,W,n(V,X)+(I>=0&&Math.abs(i.y-I)<2.2?I-i.y:0))},U=Math.max(0,l-.19-.052*l),F=28;for(let V=0;V<3;V++){const X=xe(V),C=S+X,W=o+C,Z=j(X,l);if(c.position.set(i.x+Math.sin(W)*b,i.y+Z[1],i.z-Math.cos(W)*b),c.rotation.set(1.36+.27*Math.sin(1.7*X+6*l),-W,.36+.12*Math.cos(X+4*l),"YXZ"),c.scale.setScalar(k),c.updateMatrix(),u.count<u.instanceMatrix.count&&k>.015&&u.setMatrixAt(u.count++,c.matrix),a.mote("glow",Z,g*1.07,C,.61*A,e0),!f){s.set(1.49*k,0,0).applyQuaternion(c.quaternion);const T=s.x*Math.cos(o)+s.z*Math.sin(o),it=s.x*Math.sin(o)-s.z*Math.cos(o),tt=[Z[0]+T,Z[1]+s.y,Z[2]+it];a.star(tt,g*(.39+.32*(1-l)),e0,A),a.mote("flash",tt,g*.66,.19,A*.93,N);const ut=I0(1-l*4.23);ut&&(a.stroke(At(.66,X-.3,1.26),Z,At(.64,X-.89,.79),At(.17,X+1.56,.17),vt,N,ut),a.stroke(At(.56,X-.43,1.16),Z,At(.74,X-.67,-.62),At(.081,X+1.56,.053),r0,N,ut))}if(l<.004)continue;const B=[];for(let T=0;T<=F;T++)B.push(j(X,U+(l-U)*T/F));const I=T=>B[Math.round(T*F)],Y=T=>X+J0(U+(l-U)*T),q=T=>At(g*(.093+.25*T),Y(T),g*(.063+.212*T));if(a.band(F,I,q,1319772,16229418,A*.82),a.stream(F,I,T=>At(g*(.106+.227*T),Y(T),g*.156*T),vt,N,A*.95),f)continue;const K=[],rt=[];for(let T=0;T<=F;T++){const it=T/F,tt=Y(it),ut=Math.sin(tt),It=Math.cos(tt),[Vt,p0,Qt]=B[T],Jt=g*Math.sin(Math.PI*it),Et=.15*Math.sin(21*tt-4*l)+.077*Math.sin(39*tt+7*l),R=.23+.27*Math.sin(tt*2.6+l*7+V),Q=Jt*(.33+.26*Math.sin(4*tt-4*l)+Et),at=Jt*(.35+R+.16*Math.cos(15*tt+l*9)-Et);if(K.push([Vt+ut*Q,p0+at,Qt+It*Q]),T>=9&&T<=21){const E=(T-9)/12,$=g*Math.sin(E*Math.PI),G=Q-$*(.63+.59*Et);rt.push([Vt+ut*G,p0+at+$*(.32*Math.sin(3.6*E)+.36*Et),Qt+It*G])}}const ft=A*(.65+.28*Math.sin(2.73*V+9.6*l)),ht=T=>K[Math.round(T*F)];a.stream(F,ht,T=>At(g*.079,Y(T),g*.071),e0,N,ft),a.band(F,ht,T=>At(g*.017,Y(T),g*.022),e0,N,ft),a.stream(rt.length-1,T=>rt[Math.round(T*(rt.length-1))],T=>At(.054*g,Y((9+12*T)/F),.044*g),vt,N,.74*ft);const lt=T=>{const it=Y(T),[tt,ut,It]=I(T),Vt=g*(.13+.38*Math.sin(Math.PI*T))*(.74+.27*Math.cos(5*it-l*13));return[tt-Vt*Math.sin(it),ut+Vt*(.49*Math.sin(4*it+l*8)-.22),It-Vt*Math.cos(it)]};a.stream(F,lt,T=>At(-.086*g,Y(T),.051*g),r0,N,A*.67);for(let T=0;T<8;T++){const it=(.341*T+.53*l+.21*V)%1,[tt,ut,It]=T%2?ht(it):lt(it),Vt=g*(.09+.28*Math.sin(T*5.37-d*11));a.mote(T%3?"gem":"flash",[tt,ut+Vt,It],g*(.077+it*.106),C+5*it,A*Math.sin(it*Math.PI))}Ct(t,c.position.x,c.position.y,c.position.z,2.3,e0,A*.52)}const _=I0(1-d*2.66);if(!(!m||!_))for(const[V,X]of m.entries()){const C=w?Math.atan2(X.x-w.x,w.z-X.z):Math.atan2(X.x-i.x,i.z-X.z),W=_*(V===0?1:.76);a.origin(X,C);const Z=-.49,B=f?.89:.83+.34*(1-_);if(a.mote("glow",[0,B,Z],.86,.043,.78*W,16744737),a.star([0,B,Z-.06],f?.46:.62,16764519,W),f)continue;const I=.55+.56*(1-_);a.stroke([-I,B-.41,Z],[I,B+.39,Z+.11],[0,.09,-.23],[0,.13,0],vt,N,W,7),a.stroke([-.56*I,B+.54,Z+.1],[.36*I,B-.35,Z],[0,.09,-.17],[.079,0,0],16763456,N,W,6);for(let Y=0;Y<3;Y++){const q=Y===2?-1:1,K=.45+.23*Y+.3*Math.sin(V*3.83+Y),rt=q*(.12+I*K*(1-_)),ft=B+.5*(1-_)*(1.2+.63*Math.cos(V+Y*4.14));a.stroke([rt-q*.36,ft-.25,Z],[rt,ft,Z-.09],[0,.03,-.03],[0,.046,.023],vt,N,W,4)}}}function p(){u.visible=u.count>0,u.visible&&(u.instanceMatrix.needsUpdate=!0)}return{begin(){u.count=0},tempest:v,finish:p}}const q0=16758568,Aa=8266761,K0=16737800,S0=t=>Math.min(1,Math.max(0,t)),be=(t,a,e)=>[t*Math.sin(a),e,t*Math.cos(a)],m0=t=>.5+.5*Math.sin(75.267*t+2.83);function ze(t,a){const u=new y0(1,1,4,5).translate(0,.5,0),c=new uo(new Float32Array(512),4).setUsage(Ut);u.setAttribute("jet",c);const r=new Zt({transparent:!0,depthWrite:!1,side:u0,vertexShader:`
      attribute vec4 jet;
      varying vec4 f;
      varying vec2 local;
      void main(){
        local=uv;
        f=jet;
        vec4 p=instanceMatrix*vec4(position,1.);
        p.y+=.04*jet.w;
        gl_Position=projectionMatrix*modelViewMatrix*p;
      }`,fragmentShader:`
      varying vec4 f;
      varying vec2 local;
      float hash(vec2 p){
        vec3 q=fract(p.xyx*vec3(.071,.103,.088));
        q+=dot(q,q.yzx+18.19);
        return fract((q.x+q.z)*q.y);
      }
      float cloud(vec2 p){
        vec2 i=floor(p),v=fract(p);
        v=v*v*(3.-2.*v);
        return mix(mix(hash(i),hash(i+vec2(1,0)),v.x),
                   mix(hash(i+vec2(0,1)),hash(i+1.),v.x),v.y);
      }
      void main(){
        float t=f.x, seed=f.y, y=local.y;
        float drift=sin(t*5.7-7.*y+seed)*(.031+.145*y);
        float x=local.x-.5+drift;
        vec2 p=vec2(x*5.3+seed,y*2.3-t*4.1);
        float curl=cloud(p);
        float rough=cloud(2.*p+vec2(curl,-1.22*t));
        float heat=.65*curl+.35*rough;
        float spine=abs(x+.27*(curl-.5));
        float a=(1.-.92*y)*(1.-1.88*spine)+(.83+.28*y)*(heat-.5);
        a+=.058*sin(9.8*x-6.2*y+t);
        float root=smoothstep(0.,.092,y);
        float edge=1.-smoothstep(.33,.5,abs(local.x-.5));
        float alpha=smoothstep(.29,.54,a)*root*edge*(1.-smoothstep(.77,1.,y));
        if(alpha<.012)discard;
        vec3 c=mix(vec3(.5,.051,.002),vec3(1.43,.315,.004),smoothstep(.35,.59,a));
        c=mix(c,vec3(1.53,.93,.149),smoothstep(.5,.76,a));
        c=mix(c,vec3(1.45,1.28,.72),smoothstep(.71,.98,a));
        gl_FragColor=vec4(c,f.z*alpha);
        #include <colorspace_fragment>
      }`});r.forceSinglePass=!0;const s=new Nt(u,r,128);s.name="Consecration · holy fire",s.frustumCulled=s.visible=!1,s.renderOrder=11,s.instanceMatrix.setUsage(Ut),t.add(s);const n=new H0,v=new mt;let p=0;function i(m,y,x,g,w,z,A,l,P=0){s.count>=128||l<.022||z<.03||(n.position.set(m,y,x),n.rotation.y=-g,n.scale.set(w,z,1),n.updateMatrix(),c.setXYZW(s.count,p,A,l,P),s.setMatrixAt(s.count++,n.matrix))}function o(m,y,x,g,w){const z=m.paladin,A=z.ground;if(!A||m.p.hp<=0||m.outcome)return;const{at:l,left:P,radius:M,duration:S}=A,b=S0(P*4),k=S-P,j=y?0:S0(1-k*2.65),U=y?0:S0(1-x*4);if(a.origin(l,0,m.nav),a.arc(M,.132,0,gt,.059,Aa,q0,.83*b),a.floor("sanctuary",M,.121,0,b*(.105+.21*j)*g,16760178),!y){if(j>0){const F=M*(1-j**2);a.arc(F,.157,0,gt,.15,K0,N,j*.88),Ct(t,l.x,l.y+.7,l.z,M,16755238,.34*j)}for(let F=0;F<24;F++){const _=F*gt/24,V=F*8.735,X=M*(F%2?.725+.104*m0(F):.916),C=l.x+Math.sin(_)*X,W=l.z-Math.cos(_)*X,Z=m.nav.floor(C,W);if(Z<0||Math.abs(Z-l.y)>2.15)continue;const B=w?Math.atan2(C-w.x,w.z-W):_,I=(.37+m0(F)*.32+.32*j+.1*U)*(.65+.35*g),Y=b*(.33+.32*g+.18*j);if(i(C,Z+.075,W,B,.58+I*.26,I,V,Y),F%2)continue;const q=(p*.91+V)%1;a.mote("gem",be(X+.09*Math.sin(q*6+V),_,.19+.66*q),.082*(1-q*q),V+3*q,Y*Math.sin(Math.PI*q),q0)}}}function h(m,y,x,g,w){const z=g?.6:1-S0((x-.09)*1.13),A=S0((1-x)*2.14),l=g?.49:Math.sin(Math.PI*Math.sqrt(.064+.936*x));for(const[P,M]of y.entries()){const S=M.targetId===void 0?void 0:m.mobs.find(V=>V.id===M.targetId),b=S&&S.hp>0?Tt(S):M,k=M.targetId??P,j=w?Math.atan2(b.x-w.x,w.z-b.z):k*2.4,U=S?.role==="boss"?1.6:S?.elite?1.27:1,F=.54*U,_=(P===0?1:.9)*A;a.origin(M,0,m.nav),a.floor("fault",(.73+.22*l)*U,.156,k,z*.74,16737815),a.arc(F*(1+.27*l),.148,0,gt,.127,Aa,q0,_*.94);for(let V=0;V<3;V++){const X=j+Math.PI+(V-1)*1.24,C=b.x+F*Math.sin(X),W=b.z-F*Math.cos(X),Z=m.nav.floor(C,W),B=Z>=0&&Math.abs(Z-b.y)<.55?Z:b.y,I=(.26+l*(1.05+.91*m0(k+V)))*(.87+.13*U)*(V===1?.74:1);if(i(C,B+.036,W,j,1.06*U,I,k*3.57+V*2,_*(g?.64:.97),1),!g){v.set(C,B,W),a.origin(v,j),a.mote("glow",[0,.25,0],.73,0,.78*z,K0);for(let Y=0;Y<2;Y++){const q=k+V*7+Y*27,K=(m0(q)-.5)*(.55+x),rt=.32+(.39+.93*m0(q+1))*l+x*.5,ft=[K,rt,.16*m0(q)];a.stroke([K*.5,rt-.28*l,.06],ft,[K*.26,.037,0],[.048,0,0],K0,N,z,3),a.mote("gem",ft,.097+.061*m0(q+2),K+x*3,z,N)}}}P<2&&!g&&z>.16&&Ct(t,b.x,b.y+.43,b.z,1.86*U,16741912,z*.68)}}function d(m,y){s.count=0,p=y?0:m}function f(){if(s.visible=s.count>0,!!s.count)for(const m of[c,s.instanceMatrix])m.clearUpdateRanges(),m.addUpdateRange(0,m.itemSize*s.count),m.needsUpdate=!0}return{begin:d,field:o,burn:h,finish:f}}const _t=16760910,k0=10634001,C0=1908820,$a=2267647,D0=t=>Math.min(1,Math.max(0,t));function Ba(t,a,e,u,c,r){t.facet(a,u,e,16777215,r0,2378197,r),t.facet(a,c,e,$a,C0,3226520,r)}function Pe(t,a,e,u,c,r,s){const n=D0((1-u)*2);if(!n)return;const v=e.x-a.x,p=e.z-a.z,i=Math.hypot(v,p),o=Math.atan2(v,-p),h=c?2.21:1.36;t.origin(a,o);const d=r?1:D0(u*1.82),f=e.y-a.y+.98-h,m=x=>[0,h+x*f+.68*x*(1-x),i*x],y=m(d);if(i*d>.04){const x=Math.atan2(f+.68*(1-2*d),i),g=Math.sin(x),w=Math.cos(x);let z=1,A=0;if(s){const j=s.x-a.x,U=s.z-a.z,F=j*Math.cos(o)+U*Math.sin(o),_=j*Math.sin(o)-U*Math.cos(o)-y[2],V=(s.y-a.y-y[1])*w-_*g,X=Math.hypot(V,F);X>.001&&(z=V/X,A=-F/X)}const l=j=>[z*j,A*w*j,-A*g*j],P=Math.min(1.22,.52*i*d,.95+.013*i)*(.59+.41*n),M=(j,U)=>[U*P*z,y[1]+P*(U*A*w-j*g),y[2]-P*(j*w+U*A*g)],S=Math.min(d,4.3/i),b=j=>m(d-S*(1-j));t.band(12,b,j=>l((.077+.083*j)*P),C0,vt,.89*n),t.stream(12,b,j=>l((.14+.29*j)*P),vt,N,n);for(const j of[-1,1]){if(!r){const U=F=>{const[_,V,X]=b(F),[C,W,Z]=l(j*P*(.12+.45*F)*Math.sin(Math.PI*F)*(.84+.16*Math.sin(8*F+j)));return[_+C,V+W,X+Z]};t.stream(12,U,()=>l(.07*P),j<0?$a:vt,N,.85*n),t.mote("flash",U(j<0?.48:.27),.15*P,.28,.86*n,N)}for(let U=0;U<(r?1:3);U++){const F=1.01+.18*U,_=j*(.46-.114*U),V=M(F,j*.05),X=M(F+.48,_),C=M(F+.24,j*.09);t.facet(V,X,C,_t,N,U?k0:C0,n),t.facet(V,M(F+.13,_*.59),X,vt,N,16773012,n)}}const k=M(1.38,0);t.facet(y,M(1.08,-.218),k,N,_t,k0,n),t.facet(y,M(1.08,.218),k,N,k0,vt,n),t.facet(y,M(.95,-.114),M(1.13,0),16777215,N,_t,n),t.facet(y,M(.99,.099),M(.75,0),N,16756515,_t,n),Ba(t,M(.74,0),M(1.31,0),M(1.08,-.139),M(1.08,.139),n),r||(t.mote("glow",y,.72*P,0,.56*n,_t),t.star(M(.79,0),.22*P,r0,.93*n))}d>=1&&(t.mote("flash",y,(r?.51:1.12)*n,.29,.86*n,N),t.origin(e),t.arc(.49+.65*(1-n),.17,0,gt,.083,vt,N,n))}function Se(t,a,e,u,c,r){const s=t.paladin;if(e.hp<=0||t.outcome||!s.chain)return;if(s.charge){const{at:f,time:m}=s.charge,y=s.preview.power;if(a.origin(f,0,t.nav),a.floor("sanctuary",s.preview.radius,.15,0,.17+.12*y,_t),a.arc(s.preview.radius,.165,0,gt,.09,vt,N,.8),a.origin(e,e.yaw),a.arc(1.06,.18,-Math.PI,gt*m/s.r.hallow.max,.081,vt,N,.94),!c)for(let x=0;x<6;x++){const g=(m+x/6)%1,w=x*2.4+m;a.mote("gem",[Math.sin(w),.12+g*1.88,Math.cos(w)],.12,w,Math.sin(g*Math.PI),_t)}}if(s.protected){a.origin(e,e.yaw),a.arc(1.16,.17,0,gt,.085,_t,N,.93);const f=c?0:u*.91;for(let m=0;m<6;m++){const y=m*gt/6+f;a.stroke([0,.08,0],[0,2.61,0],[1.22*Math.sin(y),0,1.22*Math.cos(y)],[.12*Math.cos(y),0,-.12*Math.sin(y)],_t,N,.32,15)}}const n=[],v=s.chain(n),p=v[0],i=s.marked;if(p){const f=Tt(p),m=s.stacks(p),y=.45+.55*D0(s.remaining(p));a.origin(f),a.arc(.81,.16,0,gt,.065,vt,N,.85*y);const x=Ka(t,p),g=x||(p.role==="boss"?4.61:p.elite?3.49:2.57),z=x||p.cast||p.role&&p.role!=="boss"?-.71-.185*(m-1):0,A={x:f.x,y:f.y+g,z:f.z};r?a.face(A,r):a.origin(A);for(let l=0;l<m;l++){const P=z+.37*(l-(m-1)*.5),M=-.21*Math.abs(P-z),S=m===1?.22:.176,b=S*1.63;a.stamp("gem",[P,M,0],[1.69*S,0,0],[0,1.11*b,0],y),Ba(a,[P,M+.66*b,0],[P,M-.66*b,0],[P-.62*S,M,0],[P+.62*S,M,0],y)}m===s.r.seal.max&&!c&&a.star([z,.21,0],.17,_t,y)}const o=new Set(v),h=(c?.66:.92)*Math.min(1,Math.sqrt(20/Math.max(1,v.length))),d=v.length>128?1:v.length>48?3:6;for(const[f,m]of v.entries()){if(f===0)continue;const y=Tt(v[n[f]]),x=Tt(m),g=x.x-y.x,w=x.z-y.z,z=Math.hypot(g,w);if(z<1)continue;a.origin(y,Math.atan2(g,-w));const A=[0,.83,0],l=[0,x.y-y.y+.83,z],P=[0,Math.min(.82,.21*z),0];v.length<=18&&a.stroke(A,l,P,[.14,.11,0],C0,k0,.72*h,6),d===1?(a.beam(A,l,[.091,0,0],_t,N,h),a.beam(A,l,[0,.078,0],_t,N,h)):(a.stroke(A,l,P,[.091,0,0],_t,N,h,d),a.stroke(A,l,P,[0,.078,0],_t,N,h,d))}for(const f of i){if(f===p)continue;const m=Tt(f);a.origin(m);const y=o.has(f),x=f.elite?.69:.46,g=.45+.55*D0(s.remaining(f)),w=y?_t:r0,z=gt/3,A=s.stacks(f);for(let l=0;l<A;l++){if(i.length<=32){a.arc(x,.13,l*z,z-.28,.038,w,N,.68*g);continue}const P=(l+.5)*z,M=Math.sin(P),S=Math.cos(P);a.facet([M*x-.14*S,.13,S*x+.14*M],[M*(x+.19),.14,S*(x+.19)],[M*x+.14*S,.13,S*x-.14*M],w,N,y?k0:C0,.85*g)}}}const ia=[11,8,5],pa=[0,.11,.22,.34,.46,.55,.61,.645,.676,.72,.78,.83,.851,.883,.926,.966,1],da=[[-1,0],[-.7,.47],[-.12,.9],[0,1.4],[.12,.86],[.72,.47],[1,0],[.66,-.34],[.09,-.83],[0,-1.17],[-.1,-.83],[-.69,-.32]],ca=t=>Math.max(0,Math.min(1,t)),Lt=da.length,L0=Lt*pa.length,Ae=ia.reduce((t,a)=>t+a)*2,Ia=Ae*L0,Ie=t=>1-(1-ca(t))**3;function ka(t,a){const e=t===0?.048:t===1?.059:.078,u=t===0?.231:t===1?.214:.187;return pa.map((c,r)=>{const s=Math.pow(.012+Math.sin(Math.PI*c),.65)*(1.18-.4*c),n=da.map(([v,p])=>{const i=v*s*u*(v<0?1.19:.91)*(v<-.69&&r===a?.51:1);return{side:i,thick:s*e*p,rake:Math.abs(i)*(.38+.13*t)}});return{t:c,band:n}})}function ke(){const t=ia.map((s,n)=>[ka(n,7),ka(n,12)]),a=new n0,e=new Bt(new Float32Array(Ia*3),3).setUsage(Ut),u=new Bt(new Float32Array(Ia*4),4),c=[],r=[];for(const s of[-1,1])for(const[n,v]of ia.entries())for(let p=0;p<v;p++){const i=r.length*L0,o=p/(v-1),h=p*.31+n*.47;r.push({sign:s,row:n,ratio:o,phase:h,start:i,cuts:t[n][p%3?1:0]});for(const[d,f]of pa.entries())for(const[m,[y]]of da.entries()){const x=i+d*Lt+m;if(u.setXYZW(x,f,y,n,o),!d)continue;const g=i+d*Lt+(m+1)%Lt;s>0?c.push(x-Lt,x,g,g,g-Lt,x-Lt):c.push(x-Lt,g,x,g,x-Lt,g-Lt)}for(let d=1;d<Lt-1;d++){const f=i+L0-Lt;s>0?c.push(i,i+d,i+d+1,f,f+d+1,f+d):c.push(i,i+d+1,i+d,f,f+d,f+d+1)}}return a.setIndex(c),a.setAttribute("position",e),a.setAttribute("dye",u),{geometry:a,pos:e,vanes:r}}function je(){return new Zt({transparent:!0,depthWrite:!0,toneMapped:!1,uniforms:{strength:{value:1},sunrise:{value:0},energy:{value:0},caster:{value:new po}},vertexShader:`
      attribute vec4 dye;
      varying vec4 feather;
      varying vec3 viewPoint;
      void main(){
        feather=dye;
        vec4 p=modelViewMatrix*vec4(position,1.);
        viewPoint=p.xyz;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      ${Vo}
      uniform float strength,sunrise,energy;
      varying vec4 feather;
      varying vec3 viewPoint;
      void main(){
        float t=feather.x,v=abs(feather.y),row=feather.z,u=feather.w;
        vec3 n=normalize(cross(dFdx(viewPoint),dFdy(viewPoint)));
        float facing=abs(dot(n,normalize(viewPoint)));
        float rim=pow(1.-min(1.,facing),2.);
        float light=clamp(.62+.42*dot(n,vec3(-.34,.76,.56)),.23,1.);
        float shaft=1.-smoothstep(.026,.081+min(.19,fwidth(v)),v);
        float fx=smoothstep(.25,.98,t-.046*row+.085*u);
        vec3 honey=vec3(.92,.265,.018);
        vec3 white=vec3(1.33,1.09,.68);
        vec3 tint=mix(vec3(.31,.041,.012),honey,smoothstep(.03,.47,t));
        tint=mix(tint,white,fx);
        float barbs=t*39.-v*2.42+u*1.4;
        float fine=1.-smoothstep(.17,.56,fwidth(barbs));
        float fluting=1.-(.11-.11*cos(6.283*barbs))*fine;
        float border=smoothstep(.81,.97,v);
        float groove=1.-smoothstep(.01,.063+fwidth(v),abs(v-.74));
        float shade=(.51+.58*light)*(1.-.14*groove);
        vec3 c=tint*shade*fluting;
        c*=1.-.34*smoothstep(.37,.96,v);
        c=mix(c,mix(honey,white,.48),.57*border);
        c+=vec3(.52,.31,.076)*shaft*(.89+.34*t)+rim*vec3(.32,.19,.047);
        // Blue enamel and gilt mirror the crest on the cloak.
        float eye=abs(t-.67)*3.3+v*.82;
        if(row>1.5){
          c=mix(c,vec3(1.23,.61,.071),1.-smoothstep(.56,.67,eye));
          c=mix(c,mix(vec3(.011,.024,.081),vec3(.042,.13,.39),light),
            1.-smoothstep(.33,.45,eye));
          c=mix(c,vec3(.9,.79,.44),1.-smoothstep(.05,.18,eye));
        }
        c+=vec3(.69,.51,.27)*exp(-17.*abs(sunrise-t))*(1.+energy*.22);
        c+=energy*.084*tint*smoothstep(.43,.95,t);
        float vis=visibility(viewPoint);
        if(vis<.025)discard;
        gl_FragColor=vec4(c,strength*(.94-.19*border)*vis);
        #include <colorspace_fragment>
      }`})}function Ce(t){const{geometry:a,pos:e,vanes:u}=ke(),c=je(),r=new Ot(a,c);r.name="Dawn · flight feathers",r.frustumCulled=r.visible=!1,r.renderOrder=12,t.add(r);const s=new mt,n=s.clone(),v=s.clone(),p=s.clone(),i=s.clone(),o=s.clone(),h=s.clone(),d=s.clone();let f,m=0,y=0,x=0,g=0,w=-1;function z(){r.visible=!1,f=void 0}function A(l,P,M,S,b,k,j){const U=l.paladin;if(!P.hp||l.outcome||!U.protected)return z();const F=f===l?S-m:0,_=f!==l||F<0||F>.24,V=U.riding?1:0,X=j??P.yaw;let C=0;for(const it of l.mobs){if(!it.active||it.hp<=0)continue;const tt=Tt(it);if(!(Math.abs(tt.y-P.y)>2.1)&&(C+=1-Wt.smoothstep((tt.x-P.x)**2+(tt.z-P.z)**2,9,29),C>=5))break}const W=Fo(l),Z=Math.max(W?.81:0,Wt.smoothstep(C,1,5));g=b||_?Z:Wt.damp(g,Z,Z>g?11:4,F),_||b?(x=X,y=V):(x+=Wt.clamp(Math.atan2(Math.sin(X-x),Math.cos(X-x)),-16*F,16*F),y=Wt.damp(y,V,12,F));const B=b?0:g*(1-.64*y);m=S,f=l;const I=ca(P.invulnerable/.35),Y=U.r.bubble.cd-l.p.cd[wo],q=(b?1:Ie((Y+.018)*2.98))*(.17+.83*I),K=P.invulnerable/U.r.bubble.time,rt=b?0:S*4.27,ft=(b?.74:I)*(.65+.35*ua(l)),ht=.31+.69*q;k?k.getWorldPosition(r.position):r.position.copy(P).add(s.set(-.24*Math.sin(X),1.13+(U.height??0),.24*Math.cos(X))),r.rotation.y=-x,r.visible=!0;const{uniforms:lt}=c;if(c.depthWrite=!W,lt.strength.value=ft*(1-.55*g),lt.sunrise.value=b?2:ca(Y*1.71)*1.56-.1,lt.caster.value.set(P.x,r.position.y-.51,P.z,.81),lt.energy.value=K,b&&w===y)return;w=b?y:-1;const T=.83+.17*q;M.origin(r.position,x);for(const{sign:it,row:tt,ratio:ut,phase:It,start:Vt,cuts:p0}of u){const Qt=tt===0?1:tt===1?.64:.35,Jt=b?0:Math.sin(rt-.46*It),Et=ht*(1-y*.29)*(1-.16*B),R=.105*tt,Q=.93-ut,at=3.82-2.18*ut**1.28;s.set(it*(.15+.16*(1-ut)),.12-.08*ut,.057+R),v.set(it*(.51+.29*Et),.39+Q*.42,.18+.15*ut+R),p.set(it*(1.06+1.45*Et-.83*ut),.41+Q*1.24+.17*Jt,.38+.52*ut+R),n.set(it*at*Et,.25+(2.22-3.19*ut+.29*Jt*(1-ut))*q+.54*ut+.48*(1-q),.66+.73*ut+.29*Math.sin(Math.PI*ut)+(.51+.47*q)*y*(2.14-1.25*ut)+.72*(1-q)+Jt*.241),v.y+=.16*q+.18*B,p.z+=y*.88+.31*(1-q)-.47*B,p.y+=.56*B,n.y+=B*(1.21-.36*ut),n.z-=B*.67,tt&&(v.lerp(s,.16*tt),p.lerp(s,.27*tt),n.lerp(s,1-Qt),n.z+=.19*tt,p.z+=.23*tt,n.y+=.13*tt*Q,n.x+=it*.13*tt);let E=Vt;for(const{t:$,band:G}of p0){const H=1-$;i.copy(s).multiplyScalar(H*H*H).addScaledVector(v,3*$*H*H).addScaledVector(p,3*H*$*$).addScaledVector(n,$*$*$),o.copy(s).multiplyScalar(-H*H).addScaledVector(v,H*H-2*$*H).addScaledVector(p,2*$*H-$*$).addScaledVector(n,$*$).normalize(),h.set(it*(ut-.43),.89,-.26-.49*ut+.09*$),h.addScaledVector(o,-h.dot(o)).normalize(),d.crossVectors(o,h).multiplyScalar(it);for(const L of G){const J=L.side*T,nt=L.thick,D=L.rake*T;e.setXYZ(E++,i.x+h.x*J+d.x*nt+o.x*D,i.y+h.y*J+d.y*nt+o.y*D,i.z+h.z*J+d.z*nt+o.z*D)}}if(!b&&!tt&&Vt/L0%2===0){const $=[n.x,n.y,-n.z];M.mote("glow",$,.34+K*.13,0,ft*.31,vt),M.mote("flash",$,.096+.047*Jt,It,ft*.62,N)}}if(e.needsUpdate=!0,!b)for(let it=0;it<8;it++){const tt=(S*.73+it*.31)%1,ut=(it%2?1:-1)*(.87+it*.39%1*2.6*ht*(1-.16*B));M.mote("feather",[ut+.21*Math.cos(tt*6.28),1.86-tt*2.39,-.51-tt-y],.17+tt*.061,tt*4.8+it,Math.sin(tt*Math.PI)*ft*.63)}}return{draw:A,hide:z}}const{PI:Fe,sin:Ve,cos:_e}=Math;function Ue(t){const a=new mt,e=new mt,u=[];let c=0;function r(){u.length=0}function s(p,i,o){r(),e.copy(o.position),c=i;const h=p.paladin?.cues.find(d=>d.name==="toss");for(const d of h?.path??[]){if(d.targetId===void 0||!p.effects.some(x=>x.targetId===d.targetId&&(x.name==="interrupt"||x.name==="hit"&&(x.amount??0)>0)))continue;const f=p.mobs.find(x=>x.id===d.targetId),m=f?Tt(f):d,y=(f?.downed?.58:1.09)*(f?.role==="boss"?2.15:f?.elite?1.6:1);u.push(new mt(m.x,m.y+y,m.z))}}function n(p){if(!u.length)return;const i=(p-c)/.146;if(i>=1||i<0){r();return}const o=(1-i)**2;let h=e;for(const[d,f]of u.entries()){const m=f.x-h.x,y=h.z-f.z,x=Math.hypot(m,y),g=[0,f.y-h.y,x],w=d===0;if(t.origin(h,Math.atan2(m,y)),x>.38){const z=w?.074:.047,A=Math.min(.58,x*.064);if(t.stroke([0,0,0],g,[A*.19,A,0],[z,.74*z,0],vt,N,.91*o),w)for(const l of[-1,1])t.stroke([0,0,0],g,[l*A,A*(1+l*.57),0],[.019,.026,0],r0,N,.78*o)}t.star([0,g[1]+.11,x-.27],w?.43:.27,N,.96*o),h=f}}function v(p,i){t.origin(p.position);const o=(h,d,f)=>(a.set(d*_e(h),d*Ve(h),f).applyQuaternion(p.quaternion),[a.x,a.y,-a.z]);for(const h of[0,Fe]){const d=m=>h+.31+m*2.83,f=m=>o(d(m),.734,.14);t.stream(18,f,m=>o(d(m),.116,.052),vt,N,.95),!i&&(t.band(17,m=>o(d(m),.724,.14),m=>o(d(m),.027,.016),vt,N,.99),t.stream(13,m=>o(d(m),.822,.18),m=>o(d(m),.04,.047),r0,N,.62),t.star(f(.87),.267,N,1))}}return{reset:r,release:s,light:n,halo:v}}const s0=t=>Math.max(0,Math.min(1,t)),A0=(t,a,e)=>[t*Math.sin(a),e,t*Math.cos(a)],g0=475721,$0=16752942,M0=13369222;function ja(t,a,e,u,c){const r=t.x+(a.x-t.x)*u,s=t.z+(a.z-t.z)*u,n=c?.floor(r,s)??-1;return{x:r,z:s,y:(n>=0?n:t.y+(a.y-t.y)*u)+4*e*u*(1-u)}}function Xe(t,a,e,u,c){const r=a.bear,s=r.flight,n=s?.to??r.target,v=s??r.next,p=s?.power??r.charge,i=p>=.8,o=s?.from??e,h=n.x-o.x,d=n.z-o.z,f=Math.hypot(h,d),m=Math.atan2(h,-d);if(!s){const l=i?$0:bt;if(f>.49){t.origin(o,m);const M=bo(a.nav,o,n,v.height),S=j=>[0,.47+ja(o,n,M,j,a.nav).y-o.y,j*f],b=Array.from({length:41},(j,U)=>S(U/40)),k=j=>b[Math.round(j*40)];t.band(40,k,()=>[.073,.084,0],g0,i?10963219:l,.89),t.stream(40,k,()=>[.138,0,0],l,N,.96),t.stream(40,k,()=>[0,.116,0],l,N,.87);for(let j=1;j<9;j++){const U=j/9,[F,_,V]=S(U),X=(M*4*(1-2*U)+n.y-o.y)/f,C=Math.min(.42,f*.064)/Math.hypot(X,1);for(const W of[-1,1]){const Z=[F+W*.237,_-C*X,V-C];t.facet(Z,[F,_-C*.52*X,V-C*.52],[F,_,V],l,g0,N,.95),t.stroke(Z,[F,_,V],[0,.029,0],[W*.068,.057,0],l,N,.87,4)}}if(!c){const j=u*1.12%1,U=S(j);t.mote("glow",U,.54,j,.87,l),t.star(U,.21,l,1)}}let P=0;for(const M of r.under(n,v.radius)){if(P++>=12)break;const S=Math.hypot(M.x-n.x,M.z-n.z)<=v.radius*r.r.core;t.origin(M,m);for(const b of[-1,1])t.arc(M.elite?.96:.68,.17,b*1.57-.84,1.68,.066,S?$0:bt,S?N:St,.93)}return}if(c||!s.from||f<.32)return;const y=s0(s.time/s.air),x=Math.min(.28/s.air,y),g=s0(y*9)*s0((1-y)*7);if(!g)return;const w=l=>y-x*(1-l),z=l=>ja(o,n,s.height,w(l),a.nav).y-o.y,A=Array.from({length:19},(l,P)=>z(P/18));t.origin(o,m);for(const l of[-1,1])for(let P=0;P<(i?2:1);P++){const M=(b,k=A[Math.round(b*18)])=>[l*(.72+(1-b)*(.67+P*.41)),k+1.02+.21*P+.19*Math.sin(b*6+y*8),f*w(b)],S=P?vt:bt;if(t.band(18,M,b=>[l*.097*b,.068*b,.088],P?9255955:g0,S,g*.63),t.stream(18,M,b=>[.197*b,0,.14],S,P?N:St,g),t.stream(18,M,b=>[0,.166*b,.115],S,N,g*.89),P&&t.star(M(l>0?7/18:11/18),.25,$0,g*.91),!P)for(let b=1;b<=6;b++){const k=b/7,[j,U,F]=M(k,z(k));t.mote("leaf",[j+.2*l*Math.cos(b*2),U+.27*Math.sin(b),F],.164,b+y*9,g*k)}}}function We(t,a,e,u,c){const{from:r,to:s,time:n,air:v}=a.bear.dash,p=Math.atan2(s.x-r.x,r.z-s.z),i=s0(n/v),o=Math.hypot(e.x-r.x,e.z-r.z);if(o<.21)return;t.origin(e,p);const h=s0(i*6)*s0((1-i)*7);for(const d of[-1,1]){const f=m=>{const y=m*Math.min(6.41,o),x=1.42-.92*m+.31*Math.sin(6.9*m);return[d*(.74+.44*m+.69*Math.sin(3.76*m)),x+(r.y-e.y)*y/o,.72*(1-m)-y]};if(t.band(21,f,m=>[d*.124*(1-m),.13*(1-m),.051],g0,bt,.76*h),t.stream(21,f,m=>[.26-.18*m,0,0],bt,St,h),!c){t.stream(21,f,y=>[0,.27-.19*y,0],bt,St,h),t.stream(21,y=>{const[x,g,w]=f(y);return[x+d*Math.sin(y*6.8)*.44,g+.4-.36*y,w]},()=>[-d*.088,.148,.048],vt,N,h*.94);const m=y=>{const[x,g,w]=f(.22+.69*y);return[x+d*.19*Math.sin(y*5.2),g-.33*Math.sin(y*3.48),w]};t.stream(12,m,()=>[d*.093,.092,.052],bt,M0,h*.93),t.star(m(d<0?.26:.71),.23,St,h)}if(t.blade("rake",1.45,1.2,-1.36*d,1.32*d,.41,h,.33,.8),!c)for(let m=0;m<8;m++){const y=(u*4+m*.125)%1,[x,g,w]=f(y);t.mote("leaf",[x+d*(.27+.41*y)*Math.sin(m),g+.36*Math.cos(m*.76),w],.19+.13*y,d*(u*11+m),h*(1-y*y))}}t.mote("glow",[0,1.27,1.23],1.08,0,h*.52,1310708)}function Ze(t,a,e,u,c,r){const s=e.bear,n=s.regenHoT,v=s0(n.left*3)*s0((s.r.regen.time-n.left)*6+.21),p=r?.56:s0(1-2*n.next),i=r?.25:(1-p)**2,o=s.height||0;a.origin(u);const h=r?0:c*.84;a.arc(1.84,.164,0,gt,.064,bt,M0,v),r||Ct(t,u.x,u.y+o+1.34,u.z,4.24,5373842,v*(.49+.735*i));for(let f=0;f<5;f++){const m=h+f*gt/5,y=g=>A0(1.59+.38*Math.sin(g*3.3)-.63*g*g,m+g*1.49,.21+o+g*(1.99+.61*i));a.band(17,y,g=>A0(.076+.041*g,m+g*1.49+1.57,.084),g0,M0,v*.68),a.stream(17,y,()=>[.065,.05,0],bt,M0,v);const x=y(.8+.19*p);if(a.stamp("leaf",x,A0(.23,m+.91,0),A0(.3,m+1.83,.34),v),a.mote("glow",x,.47+.32*i,0,v*.53,M0),!r)for(let g=0;g<3;g++){const w=(c*.91+g/3+f*.15)%1,z=y(w);a.mote(g?"flash":"leaf",z,g?.146:.23,g+c*3,v*Math.sin(w*Math.PI),g?St:N)}}const d=[0,o+2.82+.27*p,0];a.mote("glow",d,.9+.36*i,0,v*.66,bt),a.mote("cross",d,.5+.19*i,0,v,M0)}function Ye(t,a,e,u,c){const r=a.bear,s=r.holding,n=r.thrown;if(!s&&!n)return;const v=(s??n).m,p=s?s.angle:Math.atan2(n.x,-n.z),i=(v.held||0)+.31;if(s){t.origin(e,p);const h=Math.hypot(v.x-e.x,v.z-e.z);for(const d of[-1,1])t.stroke([d*.61,1.26,.48],[d*.28,i,h],[d*.36,.29,0],[d*.123,.094,0],bt,St,.96,10),t.arc(h+.18,1.72,-2.93,3.01,.093,bt,N,.95,d*.36,.78);if(!c){t.blade("rake",h,1.86,-3.22,3.18,.65,.9,.52,.41);for(let d=0;d<12;d++)t.mote("leaf",A0(h+.26*Math.cos(d),-d*.23,1.8+.52*Math.sin(d)),.203,d+u*6,1-d/13)}}t.origin(v,p);for(let h=0;h<2;h++){const d=(c?0:u*6.45)+h*Math.PI,f=m=>{const y=d+m*5.91,x=n?Math.min(4.82,n.far-n.left):.98,g=n?.73+.29*m:.86;return[g*Math.cos(y),i+g*.75*Math.sin(y)+.56*m,.23-x*m]};t.band(16,f,m=>[.092,.08,.114-m*.091],g0,h?bt:$0,.84),t.stream(16,f,()=>[.078,.072,0],h?bt:vt,N,.88),c||t.mote("flash",f(.15),.31,d,.95,St)}if(!n||c)return;const o=Math.min(5.3,n.far-n.left);for(const h of[-1,1]){t.stroke([h*.48,i,.02],[h*1.14,i+.21,-o],[h*.34,.32,0],[.24,.23,0],bt,N,.93),t.mote("glow",[h*.53,i,0],.71,h*u,.64,bt);for(let d=0;d<6;d++){const f=(u*3.72+d/6)%1;t.mote("leaf",[h*(.7+f*.64),i+.34*Math.cos(d),-o*f],.21,h*(f*9+d),1-f)}}}const Z0=[[-.61,.025,.076],[-.46,.17,.129],[-.23,.284,.174],[.05,.302,.166],[.159,.211,.151],[.176,.264,.148],[.35,.172,.12],[.66,.006,.041]];function Re(){const t=[],a=new ha;function e(p,i){const o=new Float32Array(3*p.attributes.position.count);a.setHex(i);for(let h=0;h<o.length;h+=3)a.toArray(o,h);p.deleteAttribute("uv"),p.setAttribute("color",new Bt(o,3)),t.push(p)}const u=[],c=[],r=[];for(const[p,[i,o,h]]of Z0.entries())for(const[d,[f,m,y]]of[[0,h,10158027],[.22*o,h*.8,553584],[.89*o,.031,1200213],[o,.014,10782521],[o*.923,-.043,3810601],[0,-.086,1520436],[-o*.923,-.043,3744036],[-o,.014,15646563],[-.89*o,.031,1332821],[-.22*o,h*.8,1609080]].entries()){u.push(f,i,m+.13*i),c.push(...a.setHex(y).multiplyScalar(.7+.25*Math.sin(p*.67)+.21*i).toArray());const x=10*p+d,g=10*p+(d+1)%10;p&&r.push(x-10,g-10,x,g-10,g,x),d>0&&d<9&&(p===0&&r.push(0,d+1,d),p===Z0.length-1&&r.push(x-d,x,x+1))}const s=new n0;s.setAttribute("position",new c0(u,3)),s.setAttribute("color",new c0(c,3)),s.setIndex(r),s.computeVertexNormals(),t.push(s);function n(p,i,...o){const h=new Mo(o.map(d=>new mt(...d)));e(new xo(h,o.length*3,i,5),p)}for(const p of[-1,1]){n(16434812,.017,...Z0.map(([i,o])=>[o*p,i,.024+.13*i]));for(let i=0;i<3;i++){const o=-.37+.212*i;n(8186576,.013,[0,o,(i===0?.112:.178)+.13*o],[.118*p,o+.136,.118+.13*o],[p*(.244-i*.037),o+.226,.05+.13*o])}}n(9961437,.016,...Z0.map(([p,,i])=>[0,p,i+.13*p]));const v=new vo(1).scale(.071,.131,.068).translate(0,.04,.188);return v.setIndex(Array.from({length:v.attributes.position.count},(p,i)=>i)),e(v,16763995),So(t)}function $e(t){let a;function e(){const c=new Nt(Re(),new ma({vertexColors:!0,roughness:.48,metalness:.25,emissive:274475,emissiveIntensity:.55}),9);return c.name="Bear · thorn mantle",c.frustumCulled=!1,c.instanceMatrix.setUsage(Ut),t.add(c),c}const u=new H0;return u.rotation.order="YXZ",(c,r,s,n,v,p)=>{const i=r.bear;if(a&&(a.visible=!1),!(i.bracing>0)||s.hp<=0)return;const o=Math.max(0,Math.min(1,i.bracing/.36,(i.r.brace.time-i.bracing)*7+.15)),h=a??=e();h.visible=!0,h.count=0,c.origin(s,n);for(let d=0;d<9;d++){const f=(d+.5)*gt/9+(p?0:.042*Math.sin(v*2.4)),m=i.height+.79+.16*Math.cos(f*2)+(p?0:.042*Math.sin(v*4+d)),y=1.19+.19*Math.cos(f*2)+.31*o,x=[y*Math.sin(f),m,y*Math.cos(f)],g=.95+.17*Math.cos(f*2),w=n+f;u.position.set(s.x+y*Math.sin(w),s.y+m,s.z-y*Math.cos(w)),u.rotation.set(-.23,Math.PI-w,d%2?.14:-.14),u.scale.set(o*g,o,o*.77),u.updateMatrix(),h.setMatrixAt(h.count++,u.matrix),p||c.mote("flash",[x[0],x[1]+.74,x[2]],.16,d,o*(.62+.33*Math.cos(v*7+d)),St),c.mote("glow",x,.56,d,o*.4,2224035)}h.instanceMatrix.needsUpdate=!0}}const i0=[0,0,0],jt=t=>Math.min(1,Math.max(0,t)),Ft=t=>1-(1-jt(t))**3,dt=(t,a,e)=>[t*Math.sin(a),e,t*Math.cos(a)];function Da(){let t;const a=[];return(e,u,c,r,s=!1)=>{if((t!==e||e.p.hp<=0)&&(a.length=0),t=e,e.p.hp>0)for(const n of c){if(!r[n.name]||(n.name==="whack"||n.name==="pop"||n.name==="trample")&&a.length>=10)continue;a.length>=16&&a.shift();const v=n.name==="trample"?e.paladin?.riding:null,p=n.name==="claw"||n.name==="swing",i=v?Math.atan2(v.x,-v.z):p?zo(n.at,e.p.yaw,n.path?.[0]):e.p.yaw;a.push({...n,start:u,yaw:i,age:0,prepared:s,mounted:!!e.paladin?.riding})}for(let n=a.length-1;n>=0;n--){const v=a[n];v.age=(u-v.start)/r[v.name],v.age>=1&&a.splice(n,1)}return a}}const zt=t=>Math.abs(Math.sin(t*17.61+7.1)*457.93)%1;function Be(t){const a=eo(),e=a.attributes.position,u=new Float32Array(e.count*3),c=new ha;for(let p=0;p<e.count;p++){const i=e.getX(p),o=e.getY(p),h=e.getZ(p),d=.97+.14*Math.sin(6.13*i+h*3.17)*Math.cos(4.76*o);e.setXYZ(p,i*(.92+.28*h)*d,o*.51+.17*i,h*(1+.21*o)*d),c.setHex(o>.46?14200171:o<-.31?3218470:8868662).toArray(u,p*3)}a.setAttribute("color",new Bt(u,3)),a.computeVertexNormals();const r=new Nt(a,new ma({vertexColors:!0,roughness:.83}),128);r.name="Fault fragments",r.frustumCulled=r.visible=!1,r.instanceMatrix.setUsage(Ut),t.add(r);const s=new go,n=new V0,v=new mt;return{begin(){r.count=0},add(p,[i,o,h],d,f,m){r.count>=r.instanceMatrix.count||(n.makeRotationFromEuler(s.set(m,m*.47,m*.86)),n.scale(v.set(f*.72,f,f*1.14)).setPosition(p.x+i,d+o,p.z-h),r.setMatrixAt(r.count++,n))},finish(){r.visible=r.count>0,r.visible&&(r.instanceMatrix.needsUpdate=!0)}}}function N0(t,a,e,u,c,r){for(let s=0;s<c;s++){const n=jt((a-.14*zt(s))*(1.1+.34*zt(s+1)));if(n<=0||n>=1)continue;const v=typeof u=="object",p=v?e*(.68+.38*zt(s+6))*(.47+.53*(1-(1-n)**2)):e*(.47+.51*zt(s+6))*(1-(1-n)**2),i=r*4*n*(1-n)*(.36+.64*zt(s+8)),o=(v?Math.min(.28,.053*e):.18)*(.46+zt(s+3))*Math.sin(Math.PI*Math.sqrt(n)),h=dt(p,s*2.4,.16+i);if(typeof u=="object"){const{at:d,nav:f}=u,m=f?.floor(d.x+h[0],d.z-h[2])??d.y;if(m<0||Math.abs(m-d.y)>2.17)continue;u.chips.add(d,h,m,o,s+n*7);const y=o*(2.9+i);t.stamp("glow",[h[0],.168,h[2]],[y,0,0],[0,0,y*.72],.74/(1+i),2430242),s%2===0&&t.stroke(dt(p*.86,s*2.4,.14+i*.72),h,i0,dt(.044,s*2.4+1.57,0),bt,St,1-n)}else t.mote(u,h,o,s+n*7,1-n*n);s%3||t.mote("flash",h,o*.8,-n,1-n,u==="gem"?N:St)}}function La(t,a,e,u,c=-1,r=!1,s=0){const n=jt(a/(r?.29:.205));if(a<-.006||n===1)return;const v=(1-n)**1.7,p=e?vt:bt,i=(r?1.25:1)*(s===0?1:s<3?.84:.65);if(t.mote("glow",[0,1.1,0],1.04*i,0,v*(u?.45:.92),p),!u){if(t.mote("flash",[0,1.1,0],.86*i,e?.24*c:.54*c,v),!e)for(let o=-1;o<=1;o++){const h=o*.16;t.stroke([h-c*.38,.61,-.24],[h+c*.43,1.51,-.36],[.02,0,-.18],[.067,-.045*c,0],bt,St,v,6)}for(let o=0;o<(s>=3?3:r?11:6);o++){const h=o+s*17,d=2.97*zt(h+9)-1.05,f=.22+Ft(n)*(.42+zt(h)*.84)*i,m=[c*Math.cos(d)*f,1.07+Math.sin(d)*f*.78-n*n*.39,(zt(h+5)-.4)*f*.95],y=.14+.8*Math.sqrt(n);t.stroke([m[0]*y,1+(m[1]-1)*y,m[2]*y],m,[0,n*.06,0],[-.046*Math.sin(d),.042*c*Math.cos(d),.012],p,N,v,3),o%2===0&&t.mote(e?"gem":"leaf",m,(.06+.077*zt(h))*i,o+n*6,v)}}}function Na(t){const a=new mt,e=new mt,u=new mt;return(c,r,s,n,v,p,i,o,h=!1)=>{if(!(!n?.length||v<-.006||v>(h?.29:.205)))for(let d=0;d<n.length;d++){const f=n[d],m=s.x-f.x,y=s.z-f.z,x=Math.hypot(m,y),g=Math.min(.44,x*.32)/Math.max(.001,x),w=Math.atan2(-m,y);if(a.set(f.x+m*g,f.y,f.z+y*g),t.origin(a,w),La(t,v,p,i,o,h,d),d||i||!r)continue;const z=(1-jt(v/(h?.142:.108)))**1.65;if(z<.015)continue;const A=p?vt:bt,l=h?1.21:1;e.copy(a),e.y+=p?1.02:1.14,Ct(c,e.x,e.y,e.z,2.65*l,p?16759123:4915148,z*.86),u.set(r.x-e.x,r.y-e.y,r.z-e.z).normalize(),e.addScaledVector(u,.22),t.face(e,r);const P=(.58+.27*z)*l,M=(p?-.23:.48)*o;t.stamp("glow",i0,[P,0,0],[0,P,0],.86*z,A),t.stamp("flash",i0,[P,P*M,0],[-P*M,P,0],z),t.stroke([-P,-M*P,0],[P,M*P,0],i0,[-.06*M,.06*l,0],A,N,z,6),t.stroke([.4*M,-.4,0],[-.4*M,.4,0],i0,[.064,.064*M,0],A,N,z,4)}}}function Ha(t,a){const e=[];let u;return(c,r,s,n,v)=>{if((u!==c||!s||n||c.p.hp<=0||(c.bear??c.paladin).cues.some(p=>p.name===(a?"swing":"claw")))&&(e.length=0),u=c,!(!s||n||c.p.hp<=0)){for(e.at(-1)?.time!==r&&e.push({x:s.x,y:s.y,z:s.z,time:r});e.length&&(r-e[0].time>.105||e.length>24);)e.shift();t.trail(e,r,.105,a?.27:.21,a?vt:bt,a?N:St),v?t.face(s,v):t.origin(s),t.mote("glow",i0,.63,0,.73,a?vt:bt),t.mote("flash",i0,.39,r*4,.87)}}}function De(t,a,e,u,c,r){const s=(1-a*a)*(c?.47:1),n=e*(c?1:.26+.74*Ft(a*1.85));if(t.floor("fault",e,.157,.23*u,s*(c?1:.84*Ft(a*5))),t.arc(n,.19,0,gt,.2,bt,St,s,0,.38),!c){if(N0(t,a,e,r,13+u*9,Math.min(1.64+u*.67,e*.371)),u>=1.6){const v=jt((a-.09)*1.5);t.arc(e*(.19+.81*Ft(v)),.29,0,gt,.37,vt,N,Math.sin(Math.PI*v)*s,0,.65),t.floor("paw",e*.32,.175,.23*u,s*.61);for(let p=0;p<12;p++){const i=gt*p/12+.17,o=(2+zt(p)*2.7)*4*v*(1-v);t.mote("flash",dt(n*.79,i,.2+o),.18+.17*zt(p),i+v*3,s,N)}}for(let v=0;v<9;v++){const p=(v+.22*zt(v))*gt/9,i=(.52+zt(v))*(.86+u*.58)*Math.sin(Math.PI*jt(a*1.45));if(t.blade("rake",n,.21,p-.38,.76,.31,s*.73,0,1.6),t.mote("glow",dt(n*.91,p,.3),.83+i*.28,0,s*.63,bt),i>.04){const o=v%2?1:-1,h=jt(a*1.45),d=dt(n*.82,p,.18),f=dt(n*(.9+.13*h),p+o*.19*h,i+.23),m=dt(i*.24,p+o*1.2,i*.13);if(t.stroke(d,f,m,dt(.22,p+1.57,.13),349532,bt,s*.84,7),t.stroke(d,f,m,dt(.079,p+1.57,.065),bt,St,s,7),t.mote("leaf",f,(.21+zt(v)*.14)*(1-h*h),v+a*7,s),u>=1.6){const y=dt(n*.97,p-o*.13*h,i*.59+.21);t.stroke(d,y,dt(.16,p-o*.8,.24),dt(.081,p+1.57,.04),vt,N,s*.91,6),t.mote("flash",y,.22,v-a*5,s,N)}}}}}function Le(t,a,e,u){const c=1-a,r=c*c;if(t.arc(e*.96,.17,0,gt,.12,vt,N,r*(u?.39:.73)),!u)for(let s=0;s<12;s++){const n=s*2.4,v=e*(.32+.57*zt(s)),p=.67+zt(s+12),i=dt(v,n,.19+p*Ft(a));t.stroke(dt(v,n,.16),i,dt(.09,n+.76,.05),dt(.12,n+1.57,.056),15677714,16760131,r,5);const o=(.049+.037*zt(s))*c;t.facet(dt(v,n,i[1]-.16),dt(v+o,n,i[1]),dt(v-o,n,i[1]+.08),7741462,vt,N,c),t.mote("flash",i,.16+.09*zt(s),n+a,r,16763744)}}const Ne={claw:.39,roar:.93,land:.88,after:.52,thud:.52,whack:.31,jump:.31,brace:.62};function ns(t){const a=Be(t),e=$o(t),u=$e(t),c=ra(t),{origin:r,stroke:s,arc:n,mote:v,stamp:p,blade:i}=c,o=Da(),h=Ha(c,!1),d=Na(c);return(f,m,y,x,g,w,z=!1,A)=>{const l=f.bear;a.begin(),e.clear(),u(c,f,y,g,m,x);const P=o(f,m,l.cues,Ne,z);for(const M of P){r(M.at,M.yaw);const S=M.age,b=(1-S*S)*(x?.55:1);if(M.periodic){r(M.at,0,f.nav),Le(c,S,M.size||2.6,x);continue}if(!x){const k=M.name==="land"||M.name==="thud",j=M.name==="roar"?2.7:M.name==="claw"?2:0;Ct(t,M.at.x+j*Math.sin(M.yaw),M.at.y+1.07,M.at.z-j*Math.cos(M.yaw),k?Math.min(11,(M.size??3)*1.5):4.3,k?16757061:2553011,(k?1.19:.54)*(1-S)**2)}if(M.name==="claw"){const k=l.tally?.claws%2===0?1:-1,j=m-M.start,U=b*(x||!M.path?.length?1:.46+.48*Ft((j-.019)*8)),F=x?1.3:oa(j,M.prepared),_=x?2.6:Math.min(F+1.6,1+2.1*Math.sin(Math.PI*Math.sqrt(S)));for(let V=-1;V<=1;V++){const X=l.r.claw.radius-.54+V*.38,C=F-V*.105,W=1.14+V*.29;if(i("rake",X,W,k*(C-_),k*_,.41,U,1.07,.48),x)continue;const Z=dt(.8*X,k*C,W+.535);v("glow",Z,.71,0,U,bt),v("flash",Z,.36,-.24,U,N);for(let B=1;B<=6;B++){const I=B/7,Y=dt(X*(.77+.23*Math.sin(Math.PI*I))+.38*zt(B),k*(C-_*I),W+.56-1.15*I+S*.5);v(B%3?"flash":"leaf",Y,.064+zt(B)*.119,B+S*5,U*.92,B%3?St:16777215)}}d(t,A,M.at,M.path,j-(M.prepared?0:ea),!1,x,k)}else if(M.name==="roar"){const k=Math.PI,j=M.size||l.r.roar.range,U=x?1.3:.5+1.22*Ft(S*2.4),F=[0,1.82+U*.5,1.8+U*.78];v("glow",F,U*1.65,0,b*.75,bt),r(M.at,M.yaw,f.nav);for(let _=0;_<(x?1:3);_++){const V=x?.54:jt((S-_*.13)*1.34);if(V<=0||V>=1)continue;const X=1.38+(j-1.38)*Ft(V);if(n(X,.51+_*.21,-k,2*k,.31,vt,N,(1-V)*b,0,1.5),!x)for(const C of[-1,1]){i("rake",X,.66+_*.22,C*k,-C*k,.32,(1-V)*b*.68,.58,1.4);for(let W=0;W<5;W++){const Z=C*(.15+.226*W);v("leaf",dt(X*.95,Z,.52+zt(_+W)*1.31),.23,C*(V*5+W),b*(1-V))}}}if(r(M.at,M.yaw),e.show(M.at,M.yaw,F[1],F[2],U,x?.31:S,.96*b)||p("spirit",F,[U,0,0],[0,.91*U,.59*U],b*.9),!x){for(let _=0;_<3;_++){const V=jt((S-.17*_)*2.38);if(!V||V>=1)continue;const X=.31*U+V*(1.87+U),C=[0,F[1]-.15*U+V*.83,F[2]+.62*U+3.42*V];for(const W of[-1,1]){const Z=W>0?.16:Math.PI+.16,B=I=>[X*Math.cos(Z+2.82*I),X*Math.sin(Z+2.82*I),-.39*I*(1-I)];c.stream(32,I=>{const Y=B(I);return[C[0]+Y[0],C[1]+Y[1],C[2]+Y[2]]},I=>[.092*Math.cos(Z+2.82*I),.092*Math.sin(Z+2.82*I),-.17],bt,_===1?vt:St,b*.82*(1-V))}}for(let _=0;_<7;_++){const V=_*gt/7+.6*S,X=dt(.86,V,.18);s(X,[1.91*Math.sin(V),F[1]-.64,F[2]+.39*Math.cos(V)],dt(.91,V+.6,1.03),dt(.21,V+1.57,.19),bt,St,b*.73)}}if(!x)for(const _ of[-1,1])c.uprightArc(F,U*1.08,_>0?.32:Math.PI+.32,2.41,.024,bt,b),v("flash",[_*U*.86,F[1]+.79,F[2]],.34+S*.13,.3*_,b,St)}else{if(M.name==="brace"&&M.size===2)continue;if(M.name==="brace"||M.name==="jump"){const k=M.name==="jump",j=k?S*1.27:0,U=k?1.1+Ft(S)*1.51:1.63-.43*Ft(S);r(M.at,M.yaw,f.nav),c.floor("paw",U*.67,.16,0,b*.82),r(M.at,M.yaw);for(let F=0;F<(x?2:5);F++){const _=F*gt/(x?2:5)+(x?0:S*1.87);n(U,.31+j,_,x?2.9:1.18,.14,bt,St,b,k?.38:.86,.46),!x&&!k&&s(dt(U,_,.21),dt(.56,_,2.36),dt(.59,_+.71,.18),dt(.11,_+1.57,0),bt,St,b)}x||N0(c,S,M.name==="jump"?2.5:1.83,"leaf",15,2.24)}else if(M.name==="whack"){const k=jt(S*1.25);La(c,m-M.start,!1,x,1,M.power>1);const j=.32+Ft(k)*1.12;for(const U of[-1,1])n(j,.54+U*.21,U*-.73,U*2.59,.126,vt,N,b*(1-k),.69,.52),x||c.mote("flash",[j*U,1.13,.16],.29,S*3,b*(1-k))}else r(M.at,0,f.nav),De(c,S,M.size||2.6,M.power,x,{chips:a,at:M.at,nav:f.nav})}}if(y.hp>0){const M=l.flight;if((M||l.aiming&&l.charge)&&Xe(c,f,y,m,x),!f.nav&&(M||l.aiming&&l.charge)){const S=M?.to??l.target,b=(M??l.next).radius;r(S);const k=M?.power??l.charge,j=jt(k/l.r.rage.most),U=k>=.8;if(c.floor("paw",b*.31,.19,0,.91),j>0){const F=b*l.r.core;if(n(F,.18,0,gt,.075,5317686,16767890,.95),n(F,.21,0,gt*j,.14,vt,N,1),U)for(let _=0;_<3;_++){const V=_*gt/3+(x?0:m*1.65);i("crescent",b*.93,.26,V,1.45,.26,.91,0,.5)}}for(let F=0;F<8;F++){const _=gt*F/8;p("gem",dt(b,_,.2),dt(.164,_+1.57,0),dt(.51,_,0),.91)}}if(r(y,g),!M&&l.charge>=.8&&!x){const S=jt(l.charge/l.r.rage.most);for(let b=0;b<12;b++){const k=(m*1.06+b/12)%1,j=b*2.4+k*.68,U=dt(1.76-.36*k,j,.18+k*(1.7+zt(b)));v("flash",U,.13+.1*zt(b),j,Math.sin(k*Math.PI)*S,16767848)}}if(M&&!x){const S=jt(M.time/M.air),b=l.height+.92;if(M.power>=.8){const k=Math.sin(Math.PI*S);for(const j of[-1,1])for(let U=0;U<3;U++){const F=j*(1.22+U*.24);s([j*.62,b+.34,.45],[F*1.72,b+1.6-U*.55,-2.2-U*.56],[j*.5,.7,0],[.09,.17,.04],vt,N,k)}}if(!M.from)for(const k of[-1,1])for(let j=0;j<3;j++)s([k*.56,b+j*.18,.57],[k*(1.3+j*.2),b+(S-.5)*4,-3.8+j*.8],[k*.42,.48,0],[k*.16,.14,0],j===1?vt:bt,j===1?N:St,Math.sin(Math.PI*S))}l.dash&&We(c,f,y,m,x),l.regenHoT&&Ze(t,c,f,y,m,x),(l.holding||l.thrown)&&Ye(c,f,y,m,x)}h(f,m,w,x,A),a.finish(),c.finish()}}const He={spear:.27,bubble:.57,swing:.4,storm:Me,bead:.5,mercy:.75,wrath:.62,sear:.43,trample:.36};function is(t,{sparkle:a,back:e,mountedYaw:u,equipment:c,hammerScale:r}={}){let s;const n=ra(t),{origin:v,arc:p,mote:i,blade:o}=n,h=Da(),d=Ha(n,!0),f=Na(n),m=we(t,n,c),y=Ue(n),x=ze(t,n),g=[],w=[],z=[];let A;return(l,P,M,S,b,k,j,U,F,_=!1,V,X)=>{m.begin(),x.begin(P,S);const C=ua(l),W=l.paladin,Z=W.riding;(l!==A||S||M.hp<=0)&&(z.length=0);const B=W.cues.some(I=>I.name==="toss");if((l!==A||S||M.hp<=0||B||V)&&(g.length=w.length=0,y.reset()),B&&!S&&M.hp>0&&b.visible&&!V&&y.release(l,P,b),A=l,V&&g.push(...V),F&&!S&&M.hp>0)for(const I of F){if(I.missed)continue;w.push(I);const{x:Y,y:q,z:K}=I.at;V||g.push({x:Y,y:q,z:K,time:I.time})}x.field(l,S,j,C,X),Se(l,n,M,P,S,X);for(const I of h(l,P,W.cues,He,_)){v(I.at,I.yaw);const Y=I.age,q=(1-Y*Y)*(S?.6:1);if(I.name==="spear"){const K=I.path?.[0];if(!K)continue;const rt=Ya(l,K,K.targetId)??K;Pe(n,I.at,rt,Y,I.mounted,S,X);continue}if(!S&&I.name!=="sear"){const K=I.name==="storm",rt=I.yaw+(I.name==="swing"?k*oa(P-I.start,I.prepared):0),ft=I.name==="swing"?(I.size??3.4)*.81:0;Ct(t,I.at.x+ft*Math.sin(rt),I.at.y+1.46,I.at.z-ft*Math.cos(rt),K?5.7:4.11,I.name==="mercy"||I.name==="bead"?9300479:16758062,(K?.73:I.name==="swing"&&I.power>1?.87:.61)*(1-Y)**1.8*(K?1:.26+.74*C))}if(I.name==="swing"){const K=P-I.start,rt=I.power>1,ft=S?1.5:oa(K,I.prepared),ht=S?3:Math.min(ft+1.59,1+(rt?2.39:1.97)*Math.sin(Math.PI*Math.sqrt(Y))),lt=(I.size??3.4)-.69,T=q*(S||!I.path?.length?1:.58+.42*Ft((K-.019)*8))*(.18+.76*C);if(o("crescent",lt,1.2,k*(ft-ht),k*ht,rt?1.02:.74,T,-1.28,.65),p(lt+.46,1.14,k*(ft-ht),k*ht,.093,vt,N,T,-1.1,.55),!S){if(rt){const tt=jt((K-(I.prepared?0:ea))/.24),ut=Math.sin(Math.PI*Math.sqrt(tt))*.84;v(I.at,I.yaw,l.nav),n.floor("sanctuary",lt*(.33+tt*.79),.147,I.yaw,ut*.27*C),p(lt*(.26+Ft(tt)*.8),.2,0,gt,.09,vt,N,ut*C),v(I.at,I.yaw)}const it=dt(.81*lt,k*ft,.56);i("glow",it,1.1,0,T,vt),i("flash",it,.78,.12,T);for(let tt=1;tt<=13;tt++){const ut=tt/14,It=dt(lt+.66*zt(tt),k*(ft-ht*ut),.54+1.23*ut+.44*zt(tt));i(tt%3?"flash":"gem",It,.092+zt(tt+4)*.13,tt+Y*3,T)}}f(t,X,I.at,I.path,K-(I.prepared?0:ea),!0,S,k,rt)}else if(I.name==="trample"){const K=I.at.x-M.x,rt=I.at.z-M.z;ge(n,Y,S,K*Math.cos(I.yaw)+rt*Math.sin(I.yaw)>=0?1:-1)}else if(I.name==="storm")m.tempest(I.at,I.yaw,I.size??7,Y,S,I.path,l.nav?.floor,I.mounted,r?.(),X);else if(I.name==="sear")I.path&&x.burn(l,I.path,Y,S,X);else if(I.name==="bead"||I.name==="mercy")I.name==="mercy"&&(v(I.at,I.yaw,l.nav),n.floor("sanctuary",2.25,.17,.28,q*.54),v(I.at,I.yaw)),ye(n,I.name==="mercy",Y,I.hits??3,S);else if(I.name==="bubble"||I.name==="wrath"){const K=S?1:Ft(Y),rt=2.59-K;if(v(I.at,I.yaw,l.nav),n.floor("sanctuary",rt,.17,0,q*.72),v(I.at,I.yaw),!S)for(let ft=0;ft<6;ft++){const ht=gt*ft/6+Y*.62,lt=dt(rt*1.64,ht,1.34+K*2.29);n.stroke(dt(rt,ht,.18),lt,dt(.41,ht+1.12,.29),dt(.18,ht+1.57,0),vt,N,q),i("flash",lt,.43,ht,q)}S||N0(n,Y,2.45,"gem",15,3.2)}}if((W.protected||s)&&(W.protected&&M.hp>0&&!l.outcome&&Ct(t,M.x,M.y+W.height+2.41,M.z,4.1,16757833,.17*C*jt(M.invulnerable/.65)),(s??=Ce(t)).draw(l,M,n,P,S,e?.(),Z?u?.():void 0)),M.hp>0){if(v(M,Z?Math.atan2(Z.x,-Z.z):M.yaw),a?.(n),Z&&!S)for(const I of jo(l))z.length>=7&&z.shift(),z.push({x:I.x,y:l.nav.floor(I.x,I.z),z:I.z,yaw:Math.atan2(Z.x,-Z.z),time:P});for(;z.length&&P-z[0].time>.36;)z.shift();for(const I of z){v(I,I.yaw);const Y=jt((P-I.time)/.36),q=(1-Y)**1.4;p(.148+.11*Y,.09,-2.32,4.64,.071,vt,N,q),i("glow",[0,.1,0],.78,0,q*.61,vt),Y<.28&&Ct(t,I.x,I.y+.26,I.z,1.48,16757797,.52*q)}if(b.visible){const{x:I,y:Y,z:q}=b.position;S||Ct(t,I,Y,q,3.5,6471167,.79),y.light(P),y.halo(b,S),!S&&g.at(-1)?.time!==P&&g.push({x:I,y:Y,z:q,time:P})}}for(;w.length&&P-w[0].time>.31;)w.shift();for(const I of w){v(I.at);const Y=jt((P-I.time)/.31),q=I.caught?.62:1;if(i("flash",i0,1.42*(1-Y)*q,Y,1-Y),p(q*(.26+Ft(Y)*1.04),0,0,gt,.082,r0,N,1-Y),!I.caught){N0(n,Y,1.57,"gem",7,.99);for(let K=0;K<3;K++){const rt=K*gt/3+I.step*2.4,ft=dt(.058,rt+Math.PI*.5,.035);n.stroke(dt(.32,rt,-.19),dt(1.59*Ft(Y),rt,.31),[0,.41,0],ft,vt,N,1-Y,5)}}}for(;g.length&&(P-g[0].time>.22||g.length>64);)g.shift();n.trail(g,P,.22,.61,1459894,14155775),d(l,P,U,S,X),m.finish(),x.finish(),n.finish()}}export{_o as a,os as b,Vo as c,Xo as d,ts as e,$o as f,ua as g,jo as h,es as i,Yo as j,ns as k,as as l,ue as m,ss as n,Me as o,is as p,ko as s,Uo as w};
