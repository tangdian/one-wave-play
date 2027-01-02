import{b as R,s as pt,t as St}from"./armour-craft-BjOCt6rJ.js";import{aW as zt}from"./scene-BHLEI96a.js";import{c as nt,d as Z,w as rt,a as kt,S as _t}from"./encounter-DCWNuKa5.js";import{l as I}from"./light-PrLqcpvD.js";import{cx as L,cg as ht,an as X,cq as ct,d0 as Ct,cX as At,cy as Y,al as T,cL as q,cw as Pt,ak as ot,cW as Gt,bs as lt,av as It,bK as dt,D as gt,am as ft,C as E,a as at,de as jt,cZ as Bt,S as Ft}from"./three-core-rP5VFwKs.js";import{K as vt}from"./language-preference-CAUXAmll.js";import{d as tt}from"./town-paving-eIBvXf15.js";import{B as mt}from"./stages-BWTpBDs4.js";import{a as Wt}from"./three-renderer-CyiPFgX2.js";const{sin:O,cos:bt,PI:it}=Math,wt=3614266,$=1584985,U=1147800,J=5822169,H=12018989,G=16431179,V=16768899,Vt=12943929,yt=11346998,qt=12349778,ut=15383156,Et=16769197;function Rt(o){const s=pt(I),t=(e,i,r,f,c,l,n=.047,m=0)=>s.cast(zt(f,c,l,n),e,[i,o+r,0],void 0,void 0,m);for(let e=0;e<5;e++){const i=o/5,r=1.14-.039*e;t(e%2?15184242:ut,0,i*(e+.5)-o,r,i+.01,r,.057)}for(const e of R){const i=o-6;s.pipe(H,[[e*.405,i-3,.55],[e*.405,i+3,.512]],.046,.039,.8,5)}t($,0,-.978,1.08,.57,1.08),t(U,0,-1,1.12,.276,1.12,.024,.37);for(const e of[-1.235,-.736])t(G,0,e,1.16,.083,1.16,.026,.91);t(qt,0,-.38,1.26,.59,1.26),t(wt,1.71,-.39,4.37,.496,.58),t(9522481,1.71,-.294,4.45,.32,.61);for(const e of[1.9,3.5,3.883])t(G,e,-.377,.144,.63,.7,.039,.83),t(U,e,-.377,.066,.646,.714,.016,.44);t(Et,0,.028,1.46,.386,1.46),t(U,0,.247,1.51,.112,1.51,.035,.48),t(G,0,.355,1.62,.126,1.62,.028,.89),t(ut,0,.525,1.46,.264,1.46),s.spin(G,[[.56,0],[.58,.08],[.27,.23],[.19,.28],[0,.32]],[0,o+.64,0],void 0,.92,I?8:15),s.gem(J,[0,o+1.06,0],[.25,.41,.25],.86);for(const e of R){const i=(f,c,l)=>[f,o+c,e*l];s.pipe(G,[i(.37,-.26,.31),i(3.88,-.26,.31)],.036,.036,.96,6),s.pipe(H,[i(.34,-2.08,.23),i(.94,-.91,.23),i(1.74,-.56,.23)],.096,.051,.63),s.gem(V,i(.01,-.943,.6),[.205,.236,.109],.9);const r=(f,c,l)=>i(f,c,.543+l);for(const f of R){s.facet($,U,r(f*.251,-2.87,.098),[r(f*.028,-2.379,.019),r(f*.444,-1.716,.012),r(f*.427,-2.875,0),r(f*.087,-3.54,-.025)],.45);for(let c=0;c<3;c++){const l=-2.38-.29*c;s.pipe(G,[r(f*.06,l-.4,.102),r(f*.412,l,.048)],.027,.037,.91,5)}}s.gem(V,r(0,-2.107,.08),[.238,.45,.125],.95),s.gem(J,r(0,-2.05,.155),[.137,.29,.09],.68),s.facet(yt,H,r(0,-3.97,.083),[r(0,-3.34,0),r(.215,-3.824,0),r(0,-4.74,.01),r(-.215,-3.824,0)],.12)}for(const e of[1.91,3.49])s.ring(G,[e,o-.74,0],.141,.052,[0,it/2,0],.86);return s.done()}const D=-2.25;function Xt(){const o=pt(I),s=[0,D,0],t=[it/2,0,0],e=[[0,-.49],[.125,-.484],[.223,-.439],[.292,-.378],[.342,-.249],[.39,-.195],[.478,-.166],[.563,-.117],[.91,-.075],[1.188,-.094],[1.287,-.16],[1.418,-.175],[1.511,-.146],[1.603,-.151],[1.66,-.203],[1.711,-.194],[1.748,-.124]];o.spin(Vt,[...e,...e.slice().reverse().map(([r,f])=>[r,-f])],s,t,.83,I?36:72);function i(r,f,c,l,n=.86){o.cast(new At(f,c,I?4:6,I?30:60),r,[0,D,l],void 0,void 0,n)}for(const r of R){const f=(l,n,m,h,u)=>o.cast(new Ct(l,n,I?36:72),h,[0,D,r*m],r>0?void 0:[0,it,0],void 0,u);f(1.297,1.586,.188,$,.45),f(1.336,1.535,.197,U,.42),f(.49,.643,.17,wt,.29),i(V,.335,.043,r*.299),i(G,.512,.044,r*.18),i(G,.639,.019,r*.168),i(G,1.298,.036,r*.201),i(V,1.581,.032,r*.183),i(G,1.679,.034,r*.194);for(let l=0;l<16;l++){const n=St*l/16,m=(y,x,d)=>[y*O(n+x),D+y*bt(n+x),d*r],h=!(l%2),u=h?1.216:1.021;o.facet(h?V:G,H,m(.85,.037,.216),[m(.59,0,.17),m(.801,-.143,.122),m(u,.073,.123),m(.86,.17,.115)],.87),h?(o.gem(J,m(.848,.033,.212),[.066,.143,.049],.53,[0,0,-n]),o.gem(G,m(1.438,0,.2),[.116,.144,.1],.86,[0,0,-n])):o.gem(V,m(1.44,0,.202),[.09,.074,.084],.88,[0,0,-n]),I||(o.facet(J,$,m(1.44,.196,.253),[m(1.44,.065,.2),m(1.522,.196,.2),m(1.44,.32,.2),m(1.344,.196,.2)],.66),o.ball(V,m(.576,0,.185),.036,.92))}const c=.79*r;for(const l of R)o.pipe(yt,[[c,-.195,0],[c*1.046,-.475,l*.088],[c*1.17,-.815,l*.166]],.061,.04,.11,6);o.spin(G,[[.052,-.084],[.094,-.068],[.1,.056],[.059,.094]],[c,-.354,0],void 0,.84,8)}return o.done()}function st(o=!1){const s={value:0},t={value:-1},e=new ct({roughness:.81,metalness:.04,vertexColors:!0});return e.onBeforeCompile=i=>{Object.assign(i.uniforms,{pulse:s,reach:t}),i.vertexShader=`attribute vec2 _jointGlow;
      varying vec3 forging;
      void passMark(){
        forging=vec3(`+(o?"position.xy+vec2(0.,2.25)":"vec2(0.)")+`,_jointGlow.y);
      }
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
passMark();`),i.fragmentShader=`varying vec3 forging;
      uniform float pulse,reach;
`+i.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float burnish=forging.z;
        float radius=length(forging.xy);
        float grain=0.;
        `+(o&&!I?`
        float polish=1.-smoothstep(.009,.05,fwidth(radius));
        grain=(.052*sin(radius*182.+.5*sin(forging.x*87.))+.065*cos(36.*forging.y)*sin(35.*forging.x))*polish;
        diffuseColor.rgb*=1.+grain*burnish;
        `:"")+`
        roughnessFactor=clamp(.825-.572*burnish+grain,.23,.9);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor=.595*burnish*burnish;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float wave=1.-smoothstep(.015,.53,abs(reach-radius));
        float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
        totalEmissiveRadiance+=burnish*(diffuseColor.rgb*(.047+.13*rim)
          +pulse*(vec3(1.,.438,.056)*(.52+.48*burnish)+vec3(2.45,1.27,.457)*wave));`)},e.customProgramCacheKey=()=>o?"sun-gong":"sun-bracket",{material:e,pulse:s,reach:t}}function Tt(o,s=!1){if(!(o>=0&&o<rt.spacing))return{angle:0,pulse:0,reach:-1};const t=1-Y.smoothstep(o,.72,rt.spacing),e=(.224*O(7*o)*Math.exp(-o*2.3)+.031*O(64*o)*Math.exp(-o*9))*t;return{angle:s?0:e,pulse:t*(s?.42:.418+.571*Math.exp(-o*4.2)),reach:s?-1:o*8.4}}function Kt(o=0){const s=new L,t=st(),e=st(!0),i=12.5,r=new ht(Rt(i),t.material,nt.length*2);r.castShadow=r.receiveShadow=!0,s.add(r);const f=Xt(),c=nt.map((n,m)=>{const h=o&&m?st(!0):e,u=Math.atan2(n.z-Z.z,n.x-Z.x),y=R.map((x,d)=>{const w=Z.x+40.2*bt(u+x*.31),v=Z.z+40.2*O(u+x*.31),M=-n.back.z,a=n.back.x,p=Math.sign((n.x-w)*M+(n.z-v)*a),g=new L;g.position.set(w,1.5,v),g.rotation.y=Math.atan2(-a*p,M*p),g.updateMatrix(),r.setMatrixAt(m*2+d,g.matrix);const b=new X(f,h.material);return b.position.set(2.7,i-.5,0),b.castShadow=b.receiveShadow=!0,g.add(b),s.add(g),b});return{bronze:h,swings:y}});function l(n,m=!1){for(let h=0;h<c.length;h++){const{angle:u,pulse:y,reach:x}=Tt(n-o*h,m),{bronze:d,swings:w}=c[h];d.reach.value=x,d.pulse.value=y;for(const v of w)v.rotation.x=u}}return{group:s,strike:l}}const Q=Y.clamp;function Nt(o,{x:s,z:t,w:e,d:i,round:r}){const f=[],c=[],n=(h,u)=>{if(r){const v=h*Math.PI*2;return[s+(e-u)*Math.cos(v),t+(i-u)*Math.sin(v)]}const y=e-u,x=i-u,d=Math.floor(h*4)%4,w=h*4%1*2-1;return[[s+w*y,t-x],[s+y,t+w*x],[s-w*y,t+x],[s-y,t-w*x]][d]};for(let h=0;h<220;h++)for(const[u,y]of[[0,.34],[.62,.74]]){const x=[n(h/220,u),n(h/220,y),n((h+.999)/220,u),n((h+.999)/220,y)];if(x.some(([w,v])=>o(w,v)<0))continue;const d=f.length/3;for(const[w,v]of x)f.push(w,o(w,v)+.06,v);c.push(d,d+1,d+2,d+1,d+3,d+2)}const m=new T;return m.setAttribute("position",new q(f,3)),m.setIndex(c),m}function Ut(){const o=new ct({color:15180110,roughness:.88});return o.customProgramCacheKey=()=>"sunstep-fall",o.onBeforeCompile=s=>{const t=`varying vec2 grains;
`;s.vertexShader=t+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
grains=position.xz;`),s.fragmentShader=t+s.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float r=length(grains);
      float stream=grains.x*2.91+grains.y*1.57+.45*sin(grains.y*1.59-grains.x*.52);
      float ripple=sin(stream*3.04+.66*sin(1.4*stream));
      float ridge=1.-smoothstep(.06,.79,abs(fract(stream*.48)*2.-1.));
      float crest=sin(stream+.83)*.5+.5;
      float flakes=fract(52.982*fract(dot(floor(grains*134.),vec2(.0671,.1467))));
      float umbra=1.-smoothstep(.085,.729,abs(r-`+(vt.Sandfall.radius-.17).toFixed(3)+`));
      diffuseColor.rgb*=mix(vec3(.665,.41,.59),vec3(1.39,1.36,1.81),.14+.65*crest+.21*ridge);
      diffuseColor.rgb*=1.+(.23*(flakes-.5)+.095*ripple)*(1.-smoothstep(.012,.061,fwidth(r)));
      diffuseColor.rgb*=1.-.46*umbra;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      totalEmissiveRadiance+=vec3(1.3,.67,.17)*max(0.,flakes-.96)*9.*(1.-smoothstep(.012,.061,fwidth(r)));
    `)},o}function Yt(o,s){const t=I?8:18,e=I?36:72,{radius:i}=vt.Sandfall,r=new Float32Array(t*e+1),f=new Float32Array(r.length);let c=-1;const l=new T,n=new Float32Array((t*e+1)*3),m=[];for(let a=0;a<t;a++)for(let p=0;p<e;p++){const g=a*e+p+1,b=a*e+(p+1)%e+1;a?m.push(g-e,g,b-e,b-e,g,b):m.push(0,g,b)}l.setAttribute("position",new ft(n,3)),l.setIndex(m);const h=new T,u=new Float32Array((e+1)*6),y=[];for(let a=0;a<e;a++)y.push(2*a,2*a+2,2*a+1,2*a+1,2*a+2,2*a+3);h.setAttribute("position",new ft(u,3)),h.setIndex(y);const x=new dt({color:16757310,transparent:!0,depthWrite:!1,side:gt});x.color.multiplyScalar(1.84);const d=new X(l,s),w=new X(h,x),v=new L;d.receiveShadow=!0,d.frustumCulled=w.frustumCulled=!1,v.add(d,w),v.visible=!1,o.add(v);let M;return(a,p)=>{if(v.visible=!!p,!p)return;if(p!==M){M=p;const{x:b,y:C,z:k}=p,A=(z,S)=>{const _=a.nav.floor(z,S);return _<0?C:_},B=(z,S,_)=>{const P=S*Math.sin(_),j=S*Math.cos(_),F=S/i,K=P*2.91+j*1.57+.45*Math.sin(j*1.59-P*.52),N=.234+.076*Math.sin(K+.83)+.038*Math.sin(2*K-.8);r[z]=A(b+P,k+j)-C+.024,f[z]=Math.max(0,N*(1-F**4)+.042*Math.sin(j*2.2-P)*(1-F)),n.set([P,r[z],j],z*3)};B(0,0,0);for(let z=0;z<t;z++)for(let S=0;S<e;S++)B(z*e+S+1,i*(z+1)/t,S*2*Math.PI/e);for(let z=0;z<=e;z++)for(const S of[0,1]){const _=z*2*Math.PI/e,P=i-S*(z%9===0?.267:.117),j=P*Math.sin(_),F=P*Math.cos(_);u.set([j,A(b+j,k+F)-C+.075+S*.051,F],(2*z+S)*3)}h.attributes.position.needsUpdate=!0,c=-1,v.position.set(b,C,k)}const g=Math.min(Q((a.elapsed-p.since)/.35,0,1),Q((p.until-a.elapsed)/3,0,1));if(c!==g){c=g;for(let b=0;b<r.length;b++)n[3*b+1]=r[b]+g*f[b];l.attributes.position.needsUpdate=!0,l.computeVertexNormals(),x.opacity=.85*g}}}function Zt(o,s){const t=tt(411),e=[],i=[];for(let M=0;M<(I?84:185);M++){const a=t()*Math.PI*2,p=4.19*Math.sqrt(t());i.push(p*Math.cos(a),0,p*Math.sin(a)),e.push(t(),.52+t()*.91,M%5===0?1:0)}const r=new T,f={value:0},c={value:0};r.setAttribute("position",new q(i,3)),r.setAttribute("seed",new q(e,3));const l=new Pt(r,new ot({transparent:!0,depthWrite:!1,uniforms:{time:f,power:c},vertexShader:`
      attribute vec3 seed;
      uniform float time;
      varying vec3 mark;
      void main(){
        float f=fract(seed.x+time*.35*seed.y);
        float a=sin(f*5.+seed.x*37.)*.23+.86*f;
        float t=seed.z;
        vec3 p=position*(1.+(.71-time*.24)*exp(-time*3.)-.43*f);
        p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;
        p.y+=.24+f*(t>.5?6.1:12.3)*seed.y;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(mix(235.,1390.,t)*(.69+.83*f)*seed.y/max(-mv.z,1.),2.,84.);
        mark=vec3(seed.z,seed.y,smoothstep(0.,.12,f)*(1.-smoothstep(.31,.98,f)));
      }`,fragmentShader:`
      uniform float power;
      varying vec3 mark;
      void main(){
        vec2 v=abs(gl_PointCoord-.5)*2.;
        float d=length(v);
        float hard=1.-smoothstep(.018,.393,1.75*v.x+v.y*.43);
        float mote=hard+.36*(1.-smoothstep(.01,.79,d));
        float soil=(1.-smoothstep(.012,.99,d))*.26;
        float alpha=mix(mote,soil,mark.x)*mark.z*min(1.,power);
        vec3 tint=mix(vec3(3.7,2.18,.346)*mark.y,vec3(.779,.337,.093),mark.x);
        gl_FragColor=vec4(tint,alpha);
        #include <colorspace_fragment>
      }`})),n=new X(new Gt(1.54,4.1,1,I?20:40,1,!0).translate(0,.5,0),new ot({transparent:!0,depthWrite:!1,blending:lt,uniforms:{power:c,time:f},vertexShader:`
      varying vec3 ray;
      varying vec3 eye;
      void main(){
        vec4 here=modelViewMatrix*vec4(position,1.);
        ray=vec3(uv.x*6.2831853,position.y,0.);
        vec3 n=normalMatrix*vec3(position.x,0.,position.z);
        ray.z=abs(dot(normalize(n),normalize(-here.xyz)));
        eye=here.xyz;
        gl_Position=projectionMatrix*here;
      }`,fragmentShader:`
      uniform float power,time;
      varying vec3 ray;
      varying vec3 eye;
      void main(){
        float t=time*.88;
        float f=ray.y;
        float a=ray.x+f*.28-.21*t+.035*sin(4.*ray.x+t);
        float s=sin(13.*a+.53*sin(7.*a+t));
        float grain=.58+.21*cos(36.*a)+.21*cos(48.*a+t*.42);
        float thin=pow(.5+.5*cos(24.*a+t+sin(7.*a)),13.);
        float lance=pow(.5+.5*s,5.)*grain;
        float base=exp(-26.*f);
        float wave=1.-smoothstep(.017,.14,abs(f+min(time,.68)*1.72-1.05));
        float softness=smoothstep(.02,.98,ray.z)*smoothstep(.44,3.1,-eye.z);
        float body=(.033+.32*lance+.16*thin+.33*base+.15*wave)*softness;
        float ceiling=1.-smoothstep(.22+.34*grain,1.,f);
        vec3 colour=mix(vec3(1.,.375,.034),vec3(1.,.82,.39),.27+.51*lance+.18*wave);
        gl_FragColor=vec4(colour*power,body*ceiling);
        #include <colorspace_fragment>
      }`}));n.scale.y=24;const m=I?10:20,h=new It(13,13,m,m).rotateX(-Math.PI/2),u=h.attributes.position,{x:y,z:x}=s,d=mt(y,x);for(let M=0;M<u.count;M++)u.setY(M,mt(u.getX(M)+y,u.getZ(M)+x)-d);const w=new X(h,new ot({transparent:!0,depthWrite:!1,blending:lt,uniforms:{power:c,time:f},vertexShader:`
      varying vec2 mark;
      void main(){
        mark=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 mark;
      uniform float time,power;
      void main(){
        float r=length(mark);
        float a=atan(mark.y,mark.x+.0001);
        float enter=smoothstep(.0,.28,time);
        float f=r/(.6+.4*enter);
        float th=max(.012,fwidth(f));
        float sun=pow(1.-smoothstep(.25,4.7,f),2.);
        float ring=1.-smoothstep(.038,.105+th,abs(f-3.75));
        float trace=1.-smoothstep(.049,.135+th,abs(f-4.25));
        float lines=1.-smoothstep(.036,.22+th,abs(f-(5.72*enter+.19)));
        float blade=abs(fract(a*2.546479+.5)-.5);
        float tip=5.61-.38*cos(8.*a);
        float spokes=(1.-smoothstep(.041,.15+.46*th,blade+(f-4.25)*.102))
          *smoothstep(3.95,4.35,f)*(1.-smoothstep(4.5,tip,f));
        float edge=pow(.5+.5*cos(32.*a+.8*time),.9);
        float aura=exp(-abs(f-4.)*1.83);
        float arc=ring+.95*trace*edge+spokes*.95;
        vec3 color=vec3(1.,.486,.078)*(sun*.73+.41*aura+.93*exp(-.28*r))
          +vec3(1.,.793,.32)*(arc+1.5*lines*(1.-enter));
        float glow=.25+1.73*exp(-time*3.63);
        gl_FragColor=vec4(color*power*glow,1.-smoothstep(5.1,6.5,r));
        #include <colorspace_fragment>
      }`}));w.position.y=.076,l.frustumCulled=n.frustumCulled=!1;const v=new L;return v.add(l,n,w),v.position.set(y,d,x),v.visible=!1,o.add(v),{group:v,time:f,power:c}}const se=o=>{const s=Kt();s.group.visible=!1,o.add(s.group);const t=new dt({color:16765802,transparent:!0,opacity:.4,depthWrite:!1,side:gt}),e=new X(new T,t);e.visible=!1,o.add(e);const i=Ut(),r=1+Math.max(...kt.map(({sand:n})=>Math.ceil(n.lasts/Math.min(n.clear,n.pull??99)))),f=Array.from({length:r},()=>Yt(o,i)),c=nt.map(n=>Zt(o,n));let l;return(n,m,h)=>{const u=n.encounter instanceof _t&&n.encounter.stand?n.encounter:void 0;l!==n&&(l=n,e.visible=!!u,s.group.visible=!!u,u&&(e.geometry.dispose(),e.geometry=Nt(n.nav.floor,u.stand.ground))),f.forEach((d,w)=>d(n,u?.drifts[w]));const y=u?n.elapsed-u.lastWave:1/0,x=Q((y+.013)/.061,0,1)*Q((rt.spacing-y)/.78,0,1);c.forEach(d=>{d.group.visible=x>0,x&&(d.power.value=x,d.time.value=h?.6:y)}),u&&(t.opacity=(u.basking?.85:.42)+(h?0:.08*Math.sin(m*2)),s.strike(y,h))}};function ne(){const o=new E(6117490),s=new E(9407139),t=new E(4160088),e=new E(2434106);return[11,29,47].map(i=>{const r=tt(i),f=new at,c=new at,l=new E,n=Array.from({length:11},(d,w)=>{const v=w*2.4+r(),M=1-2*(w+.5)/11;return{way:new at(Math.sin(v)*Math.sqrt(1-M*M),M+(r()-.5)*.3,Math.cos(v)*Math.sqrt(1-M*M)).normalize(),at:.7+.2*r()}}),m=new jt(1,6);m.deleteAttribute("uv"),m.deleteAttribute("normal");const h=Wt(m,1e-4),u=h.attributes.position;for(let d=0;d<u.count;d++){f.fromBufferAttribute(u,d).normalize(),c.copy(f);let w=1;for(const{way:M,at:a}of n)w+=Math.max(0,c.dot(M)/a)**26;const v=1.05*w**(-1/26)+.022*Math.sin(c.x*9+i)*Math.sin(c.z*8+c.y*7);u.setXYZ(d,c.x*v,c.y*v,c.z*v)}h.computeVertexNormals();const y=[],x=h.attributes.normal;for(let d=0;d<u.count;d++){const w=u.getY(d),v=x.getY(d),M=Math.sin(u.getX(d)*5+i)*Math.sin(u.getZ(d)*4.3-i);l.copy(o).lerp(s,Y.clamp(.35+.5*v+.25*M,0,1)),l.lerp(t,.85*Y.smoothstep(v+.28*M,.5,.95)),l.lerp(e,Y.smoothstep(-w,-.25,.7)),y.push(l.r,l.g,l.b)}return h.setAttribute("color",new q(y,3))})}const W=Math.PI*2;function Dt(o){const s=document.createElement("canvas");s.width=s.height=512;const t=s.getContext("2d"),e=tt(o?874:538);t.fillStyle="white",t.fillRect(0,0,512,512),t.translate(256,256);const i=t.createRadialGradient(0,0,0,0,0,236),r=o?["#ff9247","#ff4526","#df1437","#c41234","#fa3814","#ffb44a"]:["#f3a9ff","#bf64f6","#8831ee","#5328cc","#982cd2","#ffc0ff"];[0,.37,.69,.84,.95,1].forEach((c,l)=>i.addColorStop(c,r[l])),t.fillStyle=i,t.beginPath(),t.arc(0,0,241,0,W),t.fill(),t.clip();for(let c=0;c<440;c++){t.rotate(W/440);const l=79+132*e(),n=5+e()*13;t.beginPath(),t.moveTo(l,0),t.bezierCurveTo(l+31,n,180,-3,248,7),t.quadraticCurveTo(201,2,l,0),t.fillStyle=c%4===0?"rgba(61,6,47,.081)":"rgba(255,207,172,.043)",t.fill()}for(let c=0;c<1800;c++){const l=e()*W,n=Math.sqrt(e())*235;t.beginPath(),t.arc(n*Math.sin(l),n*Math.cos(l),.52+1.71*e()**4,0,W),t.fillStyle=c%3===1?"rgba(77,8,64,.115)":"rgba(255,241,179,.212)",t.fill()}const f=new Bt(s);return f.colorSpace=Ft,f.anisotropy=4,f}function Ht(o,s=!1){const t=s?24:o?96:64,e=[],i=[],r=[],f=[],c=new E,l=o?16756041:16161791,n=tt(o?38:91),m=new T,h=(a,p,g,b,C,k=!1)=>{e.push(a,p,g),c.setHex(b).multiplyScalar(C),i.push(c.r,c.g,c.b),r.push(k?.5+a*.408:.5,k?.5+g*.408:.006)};function u(a,p,g){for(let b=0;b<p-1;b++)for(let C=0;C<g;C++){const k=a+b*g+C,A=a+b*g+(C+1)%g;f.push(k,A,k+g,A,A+g,k+g)}}const y=[[.02,-.1,8406865],[.38,-.07,11490394],[.49,.014,16230773],[.555,.077,16764809],[.578,.154,16769448],[.593,.322,16774092],[.573,.51,16772543],[.531,.65,16768423],[.493,.732,16761747],[.47,.763,14059892],[.535,.77,l],[.58,.744,16766616],[.599,.786,16771510],[.584,.822,16759664],[.478,.845,13006949],[.51,.878,16756858],[.698,.848,l],[.915,.901,l],[1.046,.928,l],[1.083,.938,16768919],[1.106,.965,l],[1.115,1.019,o?16760156:16764666]],x=a=>.029*Math.sin(5*a)+.014*Math.cos(7*a)-.011*Math.cos(3*a),d=(a,p)=>1.019+.774*Math.pow(Math.max(0,1-(p/1.115)**1.97),.633)+x(a)*Math.pow(p,2),w=y.map((a,p)=>p).filter(a=>!s||[0,2,5,7,9,11,13,16,18,21].includes(a));for(const a of w)for(let p=0;p<t;p++){const[g,b,C]=y[a],k=W*p/t,A=Math.cos(k*t/4),B=a>=15&&a<=18,z=a>=10&&a<=13,S=Math.sin(k*12+.3),_=a<5?.014*S*(1-b*3):z?.041*S:0,P=B?.031*A:z?.036*S:0,j=B?.85-.39*A:z?1.05+.29*S:a<8?.99+.038*Math.sin(k*21+b)+.046*S:1;h(Math.sin(k)*(g+_),b+P+(a>8?x(k)*g**2:0),Math.cos(k)*(g+_),C,j)}const v=s?9:o?20:15;for(let a=0;a<v;a++)for(let p=0;p<t;p++){const g=W*p/t,b=1.115*Math.cos(1.562*a/(v-1));h(Math.sin(g)*b,d(g,b),Math.cos(g)*b,16777215,1,!0)}u(0,w.length,t),u(t*w.length,v,t);for(let a=1;a<t-1;a++){f.push(0,a+1,a);const p=e.length/3-t;f.push(p,p+a,p+a+1)}function M(a,p,g,b){const C=g*(.72+n()*.43),k=e.length/3,A=s?6:o?11:8;if(s&&g<.096)return;const B=s?[[1,-.011],[.18,.047]]:o?[[1,-.007],[.91,.012],[.64,.047],[.1,.058]]:[[1,-.008],[.87,.018],[.1,.047]];for(const[S,_]of B)for(let P=0;P<A;P++){const j=P*W/A,F=Math.sin(j)*g*S,K=p+Math.cos(j)*C*S,N=Math.sin(a)*K+Math.cos(a)*F,et=Math.cos(a)*K-Math.sin(a)*F,xt=d(Math.atan2(N,et),Math.hypot(N,et))+_*g*7.5,Mt=o?_<0?13592622:16771747:_<0?6568925:7667697;h(N,xt,et,Mt,b*(.76+5.62*_))}u(k,B.length,A);const z=e.length/3-A;for(let S=1;S<A-1;S++)f.push(z,z+S,z+S+1)}for(let a=0;a<8;a++){const p=a*W/8+.1*Math.sin(7*a);M(p,.686+.076*Math.sin(a*4),.115+.044*n(),1),M(p+.35,.902+.044*n(),.039+.039*n(),1.14),M(p+.28,.345+.045*n(),.038+.032*n(),.94),o&&M(p+.27,.786+.033*n(),.031,.86)}return m.setAttribute("position",new q(e,3)),m.setAttribute("color",new q(i,3)),m.setAttribute("uv",new q(r,2)),m.setIndex(f),m.computeVertexNormals(),m}function re(o,s){const t=new ct({map:Dt(o),vertexColors:!0,roughness:.386,emissive:1903138});t.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      float edge=1.-max(0.,dot(normal,normalize(vViewPosition)));
      float capWarm=smoothstep(.08,.12,vMapUv.y);
      totalEmissiveRadiance+=diffuseColor.rgb*(capWarm*.14+.34*edge*edge);`)};const e=new ht(Ht(o),t,s);return e.receiveShadow=!0,e}export{Zt as a,ne as b,Ht as c,re as m,se as s,Kt as w};
