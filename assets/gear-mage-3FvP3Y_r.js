import{an as ae,cq as ye,cL as J,al as Le,am as de,a as M,C as E,dg as qt,d8 as ht,bM as tt,cy as ve,cs as se,cB as Wt,cJ as Zt,c$ as Ot,S as Kt,b$ as Ft,ch as Gt,cW as Et,cT as Jt,cX as Ut,d7 as Qt,D as eo}from"./three-core-rP5VFwKs.js";import{b as fe,a as $e,l as to,t as ge,s as Ue,p as Qe}from"./armour-craft-BjOCt6rJ.js";import{l as oo}from"./light-PrLqcpvD.js";import{G as no,M as so}from"./three-renderer-CyiPFgX2.js";const ao=`
{
  vec2 thread=vec2(costumeAt.x+.61*costumeAt.z,costumeAt.y+.32*costumeAt.z)*vec2(220.,196.);
  vec2 visibility=1.-smoothstep(vec2(.18),vec2(.55),fwidth(thread));
  vec2 warp=cos(thread*6.283185)*visibility;
  float floss=.5+.5*sin((thread.x+thread.y)*3.14159)*min(visibility.x,visibility.y);
  float yarn=mix(warp.x,warp.y,floss);
  diffuseColor.rgb*=.98+.105*yarn+.04*warp.x*warp.y;
  roughnessFactor=clamp(roughnessFactor-.09*yarn,.26,1.);
}
`,Ee=`
  float edge=pow(1.-facing,3.);
  outgoingLight+=edge*(.14*sqrt(max(diffuseColor.rgb,vec3(0.)))+vec3(.028,.032,.04));
`,ro=`
  #ifdef USE_MAP
    vec2 thread=vMapUv;
    float root=thread.y;
    float u=thread.x+.012*sin(root*6.6+4.3*thread.x)+.004*sin(13.*root+16.*thread.x);
    float phase=u*6.283185;
    float grain=fwidth(u);
    float flutes=(.61*sin(16.*phase+.8*sin(3.*phase))+.39*sin(28.*phase+root*4.7))*(1.-smoothstep(.013,.055,grain));
    float fibre=(.54*sin(71.*phase+3.1*sin(6.*phase+root*8.))+.46*cos(92.*phase+root*6.))*(1.-smoothstep(.003,.014,grain));
    float stray=cos(166.*phase+sin(73.*phase)+root*4.)*(1.-smoothstep(.0015,.006,grain));
    float ridge=.118*flutes+.105*fibre+.067*stray;
    diffuseColor.rgb*=clamp(.91+.114*root+ridge,.63,1.24);
    roughnessFactor=clamp(roughnessFactor-.064-.18*ridge,.22,.61);
  #endif
`,io=`
  #ifdef USE_MAP
    vec2 hDx=dFdx(thread),hDy=dFdy(thread);
    vec3 dAcross=dFdy(vViewPosition)*hDx.y-dFdx(vViewPosition)*hDy.y;
    float sense=sign(hDx.x*hDy.y-hDx.y*hDy.x);
    dAcross*=sense*inversesqrt(max(dot(dAcross,dAcross),1.e-14));
    normal=normalize(normal+dAcross*(.063*flutes+.071*fibre+.046*stray));
    vec3 along=cross(normal,dAcross);
    float beam=dot(along,normalize(normalize(vViewPosition)+vec3(-.34,.54,.69)));
    float knot=1.-smoothstep(.028,.17,abs(beam+.038*flutes));
    float smoothLock=smoothstep(.04,.17,root)*smoothstep(.01,.11,1.-root);
    diffuseColor.rgb+=smoothLock*(.1*knot*knot+.015*(1.-abs(beam)))*mix(vec3(.17,.21,.31),sqrt(max(vec3(0.),diffuseColor.rgb)),.72);
  #endif
`,co=`
  #ifdef USE_MAP
    vec2 q=(vMapUv-.5)*vec2(3.9,-3.9);
    float r=length(q);
    float grain=max(length(dFdx(q)),length(dFdy(q)));
    float pupil=length((q-vec2(0.,.09))/vec2(.446,.595));
    float visible=(1.-smoothstep(.065,.19,grain))*(1.-smoothstep(.888,1.,r));
    float irisEdge=smoothstep(.95,1.11,pupil);
    float angle=atan(q.y,q.x+.000001);
    float f=.61*sin(angle*39.+sin(21.*r+angle*12.))+.39*sin(angle*91.+r*18.);
    float rays=(1.-smoothstep(.019,.082,grain))*f;
    float lens=1.-smoothstep(-.88,.4,q.y);
    vec3 glow=sqrt(max(diffuseColor.rgb,vec3(0.)));
    float arc=exp(-64.*pow(abs(r-.759-.036*rays),2.));
    diffuseColor.rgb+=visible*irisEdge*glow*(arc*(.098+.27*lens)+rays*(.12+.18*lens));
    diffuseColor.rgb+=visible*vec3(.056,.085,.16)*exp(-7.*dot(q-vec2(.36,.23),q-vec2(.36,.23)));
    diffuseColor.rgb+=visible*glow*.12*exp(-49.*abs(pupil-1.071));
    diffuseColor.rgb=max(vec3(0.),diffuseColor.rgb);
    roughnessFactor=mix(roughnessFactor,.235,visible);
  #endif
`,lo={Iris:`
    outgoingLight+=vec3(.063,.087,.146)*pow(1.-facing,2.);
  `,Cotton:Ee,Linen:Ee,"Woven cloth":Ee,Hair:`
    float silk=1.-smoothstep(.06,.32,abs(dot(normal,normalize(vec3(-.18,.85,.49)))-.65));
    // The colour transform on saturated copper can leave a negative blue
    // component in shadow. A NaN here also poisons the film's bloom taps.
    vec3 fibre=sqrt(max(diffuseColor.rgb,vec3(0.)));
    float rim=1.-facing;
    float glint=1.-smoothstep(.008,.06,abs(dot(normal,normalize(vec3(-.18,.85,.49)))-.69));
    outgoingLight+=fibre*(.13*silk*silk+.19*rim*rim*rim)+.046*glint*mix(fibre,vec3(1.),.45);
  `,Skin:`
    outgoingLight+=vec3(.13,.036,.016)*pow(1.-facing,2.4)*smoothstep(.02,.6,diffuseColor.r);
  `,Metal:`
    float strip=1.-smoothstep(.02,.19,abs(reflect(-viewDir,normal).y-.25));
    outgoingLight+=mix(diffuseColor.rgb,vec3(1.),.25)*(.31*strip+.19*pow(1.-facing,3.));
  `};function fo(e){const a=new Set;e.traverse(l=>{if(!(l instanceof ae)||!(l.material instanceof ye))return;const t=l.material,o=lo[t.name];if(!o||a.has(t))return;a.add(t);const r=t.onBeforeCompile,n=t.customProgramCacheKey();t.customProgramCacheKey=()=>n+"-costume-"+t.name,t.onBeforeCompile=function(s,f){r.call(this,s,f),o===Ee&&!n.endsWith("-cloak")&&(s.vertexShader=`varying vec3 costumeAt;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
costumeAt=position;`),s.fragmentShader=`varying vec3 costumeAt;
`+s.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+ao)),t.name==="Hair"&&(s.fragmentShader=s.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+ro).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+io)),t.name==="Iris"&&(s.fragmentShader=s.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
{`+co+"}")),s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
        {
          vec3 viewDir=normalize(vViewPosition);
          float facing=clamp(dot(viewDir,normal),0.,1.);
          ${o}
        }
        #include <opaque_fragment>`)}})}const{sin:ce,cos:Xe,PI:et}=Math,{smoothstep:De}=ve,rt=new WeakMap;function mo(e){if(!e.index||!e.hasAttribute("groom")||e.hasAttribute("hairAxis"))return;const a=e.attributes.tangent;a||e.computeTangents();const{normal:l,tangent:t}=e.attributes,o=new qt(new Int8Array(l.count*3),3,!0),r=new M,n=new M;for(let s=0;s<l.count;s++)n.fromBufferAttribute(l,s),r.fromBufferAttribute(t,s).cross(n).normalize().multiplyScalar(t.getW(s)),o.setXYZ(s,r.x,r.y,r.z);a||e.deleteAttribute("tangent"),e.setAttribute("hairAxis",o)}function go(e){const a=e.geometry;if(a.hasAttribute("groom"))return;const l=rt.get(a);if(l){e.geometry=l;return}const{position:t,uv:o,normal:r,color:n,skinWeight:s,skinIndex:f}=a.attributes;if(!o||!n||!t||!f||!s)return;const i=e.name==="BraidSatin",c=e.name==="CrownSatin";if(e.name==="UnderhairSatin"||e.name==="HairBaseSatin"){a.setAttribute("groom",new J(new Float32Array(o.count*2).fill(.5),2));return}const g=[];for(let w=0;w<o.count;){let x=1;for(;w+x<o.count&&o.getY(w+x)===0;)x++;let j=w+x;for(;j<o.count&&o.getY(j)>0;)j+=x;if(x<3||j>o.count||o.getX(w+x-1)>.999||o.getY(j-1)<.99)return;const R=ce(93.137*(g.length+1)+.72*e.name.charCodeAt(0))*534.391;g.push({start:w,n:x,m:(j-w)/x,seed:R-Math.floor(R)}),w=j}if(i&&g.length===6){const w=po(e,g);rt.set(a,w),e.geometry=w;return}const p=2;let h=0,v=0;for(const{n:w,m:x}of g)h+=(w+1)*((x-1)*p+1),v+=6*w*(x-1)*p;const u=new Le,d=new de(new Float32Array(h*3),3),y=d.clone(),b=d.clone(),_=new de(new Float32Array(h*2),2),S=_.clone(),C=new de(new Uint16Array(h*4),4),z=new de(new Float32Array(h*4),4),k=new Uint16Array(v),Y=new M,P=new M,V=new M,$=new M,F=new E,U=new E;let B=0,A=0;for(const{start:w,n:x,m:j,seed:R}of g){const O=(j-1)*p,Z=R*et*2;for(let q=0;q<=O;q++){const K=q/O,ee=Math.floor(q/p),te=w+ee*x;if(Y.set(0,0,0),c){for(let oe=0;oe<x;oe++)Y.add(P.fromBufferAttribute(t,te+oe)),q%2&&Y.add(P.fromBufferAttribute(t,te+x+oe));Y.divideScalar(x*(1+q%2))}const me=x<8?.13:x<11?.57:c?1.31:1,ne=ce(et*K);for(let oe=0;oe<=x;oe++,B++){const L=te+oe%x,be=oe/x;if(P.fromBufferAttribute(t,L),V.fromBufferAttribute(r,L),F.setRGB(n.getX(L),n.getY(L),n.getZ(L)),q%2?(P.lerp($.fromBufferAttribute(t,L+x),.5),V.add($.fromBufferAttribute(r,L+x)).normalize(),U.setRGB(n.getX(L+x),n.getY(L+x),n.getZ(L+x)),F.lerp(U,.5)):ee>0&&ee<j-1&&(P.multiplyScalar(.72).addScaledVector($.fromBufferAttribute(t,L-x),.14).addScaledVector($.fromBufferAttribute(t,L+x),.14),V.multiplyScalar(.66).addScaledVector($.fromBufferAttribute(r,L-x),.17).addScaledVector($.fromBufferAttribute(r,L+x),.17).normalize(),F.lerp(U.setRGB(n.getX(L-x),n.getY(L-x),n.getZ(L-x)),.19),F.lerp(U.setRGB(n.getX(L+x),n.getY(L+x),n.getZ(L+x)),.16)),c){$.copy(Y).sub(P);const re=Math.atan2(Y.x,-Y.z-.1),st=ne*(.012*ce(Z+.64+K*5)+.007*Xe(Z*3+K*4.1)),We=ne*(.004+.009*ce(Z*.9+3.7*K));P.addScaledVector($,.09*Xe(Z+3*K)*ne),P.x+=st*Xe(re)+We*ce(re),P.z+=st*ce(re)-We*Xe(re),$.set(P.x,(P.y-.676)*.93,(P.z+.079)*1.1).normalize(),V.dot($)>0&&V.lerp($,.49).normalize();const Ze=.5+.31*ce(5.3*re+1.1)+.19*ce(12*re+4),yt=1-De(K,0,.18),Me=.873+.18*Ze+.085*R-.12*yt;F.r=(F.r*.7+.27)*Me,F.g=(F.g*.71+.168)*Me*(.9+.14*R),F.b=(F.b*.73+.068)*Me*(.84+.27*R)}if(d.setXYZ(B,P.x,P.y,P.z),y.setXYZ(B,V.x,V.y,V.z),b.setXYZ(B,F.r,F.g,F.b),S.setXY(B,R,me),_.setXY(B,be,K),C.setXYZW(B,f.getX(L),f.getY(L),f.getZ(L),f.getW(L)),q%2&&f.getX(L)===f.getX(L+x)&&f.getY(L)===f.getY(L+x)?z.setXYZW(B,(s.getX(L)+s.getX(L+x))*.5,(s.getY(L)+s.getY(L+x))*.5,0,0):z.setXYZW(B,s.getX(L),s.getY(L),s.getZ(L),s.getW(L)),q<O&&oe<x){const re=B+x+1;k[A++]=B,k[A++]=B+1,k[A++]=re,k[A++]=B+1,k[A++]=re+1,k[A++]=re}}}}u.setIndex(new de(k,1)),Object.entries({position:d,normal:y,color:b,uv:_,groom:S,skinWeight:z,skinIndex:C}).forEach(([w,x])=>u.setAttribute(w,x)),rt.set(a,u),e.geometry=u}function po(e,a){const{position:l,skinIndex:t}=e.geometry.attributes,o=new Le,r=[],n=[],s=[],f=[],i=[],c=[],m=[],g=[],p=12,h=124,v=new M,u=new M,d=new M,y=new E,b=new E(9982768),_=new E(16767624);for(const S of[0,3]){const C=a.slice(S,S+3),{n:z,m:k}=C[0],Y=[];for(let U=0;U<k;U++){const B=new M;for(const{start:A}of C)for(let w=0;w<z;w++)B.add(v.fromBufferAttribute(l,A+U*z+w));Y.push(B.multiplyScalar(1/(3*z)))}const P=new ht(Y.filter((U,B)=>!(B%3)||B===k-1)),V=t.getX(C[0].start),$=Math.abs(Y.at(-1).z-Y[0].z)/.342,F=Array.from({length:h+1},(U,B)=>{const A=B/h,w=P.getPoint(A),x=P.getTangent(A),j=new M(w.x,.55*(w.y-.56),w.z+.068);j.addScaledVector(x,-x.dot(j)).normalize();const R=new M().crossVectors(x,j).normalize();w.addScaledVector(j,.005*De(A,0,.13));const O=$*(.17+.83*De(A,0,.12))*(1-.14*De(A,.87,1));return{a:w,radial:j,span:R,r:O}});for(const[U,B]of C.entries()){const A=F.map(({a:w,radial:x,span:j,r:R},O)=>{const Z=2*et*(O/h*3.07+U/3)+.17*ce(9*O/h);return w.clone().addScaledVector(j,.015*R*ce(Z)).addScaledVector(x,.0108*R*ce(2*Z))});for(let w=0;w<=h;w++){const{radial:x,r:j}=F[w],R=A[Math.min(h,w+1)].clone().sub(A[Math.max(w-1,0)]).normalize();u.crossVectors(R,x).normalize();const O=new M().crossVectors(u,R);for(let Z=0;Z<=p;Z++){const q=r.length/3,K=2*et*Z/p,ee=Xe(K),te=ce(K);d.copy(O).multiplyScalar(ee).addScaledVector(u,.86*te).normalize(),v.copy(A[w]).addScaledVector(O,.0108*j*ee).addScaledVector(u,.0128*j*te);const me=De(d.dot(x),-.39,.89);if(y.copy(b).lerp(_,.14+.8*me).multiplyScalar(.83+.13*B.seed+.09*d.y),r.push(v.x,v.y,v.z),n.push(d.x,d.y,d.z),s.push(y.r,y.g,y.b),i.push(V,0,0,0),c.push(1,0,0,0),m.push(Z/p,w/h),g.push(B.seed,.52),w<h&&Z<p){const ne=q+p+1;f.push(q,q+1,ne,q+1,ne+1,ne)}}}}}return o.setIndex(f),o.setAttribute("position",new J(r,3)),o.setAttribute("normal",new J(n,3)),o.setAttribute("color",new J(s,3)),o.setAttribute("uv",new J(m,2)),o.setAttribute("groom",new J(g,2)),o.setAttribute("skinIndex",new tt(i,4)),o.setAttribute("skinWeight",new J(c,4)),o}const mt=16102227,Fe=16768143,Tt=1586544,gt=12247029,Te=16186623,uo=1332907,He=3390719,ho=8580607;function Se(e,a,l,t,o,r){const n=t[0]-l[0],s=t[1]-l[1],f=Math.hypot(n,s),i=(p,h=0,v=0)=>{const[u,d,y]=to(l,t,p),b=h*o+r*Math.sin(Math.PI*p);return a(u-b*s/f,d+b*n/f,y+v)},c=i(0),m=i(1),g=i(.42,0,o*.55);for(const p of fe){const h=i(.25,p*.86),v=i(.57,p),u=i(.8,p*.48,1);e.facet(p<0?uo:He,p<0?Tt:gt,i(.28,p*.25,o*.49),[c,h,v,g],.64),e.facet(p<0?He:ho,Te,i(.66,p*.37,o*.29),[g,v,u,m],1),e.pipe(p<0?mt:Fe,[c,h,v],1.85,.54,0,5)}e.pipe(Te,[c,g,m],1.6,.21,.75,5)}function vo(e){for(const l of fe){const t=(o,r,n)=>[l*o,r,-26+o*o*.00131-.11*r-n];Se(e,t,[21,6,0],[100,93,0],13,8),Se(e,t,[28,3,5],[142,66,1],14,4),Se(e,t,[26,-3,8],[122,23,6],11,-4),e.pipe(Fe,[t(22,-5,11),t(68,-10,12),t(96,4,10),t(104,15,7)],2.7,.82,0,6),e.pipe(mt,[t(16,-13,8),t(54,-32,12),t(84,-17,9),t(93,1,11)],1.33,.96,0,5),e.gem(He,t(54,-40,12),[5.6,12,5.6],1);for(const[o,r]of[[30,-22],[76,-25],[89,-10]])e.gem(Te,t(o,r,10),[3,3,3],.4)}const a=(l,t,o)=>[161+.845*l-.163*t+.51*o,208+.951*t+.305*o,353-.534*l-.257*t+.804*o];Se(e,a,[6,13,0],[82,111,-9],15,8),Se(e,a,[11,8,3],[120,65,-12],17,6),Se(e,a,[13,1,5],[105,21,-1],13,1),Se(e,a,[-8,11,-1],[-9,76,-3],10,-7);for(const[l,t,o]of[[28,-9,51],[54,13,50]]){const r=a(l,t,10),n=a(l+5,t-14,17),s=a(l+6,t-o+3,19);e.pipe(11495459,[r,n,s],2.06,1.53,0,6),e.gem(Fe,n,[3.4,4.6,3.4]),e.gem(gt,a(l+6,t-28,19),[2.75,4.5,2.75],.44),e.gem(Fe,s,[5,5,5]),e.gem(He,a(l+6,t-o-9,19),[6.1,13.9,6.1],1)}$e(e,Tt,a(0,0,-16),a(0,0,10),[[9,0],[34,.52],[35,.79],[28,1],[0,1]],18),$e(e,mt,a(0,0,4),a(0,0,13),[[32,0],[35,.17],[33,.57],[30,.79],[27,.5]],18);for(let l=0;l<6;l++){const t=ge*l/6,o=Math.cos(t),r=Math.sin(t),n=(f,i,c)=>a(f*o-i*r,f*r+i*o,c),s=l%3===0?53:44;e.facet(Te,gt,n(0,28,22),[n(0,6,12),n(8,26,12),n(0,s,11),n(-8,26,12)],.38);for(const f of fe)e.pipe(Fe,[n(0,21,14),n(f*12,32,14)],2.37,1.32,0,6),e.gem(Te,n(f*12,32,14),[2.3,2.3,2.3],.47);e.gem(He,n(11,19,14),[4.2,4.5,4.2],.82)}$e(e,Fe,a(0,0,16),a(0,0,25),[[13,0],[17,.42],[16,.76],[12,1],[0,1]],12),e.gem(1280991,a(0,0,25),[14,17,11],1,[0,.67,-.23]),e.gem(Te,a(-3,6,33),[2,3,2],1)}function yo(e,a){const l=e.onBeforeCompile,t=e.customProgramCacheKey();e.customProgramCacheKey=()=>t+"-snow-pin",e.onBeforeCompile=function(o,r){l.call(this,o,r),o.uniforms.pinLight=a,o.vertexShader=`attribute vec2 _jointGlow; varying float opal;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
opal=_jointGlow.y;`),o.fragmentShader=`varying float opal; uniform float pinLight;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
        {
          vec3 eye=normalize(vViewPosition);
          vec3 ray=reflect(-eye,normal);
          float sky=smoothstep(-.42,.68,ray.y);
          float fleck=pow(max(0.,dot(ray,normalize(vec3(-.4,.7,.43)))),32.);
          float rim=pow(1.-clamp(dot(normal,eye),0.,1.),2.);
          vec3 enamel=outgoingLight*.24+diffuseColor.rgb*(.28+.95*sky);
          float reflection=pow(max(0.,1.-abs(ray.y-.18)),7.);
          enamel+=vec3(.09,.39,.82)*(.08+rim)+vec3(.61,.92,1.)*(fleck+.43*reflection);
          enamel+=vec3(.24,1.02,1.54)*pinLight*(.38+.74*sky+rim);
          outgoingLight=mix(outgoingLight,enamel,opal);
        }
        #include <opaque_fragment>
      `)}}function it(e,a,l){const t=e.onBeforeCompile,o=e.customProgramCacheKey();e.customProgramCacheKey=()=>o+(l?"-wand-setting":"-snowdrop"),e.onBeforeCompile=function(r,n){t.call(this,r,n),r.uniforms.inlayPower=a,r.vertexShader=`varying vec3 settingPoint;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
settingPoint=position;`),r.fragmentShader=`varying vec3 settingPoint; uniform float inlayPower;
`+r.fragmentShader.replace("#include <opaque_fragment>",`
        {
          vec3 base=diffuseColor.rgb;
          float height=${l?"settingPoint.y-.629":"settingPoint.y-.384"};
          float scale=${l?".141":".079"};
          float peak=max(base.r,max(base.g,base.b));
          float blue=smoothstep(.07,.48,(base.b-base.r)/max(.08,peak));
          float gem=blue*smoothstep(.06,.38,peak);
          float lens=1.-smoothstep(.28,1.,abs(height)/scale);
          vec3 v=normalize(vViewPosition);
          vec3 ray=reflect(-v,normal);
          float rim=pow(1.-clamp(dot(v,normal),0.,1.),2.);
          float streak=1.-smoothstep(.03,.23,abs(ray.y+.26*ray.x+.16));
          float spark=gem*lens*(.21+.42*streak+.51*rim);
          vec3 tint=mix(vec3(.05,.51,1.),base/max(peak,.01),.83);
          outgoingLight+=spark*tint*.37;
          outgoingLight+=inlayPower*lens*(tint*gem*(.54+.86*rim)+vec3(.49,.81,1.)*(.077+.31*streak));
        }
        #include <opaque_fragment>
      `)}}const{smoothstep:qe,lerp:Je}=ve,he=new M(.363,.519,-.161),Ce=new M(he.x,.384,he.z);function bo(e){const a=e.getObjectByName("Snowdrop");if(a)return a;const l=e.getObjectByName("StarWandSatin");if(!(l instanceof se))return;const t=l.skeleton.bones.findIndex(n=>n.name==="Chest");if(t<0)return;const o=new Wt;o.name="Snowdrop";const r=l.skeleton.boneInverses[t].clone().multiply(l.bindMatrix);return o.position.copy(he).applyMatrix4(r),o.quaternion.setFromRotationMatrix(r),l.skeleton.bones[t].add(o),o}function vt(e,a,l){const t=m=>a.bones.findIndex(g=>g.name===m),o=t("Hips"),r=t("Chest"),n=t("Cape"),s=t("StaffSocket"),f=e.getAttribute("position"),i=new Uint16Array(f.count*4),c=new Float32Array(f.count*4);for(let m=0;m<f.count;m++){const g=f.getY(m),p=g>.349,h=l!==1?0:p?qe(g,.349,.465):qe(g,.247,.349);i[m*4]=l===0?s:l===2?r:p?o:n,i[m*4+1]=l===1?p?r:o:0,c[m*4]=1-h,c[m*4+1]=h}e.setAttribute("skinIndex",new tt(i,4)),e.setAttribute("skinWeight",new J(c,4))}function wo(e,a,l,t){const o=e.getAttribute("position"),r=e.boundingBox.max.y-e.boundingBox.min.y,n=u=>.5+o.getY(u)/r,s=new Zt,f=new M;for(let u=0;u<o.count;u++)Math.abs(n(u)-.28)<.045&&s.expandByPoint(f.fromBufferAttribute(o,u));const i=s.getCenter(new M),c=s.getSize(f),m=.023/Math.max(.085,c.x,c.z),g=[.315,.35,.392,.425][l]*(t?1.045:1),p=[.141,.079,.041,.022][l],h=[.76,.71,.77,.73][a],v=.629+g*(.4-h);for(let u=0;u<o.count;u++){const d=n(u),y=d<.15?p+.36*d:d<.28?Je(p+.054,.32,(d-.15)/.13):d<.4?Je(.32,v,(d-.28)/.12):.629+g*(d-h),b=Je(m,g,qe(d,.34,.49)),_=1-qe(d,.29,.5);o.setXYZ(u,-.251+b*(o.getX(u)-i.x*_),y,.059+b*(o.getZ(u)-i.z*_))}}function Yt(e,a){return[.128,.144,.157,.174][e]*(a?1.055:1)}function xo(e,a,l,t){const o=e.getAttribute("position"),r=e.boundingBox.getSize(new M),n=[.524,.584,.652,.705][l]*(t?1.035:1),s=[.245,.282,.308,.325][l];for(let f=0;f<o.count;f++){const i=.5-o.getY(f)/r.y,c=2*o.getX(f)/r.x,m=qe(i,.16,.84),g=-c*n*.5*Je(.91,1,m),p=a===4?.034*Math.cos(3*Math.PI*c):a===5?-.023*c*c:a===6?.026*Math.cos(6*Math.PI*c):.054*c*c,h=.475-s*i+(l>=2?p:0)*m*m,v=-.098-.291*i+.107*c*c-.16*o.getZ(f);o.setXYZ(f,g,h,v)}}function jt(e,a,l,t,o){const r=Math.floor(l/4);if(e.computeBoundingBox(),r===2){const n=Yt(t,o);e.scale(n,n,n).translate(Ce.x,Ce.y,Ce.z)}else r===0?wo(e,l,t,o):xo(e,l,t,o),e.getAttribute("position").needsUpdate=!0,e.computeVertexNormals(),e.index&&e.hasAttribute("uv")&&e.hasAttribute("tangent")&&e.computeTangents();e.computeBoundingBox(),e.computeBoundingSphere(),a&&vt(e,a,r)}const{cos:Ae,sin:Ye,PI:Vt}=Math,pt=1651558,_o=6567463,ut=5797010,dt=11060186,Rt=15266804,ke=16038217,_e=16768903,It=12021803,So=5230335;function ko(e,a,l,t){for(const o of fe)e.spin(ke,[[l-5,-4],[l-.8,-3],[l,-2],[l,0],[l-1,.96],[l-4,1.43]],[0,a+o*t,0],void 0,0,18),e.ring(_e,[0,a+o*t-1,0],l,.71,[Vt/2,0,0])}function Ao(e,a){e.spin(_o,[[0,25],[6,31],[9,47],[8,99],[10,163],[10,233],[10,416],[12,502],[7,547],[0,554]]);const l=[[11,0],[11.78,.105],[12.17,.21],[12.23,.72],[12.37,.85],[12.06,.93],[11,1]],t=Qe(306,l.length-1,(r,n)=>{const[s,f]=l[Math.round(n*(l.length-1))],i=r*17*ge;return[s*Ye(i),230+10.2*(17*r+f),s*Ae(i)]},!1),o=[1319760,2704505,3428480,2441328,5534369,1979485,1319760].map(r=>new E(r));t.setAttribute("color",new J(o.flatMap(r=>Array.from({length:307},()=>r.toArray()).flat()),3)),e.cast(t,16777215);for(const[r,n,s]of[[48,9,13],[151,8,14],[234,7,15],[409,7,15],[489,8,17],[537,13,21]]){e.spin(pt,[[s-5,r-n-2],[s-1,r-n],[s-1,r+n],[s-5,r+n+2]]),ko(a,r,s,n);for(let f=0;f<6;f++){const i=ge*f/6;a.gem(f%2?dt:_e,[Ye(i)*s,r-1,Ae(i)*s],[2.7,n*.668,2.7])}}for(const[r,n,s]of[[158,67,12],[414,68,13]]){e.spin(Rt,[[9,r-1],[s,r+1],[s,r+n],[9,r+n+1]],void 0,void 0,0,20);for(let f=0;f<3;f++){const i=(c,m)=>{const g=f*ge/3+c*4.29+.26*m;return[(s+.38)*Ye(g),r+n*c,(s+.38)*Ae(g)]};e.cast(Qe(32,1,i),ut)}}for(let r=0;r<8;r++){const n=r*ge/8,s=(f,i)=>[f*Ye(n),i,f*Ae(n)];a.pipe(r%2?It:ke,[s(9,52),s(8.24,96),s(9.84,145)],1.1,.61,0,5),r%2&&a.pipe(_e,[s(9,39),s(11,29),s(10,17)],2,.31,0,6)}}function Co(e,a,l){for(const t of fe){const o=[[0,492,0],[12*t,518,2*t],[0,542,8*t],[-21*t,562,6*t],[-45*t,589,-5*t],[-54*t,622,-14*t],[-47*t,647,-9*t],[-19*t,676,2*t],[0,698,6*t],[9*t,717,0]],r=new ht(o.map(s=>new M(...s))),n=(s,f,i)=>{const c=r.getPointAt(s),m=r.getTangentAt(s),g=(1-.88*Math.pow(s,9))*(8.4+1.9*Ae(s*ge*2));return[c.x+f*g*m.y,c.y-f*g*m.x,c.z+g*i]};for(const[s,f,i,c,m]of[[-1,0,-.69,.57,ke],[-.69,.57,-.47,.48,It],[-.47,.48,0,.78,pt],[0,.78,.47,.48,ut],[.47,.48,.69,.57,_e],[.69,.57,1,0,ke]])for(const g of fe)(m===pt||m===ut?e:a).cast(Qe(44,1,(h,v)=>n(h,s+(i-s)*v,g*(f+(c-f)*v))),m);for(let s=0;s<4;s++){const f=.394+.106*s;for(const i of fe)a.gem(_e,n(f,0,.749*i),[3,4.86,3],0,[0,0,t*(.61-.42*s)])}for(let s=0;s<3;s++){const f=t*(51-s*8),i=610+s*8;a.pipe(s===1?dt:ke,[[0,544+s*5,0],[t*32,558+s*9,t*8],[f,586+s*7,t*6],[f+t*3,i,0]],5,.38),a.gem(s===1?dt:_e,[f+t*2,i-2,0],[3.6,9,3.2],0,[0,0,-.27*t])}a.pipe(ke,[[0,539,8*t],[9*t,558,6*t],[0,574,0]],5.4,2.9),a.pipe(_e,[[0,685,0],[14*t,698,0],[10*t,710,0],[0,726,0]],2.8,1.17),a.gem(Rt,[0,698,t*10],[5.6,12,3]);for(let s=0;s<4;s++){const f=.67*s+.49;l.gem(12976127,[t*9*Ye(f),698+9*Ae(f),t*7],[1.2,1.9,1.2])}}for(const t of[575,682])a.spin(ke,[[1,t-6],[6.7,t-1],[6.7,t+2],[1,t+6]]),a.ring(_e,[0,t,0],6.7,1.11,[Vt/2,0,0]);e.gem(So,[0,718,0],[5.1,12,5.1])}function wt(e,a,l,t){const o=[[.001,-1,0],[.31,-.694,.5],[.956,-.178,0],[1,-.1,0],[.938,.249,.5],[.68,.49,0],[.001,1,0]],r=[],n=[],s=[2329817,6477564,3563451,3321071,2510520,5105407,2201071];for(let i=0;i<10;i++){const c=(m,g)=>{const[p,h,v]=o[g],u=(m+v)*ge/10,d=(g===2||g===3?.041:g===4?.079:0)*(m%2?1:-1);return[l*p*Ye(u),a+t*(h+d),l*p*Ae(u)]};for(let m=0;m<o.length-1;m++){const g=c(i,m),p=c(i+1,m),h=c(i,m+1),v=c(i+1,m+1);r.push(...g,...p,...h,...h,...p,...v);for(let u=0;u<2;u++){const d=new E(s[(i*2+m*3+u)%s.length]);m===2&&d.lerp(new E(12517375),.18);for(let y=0;y<3;y++)n.push(d.r,d.g,d.b)}}}const f=new Le().setAttribute("position",new J(r,3)).setAttribute("color",new J(n,3));f.computeVertexNormals(),e.cast(f,16777215)}function Bo(e){const a=e.getObjectByName("StarWandSatin");if(!(a instanceof se)||a.geometry.userData.chased)return;const l=Ue(!1),t=Ue(!1),o=Ue(!1),r=Ue(!1);Ao(l,t),Co(l,t,r),wt(o,629,30,55),wt(o,19,12,23);const n={StarWandSatin:l,StarWandAlloy:t,StarWandCrystalSatin:o,LightGlowStaff:r};for(const[s,f]of Object.entries(n)){const i=e.getObjectByName(s);if(!(i instanceof se))continue;const c=f.done().translate(-251,0,59).scale(.001,.001,.001);c.deleteAttribute("_jointGlow"),vt(c,a.skeleton,0),c.userData.chased=!0,i.geometry=c}}function Ve(e){return e.userData.wandFlare??={value:0}}function zo(e,a){e.emissive.setHex(0),e.roughness=.219;const l=e.onBeforeCompile,t=e.customProgramCacheKey();e.customProgramCacheKey=()=>t+"-sapphire",e.onBeforeCompile=function(o,r){l.call(this,o,r),o.uniforms.crystalPower=a,o.vertexShader=`varying vec3 lensPoint;
`+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      bool large=position.y>.22;
      vec3 centre=vec3(-.251,large?.629:.019,.059);
      lensPoint=(position-centre)/(large?vec3(.03,.055,.03):vec3(.012,.023,.012));
    `),o.fragmentShader=`varying vec3 lensPoint; uniform float crystalPower;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
      {
        vec3 v=normalize(vViewPosition),ray=reflect(-v,normal);
        float fresnel=pow(1.-clamp(dot(v,normal),0.,1.),2.);
        float light=smoothstep(-.25,.53,ray.y);
        float glint=pow(max(0.,dot(ray,normalize(vec3(-.41,.67,.59)))),36.);
        vec3 scatter=refract(-v,normal,.656);
        vec3 p=lensPoint+.33*scatter;
        float seam=abs(fract(dot(p,vec3(1.21,-2.6,.9))+.058*sin(p.z*14.))-.5);
        float facet=1.-smoothstep(.0,.039+fwidth(seam),seam);
        float depth=1.-smoothstep(.0,.54,length(p.xy-.22*scatter.xy));
        float lamp=crystalPower;
        vec3 glass=diffuseColor.rgb*(.312+.83*light+.68*fresnel+.41*facet+depth*1.6);
        vec3 shine=vec3(.22,.79,1.)*(.23*fresnel+.17*depth)+glint*1.08;
        vec2 q=abs(lensPoint.xy+vec2(.16,-.192)-.054*v.xy);
        float star=max(0.,1.-sqrt(q.x)*1.39-sqrt(q.y)*1.92);
        shine+=vec3(.87,.98,1.)*(3.6*star*star+pow(depth,5.)*.29);
        outgoingLight=outgoingLight*.185+glass*(1.+lamp)+shine+lamp*vec3(.22,.68,.95);
      }
      #include <opaque_fragment>
    `)}}const ct=15706696,xt=16768904,Oe=16775143,Lo=2372453,_t=10869485;function Mo(e){const a=e.getObjectByName("BraidSatin");if(!(a instanceof se))return;const{uv:l,position:t}=a.geometry.attributes,o=a.skeleton.getBoneByName("Head");if(!o||!l||o.getObjectByName("Braid clasp"))return;const r=a.skeleton.bones.indexOf(o),n=new M,s=new M;let f=0,i=0;for(let b=0;b<t.count;b++)s.fromBufferAttribute(t,b),l.getY(b)===1&&(n.add(s),f++),i=Math.max(i,Math.abs(s.x));if(!f)return;n.multiplyScalar(1/f);const c=!!e.getObjectByName("DawnHammer"),m=!!e.getObjectByName("StarWandSatin"),g=Ue(!1),p=c?ct:_t,h=c?xt:Oe,v=c?8:6;$e(g,Lo,[0,0,-2],[0,0,-31],[[14,0],[29,.4],[31,.78],[28,1],[0,1]],16),$e(g,p,[0,0,-20],[0,0,-33],[[30,0],[32,.21],[32,.6],[29,.81],[25,.89],[24,.54]],16),g.ring(h,[0,0,-31],26.5,1.58);for(let b=0;b<v;b++){const _=b*ge/v,S=(k,Y,P)=>[k*Math.cos(_)-Y*Math.sin(_),k*Math.sin(_)+Y*Math.cos(_),P],C=c?b%2?33:44:38;if(!c)for(const k of fe)g.pipe(_t,[S(0,19,-33),S(k*8,26,-34),S(k*8,31,-34)],1.68,1),g.ball(Oe,S(k*8,31,-34),1.5);g.facet(h,p,S(0,21,-39),[S(0,6,-35),S(6,22,-34),S(0,C,-35),S(-6,22,-34)]);const z=_+Math.PI/v;g.ball(c?xt:8907519,[20*Math.sin(z),20*Math.cos(z),-33],2.04)}for(const b of fe){for(let _=0;_<3;_++){const S=8-10*_,C=63-7*_;g.facet(c?Oe:6396123,p,[38*b,S,-24],[[21*b,S-8,-23],[35*b,S+5,-22],[C*b,S+10,-17],[50*b,S-2,-21],[34*b,S-8,-22]])}c||(g.pipe(ct,[[b*24,-9,-26],[b*33,-27,-20],[b*31,-44,-17]],1.31),g.ball(Oe,[b*32,-34,-20],3.2),g.gem(7396863,[b*31,-49,-17],[4.3,9.3,4.3]))}g.ring(ct,[0,0,-38],12,2.61),g.gem(c?1338039:4639743,[0,0,-39],[12,13.9,8.35],m?1:0),g.ball(14940927,[2.8,4.7,-45],1.93),m&&vo(g);const u=g.done(),d=i/.243*.001;m||u.deleteAttribute("_jointGlow"),u.scale(d,d,d).translate(n.x,n.y,n.z),u.applyMatrix4(a.skeleton.boneInverses[r].clone().multiply(a.bindMatrix));const y=new ae(u,new ye({name:"Dawn relic",vertexColors:!0,metalness:.38,roughness:.31}));m&&yo(y.material,Ve(e)),y.name="Braid clasp",y.castShadow=y.receiveShadow=!0,o.add(y)}const{sin:pe,cos:St,PI:Re}=Math;function Po(e){if(oo||e.getObjectByName("Loose strands"))return;const a=e.getObjectByName("CrownSatin");if(!(a instanceof se)||!a.parent)return;const l=[],t=[],o=[],r=[],n=[],s=[],f=[],i=[],c=new M,m=new M,g=new M,p=new M,h=new E,v=new E;for(const y of["Waves","Crown","SideCurls","Bangs","Silver","Parting","Braid"]){const b=e.getObjectByName(y+"Satin");if(!(b instanceof se))continue;const{position:_,normal:S,uv:C,color:z,skinIndex:k,skinWeight:Y,groom:P}=b.geometry.attributes;if(!P)continue;const V=y==="Braid",$=y==="Bangs"||y==="Silver";for(let F=0,U=0;F<C.count;F=U){let B=1;for(;F+B<C.count&&C.getY(F+B)===0;)B++;for(U=F+B;U<C.count&&C.getY(U)>0;)U+=B;if(B<9||U>C.count)continue;const A=(U-F)/B,w=P.getX(F),x=V?1:$||y==="Crown"?3:2;for(let j=0;j<x;j++){const R=w*55.42+j*2.36,O=V?.011:.11+.124*j+.05*pe(R),Z=91e-5+43e-5*St(R*.6),q=V?3:1+Math.floor((A-2)*.065*(1+pe(R))),K=A-2;for(let ee=q;ee<=K;ee++){const te=(ee-q)/(K-q),me=pe(te*Re),ne=F+ee*B,oe=(1+O+(.041+.038*w)*pe(te*7.03+R)+.12*(te-.5)*St(R))%1*(B-1),L=ne+Math.floor(oe),be=L+1,re=oe-Math.floor(oe);c.fromBufferAttribute(_,L).lerp(p.fromBufferAttribute(_,be),re),m.fromBufferAttribute(S,L).lerp(p.fromBufferAttribute(S,be),re).normalize(),g.fromBufferAttribute(_,be).sub(p.fromBufferAttribute(_,L)).normalize();const We=(V?86e-5:$?.004+.004*w:.005+.01*w)*me*(.76+.35*pe(R+te*4));c.addScaledVector(m,We-.0023*(1-me));const Ze=Z*(.1+.91*me**.64),Me=w>.79&&j===0&&!V?2.36:1,bt=l.length/3;h.setRGB(z.getX(L),z.getY(L),z.getZ(L)),h.lerp(v.setRGB(z.getX(be),z.getY(be),z.getZ(be)),re),h.lerp(v.setHex(y==="Silver"?16773101:j===1?11098931:16770721),.48);for(const ie of[-1,0,1]){p.copy(c).addScaledVector(g,ie*Ze*Me).addScaledVector(m,ie?0:.52*Ze*Me),l.push(p.x,p.y,p.z),p.copy(m).addScaledVector(g,.66*ie).normalize(),t.push(p.x,p.y,p.z);const at=ie?.87:1.05;r.push(at*h.r,at*h.g,at*h.b),o.push(.25+.042*ie,te),n.push(k.getX(L),k.getY(L),k.getZ(L),k.getW(L)),s.push(Y.getX(L),Y.getY(L),Y.getZ(L),Y.getW(L)),f.push(w,.09)}if(ee<K)for(const ie of[bt,bt+1])i.push(ie,ie+1,ie+3,ie+1,ie+4,ie+3)}}}}if(e.getObjectByName("StarWandSatin")){const y=a.skeleton.bones.findIndex(C=>C.name==="Head"),b=new E(16767633),_=new E(12088640),S=(C,z,k,Y,P)=>{for(let F=0;F<=16;F++){const U=F/16,B=U*U*(1.45-.45*U),A=-60+(C+60)*B+7*pe(2*Re*U)*P,w=838-(838-z)*U,x=92+Y+23*pe(Re*U*.79)-.0019*(A+43)**2,j=k*(.08+.92*pe(Re*U)**.72);for(let R=0;R<=8;R++){const O=R/8,Z=2*O-1,q=1-Z*Z,K=l.length/3;if(l.push(.001*(A+Z*j),.001*w,.001*(x+q*j*.31)),m.set(Z*.62,.18-.35*U,1).normalize(),t.push(m.x,m.y,m.z),h.copy(_).lerp(b,(.21+.6*q)*pe(Re*U*.92)),r.push(h.r,h.g,h.b),o.push(O,U),n.push(y,0,0,0),s.push(1,0,0,0),f.push(P,.46),F&&R){const ee=K-8-1;i.push(ee-1,K-1,ee,ee,K-1,K)}}}};y>=0&&(S(-97,744,25,1,.64),S(-18,738,21,2,.33),S(-92,726,6,6,.92),S(-31,733,5,7,.19))}const u=new Le;u.setIndex(i),u.setAttribute("position",new J(l,3)),u.setAttribute("normal",new J(t,3)),u.setAttribute("color",new J(r,3)),u.setAttribute("uv",new J(o,2)),u.setAttribute("groom",new J(f,2)),u.setAttribute("skinIndex",new tt(n,4)),u.setAttribute("skinWeight",new J(s,4));const d=new se(u,a.material);d.name="Loose strands",d.castShadow=!1,d.receiveShadow=!0,d.position.copy(a.position),d.quaternion.copy(a.quaternion),d.scale.copy(a.scale),d.bind(a.skeleton,a.bindMatrix),d.frustumCulled=!1,a.parent.add(d)}function Nt(e,a=!1){const l=e.onBeforeCompile,t=e.customProgramCacheKey();e.customProgramCacheKey=()=>t+(a?"-cowl":"-linen"),e.onBeforeCompile=function(o,r){l.call(this,o,r);const n=`varying vec3 loom;
`+(a?`varying vec2 sewing;
`:"");o.vertexShader=n+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      loom=position;
      ${a?"sewing=uv;":""}
    `),o.fragmentShader=n+o.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec3 dye=diffuseColor.rgb;
        float hi=max(max(dye.r,dye.g),dye.b);
        float chroma=hi-min(min(dye.r,dye.g),dye.b);
        float wool=smoothstep(.19,.54,hi)*(1.-smoothstep(.15,.29,chroma));
        ${a?Fo:""}
        float hide=smoothstep(.076,.23,dye.r-dye.b)*(1.-smoothstep(.16,.43,hi));
        // Let sub-pixel warp and weft disappear together in the field.
        vec3 knot=loom*1490.;
        vec3 rib=cos(knot)*(1.-smoothstep(vec3(1.),vec3(3.08),fwidth(knot)));
        float nap=dot(rib,vec3(.059,.048,.039))+.052*dot(rib,rib.yzx);
        float fold=sin(loom.y*147.+2.*sin(loom.z*53.+loom.x*35.));
        float grain=sin(dot(loom,vec3(558.,129.,374.))+sin(loom.y*399.));
        grain*=1.-smoothstep(.002,.009,length(fwidth(loom)));
        diffuseColor.rgb*=1.+wool*(-.049+.051*fold+nap)+hide*(.15*grain+.27*nap);
      `).replace("#include <metalnessmap_fragment>",`
        #include <metalnessmap_fragment>
        metalnessFactor=mix(.49,.018,max(hide,wool));
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=mix(.34,.61+.08*grain,hide);
        roughnessFactor=mix(roughnessFactor,.86+.19*nap,wool);
      `).replace("#include <opaque_fragment>",`
        outgoingLight+=wool*dye*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.)*.17;
        #include <opaque_fragment>
      `)}}const Fo=`
  float b=sewing.y;
  float x=abs(fract(sewing.x*.25)-.5);
  float line=abs(b-3.47);
  float footprint=clamp(fwidth(b)*.46+.05,.11,.96);
  float repeatFade=1.-smoothstep(.39,1.99,fwidth(sewing.x));
  float motif=abs(line+.27-2.8*x);
  float gilt=1.-smoothstep(.15,.15+footprint,motif);
  float inlay=1.-smoothstep(.77,.77+footprint,line);
  float thread=1.-smoothstep(.16,.16+footprint,abs(b-1.32));
  float seam=1.-smoothstep(.23,.23+footprint,abs(b-5.49));
  vec3 silk=mix(vec3(.061,.154,.34),vec3(.028,.064,.148),inlay);
  silk=mix(silk,vec3(.52,.71,.83),thread*.67+inlay*.24);
  silk=mix(silk,vec3(.94,.63,.23),max(gilt*repeatFade,seam));
  float w=smoothstep(.91,1.04+footprint,b)*(1.-smoothstep(5.46,5.68+footprint,b));
  diffuseColor.rgb=mix(dye,dye*silk,w);
`,Uo=7552819,kt=3481642,To=5187632,At=10312001,lt=12618066,ft=15577682,Ct=16047009,Yo=1517906,jo=2376832,Vo=5687034,{sin:Ro,cos:Bt,pow:Io,sign:No,abs:Xo}=Math,zt=e=>No(e)*Io(Xo(e),.818);function Do(){const e=Ue(!1);for(const l of fe){let t=function(f,i,c=32){const m=Qe(c,i.length-1,(v,u)=>n(i[Math.round(u*(i.length-1))],v*ge),!1),g=m.attributes.normal,p=new M,h=new M;for(let v=0;v<i.length;v++){const u=v*(c+1);p.fromBufferAttribute(g,u).add(h.fromBufferAttribute(g,u+c)).normalize(),g.setXYZ(u,p.x,p.y,p.z),g.setXYZ(u+c,p.x,p.y,p.z)}e.cast(m,f)};const o=l===1?74:-79,r=(f,i,c)=>[o+f+l*.042*c,i,c],n=([f,i,c,m],g)=>{const p=zt(Bt(g)),h=c+(m-c)*(.5+.5*p),v=1+.09*p-.041*Bt(2*g);return r(i*v*zt(Ro(g)),f,h)};t(kt,[[0,0,0,0],[0,29,-35,88],[2,33,-38,94],[9,34,-39,96],[12,33,-39,96]]),t(lt,[[9,34,-39.4,96],[11,35,-40,97],[13,35,-40,97],[14,33,-39,96]]),t(Uo,[[13,33.2,-39,96],[17,34.5,-39,97],[27,34,-39,96],[36,33,-38,93],[43,32,-36,83],[47,31,-35,67],[53,30,-35,52],[63,30,-36,41],[75,28,-35,37],[94,30,-38,36],[108,33,-43,39],[115,34,-42,38]]),t(To,[[47,31,-36,69],[49,32,-37,65],[54,32,-37,55],[57,30,-36,46]]),t(jo,[[96,29,-37,36],[101,34,-41,41],[108,39,-46,47],[121,41,-51,49],[126,40,-51,49],[128,35,-43,41],[122,27,-32,35],[106,24,-31,31]]),t(ft,[[101,33,-41,41],[103,36,-44,44],[105,37,-45,45],[106,37,-45,45]]),t(lt,[[119,41,-51,49],[120,42,-52,50],[123,42,-52,50],[124,41,-51,49]]);for(const f of fe){const i=[r(f*29,15,72),r(f*27,29,78),r(f*20,37,85),r(f*12,41,88),r(0,42,90)];e.pipe(At,i,1.7,1.32,0,6);const c=(g,p)=>r(14*p,60+g*11,[42,36.4,34.7,34][g]);for(let g=0;g<4;g++){const p=c(g,f);if(e.ball(lt,p,[4.23,4.28,3.05]),e.ball(kt,[p[0],p[1],p[2]+2],[2.8,2.8,1.89]),g<3){const h=c(g+1,-f);e.pipe(Ct,[p,r(0,p[1]+5.5,(p[2]+h[2])*.5+5.55+f),h],1.32,1.2,0,5)}}const m=[r(21*f,55,42),r(20*f,71,30),r(21*f,91,29),r(22*f,101,34)];e.pipe(At,m,2.25,1.8,0,6),e.pipe(ft,[r(17*f,118,45),r(14*f,114,47),r(0,109,49)],1.63,1.05,0,5)}e.gem(Yo,r(0,111,47),[11.7,13.2,4.94]),e.gem(ft,r(0,111,51),[8.6,10.4,3.06]),e.gem(Vo,r(0,111,53.67),[5.87,7.18,2.41]);const s=.77;for(let f=0;f<13;f++){const i=s+(ge-2*s)*(f+.1)/13;e.pipe(Ct,[n([20,34.69,-39.5,97.5],i),n([20,34.69,-39.5,97.5],i+.16)],.66,.66,0,4)}}const a=e.done().scale(.001,.001,.001);return a.deleteAttribute("_jointGlow"),a}function $o(e){const a=e.getObjectByName("Aurora");if(!(a instanceof se)||!a.parent||a.parent.getObjectByName("Snow boots"))return;const l=a.skeleton,t=fe.map(y=>["Foot","Shin","Thigh"].map(b=>l.bones.findIndex(_=>_.name===b+(y>0?"L":"R")))),o=t.flat(),r=a.geometry,n=r.index?.array;if(!n||o.some(y=>y<0))return;const{position:s,skinIndex:f}=r.attributes,i=y=>s.getY(y)<.117&&o.includes(f.getX(y));for(let y=0;y<s.count;y++){const b=s.getY(y);if(b>=.138||b<.084||!o.includes(f.getX(y)))continue;const _=1-.36*(1-ve.smoothstep(b,.124,.138)),S=s.getX(y),C=S<0?-.079:.074;s.setX(y,C+(S-C)*_),s.setZ(y,s.getZ(y)*_)}s.needsUpdate=!0;const c=[];for(let y=0;y<n.length;y+=3)i(n[y])&&i(n[y+1])&&i(n[y+2])||c.push(n[y],n[y+1],n[y+2]);r.setIndex(c);const m=Do(),g=m.attributes.position,p=new Uint16Array(g.count*4),h=new Float32Array(g.count*4),{smoothstep:v}=ve;for(let y=0;y<g.count;y++){const b=y*4,_=g.getY(y)/.84,S=v(_,.041,.105),C=v(_,.147,.259);p.set(t[g.getX(y)>0?1:0],b),h[b]=1-S,h[b+1]=S-C,h[b+2]=C}m.setAttribute("skinIndex",new de(p,4)),m.setAttribute("skinWeight",new de(h,4));const u=new ye({vertexColors:!0,name:"Chestnut leather"});Nt(u);const d=new se(m,u);d.name="Snow boots",d.position.copy(a.position),d.quaternion.copy(a.quaternion),d.scale.copy(a.scale),d.bind(l,a.bindMatrix),d.frustumCulled=!1,d.castShadow=d.receiveShadow=!0,a.parent.add(d)}function Ho(e){const a=e.getObjectByName("CastingHandSatin");if(!(a instanceof se))return;const l=a.geometry,{position:t,color:o}=l.attributes,r=l.morphAttributes.position?.[a.morphTargetDictionary?.Fan??0],n=320,s=18,f=s*16,i=54,c=f+i;if(!r||!l.morphTargetsRelative||t.count!==n+5*c||l.userData.fitted)return;const m=new de(new Float32Array(t.count*3),3),g=new M,p=new M;for(let u=0;u<t.count;u++)g.fromBufferAttribute(t,u).add(p.fromBufferAttribute(r,u)),m.setXYZ(u,g.x,g.y,g.z);for(let u=0;u<5;u++){const d=n+u*c;for(const y of[t,m]){const b=(C,z)=>new M().fromBufferAttribute(y,d+C*s+z),_=(C,z)=>{const k=Math.floor(z);return b(C,k).lerp(b(C,k+1),z-k)},S=C=>_(C,13.5).sub(_(C,4.5)).normalize();for(let C=0;C<6;C++)for(let z=0;z<9;z++){const k=(z-4)/4,Y=C/5,P=8.22+3.89*Y+k*k*(.42-.98*Y),V=Math.floor(P),$=P-V,F=13.5+k*(1.38+.62*Math.sin(Math.PI*Y)),U=_(V,F).lerp(_(V+1,F),$),B=24e-5+18e-5*(1-k*k)*Math.sin(Math.PI*Y);U.addScaledVector(S(V).lerp(S(V+1),$).normalize(),B);const A=d+f+C*9+z;if(y.setXYZ(A,U.x,U.y,U.z),y===t){const w=new E(16757667).lerp(new E(16766138),.71*(1-k*k));C===5&&w.setHex(16773085),o.setXYZ(A,w.r,w.g,w.b)}}}}const h=new Le().setAttribute("position",m).setIndex(l.index);h.computeVertexNormals(),l.computeVertexNormals();const v=h.attributes.normal;for(let u=0;u<t.count;u++)g.fromBufferAttribute(m,u).sub(p.fromBufferAttribute(t,u)),r.setXYZ(u,g.x,g.y,g.z),g.fromBufferAttribute(v,u).sub(p.fromBufferAttribute(l.attributes.normal,u)),v.setXYZ(u,g.x,g.y,g.z);l.morphAttributes.normal=[v],l.userData.fitted=!0}const qo=`
  float gHash(vec3 p){
    p=fract(p*vec3(.1031,.1030,.0973));
    p+=dot(p,p.yxz+33.33);
    return fract((p.x+p.y)*p.z);
  }
  float gNoise(vec3 p){
    vec3 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(
      mix(mix(gHash(i),gHash(i+vec3(1.,0.,0.)),f.x),mix(gHash(i+vec3(0.,1.,0.)),gHash(i+vec3(1.,1.,0.)),f.x),f.y),
      mix(mix(gHash(i+vec3(0.,0.,1.)),gHash(i+vec3(1.,0.,1.)),f.x),mix(gHash(i+vec3(0.,1.,1.)),gHash(i+1.),f.x),f.y),f.z);
  }
`;function Wo(e,a,l){const t=e.onBeforeCompile,o=e.customProgramCacheKey();e.customProgramCacheKey=()=>o+"-"+a,e.onBeforeCompile=function(r,n){t.call(this,r,n),l(r)}}const Zo=e=>{e.vertexShader=`varying vec3 bindAt;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bindAt=position;`),e.fragmentShader=`varying vec3 bindAt;
`+qo+e.fragmentShader},Oo=`
  vec2 bib=vec2(abs(bindAt.x-.001),bindAt.y-.218)*1000.;
  float aa=clamp(510.*length(fwidth(bindAt.xy)),.24,8.);
  float raisedThread=0.;
  if(bindAt.z>.046 && bib.x<52. && abs(bib.y)<60.){
    float frame=max(bib.x+.235*bib.y-39.,max(bib.y+.55*bib.x-46.,.51*bib.x-bib.y-51.));
    vec3 giltThread=mix(vec3(.51,.21,.03),vec3(.95,.6,.18),smoothstep(-46.,32.,bib.y));
    vec3 lapis=mix(vec3(.006,.017,.072),vec3(.02,.084,.275),smoothstep(-38.,18.,bib.y));
    float edging=min(abs(frame+4.)-2.7,abs(frame+10.)-1.);
    vec2 spoke=vec2(bib.x,abs(bib.y-3.));
    float span=length(spoke);
    float crossRay=min(spoke.x+spoke.y*(bib.y<3.?.186:.25),spoke.y+spoke.x*.282)-6.5;
    float slant=abs(spoke.x-spoke.y)*.707+(spoke.x+spoke.y)*.202-5.2;
    float sun=min(span-10.5,min(crossRay,slant));
    float thread=min(edging,sun);
    raisedThread=1.-smoothstep(-aa-1.,aa+.65,thread);
    float seam=1.-smoothstep(.37,1.22,aa);
    float weave=cos(bib.x*3.71+bib.y*4.18)*sin(bib.x*3.16-bib.y*4.7);
    giltThread*=.8+.28*raisedThread+.17*weave*seam;
    lapis*=.94+.09*weave*seam;
    vec3 badge=mix(lapis,giltThread,1.-smoothstep(-aa,aa,thread));
    badge=mix(badge,vec3(1.,.84,.41),.84*(1.-smoothstep(-aa,aa,abs(span-8.7)-.95)));
    vec3 lens=mix(vec3(.01,.072,.37),vec3(.27,.81,1.),smoothstep(-5.,8.,bib.y-3.-bib.x));
    lens+=vec3(.36,.55,.63)*(1.-smoothstep(.7,aa+1.5,length(vec2(bindAt.x*1000.+1.1,bib.y-5.8))));
    badge=mix(badge,lens,1.-smoothstep(-aa,aa,span-6.3));
    diffuseColor.rgb=mix(diffuseColor.rgb,badge,1.-smoothstep(-aa,aa,frame));
  }
`;function Ko(e,a,l=!1){Wo(e,a?"relic":l?"tabard":"plate",t=>{Zo(t),t.fragmentShader=t.fragmentShader.replace("#include <metalnessmap_fragment>",`
        #include <metalnessmap_fragment>
        ${l?Oo:""}
        vec3 ore=diffuseColor.rgb;
        float hi=max(ore.r,max(ore.g,ore.b)),lo=min(ore.r,min(ore.g,ore.b));
        float grey=1.-smoothstep(.34,.6,(hi-lo)/max(hi,.001));
        float gilt=smoothstep(.2,.42,ore.r)*smoothstep(.4,.52,ore.g/max(ore.r,.001))*(1.-smoothstep(.2,.36,ore.b/max(ore.r,.001)));
        float plate=${a?"0.":"grey*smoothstep(.008,.05,hi)*(1.-.75*smoothstep(.5,.78,lo))"};
        float metal=max(plate,gilt);
        // Brushing runs round the limbs. Wear gathers in soft patches.
        float near=1.-smoothstep(.0016,.006,length(fwidth(bindAt)));
        float brushed=gNoise(bindAt*vec3(70.,620.,70.));
        float worn=gNoise(bindAt*26.)*.6+gNoise(bindAt*61.)*.4;
        ${a?`float chalk=smoothstep(.45,.75,lo);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.5,.5,.53)*(.9+.16*worn),chalk);`:""}
        diffuseColor.rgb*=1.+metal*((brushed-.5)*.2*near+(worn-.5)*.22);
        roughnessFactor=mix(roughnessFactor,.3+.22*worn,metal);
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        {
          vec3 px=dFdx(vViewPosition),py=dFdy(vViewPosition);
          float h=(brushed*.12+worn)*.0022${l?"+raisedThread*.00094":""};
          vec3 a=cross(py,normal),b=cross(normal,px);
          float det=dot(px,a);
          vec3 slope=sign(det)*(dFdx(h)*a+dFdy(h)*b);
          normal=normalize(max(abs(det),1e-9)*normal-slope*metal*near);
        }
      `).replace("#include <opaque_fragment>",`
        {
          vec3 look=normalize(vViewPosition);
          vec3 ray=inverseTransformDirection(reflect(-look,normal),viewMatrix);
          float up=ray.y+(worn-.5)*.12;
          vec3 heaven=mix(vec3(.74,.87,1.02),vec3(.2,.4,.8),smoothstep(.04,.85,up));
          vec3 earth=mix(vec3(.44,.31,.22),vec3(.1,.075,.085),1.-smoothstep(-.75,-.02,up));
          vec3 mirror=mix(earth,heaven,smoothstep(-.09,.08,up));
          mirror+=vec3(1.,.86,.62)*.75*exp(-pow(abs(up-.07)*6.5,2.));
          // Follow the brightness of the level, so plate stays dim at dusk.
          float lit=dot(outgoingLight,vec3(.3,.55,.15))/max(.04,dot(diffuseColor.rgb,vec3(.3,.55,.15)));
          float rim=pow(1.-clamp(dot(normal,look),0.,1.),4.);
          vec3 tint=mix(ore*1.35+.05,vec3(1.),rim*.6);
          vec3 shine=tint*mirror*clamp(lit,.25,1.25)*(1.+.8*rim);
          outgoingLight=mix(outgoingLight,outgoingLight*.62+shine*.82,metal);
        }
        #include <opaque_fragment>
      `)})}function Go(e){const a=e?new M(.267,.305,.059):new M(-.313,.304,.074),l=(e?new M(-.065,.053,-.022):new M(.05,.063,-.03)).normalize(),t=l.clone().cross(new M(0,0,e?-1:1)).normalize(),o=l.clone().cross(t).normalize();return{tip:a,along:l,lateral:t,across:o}}const{sin:Ke,cos:Ie,PI:Pe}=Math,ue=15116350,Ne=16768137,we=7686692,xe=995425,Eo=11193305;function Jo(e,a){if(e.getObjectByName("VambraceChasing"))return;const l=e.getObjectByName(a?"VambraceSatin":"Portrait");if(!(l instanceof se))return;const t=l.skeleton.bones,o=a?"L":"R";if(!t.some(k=>k.name==="Hand"+o))return;const{tip:r,along:n,lateral:s,across:f}=Go(a),i=[],c=[],m=[],g=[],p=[],h=new M,v=new E,u=a?12:14,d=a?60.5:84,y=a?28.4:32.9,b=a?28.6:36.1;for(const k of["L","R"]){let Y=function(A,w,x,j,R=1){const O=d+A,Z=(a?-21.8+.043*A:1.2+.098*A)+Ie(w)*(y+x),q=(a?10.4-.069*A:26+.027*A)+Ke(w)*(b+x);h.copy(r).addScaledVector(n,O*.001).addScaledVector(s,Z*.001).addScaledVector(f,q*.001),i.push(U?-h.x:h.x,h.y,h.z),v.setHex(j).multiplyScalar(R),c.push(v.r,v.g,v.b);const K=a?0:ve.clamp(.392-.018*A,.06,.79);return g.push($,F,0,0),p.push(K,1-K,0,0),i.length/3-1},P=function(A,w,x){U?m.push(A,x,w):m.push(A,w,x)},V=function(A){for(let w=0;w<u*3;w++)for(const[x,[j,R,O]]of A.entries()){const Z=Y(j,w*Pe*2/(u*3),R,O);if(!x)continue;const q=Z+A.length*(w===u*3-1?1-u*3:1);P(Z-1,q-1,q),P(q,Z,Z-1)}};const $=t.findIndex(A=>A.name==="Hand"+k),F=t.findIndex(A=>A.name==="Forearm"+k);if($<0||F<0)continue;const U=k!==o,B=a?5.4:10.8;V([[-B,-7,we],[-B,-.6,ue],[1-B,.53,Ne],[2-B,.48,ue],[2.48-B,-.23,we],[2.86-B,-.24,xe],[B-2.86,-.24,xe],[B-2.48,-.23,we],[B-2,.48,ue],[B-1,.53,Ne],[B,-.6,ue],[B,-7,we]]);for(let A=0;A<u;A++){const w=A*Pe*2/u,x=a?2.83:7.19,j=i.length/3,R=[[1,-.34,we],[.89,1.01,Ne],[.64,1.01,ue],[.57,.78,xe],[.29,1.83,A%2?4371678:Eo]];for(const[Z,[q,K,ee]]of R.entries())for(let te=0;te<4;te++){const me=te*Pe*.5,ne=Y(Ie(me)*q*x,w+Ke(me)*q*.171,K,ee,[1.19,.86,.68,1.04][te]);if(Z===0)continue;const oe=te===3?ne-3:ne+1;P(ne-4,oe,oe-4),P(ne-4,ne,oe)}const O=j+(R.length-1)*4;P(O,O+2,O+1),P(O,O+3,O+2)}}const _=t.findIndex(k=>k.name==="Chest");if(!a&&_>=0){const k=[[482,34,53,xe],[490,48,67,we],[498,62,72,ue],[501,65,72,Ne],[504,67,72,ue],[507,66,72,xe],[525,79,73,1654396],[528,76,72,xe],[531,70,69,ue],[534,66,68,we],[537,49,57,xe],[556,38,47,859715]],Y=20;for(let $=0;$<Y;$++){const F=$*2*Pe/Y;for(const[U,[B,A,w,x]]of k.entries()){const j=i.length/3;if(i.push(.001*w*Ke(F),.001*(B-13*Math.max(0,Ie(F))**5),.022+.001*A*Ie(F)),v.setHex(x),c.push(v.r,v.g,v.b),g.push(_,0,0,0),p.push(1,0,0,0),U){const R=j+($===Y-1?1-Y:1)*k.length;m.push(j-1,R-1,j,j,R-1,R)}}}const P=[[16,83,we],[15,103,ue],[12,105,Ne],[9,106,xe],[6,108,3914726]];for(const[$,[F,U,B]]of P.entries())for(let A=0;A<4;A++){const w=i.length/3;if(i.push(-8e-4*F*Ke(A*Pe*.5),.504+.001*F*Ie(A*Pe*.5),.001*U),v.setHex(B).multiplyScalar([1.27,1.04,.71,.81][A]),c.push(v.r,v.g,v.b),g.push(_,0,0,0),p.push(1,0,0,0),$){const x=A===3?w-3:w+1;m.push(w-4,x-4,w,w,x-4,x)}}const V=i.length/3-4;m.push(V,V+1,V+2,V,V+2,V+3)}const S=new Le;S.setAttribute("position",new J(i,3)),S.setAttribute("color",new J(c,3)),S.setAttribute("skinIndex",new tt(g,4)),S.setAttribute("skinWeight",new J(p,4)),S.setIndex(m),S.computeVertexNormals();const C=new ye({vertexColors:!0,metalness:.35,roughness:.35});C.name="Dawn relic",Ko(C,!0);const z=new se(S,C);z.name="VambraceChasing",z.bind(l.skeleton,l.bindMatrix),z.position.copy(l.position),z.quaternion.copy(l.quaternion),z.scale.copy(l.scale),z.frustumCulled=!1,z.castShadow=z.receiveShadow=!0,l.parent.add(z)}function Qo(e){const a=e.getObjectByName("EyesGlass");if(!(a instanceof ae))return;const l=a.geometry;if(l.hasAttribute("iris"))return;const t=l.getAttribute("position"),o=!!e.getObjectByName("DawnHammer"),r=o?2.34/2.47:1,n=new de(new Float32Array(2*t.count),2);for(let s=0;s<t.count;s++){const f=Math.abs(t.getX(s))*r/1.055,i=o?(t.getY(s)-.55)*r+.534:t.getY(s),c=(t.getZ(s)-(o?.034:0))*r,m=.61+((i-.4974)*Math.cos(.22)-c*Math.sin(.22))/1.09;n.setXY(s,(f-.061)/.0265,(m-.727)/.03)}l.setAttribute("iris",n)}const en=`
  #include <color_fragment>
  {
    vec2 q=irisAt;
    float r=length(q),grain=max(length(dFdx(q)),length(dFdy(q)));
    float close=1.-smoothstep(.04,.21,grain);
    float aa=max(.013,grain*.66);
    float ring=1.-smoothstep(1.01-aa,1.01+aa,r);
    float pupil=length((q-vec2(0.,.013))/vec2(.423,.504));
    float aperture=smoothstep(.94-aa*1.8,1.02+aa*1.8,pupil);
    float rim=1.-smoothstep(.868,.978,r);
    float arc=atan(q.y,q.x+.00001);
    float whorl=arc+.034*sin(r*12.+.81*sin(arc*5.));
    float silk=.35*cos(39.*whorl)+.22*cos(55.*arc+4.*r)+.43*sin(23.*arc-8.*r);
    float silkFade=(1.-smoothstep(.021,.09,grain))*smoothstep(.36,.6,r);
    float glimmer=.5+.5*cos(17.*arc+sin(31.*arc+5.*r));
    float lower=1.-smoothstep(-.84,.27,q.y);
    vec3 iris=mix(vec3(.011,.028,.102),vec3(.072,.446,.9),lower);
    iris*=1.+silk*.43*silkFade;
    float caustic=exp(-49.*pow(abs(r-.795-.017*silk),2.))*lower;
    iris+=vec3(.122,.423,.344)*caustic*(.4+.65*glimmer*silkFade);
    iris+=vec3(.029,.114,.19)*exp(-68.*abs(pupil-1.061))*(.33+lower);
    vec3 deep=vec3(.006,.012,.043)+vec3(.023,.042,.104)*lower;
    iris=mix(deep,iris,aperture*rim);
    iris*=1.-.53*smoothstep(.04,.69,q.y);
    iris+=vec3(.134,.214,.37)*exp(-29.*dot(q-vec2(.49,.23),q-vec2(.49,.23)));
    diffuseColor.rgb=mix(diffuseColor.rgb,iris,ring*close*.936);
  }
`,tn=`
  vec2 cloth=tailor/vec2(8.,6.88);
  float x=abs(2.*cloth.x-1.),y=cloth.y;
  float shadow=smoothstep(.51,.69,y);
  float hem=smoothstep(.7,.98,y);
  float arch=y+.17*x-.795+.032*cos(10.*x);
  float arc=abs(arch);
  float aa=max(.0008,.55*fwidth(arch));
  float ribbon=1.-smoothstep(.001,.0026+aa,arc);
  float echo=1.-smoothstep(.001,.002+aa,abs(arch+.02));
  float wing=smoothstep(.11,.32,x)*(1.-smoothstep(.82,.99,x));
  // The narrow strands soften away at chase distance. The broad blue
  // satin sheen and light through the stitchwork survive the transition.
  float fine=1.-smoothstep(.009,.044,aa);
  float cord=wing*(.62*ribbon+.34*echo)*fine;
  vec2 tile=vec2(abs(fract(7.*x+.5)-.5)/7.,arch+.067);
  float spire=tile.x*1.54+abs(tile.y);
  float seed=1.-smoothstep(.008,.014+aa,spire);
  float jewel=1.-smoothstep(.001,.003+aa,abs(spire-.031));
  float stars=wing*(seed+.56*jewel)*fine;
  float r=length(vec2(x*.9,y-.653));
  float heart=1.-smoothstep(.018,.23,r);
  float petals=pow(.5+.5*cos(6.*atan(x+.00001,y-.653)),3.);
  float light=heart*(.44+.56*petals);
  float silk=exp(-185.*(arch+.045)*(arch+.045))*wing;
  diffuseColor.rgb*=1.-.24*shadow+.12*hem;
  diffuseColor.rgb+=vec3(.002,.031,.063)*(silk*1.54+hem*.95)+light*vec3(0.,.075,.12);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.31,.69,.92),cord);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.92,1.),stars);
  float gleam=light*(.57+.47*petals)+wing*(.26*silk+.14*hem)+.52*stars;
`,on=`
  vec2 cloth=tailor/vec2(2.5,2.15);
  float x=abs(2.*cloth.x-1.);
  float y=cloth.y*(1.-x*.227);
  float aa=max(.002,.55*fwidth(x)+1.2*fwidth(y));
  float fine=1.-smoothstep(.06,.29,aa);
  float r=x+2.97*abs(y-.466);
  float rim=abs(r-.58);
  float stitch=min(rim,abs(r-.68)+.014);
  float line=1.-smoothstep(.006,.028+aa,stitch);
  float stem=max(x-.019,abs(y-.45)-.279);
  float bud=abs(x+3.6*abs(y-.254)-.119)-.018;
  float branch=max(abs(x-3.65*(y-.545))-.024,max(x-.28,.55-y));
  float wire=max(line,1.-smoothstep(-aa,aa,min(stem,min(bud,branch))));
  float cut=1.-smoothstep(.35-aa,.36+aa,r);
  float ray=smoothstep(-aa,aa,y-.466+.22*x);
  vec3 gem=mix(vec3(.009,.083,.37),vec3(.038,.51,.96),ray);
  gem+=vec3(.36,.5,.61)*(1.-smoothstep(.0,.16+aa,x));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.63,.313,.057),wire*fine);
  diffuseColor.rgb=mix(diffuseColor.rgb,gem,cut);
  float gleam=cut+.21*wire*fine;
`;function nn(e){for(const[a,l]of[["FrostworkSatin",tn],["TabardSatin",on]]){const t=e.getObjectByName(a);if(!(t instanceof ae)||!t.geometry.hasAttribute("uv")||t.material.userData.embroidered)continue;const o=t.material.clone();t.material=o,o.userData.embroidered=!0;const r=Ve(e),n=o.customProgramCacheKey();o.customProgramCacheKey=()=>n+"-embroidery-"+a,o.onBeforeCompile=s=>{s.uniforms.spellLight=r,s.vertexShader=`varying vec2 tailor;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 tailor=uv;`),s.fragmentShader=`varying vec2 tailor; uniform float spellLight;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float spellThread;
          {
            ${l}
            spellThread=gleam;
          }
        `).replace("#include <opaque_fragment>",`
          outgoingLight+=vec3(.14,.74,1.31)*spellLight*spellThread;
          #include <opaque_fragment>
        `)}}}const Ge=new WeakSet;function sn(e){const a=e.getObjectByName("PorcelainSatin"),l=e.getObjectByName("HairBaseSatin");if(a instanceof ae&&!Ge.has(a.geometry)){const{uv:t,color:o,position:r}=a.geometry.attributes;for(let n=0;n<t.count;n++)if(o.getX(n)>.998&&o.getY(n)>.998&&o.getZ(n)>.998)t.setY(n,ve.clamp(t.getY(n),.01,.99));else{const s=1-ve.smoothstep(r.getY(n),.511,.587);o.setXYZ(n,o.getX(n)*(1-.19*s),o.getY(n)*(1-.31*s),o.getZ(n)*(1-.4*s))}t.needsUpdate=o.needsUpdate=!0,Ge.add(a.geometry)}if(l instanceof ae&&!Ge.has(l.geometry)){const t=l.geometry.attributes.position;for(let o=0;o<t.count;o++){const r=t.getY(o);r<.634&&t.setY(o,r+(.634-r)*.47)}t.needsUpdate=!0,Ge.add(l.geometry)}}function ys(e){sn(e),$o(e),Ho(e),Jo(e,!!e.getObjectByName("VambraceSatin")),Bo(e),e.getObjectByName("StarWandSatin")&&nn(e),e.traverse(a=>{if(!(a instanceof ae))return;a.castShadow=a.receiveShadow=!0;const l=a.material;!(l instanceof ye)||l.name!=="Honey silk"||(a.frustumCulled=!1,!l.map&&(l.map=new Ot(new Uint8Array([255,211,151,255]),1,1),l.map.colorSpace=Kt,l.map.needsUpdate=!0,l.needsUpdate=!0))})}const an={Peach:`
  outgoingLight+=baseTint*vec3(.73,.625,.56)*softKey*shade;
  outgoingLight+=vec3(.09,.035,.025)*pow(1.-facing,2.)*softKey;
 `,Glass:`
  outgoingLight+=baseTint*(.32+.37*softKey)+vec3(.18,.41,.63)*pow(1.-facing,3.);
  outgoingLight+=vec3(.39,.62,.95)*pow(facet,235.);
 `,"Honey silk":`
  outgoingLight+=baseTint*vec3(.45,.378,.296)*softKey*shade;
  // Opposite sides of the parting reflect at different points as the
  // light moves along the plait. The stronger lobe is the narrower one.
  float shift=.064*(lockSeed-.5)+.376*(strand-.5)+.067*(strandCurl-.5)*resolved;
  vec3 fibre=normalize(hairAlong+normal*(shift-.134));
  vec3 fibre2=normalize(hairAlong+normal*(shift+.252));
  vec3 halfway=normalize(viewDir+studioKey);
  float th=dot(fibre,halfway),th2=dot(fibre2,halfway);
  float gleam=pow(max(0.,1.-th*th),118.),honey=pow(max(0.,1.-th2*th2),23.);
  float show=softKey*(.3+.7*lockDepth)*(.52+.48*facing)*(.53+.47*broad);
  outgoingLight+=show*(vec3(1.,.93,.84)*.43*gleam*(.19+strand)+vec3(.82,.43,.1)*.27*honey);
  outgoingLight+=vec3(.34,.157,.064)*pow(1.-facing,3.)*show;
 `,"Brushed gold":`
  outgoingLight+=baseTint*(.33+.68*softKey)*shade;
  float strip=pow(max(0.,1.-abs(dot(normal,normalize(vec3(.42,1.,-.35))))),6.);
  outgoingLight+=vec3(1.,.73,.34)*(.53*strip+.88*pow(facet,64.)+.14*pow(1.-facing,2.));
 `,"Dawn relic":`
  float pale=smoothstep(.2,.55,min(baseTint.r,min(baseTint.g,baseTint.b)));
  float azure=smoothstep(.02,.16,baseTint.b-baseTint.r);
  outgoingLight+=baseTint*mix(.42,.05,pale)*(.4+.6*softKey)*shade;
  outgoingLight+=vec3(.75,.87,1.)*pow(facet,90.)*(.35+.3*azure);
  outgoingLight+=vec3(.16,.27,.42)*pow(1.-facing,3.)*(.3+azure);
 `,"Woven cloth":`
  outgoingLight+=baseTint*(.28+.43*softKey)*shade;
  outgoingLight+=vec3(.07,.135,.27)*pow(1.-facing,2.8)*softKey;
 `,"Lapis lacquer":`
  outgoingLight+=baseTint*(.32+.46*softKey)*shade;
  outgoingLight+=vec3(.18,.48,.84)*(.51*pow(facet,40.)+.18*pow(1.-facing,2.));
 `,"Chestnut leather":"outgoingLight+=baseTint*.45*softKey*shade;",Pelt:"outgoingLight+=baseTint*.43*softKey*shade;",Satin:"outgoingLight+=baseTint*.43*softKey*shade;","Ivory and lapis":"outgoingLight+=baseTint*.35*softKey*shade;"},rn=`
  vec2 hairUv=vMapUv;
  float lockSeed=hairCord.x;
  float n=hairCord.y;
  float u=hairUv.x,v=hairUv.y;
  float drift=hNoise(vec2(u*3.3+11.*lockSeed,v*1.88+lockSeed*31.))-.5;
  float ribbon=u+.023*drift+.007*sin(6.*v+lockSeed*19.+4.5*u);
  // The broad locks share a palette. Each has its own root, middle,
  // and fine fibres that taper off as the camera pulls back.
  float across=ribbon*n+lockSeed*8.;
  float span=fwidth(u)*n;
  float broad=1.-smoothstep(.04,.117,span);
  float resolved=1.-smoothstep(.38,1.14,131.*span);
  float soft=1.-smoothstep(.3,1.08,44.*span);
  float detail=1.-smoothstep(.3,1.16,326.*span);
  float body=broad>0.?broad*(hNoise(vec2(across*10.,v*1.45+4.*lockSeed))-.5):0.;
  float silk=soft>0.?soft*(hNoise(vec2(across*44.+.61*drift,v*2.8+lockSeed*47.))-.5):0.;
  float wire=resolved>0.?resolved*(hNoise(vec2(across*131.+.81*(silk+.5)+drift,v*3.1+lockSeed*13.))-.5):0.;
  float baby=detail>0.?detail*(hNoise(vec2(across*326.+.81*(silk+.5)+drift,v*4.2+lockSeed*5.))-.5):0.;
  float slopeHair=.6*body+.24*silk+.12*wire+.04*baby;
  float strand=.5+.38*body+.36*silk+.43*wire+.42*baby;
  float lockDepth=smoothstep(.092,.75,strand);
  float strandCurl=.5+.42*silk+.58*wire;
  diffuseColor.rgb*=mix(vec3(.362,.239,.179),vec3(1.023,.975,.925),lockDepth);
  diffuseColor.rgb*=.876+.17*lockSeed+.31*baby;
  float roots=(1.-smoothstep(.042,.27,v))*.51;
  diffuseColor.rgb*=mix(vec3(1.),vec3(.57,.3,.19),roots);
  diffuseColor.rgb*=1.+(texture2D(map,hairUv).rgb-.945)*.48;
`,cn=`
  float hHash(vec2 p){
    vec3 v=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
    v+=dot(v,v.yzx+33.33);
    return fract((v.x+v.y)*v.z);
  }
  float hNoise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hHash(i),hHash(i+vec2(1.,0.)),f.x),mix(hHash(i+vec2(0.,1.)),hHash(i+1.),f.x),f.y);
  }
`,ln=`
  #include <normal_fragment_maps>
  vec3 hairPx=dFdx(vViewPosition),hairPy=dFdy(vViewPosition);
  vec3 hairAlong=hairFlow-normal*dot(hairFlow,normal);
  hairAlong=dot(hairAlong,hairAlong)>1e-8?normalize(hairAlong):vec3(0.,1.,0.);
  vec3 hairSide=cross(hairAlong,normal);
  float slope=dFdx(slopeHair)*dot(hairPx,hairSide)/max(1e-9,dot(hairPx,hairPx))+dFdy(slopeHair)*dot(hairPy,hairSide)/max(1e-9,dot(hairPy,hairPy));
  slope*=.13+.5*soft+.37*resolved;
  normal=normalize(normal+hairSide*clamp(slope*.0027,-.193,.193));
`;function bs(e,a=1){Qo(e),fo(e),e.getObjectByName("BraidSatin")instanceof se&&(e.traverse(o=>{o instanceof ae&&o.material.name==="Honey silk"&&go(o)}),Po(e),Mo(e));const t=new Set;e.traverse(o=>{if(!(o instanceof ae)||!(o.material instanceof ye))return;(o.name==="StarWandCrystalSatin"||o.name==="ClaspJewelSatin")&&(o.material=o.material.clone(),o.material.emissive.setRGB(.028,.38,.73),o.material.roughness=.21,o.name==="StarWandCrystalSatin"&&zo(o.material,Ve(e)));const r=o.material;r.name==="Honey silk"&&mo(o.geometry);const n=an[r.name]??(r.name==="Glow"?" ":void 0);if(!n||t.has(r))return;t.add(r);for(const i of[r.map,r.normalMap,r.roughnessMap])i&&(i.anisotropy=8);const s=r.onBeforeCompile,f=r.customProgramCacheKey();r.customProgramCacheKey=()=>f+"-aurora-"+r.name+"-"+a,r.onBeforeCompile=function(i,c){s.call(this,i,c),r.name==="Glass"&&o.name==="EyesGlass"&&(i.vertexShader=`attribute vec2 iris; varying vec2 irisAt;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 irisAt=iris;`),i.fragmentShader=`varying vec2 irisAt;
`+i.fragmentShader.replace("#include <color_fragment>",en)),r.name==="Honey silk"&&(i.vertexShader=`attribute vec2 groom; attribute vec3 hairAxis; varying vec2 hairCord; varying vec3 hairFlow;
`+i.vertexShader.replace("#include <skinnormal_vertex>",`
            #include <skinnormal_vertex>
            #ifdef USE_SKINNING
              hairFlow=normalMatrix*(skinMatrix*vec4(hairAxis,0.)).xyz;
            #else
              hairFlow=normalMatrix*hairAxis;
            #endif
          `).replace("#include <begin_vertex>",`#include <begin_vertex>
 hairCord=groom;`),i.fragmentShader=`varying vec2 hairCord; varying vec3 hairFlow;
`+cn+i.fragmentShader.replace("#include <map_fragment>",rn).replace("#include <normal_fragment_maps>",ln)),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
       {
         vec3 stageLight=outgoingLight;
         vec3 baseTint=diffuseColor.rgb;
         vec3 viewDir=normalize(vViewPosition);
         float facing=clamp(dot(normal,viewDir),0.,1.);
         vec3 studioKey=normalize(vec3(-.48,.57,.86));
         float softKey=.36+.64*smoothstep(-.54,.98,dot(normal,studioKey));
         float facet=clamp(dot(normal,normalize(viewDir+studioKey)),0.,1.);
         float shade=1.-smoothstep(.27,1.12,dot(outgoingLight,vec3(.25,.65,.1)));
         ${n}
         float coolEdge=smoothstep(.13,.84,dot(normal,normalize(vec3(.9,.38,-.22))));
         outgoingLight+=vec3(.115,.30,.48)*coolEdge*pow(1.-facing,1.8)${r.name==="Pelt"?"*.3":""};
         // A steady cool outline keeps the mage readable inside a pack.
         outgoingLight+=vec3(.27,.56,.84)*smoothstep(.52,.95,1.-facing)*${r.name==="Pelt"?".14":".62"};
         outgoingLight=mix(stageLight,outgoingLight,${a.toFixed(3)});

       }
       #include <opaque_fragment>
     `)}})}const fn=""+new URL("cape0-BvpZgtlM.glb",import.meta.url).href,mn=""+new URL("cape1-gXI_kp2T.glb",import.meta.url).href,gn=""+new URL("cape2-BNgdrW19.glb",import.meta.url).href,pn=""+new URL("cape3-fLZGkp8z.glb",import.meta.url).href,un=""+new URL("charm0-DvtFmVbC.glb",import.meta.url).href,dn=""+new URL("charm1-CDYPuR5P.glb",import.meta.url).href,hn=""+new URL("charm2-BcGJOhWT.glb",import.meta.url).href,vn=""+new URL("charm3-BsEiw7Al.glb",import.meta.url).href,yn=""+new URL("claw0-wSH_XpHw.glb",import.meta.url).href,bn=""+new URL("claw1-CvlgSbPm.glb",import.meta.url).href,wn=""+new URL("claw2-C6s9hxvh.glb",import.meta.url).href,xn=""+new URL("claw3-Dm1Ca9nG.glb",import.meta.url).href,_n=""+new URL("collar0-Bry7o4mb.glb",import.meta.url).href,Sn=""+new URL("collar1-C6Y5twJ-.glb",import.meta.url).href,kn=""+new URL("collar2-DBCkJGnK.glb",import.meta.url).href,An=""+new URL("collar3-CuUt6qzr.glb",import.meta.url).href,Cn=""+new URL("flag0-CiY1B7iJ.glb",import.meta.url).href,Bn=""+new URL("flag1-DJhdDk7x.glb",import.meta.url).href,zn=""+new URL("flag2-BSZyOG-Z.glb",import.meta.url).href,Ln=""+new URL("flag3-vEAT6Xly.glb",import.meta.url).href,Mn=""+new URL("hammer0-jxCeVqhY.glb",import.meta.url).href,Pn=""+new URL("hammer1-B8usaxND.glb",import.meta.url).href,Fn=""+new URL("hammer2-Db_C5vjX.glb",import.meta.url).href,Un=""+new URL("hammer3-BUSqJojN.glb",import.meta.url).href,Tn=""+new URL("shoulder0-IJBy6m2z.glb",import.meta.url).href,Yn=""+new URL("shoulder1-RQwlTqL8.glb",import.meta.url).href,jn=""+new URL("shoulder2-3WmZSgYx.glb",import.meta.url).href,Vn=""+new URL("shoulder3-DyDNO9Mz.glb",import.meta.url).href,Rn=""+new URL("staff0-COqQwBpn.glb",import.meta.url).href,In=""+new URL("staff1-BfseRC5E.glb",import.meta.url).href,Nn=""+new URL("staff2-DOQ3_zF-.glb",import.meta.url).href,Xn=""+new URL("staff3-EcyqcxON.glb",import.meta.url).href,Dn=""+new URL("totem0-aiwb7Nyy.glb",import.meta.url).href,$n=""+new URL("totem1-BESJ9FEI.glb",import.meta.url).href,Hn=""+new URL("totem2-C-cIegvb.glb",import.meta.url).href,qn=""+new URL("totem3-Cf0Olibw.glb",import.meta.url).href;function Wn(e){const a=e.getAttribute("position"),l=e.index;if(!l)return;const t=new Uint32Array(a.count),o=new Map,r=[],n=[];for(let f=0;f<a.count;f++){const i=new M().fromBufferAttribute(a,f),c=[i.x,i.y,i.z].map(g=>Math.round(g*1e6)).join(",");let m=o.get(c);m===void 0&&(m=r.length,o.set(c,m),r.push(i),n.push(new Set)),t[f]=m}for(let f=0;f<l.count;f+=3)for(let i=0;i<3;i++){const c=t[l.getX(f+i)],m=t[l.getX(f+(i+1)%3)];c!==m&&(n[c].add(m),n[m].add(c))}const s=r.map(()=>new M);for(const f of[.43,-.3]){for(let i=0;i<r.length;i++){const c=s[i].setScalar(0),m=r[i];let g=0;for(const p of n[i]){const h=1/Math.max(.002,r[p].distanceTo(m));g+=h,c.addScaledVector(r[p],h)}g&&c.multiplyScalar(1/g).sub(m).clampLength(0,.009)}r.forEach((i,c)=>i.addScaledVector(s[c],f))}for(let f=0;f<a.count;f++){const i=r[t[f]];a.setXYZ(f,i.x,i.y,i.z)}return a.needsUpdate=!0,e.computeBoundingBox(),{ids:t,count:r.length}}function Zn(e,a){const l=e.index;if(!l||!a)return;const{ids:t,count:o}=a,r=e.getAttribute("position"),n=Array.from({length:o},()=>new M),s=new M,f=new M,i=new M,c=new M,m=new M,g=new M,p=new M;for(let v=0;v<l.count;v+=3){const u=l.getX(v),d=l.getX(v+1),y=l.getX(v+2);s.fromBufferAttribute(r,u),f.fromBufferAttribute(r,d),i.fromBufferAttribute(r,y),c.subVectors(f,s),m.subVectors(i,s),g.subVectors(i,f),p.crossVectors(c,m);const b=p.length();if(b<1e-13)continue;p.multiplyScalar(1/b);const _=Math.atan2(b,c.dot(m)),S=Math.atan2(b,-c.dot(g));n[t[u]].addScaledVector(p,_),n[t[d]].addScaledVector(p,S),n[t[y]].addScaledVector(p,Math.PI-_-S)}n.forEach(v=>v.normalize()),e.computeVertexNormals();const h=e.getAttribute("normal");for(let v=0;v<h.count;v++){const u=n[t[v]];p.fromBufferAttribute(h,v);const d=u.dot(p);p.lengthSq()||p.copy(u),d>.12&&p.lerp(u,ve.smoothstep(d,.12,.52)).normalize(),h.setXYZ(v,p.x,p.y,p.z)}h.needsUpdate=!0,e.hasAttribute("uv")&&e.hasAttribute("tangent")&&e.computeTangents()}const On=["staff","cape","charm","hammer","shoulder","flag","claw","collar","totem"],Kn=new EventTarget,je=new Map,Xt=new WeakMap;function ws(e){const a=[];return e.traverse(l=>{const t=Xt.get(l);t&&a.push(t)}),Promise.all(a)}const Gn=new no().setMeshoptDecoder(so);async function En(e){const a=new URL(Object.assign({"../../models/relics/cape0.glb":fn,"../../models/relics/cape1.glb":mn,"../../models/relics/cape2.glb":gn,"../../models/relics/cape3.glb":pn,"../../models/relics/charm0.glb":un,"../../models/relics/charm1.glb":dn,"../../models/relics/charm2.glb":hn,"../../models/relics/charm3.glb":vn,"../../models/relics/claw0.glb":yn,"../../models/relics/claw1.glb":bn,"../../models/relics/claw2.glb":wn,"../../models/relics/claw3.glb":xn,"../../models/relics/collar0.glb":_n,"../../models/relics/collar1.glb":Sn,"../../models/relics/collar2.glb":kn,"../../models/relics/collar3.glb":An,"../../models/relics/flag0.glb":Cn,"../../models/relics/flag1.glb":Bn,"../../models/relics/flag2.glb":zn,"../../models/relics/flag3.glb":Ln,"../../models/relics/hammer0.glb":Mn,"../../models/relics/hammer1.glb":Pn,"../../models/relics/hammer2.glb":Fn,"../../models/relics/hammer3.glb":Un,"../../models/relics/shoulder0.glb":Tn,"../../models/relics/shoulder1.glb":Yn,"../../models/relics/shoulder2.glb":jn,"../../models/relics/shoulder3.glb":Vn,"../../models/relics/staff0.glb":Rn,"../../models/relics/staff1.glb":In,"../../models/relics/staff2.glb":Nn,"../../models/relics/staff3.glb":Xn,"../../models/relics/totem0.glb":Dn,"../../models/relics/totem1.glb":$n,"../../models/relics/totem2.glb":Hn,"../../models/relics/totem3.glb":qn})[`../../models/relics/${e}.glb`],import.meta.url),{scene:l}=await Gn.loadAsync(a.href),t=l.children[0];if(!(t instanceof ae)||!(t.material instanceof ye)||!t.material.map)throw new Error("Invalid Pixal3D model "+e);const o=t.geometry;o.center();const r=o.boundingBox.getSize(new M),n=1/Math.max(r.x,r.y,r.z);o.scale(n,n,n);for(const s of[t.material.map,t.material.normalMap,t.material.roughnessMap])s&&(s.anisotropy=8);return{geometry:o,material:t.material,topology:Wn(o)}}function Jn(e){let a=je.get(e);return a||(a={users:0,asset:En(e)},je.set(e,a),a.asset.catch(()=>{je.get(e)===a&&je.delete(e)})),a.users++,a}function Qn(e,a){--a.users||setTimeout(()=>{a.users||je.get(e)!==a||(je.delete(e),a.asset.then(({geometry:l,material:t})=>{l.dispose();const o=new Set(Object.values(t).filter(n=>n instanceof Ft)),r=new Set([...o].map(n=>n.image));for(const n of o)n.dispose();for(const n of r)n?.close?.();t.dispose()},()=>{}))},1500)}function es(e){const a=e.clone(),l=new Map;for(const t of Object.keys(a)){const o=a[t];o instanceof Ft&&(l.has(o)||l.set(o,o.clone()),Object.assign(a,{[t]:l.get(o)}))}return a.addEventListener("dispose",()=>{for(const t of l.values())t.dispose();l.clear()}),a}const ts=[8906411,7323391,12943871,16756293].map(e=>new E(e));function os(e,a,l,t){const o=es(e);o.metalness=1,o.roughness=1,o.aoMapIntensity=.16,o.normalScale.setScalar(.32);const r=t==="cape"||t==="flag",n=t==="shoulder"||t==="hammer"||t==="claw";return o.customProgramCacheKey=()=>"relic-surface-v2",o.onBeforeCompile=s=>{s.uniforms.relicTint={value:ts[a]},s.uniforms.relicFinish={value:new M(r?.06:n?.83:.42,a/3,l?1:0)},s.fragmentShader=`uniform vec3 relicTint;
uniform vec3 relicFinish;
`+s.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        vec3 paint=diffuseColor.rgb;
        float lum=dot(paint,vec3(.25,.64,.11));
        float hi=max(paint.r,max(paint.g,paint.b));
        float lo=min(paint.r,min(paint.g,paint.b));
        float chroma=(hi-lo)/max(.012,hi);
        float warm=smoothstep(.06,.39,(paint.r-paint.b)/max(.025,hi));
        float gold=warm*smoothstep(.23,.56,paint.g/max(.01,paint.r))*smoothstep(.035,.20,hi);
        float steel=(1.-smoothstep(.20,.58,chroma))*smoothstep(.045,.36,hi);
        float jewel=smoothstep(.44,.86,chroma)*smoothstep(.11,.51,hi)*(1.-warm);
        float body=relicFinish.x;
        float rarity=relicFinish.y;
        float hero=relicFinish.z;
        float polish=clamp(.12*metalnessFactor+body*.26+gold*.88+steel*.66,0.,1.);
        float velvet=(1.-smoothstep(.09,.42,body))*(1.-polish);
        float enamel=clamp(.85*jewel*(1.-velvet)+.12*rarity,0.,1.);
        // Preserve the hue of gold, gemstones, seams and painted highlights.
        float dye=(1.-smoothstep(.28,.89,lum))*(1.-.85*gold)*(1.-.72*steel);
        vec3 tint=relicTint/max(.21,dot(relicTint,vec3(.25,.64,.11)));
        paint=mix(paint,lum*tint,dye*(.43-.22*rarity));
        paint=mix(vec3(lum),paint,1.09);
        paint*=mix(vec3(1.),vec3(1.12,1.00,.84),gold);
        diffuseColor.rgb=max(paint,vec3(.001))*(1.02+.12*rarity+.05*hero);
        metalnessFactor=polish*.57;
        roughnessFactor=clamp(.35+.37*roughnessFactor-.24*polish-.22*enamel-.04*hero+.10*velvet,.26,.86);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        // Broadening the specular lobe on high-frequency normals prevents
        // isolated white flashes when the camera pulls away in combat.
        vec3 dx=dFdx(normal),dy=dFdy(normal);
        float variance=min(.18,.12*(dot(dx,dx)+dot(dy,dy)));
        roughnessFactor=sqrt(roughnessFactor*roughnessFactor+variance);`).replace("#include <opaque_fragment>",`
        // Soft overhead reflection and a narrower warm strip. These move with
        // the surface, even on maps without a reflection probe.
        vec3 V=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);
        vec3 R=reflect(-V,normal);
        float grazing=1.-clamp(dot(normal,V),0.,1.);
        float fresnel=grazing*grazing*grazing;
        float blur=roughnessFactor*roughnessFactor;
        float gloss=1.-smoothstep(.29,.82,roughnessFactor);
        float band=dot(R,normalize(vec3(.77,.54,.22)));
        float strip=1.-smoothstep(.035,.07+.58*blur,abs(band+.22));
        float softbox=smoothstep(.68-.46*blur,1.,dot(R,normalize(vec3(-.45,.76,.49))));
        float sky=smoothstep(.18,.78,R.y);
        vec3 glow=vec3(.56,.76,1.)*(sky*.29+softbox*.81)
                 +vec3(1.,.87,.64)*strip*(.86+.25*hero);
        vec3 alloy=mix(vec3(.86,.92,1.),vec3(1.,.68,.29),gold);
        float mask=smoothstep(.012,.17,hi);
        vec3 spec=glow*mix(vec3(1.),alloy,polish)*gloss*(.04+.48*polish+.24*enamel);
        vec3 sheen=mix(alloy,relicTint,.6)*fresnel*(.06+.18*rarity+.12*hero+.10*velvet);
        outgoingLight+=mask*(spec+sheen)+diffuseColor.rgb*(.08+.15*polish+.23*enamel);
        #include <opaque_fragment>`)},o}function ns(e,a){e.traverse(l=>{if(l===e||!(l instanceof ae))return;const t=l.material;if(!(t instanceof ye)||!t.vertexColors||t.map)return;const o=a?t.clone():t;a&&(l.material=o,e.addEventListener("removed",()=>o.dispose()));const r=o.onBeforeCompile,n=o.customProgramCacheKey();o.customProgramCacheKey=()=>n+"-cut-inlay",o.onBeforeCompile=function(s,f){r.call(this,s,f),s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
        {
          vec3 pigment=diffuseColor.rgb;
          float peak=max(pigment.r,max(pigment.g,pigment.b));
          float sat=(peak-min(pigment.r,min(pigment.g,pigment.b)))/max(.01,peak);
          float gem=smoothstep(.34,.72,sat)*(1.-smoothstep(.05,.35,pigment.r-pigment.b));
          float metal=smoothstep(.06,.55,peak)*(1.-gem);
          vec3 eye=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);
          vec3 ray=reflect(-eye,normal);
          float side=1.-clamp(dot(normal,eye),0.,1.);
          float horizon=smoothstep(-.15,.35,ray.y);
          float edge=1.-smoothstep(.02,.22,abs(dot(ray,vec3(.75,.56,.35))+.24));
          float spot=smoothstep(.79,1.,dot(ray,normalize(vec3(-.58,.63,.41))));
          float glint=smoothstep(.88,.99,dot(ray,normalize(vec3(.87,.4,-.3))));
          float detail=1.-.60*smoothstep(.09,.75,length(fwidth(normal)));
          edge*=detail;
          glint*=detail;
          spot*=detail;
          vec3 sheen=mix(vec3(.65,.81,1.),vec3(1.,.73,.39),smoothstep(.01,.38,pigment.r-pigment.b));
          // Dark reflected horizon makes even narrow rounded bezels read at a distance.
          vec3 gilded=outgoingLight*(.49+.42*horizon)+sheen*(.17*horizon+.82*edge+1.17*spot+.52*glint);
          vec3 jewel=outgoingLight*(.43+.34*horizon)+pigment*(.12+.79*side+.47*max(-ray.y,0.))
             +vec3(.79,.94,1.)*(.28*edge+1.08*spot+1.48*glint+.26*side*side);
          outgoingLight=mix(outgoingLight,gilded,metal);
          outgoingLight=mix(outgoingLight,jewel,gem*smoothstep(.08,.48,peak));
        }
        #include <opaque_fragment>`)},o.needsUpdate=!0})}function Dt(e,a,l,t,o,r,n){if(typeof window>"u"||!e.parent)return;const s=On[a*3+Math.floor(l/4)],f=s+l%4,i=Jn(f);let c=!0;const m=()=>{c=!1,e.removeEventListener("removed",m),e.userData.pixal&&(e.material.dispose(),e.geometry.dispose()),Qn(f,i)};e.addEventListener("removed",m),e.userData.relicMount=!0;const g=i.asset.then(({geometry:p,material:h,topology:v})=>{if(!c)return;const u=p.clone();r(u,t),Zn(u,v),u.computeBoundingBox(),u.computeBoundingSphere();const d=os(h,o,t,s);d.name=e.material.name,a!==1&&(e.geometry.dispose(),e.material.dispose()),e.geometry=u,e.material=d,e.userData.pixal=f,e.userData.tier=o,n?.(),ns(e,a===1),Kn.dispatchEvent(new Event("ready"))}).catch(p=>{c&&console.warn("装备模型加载失败",f,p)});Xt.set(e,g)}const{PI:X,sin:I,cos:N,abs:ze}=Math,Be=X*2,T=16055295,Q=10800612,G=5495807,le=2130653,D=16759616,W=16771721,H=(e,a,l)=>new M(e,a,l);class ot{positions=[];colors=[];indices=[];vertex(a,l){const t=new E(l);this.positions.push(.001*a.x,.001*a.y,.001*a.z),this.colors.push(t.r,t.g,t.b)}add(a,l,t){const o=this.positions.length/3,r=a.getAttribute("position");for(let n=0;n<r.count;n++)this.vertex(new M().fromBufferAttribute(r,n).add(l),t);if(a.index)for(const n of a.index.array)this.indices.push(n+o);else for(let n=0;n<r.count;n++)this.indices.push(n+o)}rod(a,l,t,o,r=t){const n=new Gt().setFromUnitVectors(H(0,1,0),l.clone().sub(a).normalize()),s=new Et(r,t,a.distanceTo(l),t>=9?14:8).applyQuaternion(n);this.add(s,a.clone().lerp(l,.5),o)}gem(a,l,t,o,r=0){const n=new E(o),s=n.clone().lerp(new E(T),.36).getHex(),f=n.clone().multiplyScalar(.42).getHex(),i=(m,g,p)=>H(a.x+l*m*N(r)-t*g*I(r),a.y+l*m*I(r)+t*g*N(r),a.z+l*p),c=8;for(let m=0;m<c;m++){const g=(v,u,d)=>i(u*I(v*Be/c),u*N(v*Be/c),d),p=g(m,1,0),h=g(m+1,1,0);for(const v of[-1,1]){const u=g(m,.52,.55*v),d=g(m+1,.52,.55*v),y=this.positions.length/3;this.vertex(p,f),this.vertex(h,o),this.vertex(u,m%3===0?s:o),this.vertex(d,m%2?s:o),this.vertex(i(0,0,.72*v),m%4===1?T:s),v===1?this.indices.push(y,y+2,y+1,y+1,y+2,y+3,y+2,y+4,y+3):this.indices.push(y,y+1,y+2,y+1,y+3,y+2,y+2,y+3,y+4)}}}bead(a,l,t,o=10){this.add(new Jt(l,o,Math.ceil(o*.7)),a,t)}hoop(a,l,t,o=0,r=0,n=3){this.add(new Ut(l,n,8,40).rotateX(o).rotateZ(r),a,t)}wire(a,l,t){const o=new ht(a);this.add(new Qt(o,(a.length-1)*2,l,6),H(0,0,0),t)}surface(a){const l=new Le;l.setIndex(this.indices),l.setAttribute("position",new J(this.positions,3)),l.setAttribute("color",new J(this.colors,3)),l.computeVertexNormals();const t=new ye({name:a===1?"Woven cloth":"Dawn relic",side:eo,vertexColors:!0,metalness:a===1?.14:.31,roughness:a===1?.46:.29});return{geo:l,mat:t}}skin(a,l){const{geo:t,mat:o}=this.surface(l);vt(t,a.skeleton,l);const r=new se(t,o);return r.bind(a.skeleton,a.bindMatrix),r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,r}}function ss(e,a,l){const t=(n,s,f=0)=>H(-251+n,629+s,59+f),o=a%2?D:Q,r=[G,12875007,le,1828311][a];e.rod(t(0,-598),t(0,-105),8,[5471406,6301073,1389162,1339257][a],13),e.rod(t(0,-383),t(0,-225),12,2107207);for(const n of[-590,-383,-225,-136,-106])e.rod(t(0,n-6),t(0,n+6),16,o);e.gem(t(0,-611),14,26,r);for(const n of[-1,1])e.rod(t(0,-213),t(16*n,-135),3,o,7),e.rod(t(16*n,-135),t(0,-87),7,o,4);if(a===0){for(const n of[-1,1])e.rod(t(0,-110),t(n*58,-50),12,Q,7),e.rod(t(n*58,-50),t(n*73,17),7,T,1);for(let n=0;n<6;n++){const s=I(n*X/3),f=N(n*X/3);e.rod(t(0,0),t(83*s,83*f),9,G,5);for(const i of[-1,1])e.rod(t(42*s,42*f),t(68*s+18*f*i,68*f-18*s*i),6,T,2);e.gem(t(77*s,77*f),9,13,T,-n*X/3)}e.gem(t(0,0),26,31,le),e.hoop(t(0,0),28,T)}else if(a===1){e.hoop(t(0,-14),72,D,.35,.2,5),e.rod(t(0,-125),t(0,-82),17,W,6),e.gem(t(0,0),27,31,10236404);for(let n=0;n<5;n++){const s=Be*n/5,f=I(s),i=N(s);e.gem(t(f*57,i*57,10*N(3*s)),19,n===0?43:33,n%2?r:10639615,-s),e.gem(t(i*92,-f*92),6,12,W,-s)}}else if(a===2){e.gem(t(0,3),35,104,le,-.07);for(const n of[-1,1])e.gem(t(34*n,-13,n*8),21,83,G,-.35*n),e.gem(t(48*n,-45),12,56,T,-.63*n),e.gem(t(7*n,-25,n*26),19,70,T,.14*n);e.rod(t(0,-125),t(0,-82),12,Q,30),e.hoop(t(0,-80),29,D,X/2)}else{for(let n=0;n<3;n++)e.hoop(t(0,n*35-44),53+n*12,n===1?T:r,1.23,.27,6-n);e.rod(t(0,-116),t(0,-49),17,r,4),e.rod(t(0,-71),t(22,11),1,D,15),e.rod(t(22,11),t(-19,0),14,W),e.rod(t(-19,0),t(16,99),16,D,1)}if(l){e.hoop(t(0,0),98,W,0,0,2);for(let n=0;n<4;n++)e.gem(t(98*I(X*n/2),98*N(X*n/2)),9,16,D,-X*n/2)}}function as(e,a,l){const t=l?W:[10978559,D,T,16751891][a-4],o=[2299209,1128074,1449577,10558e3][a-4],r=[7751898,2714074,2920929,15743512][a-4];function n(i,c,m=0){const g=ze(i),p=N(X*i*3.7+.14*I(6*c)),h=a===4?35*I(X*g*5)**4+25*N(X*g*7):a===5?10:30*I(X*g*6)**2;return H(i*(136+236*c**1.1+25*I(X*c)),468+18*N(X*i)-c*(255+19*N(X*i))-c**2*(38*g**4+h),-111-278*c+48*i*i+104*g**3*c-(10+18*c)*p-m)}const s=72,f=22;for(let i=0;i<=f;i++)for(let c=0;c<=s;c++){const m=2*c/s-1,g=i/f,p=e.positions.length/3,h=new E(o).lerp(new E(r),g*g).multiplyScalar(.9+.21*N(X*m*3.7));e.vertex(n(m,g),c===0||c===s||i===f||l&&i===f-2?t:h.getHex()),c&&i&&e.indices.push(p-s-2,p-s-1,p,p,p-1,p-s-2)}if(a===4){for(let i=0;i<39;i++){const c=n(1.85*(i*.618%1)-.92,.32+.66*(i*.419%1),8),m=i%4===0?9:4;e.gem(c,m*.56,m*1.7,i%3?T:t),i%4===0&&e.gem(c,m*.55,m*1.1,G,X/2)}for(const i of[-1,1])for(let c=0;c<16;c++){const m=g=>n(i*(.92-.92*g),.32+.5*Math.sin(g*X/2),10);e.rod(m(c/16),m((c+1)/16),2,t)}e.gem(n(0,.75,14),16,42,t),e.gem(n(0,.75,28),10,27,4727429);for(const i of[-1,1])for(let c=0;c<3;c++)e.gem(n(i*(.28+c*.27),1.12,10),7,19,t,.3*i)}else if(a===5){for(let i=-16;i<=16;i++)e.bead(n(i/16,1),19+3*N(i*2),i%2?Q:T,6);for(const i of[-1,1])for(let c=1;c<14;c++)e.bead(n(i,c/14),19,T,6);for(const i of[-.34,0,.34])e.gem(n(i,.55,26),31,i===0?75:55,D,-i),e.gem(n(i,.53,52),11,20,G,-i);e.rod(n(-.45,.68,34),n(.45,.68,34),12,D);for(let i=-12;i<12;i++)e.rod(n(i/12,.89,16),n((i+1)/12,.89,16),4,D)}else for(let i=0;i<3;i++){const c=4+i;for(let m=-c;m<=c;m++){const g=m/c,p=.42+.23*i,h=28-i*5,v=n(g*.85,p-.27,h),u=n(g*1.04,p+.2+.05*N(m*X),h),d=n(g-.16,p,h),y=n(g+.16,p,h),b=n(g,p,h+28),_=e.positions.length/3;e.vertex(v,o),e.vertex(d,r),e.vertex(y,a===6?2594286:12854540),e.vertex(u,a===6?T:W),e.vertex(b,a===6?i%2?9626623:4571135:16610838),e.indices.push(_,_+4,_+1,_,_+2,_+4,_+1,_+4,_+3,_+4,_+2,_+3),(a===7||l)&&e.rod(b,u,4,t,1)}}if(l)for(let i=-2;i<=2;i++)e.gem(n(i*.38,.94,48),10,20,W)}const nt=(e,a,l=0)=>H(Ce.x*1e3+e,Ce.y*1e3+a,Ce.z*1e3+l);function rs(e){const a=bo(e);if(!a?.parent||a.parent.getObjectByName("Mantle stay"))return a;const l=a.parent,t=new ot,o=(c,m,g=0)=>H(he.x*1e3+c,he.y*1e3+m,he.z*1e3+g),r=2572653,n=11652060;t.wire([H(97,428,-48),H(157,422,-83),H(191,419,-139),o(-98,-47,7),o(-56,-2),o(-31,10),o(0,0)],8,r),t.wire([H(139,431,-82),H(192,429,-139),o(-98,-38,8),o(-59,5),o(-27,17),o(0,6)],4,n);for(const c of[-1,1]){t.wire([o(-157,-81,26),o(-104,-47,8+9*c),o(-64,-17,10*c),o(-31,6,9*c),o(-1,3,3*c)],2.21,D),t.gem(o(-24,11,7*c),7.3,11,T,-.5);for(let m=0;m<3;m++){const g=-83+m*19,p=-7+m*10,h=(8+m)*c,v=-.16-m*.32;t.gem(o(g,p,h),12,43-5*m,n,v),t.gem(o(g+1,p,h+6*c),8.6,39-6*m,m===1?Q:T,v)}t.gem(o(-68,-18,16*c),12.9,19.7,r,-.65),t.gem(o(-68,-18,21*c),8,15,8116723,-.65)}t.hoop(o(0,0),7,n,0,0,2.86);const{geo:s,mat:f}=t.surface(2),i=new ae(s,f);return i.position.copy(he).negate().applyQuaternion(a.quaternion).add(a.position),i.quaternion.copy(a.quaternion),i.name="Mantle stay",i.castShadow=i.receiveShadow=!0,l.add(i),a}function Lt(e,a,l){const t=(he.y-Ce.y)*1e3,o=t-a,r=Math.max(2,Math.round(o/9)),n=o/r;for(let s=0;s<r;s++){const f=nt(0,t-(s+.5)*n),i=new Ut(4.4,1.54,6,14).scale(1,n/6.5,1);e.add(i.rotateY(s%2?.28:1.74),f,s%2?l:T)}}function Mt(e){const{geo:a,mat:l}=e.surface(2),t=new ae(a,l);return t.castShadow=t.receiveShadow=!0,t}function is(e,a,l){const t=nt;if(a===8){for(const o of[-1,1])e.rod(t(0,0),t(0,54*o),5,o===1?W:D,36),e.rod(t(0,54*o),t(0,66*o),48,D,45),e.rod(t(44*o,-55),t(44*o,55),5,W),e.gem(t(44*o,0),9,19,D);e.hoop(t(0,0),11,T,X/2)}else if(a===9){for(let o=0;o<17;o++){const r=s=>t(-57*N((s/17-.5)*4.2),57*I((s/17-.5)*4.2)),n=s=>2+15*I(X*s/17);e.rod(r(o),r(o+1),n(o),o%4?T:Q,n(o+1))}e.rod(t(28,51),t(19,22),3,D),e.gem(t(19,-6),23,44,G),e.bead(t(19,-22),23,le),e.gem(t(19,-16,-20),7,11,T)}else if(a===10){for(const o of[-1,1]){const r=[[0,18],[22,39],[47,35],[61,19],[60,-5],[0,-67]];for(const n of[-1,1])for(let s=1;s<r.length;s++){const[f,i]=r[s-1],[c,m]=r[s],g=e.positions.length/3;e.vertex(t(f*o,i),s<4?T:G),e.vertex(t(c*o,m),s<4?G:le),e.vertex(t(0,-9,n*35),s%2===0?G:le),e.indices.push(g,g+1,g+2)}e.gem(t(21*o,60),9,19,T,-.49*o),e.gem(t(0,-10,35*o),7,15,T)}e.gem(t(0,61),10,27,G),e.rod(t(-26,43),t(26,43),5,D)}else{e.bead(t(0,0),48,le),e.hoop(t(0,0),69,T,1.22,.52,6),e.hoop(t(0,0),64,Q,.99,-.77,4);for(const o of[-1,1])e.gem(t(54*o,35*o),9,18,G,-.52),e.bead(t(-13,19,o*39),10,T)}if(l)for(let o=0;o<6;o++)e.gem(t(88*I(o*X/3),88*N(o*X/3)),6,13,W,-o*X/3)}function cs(e,a,l,t){const o=(c,m,g=0)=>H(-251+c,m,59+g),r=[G,11364863,4762367,1502401][a],n=l===3?D:l===2?12563455:Q;function s(c,m,g,p,h,v,u,d=-12){const y=g-c,b=p-m,_=Math.hypot(y,b),S=new E(n).multiplyScalar(.52).getHex(),C=new E(u).lerp(new E(T),.53).getHex(),z=[S,n,T,u,C,u,T,n,S],k=[[-1,0],[-.92,.21],[-.68,.28],[-.64,.22],[0,.58],[.64,.22],[.68,.28],[.92,.21],[1,0]];for(const Y of[1,-1])for(let P=0;P<=8;P++){const V=P/8,$=.017+.98*I(X*V)**.79*(1.35-.7*V);for(let F=0;F<k.length;F++){const[U,B]=k[F],A=v*4*V*(1-V)+h*U*$,w=e.positions.length/3;if(e.vertex(o(c+V*y-A*b/_,m+V*b+A*y/_,d+Y*B*h*$),P===8?T:P===0?S:z[F]),P&&F){const x=w-k.length;Y===1?e.indices.push(x-1,w-1,w,x-1,w,x):e.indices.push(x-1,w,w-1,x-1,x,w)}}}}function f(c,m,g){e.rod(o(0,c-8),o(0,c+8),m,2503761);for(const p of[-1,1])e.rod(o(0,c+5*p),o(0,c+10*p),m+1,g,m-2);e.rod(o(0,c-2),o(0,c+2),m+1,g)}if(f(397,16,n),t){f(212,17,D);for(const c of[-1,1])e.gem(o(13*c,212),7,22,W,-c*.4)}if(!l)return;t||f(228,16,n);for(const c of[-1,1])e.rod(o(0,404),o(22*c,447),6,n,8),e.rod(o(22*c,447),o(5*c,488),8,n,4),e.gem(o(24*c,447),10,22,r),l===1&&(s(0,464,90*c,579,15,-c*23,le),s(0,459,61*c,526,10,-c*15,Q),e.gem(o(60*c,506,-12),9,19,r,-c*.46));if(l===1)return;const i=l===3;if(a===0||a===1&&i||a===3){const c=a===3?106:a===1?113:101;e.hoop(o(0,629,-13),c,n,0,0,4),e.hoop(o(0,629,-13),c-8,i?W:r,0,0,2)}if(a===0)if(i){s(0,690,0,817,21,0,G);for(const c of[-1,1]){for(let m=0;m<3;m++)s(38*c,561-14*m,c*(143+13*m),767-59*m,20,-31*c,G);e.gem(o(80*c,708,-13),18,47,T,-c*.31),e.gem(o(51*c,542,-13),14,35,G,-c*.45)}}else for(let c=0;c<6;c++){const m=Be*c/6;s(62*I(m),629+62*N(m),155*I(m),629+155*N(m),16,0,G),e.gem(o(115*I(m+.24),629+115*N(m+.24),-13),9,24,T,-m-.24)}else if(a===1)if(i)for(let c=0;c<5;c++){const m=Be*c/5;s(69*I(m),629+69*N(m),177*I(m),629+177*N(m),30,0,r),e.gem(o(125*I(m+.61),629+125*N(m+.61),-13),13,31,W,-m-.61)}else{e.hoop(o(0,629),154,n,.98,-.64,7);for(const c of[-1,1])e.bead(o(124*c,538+91*(1-c)),21,r),e.gem(o(112*c,629+95*c),18,41,W,-.64)}else if(a===2){for(const c of[-1,1])s(28*c,513,115*c,i?799:750,22,0,le),i&&(s(42*c,491,173*c,702,18,0,G),s(70*c,562,169*c,591,14,-c*9,T),e.gem(o(66*c,707,-14),13,80,T,-c*.04)),e.wire([o(0,473,-6),o(41*c,480,-8),o(78*c,501,-10),o(102*c,538,-12)],4,n),e.gem(o(102*c,538,-12),11,39,G,-c*.45);i&&s(0,701,0,835,19,0,G)}else{const c=i?6:3;for(let m=0;m<c;m++){const g=Be*m/c,p=i?173:148;s(74*I(g-1),629+74*N(g-1),p*I(g),629+p*N(g),i?25:19,39,r),i&&s(113*I(g-.69),629+113*N(g-.69),164*I(g-.38),629+164*N(g-.38),11,12,W)}}if(i)for(const c of[-1,1])s(0,489,69*c,436,13,13*c,r)}function ls(e,a,l,t,o){const r=nt,n=Yt(t,o)*500,s=a.boundingBox.getSize(new M).multiplyScalar(500),f=[15499584,4752895,11492853,5302527][l-8],i=t===3?D:t===2?13154299:Q,c=t===3?W:T;if(e.hoop(r(0,s.y+5),8,i,0,0,2.8),e.rod(r(0,s.y-13),r(0,s.y-2),5.4,i,3.1),e.bead(r(0,s.y-5),4.43,c,8),o){const g=s.y+7;e.wire([r(-26,g+10),r(-12,g),r(0,g-2),r(12,g),r(26,g+10)],3,D);for(let p=-1;p<=1;p++)e.gem(r(19*p,g+9),6,21-9*ze(p),D,-p*.47),e.gem(r(19*p,g+9,4),4,14-7*ze(p),p?W:f,-p*.47)}if(!t)return;const m=r(0,-n-8);for(const g of[-1,1]){const p=r(g*s.x*.7,-s.y*.59);e.wire([m,r(.33*g*n,-n*.97),p,r(.5*g*s.x,-s.y*.45)],3.5,i),e.gem(p,6,14,c,-g*.46)}if(e.gem(r(0,-n-17),11,19,i),e.gem(r(0,-n-17,6),7,13,f),t===2){const g=n+14,p=(l-9.5)*.46;e.hoop(r(0,0),g,i,.78,p,3);for(const h of[-1,1]){const v=r(h*g*N(p),h*g*I(p));e.gem(v,11,23,i,p),e.gem(v.clone().add(H(0,0,6)),8,18,f,p)}}else if(t===3){e.hoop(r(0,0,-6),n+9,D,0,0,4),e.hoop(r(0,0,-6),n+15,W,0,0,1.8);for(const g of[-1,1]){for(let p=0;p<3;p++){const h=g*(n+12+p*2),v=34-24*p;e.gem(r(h,v,-5),10,36-p*5,i,-g*.83),e.gem(r(h,v,1),6,27-p*4,p===1?f:W,-g*.83)}for(let p=0;p<3;p++){const h=.54+.2*p;e.bead(r(g*(n+12)*I(h),(n+12)*N(h),-6),p===1?6:4,p===1?f:c,8)}}}}function fs(e,a,l,t,o){const r=a.getAttribute("position"),n=N(.61),s=I(.61);let f=1/0,i=-1/0;for(let u=0;u<r.count;u++){const d=n*r.getY(u)+s*r.getZ(u);f=Math.min(f,d),i=Math.max(i,d)}const c=(i-f)*2.5,m=new Float32Array(21).fill(1/0);for(let u=0;u<r.count;u++){if(ze(r.getX(u))>.075)continue;const d=Math.round(20*(i-n*r.getY(u)-s*r.getZ(u))/(i-f));m[d]=Math.min(m[d],1e3*(n*r.getZ(u)-s*r.getY(u)))}if(!m.some(Number.isFinite))return;const g=(u,d,y=0)=>{const b=d/20;let _=1/0;for(let z=0;z<m.length;z++)_=Math.min(_,m[z]+ze(b-z)*6);const S=i*1e3-c*d,C=_-(y+3)*c;return H(-u*c,S*n-C*s,S*s+C*n)},p=(u,d,y,b=1)=>e.wire(u.map(([_,S])=>g(_,S,b)),d*c,y),h=(u,d,y,b,_)=>{const S=e.positions.length;e.gem(H(0,0,0),y*c,b*c,_);const C=g(u,d,y*.3);for(let z=S;z<e.positions.length;z+=3){const k=e.positions[z+1],Y=e.positions[z+2];e.positions[z]+=.001*C.x,e.positions[z+1]=k*n-Y*s+.001*C.y,e.positions[z+2]=k*s+Y*n+.001*C.z}},v=o?W:t>=2?D:Q;if(l===4){const u=(d,y)=>{const b=.01+d*4.5,_=I(X*d)*y;return[N(b)*67+_*.72,158+I(b)*55-_*.76]};for(let d=0;d<24;d++){const y=d/24,b=(d+1)/24;for(const[_,S,C,z]of[[0,13,12614440,16773812],[13,30,16768902,12481572]]){const k=e.positions.length/3;for(const Y of[y,b])for(const P of[_,S]){const[V,$]=u(Y,P);e.vertex(g(V,$,P===13?9:1),P===_?C:z)}e.indices.push(k,k+1,k+2,k+1,k+3,k+2)}}h(33,142,8,30,W),h(33,142,26,6,W),h(33,142,8,11,11958527),p([[0,209],[0,224],[0,253]],2.4,D),h(0,246,10,19,W),h(0,247,6,12,11490303)}else if(l===5){for(let u=0;u<6;u++){const d=u*X/3,y=(b,_)=>[b*N(d)-_*I(d),199+_*N(d)+b*I(d)];p([y(0,0),y(0,54),y(0,83)],4,T);for(const b of[-1,1])p([y(0,32),y(b*14,44),y(b*20,56)],3.2,Q)}h(0,199,18,24,v),h(0,199,12,16,le)}else if(l===6){for(const u of[-1,1])p([[0,290],[u*21,260],[u*12,200],[u*26,148],[0,122]],3,8560634),p([[0,209],[u*39,159],[u*50,116]],2.3,Q);h(0,161,14,27,9464831),h(0,243,16,43,G)}else{for(const u of[-1,1]){for(let d=0;d<3;d++){const y=166+d*26;p([[u*12,y],[u*(44-d*7),y-15],[u*(87-d*12),y-61]],4.6-d*.6,d===0?W:D)}p([[0,325],[u*26,285],[u*14,250],[0,215]],3,D)}h(0,185,19,48,W),h(0,185,11,34,15088914),h(0,284,10,17,16755510)}}function ms(e,a,l,t,o){const r=a.getAttribute("position"),n=a.boundingBox,s=[14060799,3574782,G,16734501][l-4],f=t===3?D:t===2?13942015:Q;fs(e,a,l,t,o);for(const i of[-1,1]){const c=[];for(let m=0;m<10;m++){const g=ve.lerp(n.max.y,n.min.y,.22+.071*m);let p=-1/0,h=0;for(let d=0;d<r.count;d++){const y=i*r.getX(d)-3*ze(r.getY(d)-g);y>p&&(p=y,h=d)}const v=H(r.getX(h)*1e3,r.getY(h)*1e3,r.getZ(h)*1e3-4);if(c.push(v),m%3===0&&o&&e.gem(v,10,16,W),t===1&&m%3===0&&(e.gem(v,14,34,f,i*.4),e.gem(v.clone().add(H(0,0,-10)),8,17,s,i*.4)),t<2)continue;const u=t===3;if(l===4&&m%2===1){const d=v.clone().add(H((u?47:32)*i,-12,-28));if(e.gem(d,9,u?33:24,s),e.gem(d,6,18,T,X/2),e.rod(v,d,3,f),u){const y=d.clone().add(H(0,-48,0));e.rod(d,y,2,f),e.gem(y,7,18,W)}}else if(l===5)e.bead(v,u?21:16,m%2?T:Q,9),u&&m%3===0&&(e.gem(v.clone().add(H(24*i,0,-12)),17,51,D,-i*.88),e.gem(v.clone().add(H(30*i,5,-21)),10,29,s,-i*.88));else if(l===6&&m%2===0){const d=v.clone().add(H(18*i,-28,-7));e.gem(d,18,u?77:48,G,.41*i),u&&e.gem(d.clone().add(H(22*i,12,-13)),12,58,T,i*.86)}else if(l===7&&m%2===0){const d=v.clone().add(H(25*i,u?16:0,-16));e.gem(d,17,u?81:52,s,-i*(.76+.075*m)),u&&e.gem(d.clone().add(H(9*i,11,-11)),10,72,W,-i*(.76+.075*m))}}if(!(l===7&&t<2)&&(e.wire(c,t===3?5:t?3.5:2.5,f),t>=2)){const m=c.map(g=>g.clone().add(H(-9*i,0,-4)));e.wire(m,2,t===3?W:T);for(const g of[1,4,7])e.rod(m[g],c[g],3,f)}}}function gs(e,a){if(a)if(a===1){const o=(n,s,f=0)=>{const i=ze(n),c=.12+.33*s+.12*(1-i)*s,m=n*(136+236*c**1.1+25*I(X*c))-25*n**5*c**7+8*I(X*2*n)*c**1.25,g=468+18*N(X*n)-c*(255+19*N(X*n))-c**1.25*(41*i**4+18*I(X*i*2.24)**2),p=.71*N(X*n*3.7+.14*I(6*c))+.33*N(X*n*7.4+1.3*c),h=-111-278*c+48*n*n+104*i**3*c-(10+18*c)*p-10;return H(m,g+.49*f,h-f)};for(let n=0;n<=72;n++){const s=n/36-1;for(let f=0;f<=7;f++){const i=e.positions.length/3;e.vertex(o(s,f/7),f===7?8889273:f===6?T:15134194),n&&f&&e.indices.push(i-9,i-1,i,i,i-8,i-9)}}const r=n=>Array.from({length:61},(s,f)=>o(f/30-1,n,1.8));e.wire(r(1),3.65,3626133),e.wire(r(.94),1.74,T),e.wire(r(.7),1.47,8889273);for(let n=0;n<16;n++){const s=n/8-1,f=s+.0625,i=Array.from({length:7},(c,m)=>o(s+m/48,.7+.18*I(X*m/6),3.4));e.wire(i,1.54,8889273),e.bead(o(s,.697,4),3.06,T,6);for(const c of[-1,1]){const m=o(f,.66,4);e.wire([m,o(f+c*.024,.56,4.3),o(f,.46,4)],1.54,8889273)}n%2===0&&e.bead(o(f,.56,4.58),3.42,5211842,7)}}else{const o=nt;e.hoop(o(0,0),43,1653110,0,0,5.7),e.hoop(o(0,54),9,D,0,0,2.4);for(const r of[-1,1])e.hoop(o(0,0,4.6*r),42.5,W,0,0,1.74);e.hoop(o(0,0),36.7,Q,0,0,1.87);for(let r=0;r<6;r++){const n=r*X/3,s=(f,i,c=0)=>o(f*N(n)-i*I(n),f*I(n)+i*N(n),c);e.gem(s(0,24),6.1,19.4,G,n);for(const f of[-1,1])e.rod(s(0,18),s(11*f,28),1.93,T,1.23),e.gem(s(11*f,28),2.7,5,Q,n-f*.67),e.gem(s(0,43,4*f),3.98,6.21,D,n),e.gem(s(0,43,6.1*f),2.66,4.17,1347583,n);e.gem(s(17,30),2.78,5.8,le,n-X/6)}e.hoop(o(0,0),15.4,D,0,0,2.35),e.gem(o(0,0),16,17,1259643);for(const r of[-1,1])e.gem(o(0,0,8*r),12.1,14.9,631551),e.bead(o(-3,6,15*r),1.84,T,6);e.hoop(o(0,-50),5.2,D,0,0,1.53),e.gem(o(0,-65),7.3,15,G)}else for(const o of[-1,1]){const r=(s,f,i=0)=>H(-251+o*s,f,59+i),n=[r(0,537),r(34,556),r(61,584),r(68,613)];e.wire(n,5.6,8889273);for(const s of[-1,1])e.wire(n.map(f=>f.clone().add(H(0,0,4.9*s))),1.2,Q),e.gem(r(53,579,6.4*s),9.5,15,D,-o*.51),e.gem(r(53,579,11*s),6,10,le,-o*.51);for(let s=0;s<3;s++){const f=66-s*6,i=610-s*15;e.gem(r(f,i),7,32-s*5,Q,-o*(.13+s*.29)),e.gem(r(f+1,i+2,2),5.6,27-s*5,T,-o*(.13+s*.29))}for(const s of[158,414]){const f=s===158?12.72:13.75;for(let i=0;i<3;i++)e.wire(Array.from({length:22},(c,m)=>{const g=Be*i/3+4.29*m/21;return H(-251+f*I(g),s+m*3.19,59+o*f*N(g))}),.697,D)}}}const ps=[["StarWandSatin","StarWandAlloy","StarWandCrystalSatin","LightGlowStaff"],["FrostworkSatin","FrostworkAlloy"],[]],Pt=new WeakMap,$t=[ss,as,is];function Ht(e,a,l,t){const o=new ot;return a<4?cs(o,a,l,t):a<8?ms(o,e,a,l,t):ls(o,e,a,l,t),o}function xs(e,a,l,t,o){const r=Math.floor(a/4),n=new ot;$t[r](n,a,t);const{geo:s,mat:f}=n.surface(r),i=new ae(s,f);return e.add(i),i.addEventListener("removed",()=>{i.userData.pixal||(s.dispose(),f.dispose())}),Dt(i,0,a,t,l,(c,m)=>jt(c,void 0,a,l,m),()=>{const c=Ht(i.geometry,a,l,t);if(c.positions.length){const m=c.surface(r);i.add(new ae(m.geo,m.mat)),i.addEventListener("removed",()=>{m.geo.dispose(),m.mat.dispose()})}o()}),i}function _s(e,a,l,t,o=[]){const r=e.getObjectByName("StarWandSatin");if(!(r instanceof se)||!r.parent)return;const n=Pt.get(e)??[];Pt.set(e,n);for(let s=0;s<3;s++){const f=a[s],i=n[s],c=Math.floor(f/4)===s,m=c?"MageRelic"+f+(l[s]?"Heroic":""):"StarterMage"+s,g=c?o[s]??2:-1;if(i?.name===m&&i.userData.quality===g)continue;i?.removeFromParent(),n[s]=void 0;for(const u of ps[s]){const d=e.getObjectByName(u);d&&(d.visible=!c)}const p=new ot;c?$t[s](p,f,l[s]):gs(p,s);const h=s===2&&rs(e);h&&Lt(p,c?65:54,l[s]?D:Q);const v=h?Mt(p):p.skin(r,s);!c&&s===1&&Nt(v.material),(s===2||s===0&&c)&&it(v.material,Ve(e),s===0),h&&v.position.copy(he).negate(),v.name=m,c||(v.userData.starter=s),v.userData.quality=g,v.addEventListener("removed",()=>{v.userData.pixal||(v.geometry.dispose(),v.material.dispose())}),h?h.add(v):r.parent.add(v),n[s]=v,t?.(v),c&&Dt(v,0,f,l[s],g,(u,d)=>jt(u,h?void 0:r.skeleton,f,g,d),()=>{s!==1&&it(v.material,Ve(e),s===0);const u=Ht(v.geometry,f,g,l[s]);if(h&&Lt(u,v.geometry.boundingBox.getSize(new M).y*500+5,l[s]?D:Q),u.positions.length){const d=h?Mt(u):u.skin(r,s);s!==1&&it(d.material,Ve(e),s===0),d.name=m+"Trim",v.add(d),v.addEventListener("removed",()=>{d.removeFromParent(),d.geometry.dispose(),d.material.dispose()})}t?.(v)})}}export{ws as a,vt as b,Wo as c,_s as d,Ko as e,fo as f,bo as g,Go as h,bs as i,Ve as j,xs as m,qo as n,ys as p,Kn as r,Nt as t,Dt as u};
