import{G as x0,M as M0}from"./three-renderer-CyiPFgX2.js";import{m as S0}from"./town-paving-eIBvXf15.js";import{W as G}from"./language-preference-CAUXAmll.js";import{am as C0,c$ as s0,L as B0,a3 as D0,a1 as z0,cy as U0,cq as L0,d8 as P0,a as F,C as $,i as R0,aB as F0,cg as A0,M as l0,cY as c0,g as T0,ah as j0,ai as I0,ch as G0,bE as $0,an as H0}from"./three-core-rP5VFwKs.js";import{b as D,a as q,p as V,s as X0,t as m0}from"./armour-craft-BjOCt6rJ.js";let C;function q0(){if(C)return C;const e=256,o=new Uint8Array(e*e*4);let l=8301;const i=()=>(l=l*16807%2147483647)/2147483647;for(let n=0;n<o.length;n+=4)o[n]=124,o[n+1]=88,o[n+2]=14,o[n+3]=i()*255;function c(n,a,t,s,r,m,f,u){const g=Math.cos(m),v=Math.sin(m),S=Math.ceil(Math.abs(g)*s+r),p=Math.ceil(Math.abs(v)*s+r);for(let h=-p;h<=p;h++)for(let d=-S;d<=S;d++){const w=(d*g+h*v)/s,b=(-d*v+h*g)/r,x=1-w*w-b*b*(1-.25*w);if(x<=0)continue;const _=4*((t+h&255)*e+(a+d&255))+n,y=Math.min(1,x*3);o[_]+=(f-o[_])*y*u}}for(let n=0;n<4300;n++){const a=Math.floor(i()*e),t=Math.floor(i()*e),s=.68+i()*.93+.54*Math.sin(t*.07363),r=i(),m=(n<1300?13:4)*(.49+i());c(0,a,t,m,m*(.23+.32*i()),s,r*219+17,.66),c(1,a,t,m*(.64+i()),.51+.71*i(),s,r*255,.81)}for(let n=0;n<720;n++){const a=Math.floor(i()*e),t=Math.floor(i()*e),s=n%2?.46:2.09,r=i()<.7?2:10;c(2,a,t,r*(.71+i()),.67+i()*.42,s,220+i()*34,.98),c(2,a+1,t,r*1.23,.86,s,2,.67)}return C=new s0(o,e,e),C.name="Dry pigment · enamel and linen",C.minFilter=B0,C.magFilter=D0,C.wrapS=C.wrapT=z0,C.generateMipmaps=C.needsUpdate=!0,C}function E0(e,o){const l=e.attributes.position,i=e.attributes.normal,c=l.count,n=new C0(new Float32Array(c*2),2);if(o||!c){for(let p=0;p<c;p++)n.setXY(p,-1,.93);return n}e.computeBoundingBox();const a=e.boundingBox,t=a.min,s=a.max,r=29,m=Math.ceil((s.x-t.x)*r)+12,f=Math.ceil((s.y-t.y)*r)+12,u=m*f,g=new Uint8Array(u*(Math.ceil((s.z-t.z)*r)+12));function v(p,h,d){return Math.round((p-t.x)*r)+6+(Math.round((h-t.y)*r)+6)*m+(Math.round((d-t.z)*r)+6)*u}for(let p=0;p<c;p++)g[v(l.getX(p),l.getY(p),l.getZ(p))]=1;if(e.index){const p=e.index.array;for(let h=0;h<p.length;h+=3){const d=p[h],w=p[h+1],b=p[h+2],x=(l.getX(d)+l.getX(w)+l.getX(b))/3,_=(l.getY(d)+l.getY(w)+l.getY(b))/3,y=(l.getZ(d)+l.getZ(w)+l.getZ(b))/3;g[v(x,_,y)]=1}}const S=p=>g[p+1]+g[p-1]+g[p+m]+g[p-m]+g[p+u]+g[p-u];for(let p=0;p<c;p++){const h=l.getX(p),d=l.getY(p),w=l.getZ(p),b=i.getX(p),x=i.getY(p),_=i.getZ(p),y=v(h+b*.051,d+x*.051,w+_*.051),I=v(h+b*.084,d+x*.084,w+_*.084),_0=Math.min(.55,.124*g[y]+.081*S(y)+.067*g[I]+.052*S(I));n.setXY(p,-1,1-_0)}return n}const Y0=`
  vec2 enamelUV=mat2(.96,-.28,.28,.96)*vec2(vBind.x+.65*vBind.z,vBind.y+.41*vBind.z);
  vec4 enamelPaint=texture2D(dryBrush,enamelUV*2.21);
  float burnish=(enamelPaint.g-.35)*.29+(enamelPaint.r-.5)*.45+(enamelPaint.a-.5)*.13;
  float wear=max(0.,enamelPaint.b-.22);
  vec3 enamelDye=diffuseColor.rgb;
  float contact=clamp(enamelAt.y,.36,1.);
  float enamelGold=smoothstep(.18,.43,enamelDye.r)*smoothstep(.07,.28,enamelDye.g)*(1.-smoothstep(.06,.4,enamelDye.b));
  float enamelSteel=(1.-smoothstep(.04,.27,saturation))*smoothstep(.09,.29,brightness);
  float metalTrim=max(enamelSteel,enamelGold)*(1.-step(0.,enamelAt.x));
  float crystal=0.;
  if(enamelAt.x<0.){
    if(vState.w<=0.)crystal=smoothstep(.19,.48,glowMask)*smoothstep(.11,.43,saturation);
    vec3 bounce=mix(vec3(.58,.33,.27),vec3(1.14,1.06,.96),contact);
    diffuseColor.rgb*=bounce*contact*(.91+burnish);
    // Richer colour in the depths of a stone, lighter on its table.
    diffuseColor.rgb*=mix(vec3(1.),.29+.65*enamelDye/max(.02,brightness),crystal);
    diffuseColor.rgb+=wear*(.018+.13*metalTrim)*mix(vec3(.76,.88,1.),vec3(1.,.76,.32),enamelGold);
  }
`,Z0=`
  if(enamelAt.x<0.&&iced<.99){
    vec3 eyeDir=normalize(vViewPosition);
    vec3 ray=reflect(-eyeDir,normal);
    float glint=1.-smoothstep(.01,.14,abs(ray.y+.16*ray.x-.32+burnish*.28));
    float lip=pow(1.-clamp(dot(eyeDir,normal),0.,1.),3.);
    vec3 trim=mix(vec3(.79,.91,1.),vec3(1.21,.81,.38),enamelGold);
    outgoingLight+=trim*(.27*glint+.21*lip)*metalTrim*(1.-iced)*contact;
    outgoingLight+=trim*glowMask*lip*.18*(1.-iced);
    // Broad bands survive minification on moving hands and helmets.
    float flash=1.-smoothstep(.018,.16,abs(dot(ray,vec3(.43,.82,.37))-.62));
    outgoingLight+=crystal*(1.-iced)*contact*(vec3(.32,.43,.49)*flash+enamelDye*(.42*lip+.34*glint));
  }
`,V0=""+new URL("AppleBasket-N94Vw9Gv.glb",import.meta.url).href,O0=""+new URL("Axe-CGk0beKG.glb",import.meta.url).href,N0=""+new URL("Banner-DZQwc9LG.glb",import.meta.url).href,W0=""+new URL("Centurion-66c8FQlM.glb",import.meta.url).href,Q0=""+new URL("Defender-D826OjTz.glb",import.meta.url).href,J0=""+new URL("FireStaff-C06ES9ZQ.glb",import.meta.url).href,K0=""+new URL("FlourSack-DJDkgTOa.glb",import.meta.url).href,k0=""+new URL("FrostStaff-DAOzX-j-.glb",import.meta.url).href,ee=""+new URL("Hammer-Boeph6kh.glb",import.meta.url).href,te=""+new URL("Mallet-CJtbsrtq.glb",import.meta.url).href,oe=""+new URL("Myrmidon-D2PLnEnG.glb",import.meta.url).href,ne=""+new URL("Oar-DA_bHCXa.glb",import.meta.url).href,ae=""+new URL("Pitchfork-OUjxoesv.glb",import.meta.url).href,re=""+new URL("Shield-D4l_T_PC.glb",import.meta.url).href,ie=""+new URL("Sickle-Dl6X7xCn.glb",import.meta.url).href,se=""+new URL("Sorcerer-BDPBRbTC.glb",import.meta.url).href,le=""+new URL("SpellBook-lDuqMPuI.glb",import.meta.url).href,ce=""+new URL("StrawHat-BZdqwBBD.glb",import.meta.url).href,me=""+new URL("Sword-CHjvaAF9.glb",import.meta.url).href,fe=""+new URL("Wizard-BProoiJV.glb",import.meta.url).href,pe=`
  uniform float playerDepth;
  float coverage(vec3 eye){
    return playerDepth<=0.?1.:smoothstep(.3,.8,eye.z);
  }
`;function ge(e,o){e.uniforms.playerDepth=o,e.fragmentShader=pe+e.fragmentShader.replace("#include <clipping_planes_fragment>",`
    #include <clipping_planes_fragment>
    if(playerDepth>0.){
      float threshold=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
      if(coverage(vViewPosition)<=threshold)discard;
    }`)}function Ee(e){return e.armorChill>0||e.cold>0||e.storm>0}const ue=`
  vec3 chilledColor(vec3 paint) {
    float lightness = dot(paint, vec3(.30, .59, .11));
    vec3 blue = vec3(.006, .05, .2) + lightness * vec3(.13, .66, 1.72);
    return mix(paint * vec3(.5, .8, 1.3), blue, .74);
  }
`,de=`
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
`,M=14916144,z=16768909,J=7681064,he=2302026,n0=14162472,E=10929634,f0=16186105,{sin:k,cos:p0,PI:j}=Math;function e0(e,o,l,i){e.spin(l,[[.041,-.057],[.052,-.048],[.035,-.024],[.026,.016],[.019,.026],[0,.028]],o,void 0,0,i?6:12),e.ball(z,[o[0],o[1]-.054,o[2]],.018,.21),i||e.ring(z,[o[0],o[1]-.016,o[2]],.034,.005,[j/2,0,0])}function t0(e,o,l,i,c,n){function a(t,s){const r=(.012+.039*Math.sin(j*t))*(1-t**6);return[o[0]+l*(.07*t+.12*t*t+s*r),o[1]+.307*t-.064*t*t-.77*r*s,o[2]-.061*t*t-.026*Math.abs(s)*k(t*j)]}if(e.cast(V(n?2:5,n?5:16,(t,s)=>a(s,2*t-1)),i),e.pipe(c,[a(0,0),a(.56,0),a(.97,0)],.009,.002,0,5),!n)for(const t of D)for(let s=0;s<4;s++){const r=.16+s*.14;e.pipe(c,[a(r,0),a(r+.113,t)],.004,.001,0,4)}}function ve(e,o,l){const i=o==="boatman"||o==="reaper",c=o==="boatman",n=c?E:M,a=c?618371:o==="picker"?2580024:o==="reaper"?12536602:9975065;q(e,a,[0,1.522,-.426],[-.017,1.69,-.742],[[.129,0],[.134,.08],[.069,.88],[.061,.96],[.023,1]],l?8:16);for(const t of[0,.75]){const s=[-.017*t,1.522+.168*t,-.426-.316*t],r=.139-.08*t;q(e,n,s,[s[0],s[1]+.016,s[2]-.031],[[r-.015,0],[r,.23],[r-.002,.93],[r-.012,1]],l?8:16)}if(e.ball(n,[-.017,1.699,-.751],[.059,.067,.073]),e.pipe(J,[[-.019,1.701,-.757],[-.024,1.668,-.826],[-.024,1.615,-.838]],.014,.01),e0(e,[-.024,1.595,-.838],n,l),!l)for(const t of D){const s=[t*.304,1.389,.188],r=[t*.386,1.455,.19];q(e,n,s,r,[[.111,0],[.144,.09],[.142,.27],[.127,.38],[.122,.92],[.111,1]],13),e.gem(a,[t*.313,1.429,.322],[.041,.056,.032],.09,[0,t*.42,t*.28])}if(i){const t=[-.151,1.652,.178];t0(e,t,-1,c?34195:12146457,z,l),l||t0(e,[-.157,1.646,.175],-.49,c?7591096:z,f0,!1),e.gem(n,t,[.071,.059,.055]),l||e.gem(a,[-.17,1.659,.215],[.046,.038,.034])}else{const t=o==="picker";for(const r of D)e.pipe(a,[[0,1.41,.378],[r*.172,1.385,.365],[r*.322,1.341,.276]],.025,.019),l||e.pipe(z,[[0,1.388,.396],[r*.17,1.369,.376],[r*.31,1.321,.303]],.007,.005);const s=[.014,1.416,.363];if(e.gem(n,s,[.098,.108,.046]),t){for(const r of D)e.ball(r>0?n0:15545366,[r*.033+.01,1.412,.391],[.066,.074,.049]);e.pipe(J,[[.019,1.438,.382],[.054,1.538,.353]],.013,.008),e.facet(6919467,13226843,[-.029,1.513,.371],[[.04,1.481,.371],[0,1.557,.346],[-.107,1.549,.312],[-.063,1.496,.36]])}else{e.ball(8533036,[.014,1.416,.393],[.067,.071,.026]),e.pipe(z,[[.014,1.358,.408],[.014,1.471,.389],[.014,1.589,.272]],.012,.007);for(let r=0;r<3;r++)for(const m of D)e.gem(z,[.014+m*.032,1.401+r*.048,.418-r*r*.014],[.021,.053,.018],0,[-.41,0,-m*.69])}}}function be(e,o){e.pipe(M,[[.01,1.53,-.833],[.012,1.569,-.937],[.018,1.627,-1.031]],.046,.019),e.ring(M,[.018,1.617,-1.044],.066,.012,[0,j/2,0]),e.gem(6874367,[.018,1.599,-1.045],[.041,.072,.041],.45),e0(e,[.018,1.51,-1.041],M,o),e.pipe(E,[[-.314,.522,-.397],[0,.636,-.456],[.314,.522,-.397]],.027,.023);for(const i of D){e.pipe(E,[[0,1.463,.32],[i*.172,1.383,.344],[i*.285,1.411,.213]],.018,.014),e.pipe(M,[[i*.268,1.459,.119],[i*.36,1.317,.163],[i*.374,1.122,.198]],.012,.008),e.gem(6874367,[i*.373,1.187,.197],[.024,.047,.024],.46),e0(e,[i*.374,1.101,.198],M,o),e.pipe(he,[[i*.144,.376,-.186],[i*.237,.391,-.32],[i*.239,.52,-.399]],.032,.027);for(let c=0;c<(o?1:3);c++){const n=i*(.268+.038*c),a=.56-.03*c,t=-.398+.022*c;e.pipe(E,[[n,a,t],[n,a-.159+.025*c,t]],.014,.012),e.gem(c?M:6874367,[n,a-.168+.025*c,t],[.018,.047,.018],.27)}if(!o)for(let c=0;c<4;c++){const n=c*.023,a=i*(.123+.039*c);e.gem(f0,[a,1.327+.043*p0(1.7*c),.388-n*1.6],[.011,.025,.009],.28)}}}function ye(e,o){for(let l=0;l<(o?3:7);l++){const i=(l%2?-1:1)*Math.ceil(l/2),c=.037*i,n=.039*Math.abs(i),a=(t,s)=>{const r=j*(s-.045);return[c*(.65+.51*k(r))+.047*(t-.5),1.524+(.313-n)*k(r)-.063*s-.085*t*t,-.082+.356*p0(r)-.038*t]};e.cast(V(3,o?7:17,a),[9309463,14230307,15158066][l%3]),o||e.pipe(15955526,[0,.2,.5,.71,.92].map(t=>a(.05,t)),.006,.003)}e.gem(M,[0,1.471,-.435],[.087,.114,.09]),e.gem(n0,[0,1.484,-.51],[.048,.075,.038],.13)}function we(e,o,l){if(o==="caller"){be(e,l);return}const i=o==="warden",c=i?1201291:10097192,n=i?E:M;if(i)ye(e,l),e.spin(J,[[.014,-.062],[.087,-.041],[.091,.002],[.061,.019],[0,.018]],[0,.48,-.298],[-j/2,0,0]),e.gem(M,[0,.48,-.334],[.074,.095,.025]),e.gem(4226553,[0,.48,-.353],[.044,.064,.022],.22);else for(const s of[.44,.645,.831])e.pipe(J,[[0,s,-.161],[.105,s,-.376]],.079,.048),e.spin(n,[[.051,-.028],[.067,-.016],[.064,.014],[.046,.033]],[.1,s,-.385]);for(const s of D){const r=i?[s*.196,1.256,.29]:[s*.197,1.348,.333],m=i?[0,1.316,.381]:[0,1.439,.389];if(e.pipe(n,[m,r,i?[s*.297,1.139,.153]:[s*.29,1.311,.176]],.021,.011),e.pipe(c,[[s*.06,.553,i?-.268:-.24],[s*.185,.615,i?-.27:-.251],[s*.224,.743,-.199]],.041,.036),!i&&(e.gem(n,[s*.257,1.341,.255],[.067,.073,.053]),!l)){e.pipe(M,[[s*.079,1.53,.121],[s*.156,1.536,.123],[s*.224,1.551,.104]],.052,.026);for(let f=0;f<3;f++)t0(e,[s*(.106+.041*f),1.542,.119],s*(.37+.29*f),f===1?15285280:12195096,M,!1)}if(!l){e.gem(z,[r[0],r[1],r[2]+.006],[.033,.044,.028]);for(let f=0;f<4;f++){const u=f/4;e.ball(z,[s*(.059+.116*u),m[1]-.038-.05*u,m[2]-(i?.027:.014)-.065*u*u],.014)}}}const a=i?1.371:1.455,t=i?.352:.395;e.gem(M,[0,a,t],[.069,.104,.041]),e.gem(i?3708652:n0,[0,a,t+.035],[.044,.069,.022],.28)}const T=13335078,W=16762467,B=4858910,_e=8536103,g0=16775622,Q=14793862,K=9120057,xe=219248,Me=4555074,{sin:P,cos:A,PI:Y}=Math,L=U0.smoothstep;function Se(e,o){const l=e==="Myrmidon";if(!(!l&&e!=="Sorcerer"))for(const i of new Set([o.near,o.far])){const c=i.getAttribute("position");for(let n=0;n<c.count;n++){const a=c.getX(n),t=c.getY(n),s=c.getZ(n);if(l&&t>1.34&&s<-.423&&Math.abs(a)<.181){const u=L(-s,.423,.754)*(1-L(Math.abs(a),.121,.181)),g=L(-s,.423,.813);c.setXYZ(n,a*(1-.59*u),t+(1.52+.18*g-t)*u,s+.047*u);continue}if(s>-.24||t>.98||Math.abs(a)>.14)continue;const m=(1-L(Math.abs(a),.05,.14))*(1-L(t,.932,.98))*L(-s,.24,l?.329:.42);if(!m)continue;const f=L(-s,.24,.59);c.setXYZ(n,a+.028*m*f,t+m*(.45-t)*f,s+m*(-.239-.038*f-s))}c.needsUpdate=!0,i.computeBoundingBox(),i.computeBoundingSphere()}}const Ce={miller:35788,boatman:3594432,reaper:15624723,picker:16135731,caller:5955327,warden:14230585,captain:16728891};function Be(e,o,l){const i=o==="warden",c=o==="captain",n=o==="caller",a=i?.15:c?.316:n?.295:.259,t=i?.354:.381,s=i?.183:c?.267:n?.223:.154,r=[a,t,s],m=n?10788799:T;if(e.pipe(B,[[a-.081,t+.117,s-.09],[a,t+.146,s],[a,t+.056,s]],.029,.02),e.spin(n?8713727:16757049,[[.036,-.084],[.069,-.052],[.064,.038],[.046,.067]],r,void 0,.71,8),e.spin(B,[[0,-.108],[.058,-.087],[.083,-.069],[.072,-.055]],r,void 0,0,8),e.spin(m,[[.062,.036],[.085,.044],[.078,.06],[.041,.091],[.01,.101]],r,void 0,0,8),e.spin(m,[[.063,-.079],[.078,-.07],[.079,-.056],[.068,-.046]],r,void 0,0,8),!l){e.ring(m,[a,t+.118,s],.037,.009);for(let f=0;f<4;f++){const u=m0*(f+.5)/4,g=.069*P(u),v=.069*A(u);e.pipe(B,[[a+g,t-.059,s+v],[a+g,t+.05,s+v]],.008)}e.gem(g0,[a,t-.005,s+.071],[.018,.034,.008],.91),e.gem(m,[a,t-.11,s],[.018,.025,.018])}}function De(e,o,l){const i=o==="captain",c=o==="warden",n=o==="caller",a=n?4203616:_e,t=n?15198975:W,s=i?.378:c?.192:n?.294:.266,r=c?-.277:i?-.307:n?-.329:-.309,m=.559;for(const g of D){const v=[[g*.109,.47,r],[g*.187,.635,r+.024],[g*.213,.798,-.021],[g*.196,.731,s*.74],[g*.121,.644,s*.966],[0,m,s]];if(l)e.pipe(B,v,.034,.031);else{let S=function(b,x,_=0){p.getPoint(b,h),p.getTangent(b,d);const y=(x-.5)*.083,I=.014-.005*(x-.5)**2+_;return[h.x+g*y,h.y+d.z*I-y*.68*L(b,.64,.92),h.z-d.y*I]};const p=new P0(v.map(b=>new F(...b))),h=new F,d=new F;e.cast(V(24,4,S),a),e.pipe(B,v,.028,.026);for(const b of[.07,.93])e.cast(V(30,1,(x,_)=>S(x,b+_*.042,.001)),Q);const w=S(.73,.5,.003);e.gem(T,w,[.058,.07,.037],0,[0,g*.5,-g*.69]),e.gem(t,[w[0],w[1],w[2]+.025],[.035,.043,.024])}}const f=s+.028,u=[0,m,f];e.spin(B,[[0,-.051],[.11,-.046],[.102,.023],[0,.025]],u,[Y/2,0,0]),e.spin(T,[[.092,.022],[.107,.028],[.109,.035],[.087,.044],[.086,.022]],u,[Y/2,0,0],0,l?8:18),e.gem(t,[0,m,f+.046],[.083,.102,.033]),e.gem(Ce[o],[0,m,f+.067],[.054,.068,.028],.19),Be(e,o,l)}function ze(e,o,l){if(o==="warden"||o==="captain"||o==="caller")return;const i=o==="picker";if(i||o==="miller"){const n=i?.248:.197,a=i?-.493:-.529;for(const t of D)e.pipe(B,[[t*.136,.67,-.238],[t*n,.551,-.339],[t*n,.474,a],[t*.161,.325,a],[t*.122,.35,-.262]],.026,.021),e.gem(T,[t*n,.518,a+.07],[.046,.061,.043]),!l&&e.pipe(Q,[[t*(n+.022),.536,-.371],[t*(n+.019),.468,a],[t*.177,.336,a]],.005);if(i){if(l)return;for(let t=0;t<4;t++){const s=t*2.38,r=.141*A(s),m=-.416+.138*P(s),f=.709+t%2*.029,u=[12919321,16035112,9968403,11055652][t];for(const g of D)e.ball(u,[r+g*.021,f,m],[.073,.076,.078]);e.pipe(B,[[r,f+.056,m],[r+.023,f+.118,m]],.009,.007),e.facet(Me,11128385,[r+.06,f+.107,m-.021],[[r,f+.086,m],[r+.059,f+.106,m-.054],[r+.11,f+.139,m-.068],[r+.079,f+.119,m+.024]])}}else{const t=[0,.827,-.525];e.ring(B,t,.097,.018,[Y/2,0,0]),e.ring(Q,[0,.819,-.526],.094,.011,[Y/2,0,0]),e.pipe(B,[t,[.09,.79,-.559],[.16,.701,-.589]],.016,.012),e.gem(K,[.159,.692,-.584],[.052,.07,.033]),l||e.gem(W,[.159,.699,-.615],[.024,.037,.01])}}else if(o==="reaper"){const n=[-.241,.304,-.314],a=[.184,.681,-.377];q(e,12024104,n,a,[[0,0],[.134,0],[.089,.38],[.097,.67],[.15,1],[0,1]],l?7:14);for(const t of[.21,.59,.65])q(e,t===.59?K:B,n,a,[[.106,t-.031],[.129,t-.022],[.126,t+.031],[.103,t+.032]],10);for(let t=0;t<(l?5:13);t++){const s=t*2.4,r=.192+.089*P(s),m=.678-.097*P(s),f=-.39+.137*A(s),u=[r+.173+.047*A(t),m+.12+.08*P(t),f-.059];e.pipe(t%2?16764786:13207855,[[.014,.528,-.421],[r,m,f],u],.018,.013,0,5),e.gem(t%3?15971144:14713890,u,[.031,.103,.031],0,[-.1,0,-.9]),l||e.pipe(g0,[u,[u[0]+.106,u[1]+.083,u[2]]],.007,.002)}}else{const n=[0,.546,-.341],a=15050591;for(let t=0;t<(l?2:4);t++){const s=.199-.033*t;e.ring(a,[0,.543,-.348-t*.006],s,.021),l||e.cast(V(74,1,(r,m)=>{const f=m0*r,u=f*27+1.21*m,g=s+.022*A(u);return[g*P(f),.543+g*A(f),-.348-t*.006+.023*P(u)]}),8803879)}for(const t of D)e.pipe(xe,[[t*.17,.68,-.207],[t*.129,.651,-.386],[t*.078,.628,-.37]],.028,.021),e.ball(K,[t*.209,.482,-.378],[.06,.087,.058]),e.ring(Q,[t*.209,.483,-.38],.058,.012,[Y/2,0,0]);e.ring(T,[n[0],.644,-.406],.031,.012),e.pipe(T,[[0,.625,-.406],[0,.43,-.406]],.019),e.pipe(W,[[-.073,.578,-.41],[.073,.578,-.41]],.012),e.pipe(W,[[-.087,.503,-.41],[0,.432,-.41],[.087,.503,-.41]],.017)}}const a0=new Map;function Ye(e){const o=a0.get(e);if(o)return o;function l(n){const a=X0(n);a.hold(0),De(a,e,n),ze(a,e,n),e==="captain"||e==="warden"||e==="caller"?we(a,e,n):ve(a,e,n);const t=a.done();return t.setAttribute("uv",E0(t,n)),t}const i=new L0({vertexColors:!0,roughness:.51,metalness:.15}),c={near:l(!1),far:l(!0),material:i,farMaterial:i};return a0.set(e,c),c}const H=[[0,0,0],[.15,.36,0],[-.15,.36,0],[.32,.72,0],[-.32,.72,0]],Ze=["Body","ThighL","ThighR","UpperL","UpperR","Head","ShinL","ShinR","ForeL","ForeR","Cape"],o0=[...H,H[0],[.18,.204,0],[-.18,.204,0],[.365,.585,0],[-.365,.585,0],H[0],H[0],H[0]],Ue=[0,0,0,0,0,0,1,2,3,4,0,4,3],O=o0.length*3,N=O+2;function Le(e){const o=[];e.updateMatrixWorld(!0),e.traverse(c=>{c instanceof H0&&o.push(c)});for(const c of o)c.geometry.applyMatrix4(c.matrixWorld);const l=o.find(c=>!c.name.includes("_lod"))??o[0],i=o.find(c=>c.name.includes("_lod"))??l;return{near:l.geometry,far:i.geometry,material:l.material,farMaterial:i.material}}let Pe;const Ve=()=>Pe??=Re();async function Re(){const e=Object.assign({"../../models/bestiary/AppleBasket.glb":V0,"../../models/bestiary/Axe.glb":O0,"../../models/bestiary/Banner.glb":N0,"../../models/bestiary/Centurion.glb":W0,"../../models/bestiary/Defender.glb":Q0,"../../models/bestiary/FireStaff.glb":J0,"../../models/bestiary/FlourSack.glb":K0,"../../models/bestiary/FrostStaff.glb":k0,"../../models/bestiary/Hammer.glb":ee,"../../models/bestiary/Mallet.glb":te,"../../models/bestiary/Myrmidon.glb":oe,"../../models/bestiary/Oar.glb":ne,"../../models/bestiary/Pitchfork.glb":ae,"../../models/bestiary/Shield.glb":re,"../../models/bestiary/Sickle.glb":ie,"../../models/bestiary/Sorcerer.glb":se,"../../models/bestiary/SpellBook.glb":le,"../../models/bestiary/StrawHat.glb":ce,"../../models/bestiary/Sword.glb":me,"../../models/bestiary/Wizard.glb":fe}),o=new x0().setMeshoptDecoder(M0);return new Map(await Promise.all(Object.entries(e).map(async([l,i])=>{const c=l.split("/").pop().slice(0,-4),n=Le((await o.loadAsync(i)).scene);return Se(c,n),[c,n]})))}const R=(e,o,l,i)=>({rim:new F(...e),shadow:new F(...o),edge:l,lift:i}),X=({relief:e})=>R(e.rim,e.shadow,e.edge,e.lift),Fe={town:R([1,.72,.42],[1,.95,.9],.25,.02),meadow:R([1,.78,.42],[1,.92,.8],.4,.035),rift:R([.42,.78,1],[.86,.9,1.2],.95,.12),abbey:R([1,.84,.56],[1,.94,1.08],.85,.11),sunstep:R([1,.86,.5],[.8,1,1.08],.95,.18),cinderwatch:R([.36,.95,1],[.5,1,1.3],1.15,.19),harbor:X(G.harbor),swamp:X(G.swamp),kite:X(G.kite),ice:X(G.ice),puppet:X(G.puppet)},Ae=`
  varying float vTall;
  uniform vec3 rimTint, shadowTint;
  uniform vec2 reliefPower;
  ${ue}
  ${de}
  varying vec3 vBind;
  varying vec3 vUpward;
  varying vec4 vDye;
  varying vec4 vState;
  uniform vec3 skyRim;
`,r0=`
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
    float lift=reliefPower.y*mix(.24,1.,smoothstep(3.,19.,vViewPosition.z));
    diffuseColor.rgb*=1.+dark*lift*12.*(.35+.65*high);
    diffuseColor.rgb+=shadowTint*dark*lift*(.16+.61*high);
    diffuseColor.rgb*=mix(1.-lift*2.4,1.+lift,high);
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
`,u0=(e,o)=>`
      ${e?"attribute vec4 _bones; attribute vec4 _weights;":""}
      ${o?"attribute vec2 _jointGlow;":"attribute vec2 _feet; attribute vec2 _arms;"}
      mat4 joint(int i){
        int row=gl_InstanceID;
        vec4 a=texelFetch(table,ivec2(i*3,row),0);
        vec4 b=texelFetch(table,ivec2(i*3+1,row),0);
        vec4 c=texelFetch(table,ivec2(i*3+2,row),0);
        return mat4(a.x,b.x,c.x,0.,a.y,b.y,c.y,0.,a.z,b.z,c.z,0.,a.w,b.w,c.w,1.);
      }`,d0=(e,o)=>e?`
      mat4 rig = joint(int(_bones.x)) * _weights.x;
      if (_weights.y>0.) rig+=joint(int(_bones.y))*_weights.y;
      if (_weights.z>0.) rig+=joint(int(_bones.z))*_weights.z;
      if (_weights.w>0.) rig+=joint(int(_bones.w))*_weights.w;
`:o?`
      mat4 rig=joint(int(_jointGlow.x+.5));
`:`
      float trunk=max(0.,1.-_feet.x-_feet.y-_arms.x-_arms.y);
      mat4 rig=joint(0)*trunk;
      if(_feet.x>.002)rig+=joint(1)*_feet.x;
      if(_feet.y>.002)rig+=joint(2)*_feet.y;
      if(_arms.x>.002)rig+=joint(3)*_arms.x;
      if(_arms.y>.002)rig+=joint(4)*_arms.y;`,h0=`
  float collapseEdge(vec3 bindPos, float height, float state) {
    float grain=sin(bindPos.x*24.+sin(bindPos.z*29.))*sin(bindPos.y*26.);
    return .15+.37*clamp(height,0.,1.85)+grain*.105-(state-1.);
  }
`;function Te(e,o,l,i){const c=new j0({depthPacking:I0});return c.customProgramCacheKey=()=>"bestiary-shadow-"+o+l+i,c.onBeforeCompile=n=>{n.uniforms.table=e;const a=o?d0(l,i)+`
transformed=(rig*vec4(transformed,1.)).xyz;`:"",t=`varying vec4 vCollapse;
`;n.vertexShader=t+`uniform highp sampler2D table;
`+(o?u0(l,i):"")+`
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vCollapse=vec4(position,texelFetch(table,ivec2(${O+1},gl_InstanceID),0).w);
        ${a}`),n.fragmentShader=t+h0+n.fragmentShader.replace("#include <alphatest_fragment>",`
      #include <alphatest_fragment>
      if(vCollapse.w>1. && collapseEdge(vCollapse.xyz,${o?"vCollapse.y":".8"},vCollapse.w)<0.)discard;`)},c}function je(e,o,l,i,c){const n=Fe[c],a=e.clone(),t=i&&e.vertexColors,s=t&&!!a.map;t||(a.metalness=.42),a.normalScale.multiplyScalar(.9),a.vertexColors=t;for(const r of[a.map,a.normalMap])r&&(r.anisotropy=4);return a.customProgramCacheKey=()=>"bestiary-"+i+!!a.normalMap+t+s,a.onBeforeCompile=r=>{ge(r,o),r.uniforms.skyRim={value:S0},r.uniforms.table=l,r.uniforms.dryBrush={value:q0()},r.uniforms.rimTint={value:n.rim},r.uniforms.shadowTint={value:n.shadow},r.uniforms.reliefPower={value:new T0(n.edge,n.lift)},r.vertexShader=`
      uniform highp sampler2D table;
      varying vec4 vDye;
      varying vec4 vState;
      varying float vTall;
      varying vec3 vBind;
      varying vec3 vUpward;
      ${i?u0(s,t)+(t?"varying vec2 vBrush;":""):""}
      ${r.vertexShader}`,i&&(r.vertexShader=r.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
`+d0(s,t)+(t?`
vBrush=vec2(_jointGlow.y,uv.x<-.5?uv.y:1.);`:"")).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=normalize(mat3(rig)*objectNormal);`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed=(rig*vec4(transformed,1.)).xyz;`)),r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vTall=${i?"position.y":".8"};
      vBind=position;
      vUpward=objectNormal;
      vDye=texelFetch(table,ivec2(${O},gl_InstanceID),0);
      vState=texelFetch(table,ivec2(${O+1},gl_InstanceID),0);`);const m=r0.replace("#include <map_fragment>",`
      vec2 enamelAt=${s?"vMapUv":"vec2(-1.,vBrush.y)"};
      if (enamelAt.x >= 0.) {
        #include <map_fragment>
      }`).replace("float glowMask=0.;","float glowMask=vBrush.x;").replace(/#ifdef USE_ROUGHNESSMAP[\s\S]*?#endif/,`
        vec3 pigment=diffuseColor.rgb;
        float brightness=max(max(pigment.r,pigment.g),pigment.b);
        float saturation=brightness-min(min(pigment.r,pigment.g),pigment.b);
        ${Y0}
        if(enamelAt.x>=0.)glowMask+=smoothstep(.39,.86,brightness)*smoothstep(.29,.66,saturation)*.48;`),f=r0.replace("float glowMask=0.;",`
      float glowMask=0.;
      vec2 loom=vec2(vBind.x+.54*vBind.z,vBind.y-.18*vBind.z);
      vec4 fibre=texture2D(dryBrush,loom*2.9);
      float fleck=dot(fibre.rga-vec3(.48,.35,.5),vec3(.32,.23,.12));
      vec3 dyeInk=diffuseColor.rgb;
      float dyed=smoothstep(.12,.46,max(dyeInk.r,max(dyeInk.b,dyeInk.g)));
      float coat=dyed*(1.-smoothstep(.23,.52,min(dyeInk.r,min(dyeInk.b,dyeInk.g))));
      diffuseColor.rgb*=1.+fleck*(.19+.64*coat);
      diffuseColor.rgb+=coat*.022*smoothstep(.34,.79,fibre.b);
    `);r.fragmentShader=Ae+h0+(t?`varying vec2 vBrush;
`:"")+`uniform sampler2D dryBrush;
`+r.fragmentShader.replace("#include <color_fragment>",t?"":"#include <color_fragment>").replace("#include <map_fragment>",t?`#include <color_fragment>
`+m:f).replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        if(vState.w<=0.)totalEmissiveRadiance+=diffuseColor.rgb*mix(glowMask*.85+.045,.13+.1*glowMask,iced);`).replace("#include <opaque_fragment>",`
        ${t?Z0:""}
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
        #include <opaque_fragment>`),t?r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_maps>",`
        if (enamelAt.x>=0.) {
          #include <normal_fragment_maps>
        }`).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=enamelAt.x<0.?clamp(mix(.68,.32,metalTrim)+burnish*.3+wear*.28,.24,.91):
          clamp(roughnessFactor,.39,.94);
        roughnessFactor=mix(roughnessFactor,.2+.45*rime,iced);`).replace("#include <metalnessmap_fragment>",`
        #include <metalnessmap_fragment>
        metalnessFactor=enamelAt.x<0. ? mix(.09,.46,metalTrim) : metalnessFactor*.35;`):r.fragmentShader=r.fragmentShader.replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+coat*(.13+.34*fleck),.28,.93);
      roughnessFactor=mix(roughnessFactor,.22+.42*rime,iced);`)},a}function v0(e,o,l,i,c,n,a="town"){const t=new Float32Array(N*4*i),s=new s0(t,N,i,R0,F0),r={value:s},m=new A0(o,je(l,c,r,n,a),i),f=new l0;for(let g=0;g<i;g++)m.setMatrixAt(g,f);n||m.instanceMatrix.setUsage(c0),m.count=0,m.frustumCulled=!1,m.castShadow=m.receiveShadow=!0;const u=n&&l.vertexColors;return m.customDepthMaterial=Te(r,n,u&&!!l.map,u),e.add(m),{mesh:m,data:t,texture:s}}function b0({mesh:e,data:o},l,i,c,n=+!c){const a=(e.count*N+O)*4;o[a]=l?.r??0,o[a+1]=l?.g??0,o[a+2]=l?.b??0,o[a+3]=i,o[a+4]=c?.r??0,o[a+5]=c?.g??0,o[a+6]=c?.b??0,o[a+7]=n}function y0(e){for(const{mesh:o,texture:l}of e)o.visible=o.count>0,o.visible&&(o.instanceMatrix.usage===c0&&(o.instanceMatrix.clearUpdateRanges(),o.instanceMatrix.addUpdateRange(0,o.count*16),o.instanceMatrix.needsUpdate=!0),l.clearUpdateRanges(),o.count===1&&l.addUpdateRange(0,N*4),l.needsUpdate=!0)}function Oe(e,o,l,i,c="town"){const n=[[o.near,o.material],[o.far,o.farMaterial]].map(([a,t])=>v0(e,a,t,l,i,!0,c));return{begin(){for(const{mesh:a}of n)a.count=0},add(a,t,s,r,m,f=+!m){const u=n[+t],{mesh:g,data:v}=u,S=o.near.hasAttribute("_bones")?o0.length:o.near.hasAttribute("_jointGlow")?6:5;for(let p=0;p<S;p++){const h=a[p]?p:Ue[p],d=a[h].elements,[w,b,x]=o0[h];let _=(g.count*N+p*3)*4;for(let y=0;y<3;y++,_+=4)v[_]=d[y],v[_+1]=d[4+y],v[_+2]=d[8+y],v[_+3]=d[12+y]-d[y]*w-d[4+y]*b-d[8+y]*x}return b0(u,s,r,m,f),g.count++,g.geometry},end(){y0(n)},dispose(){w0(n)}}}function w0(e){for(const{mesh:o,texture:l}of e)o.removeFromParent(),o.dispose(),o.material.dispose(),o.customDepthMaterial?.dispose(),l.dispose()}function Ne(e,o,l,i){const c=[[o.near,o.material],[o.far,o.farMaterial]].map(([n,a])=>v0(e,n,a,l,i,!1));return{begin(){for(const{mesh:n}of c)n.count=0},add(n,a,t,s,r,m=+!r){const f=c[+a];f.mesh.setMatrixAt(f.mesh.count,n),b0(f,t,s,r,m),f.mesh.count++},end(){y0(c)},dispose(){w0(c)}}}const Ie=[-.115,-.135,.256],Z=[-.24,1.18,.58],U=(e,o=[.62,0,.2])=>({prop:e,joint:4,at:Ie,turn:o}),We={Myrmidon:[U("Axe",Z)],Defender:[{...U("Sword"),at:[-.114,-.165,.195]},{prop:"Shield",joint:3,at:[.2,-.2,.3],turn:[0,.16,0]}],Wizard:[U("FireStaff")],Sorcerer:[U("FrostStaff")],Centurion:[{...U("Hammer",Z),at:[-.16,-.1,.18]}]},i0={prop:"StrawHat",joint:0,at:[0,1.5,-.05],turn:[-.12,0,0],dye:!0},Qe={miller:new $(14974263),boatman:new $(1409690),reaper:new $(10045731),picker:new $(5018191),warden:new $(4676516),caller:null,captain:null},Je={miller:{tool:U("Mallet",Z),loads:[{prop:"FlourSack",joint:0,at:[0,.34,-.361],turn:[.08,Math.PI,0]}]},picker:{tool:U("Sickle",Z),loads:[{prop:"AppleBasket",joint:0,at:[0,.32,-.377],turn:[.08,Math.PI,0]}]},boatman:{tool:U("Oar",Z),loads:[i0]},reaper:{tool:U("Pitchfork",[.5,0,.2]),loads:[i0]},warden:{loads:[]},captain:{loads:[{prop:"Banner",joint:0,at:[.1,.4,-.345],turn:[-.1,0,-.08]}]},caller:{loads:[{prop:"SpellBook",joint:0,at:[0,.3,-.38],turn:[0,Math.PI,0]}]}},Ke=e=>new l0().compose(new F(...e.at),new G0().setFromEuler(new $0(...e.turn,"YXZ")),new F(1,1,1));export{Ee as a,We as b,ue as c,Qe as d,Oe as e,Ke as f,Ne as g,Ye as h,Ve as i,Ze as j,E0 as k,ge as l,o0 as p,pe as s,Je as t};
