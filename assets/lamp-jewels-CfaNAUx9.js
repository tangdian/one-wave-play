import{G as O}from"./language-preference-CAUXAmll.js";import{a as A,cy as C,ch as _,bE as X,C as Y,cq as G,cg as R,av as Z,ak as J,bs as Q,cW as K,cj as B,M as L,cY as N}from"./three-core-rP5VFwKs.js";import{c as $}from"./gem-cut-KO7lI7bW.js";const V=new WeakMap;function tt(t){return V.get(t)}function rt(t){const s=tt(t);return V.delete(t),s}function et(t,s,u){const a=s.target;if(!a||s.missed)return;if(a.hp<=0||!t.mobs.includes(a)){s.missed=!0;return}const l=O(a),n=a.role==="boss"?2.15:a.elite?1.6:1,b=l.x-u.x,f=l.z-u.z,e=Math.min(.37,.48*n/Math.max(.01,Math.hypot(b,f)));s.at.set(l.x-b*e,l.y+(a.downed?.58:1.09)*n,l.z-f*e)}function H(t,s,u,a,l,n,b,f=!1){const e=Math.atan2(u.x-s.x,s.z-u.z),h=4*a*(1-a)*(f?.19:1);t.position.lerpVectors(s,u,a),t.position.x+=Math.cos(e)*h*l,t.position.z+=Math.sin(e)*h*l,t.position.y+=h*n;const g=f?0:Math.sin(Math.PI*a)*Math.sign(l);t.rotation.set(-Math.PI/2+.31*g,-e,b+e,"YXZ")}function ct(t,s,u,a,l=.42){const n=[],b=Math.min(1.07,s.distanceTo(u)*.097);for(let e=11;e>=0;e--){const h=a-.019*e;if(h<-l)continue;const g=h<0;H(t,g?s:u,g?u:s,C.clamp(g?1+h/l:h/l,0,1),b,.49,h*24);const{x:m,y:p,z:x}=t.position;n.push({x:m,y:p,z:x,time:h+l})}const f=a>=0&&a<.31?[{at:u,time:l,step:1,caught:!1}]:[];return{wake:n,turns:f}}function W(t){const s=Math.max(0,t-.04);return 24*(s<.06?s*s/.12:s-.03)}function lt(){const t=[],s=[],u=new A,a=new _,l=new _,n=new _,b=new X;let f,e=0;function h(m,p,x,d,i){if(d<=0)return;n.setFromEuler(b.set(-Math.PI/2,0,x,"YXZ")).invert().premultiply(p).normalize(),(i?l.dot(n):n.w)<0&&n.set(-n.x,-n.y,-n.z,-n.w),i&&l.copy(n);const o=Math.acos(C.clamp(n.w,-1,1));if(o<1e-6||o>Math.PI-1e-6)return;const c=Math.sin(d*o)/Math.sin(o);n.set(n.x*c,n.y*c,n.z*c,Math.cos(d*o)),m.quaternion.premultiply(n)}function g(){f&&V.delete(f),f=void 0,t.length=s.length=e=0}function w(m,p,x,d,i){if(g(),!!x.length){f=m,u.copy(p),l.identity(),i?a.copy(i):a.identity(),t.push({at:u,time:d,bank:0,lift:0});for(let r=0;r<=x.length;r++){const o=r===x.length,c=o?u.clone():new A().copy(x[r]);o||(c.y+=1);const v=t[r],M=v.at.distanceTo(c),j=o?C.clamp(.088+M/74,.14,.29):r?Math.min(.113,.044+M/102):nt(M),z=o?void 0:x[r].targetId,k=z===void 0?void 0:m.mobs.find(y=>y.id===z);t.push({at:c,time:v.time+j,bank:(r%2?-1:1)*Math.min(o?1.94:.56,M*(o?.16:.081)),lift:Math.min(o?1.31:.59,.11+M*.056),target:k,missed:z!==void 0&&!k})}e=1}}function I(m,p,x,d,i=!1,r){if(s.length=0,V.delete(m),(f!==m||m.outcome||m.p.hp<=0)&&g(),!f)return d.visible=!1,s;for(t[t.length-1].at.copy(x);e<t.length;){const y=t[e];if(et(m,y,t[e-1].at),y.time>p+1e-7)break;const P={at:y.at,time:y.time,step:e,caught:e===t.length-1};y.target&&(P.targetId=y.target.id),y.missed&&(P.missed=!0),s.push(P),P.missed||V.set(m,P),e++}if(d.visible=e<t.length,!d.visible)return d.position.copy(x),r&&d.quaternion.copy(r),t.length=e=0,f=void 0,s;const o=t[e-1],c=t[e],v=C.clamp((p-o.time)/(c.time-o.time),0,1),M=e===t.length-1,j=M?v+.92*v*v*(1-v):v,z=p-t[0].time,k=i?0:W(M?z-.5*v*(p-o.time):z);return H(d,o.at,c.at,j,c.bank,c.lift,k,i),r&&(e===1&&h(d,a,0,1-C.smoothstep(v,0,.93),!1),M&&h(d,r,i?0:W((o.time+c.time)*.5-t[0].time),C.smoothstep(v,.045,.975),!0)),s}return{cancel:g,launch:w,sample:I,get active(){return!!f}}}const nt=t=>Math.min(.17,.067+t/163),mt=`
vec3 spunThread(vec3 dye,float turns,float around){
  float phase=turns+around;
  float visible=1.-smoothstep(.12,.54,fwidth(phase)*3.);
  float ridge=.5+.5*cos(phase*18.8495559);
  float glint=pow(max(.0,ridge),5.);
  vec3 fibers=dye*(.69+.35*ridge)+vec3(.29,.061,.027)*glint;
  float stitch=1.-smoothstep(.029,.078,abs(fract(phase)-.5));
  return mix(dye,mix(fibers,vec3(1.24,.62,.148),stitch*.91),visible);
}
`,E=[[8.4,.9,24],[5.4,3.1,16],[2.8,5,10]],st=t=>Math.max(0,Math.min(1,t)),{sin:S,cos:T}=Math,U=2*Math.PI;function dt(t,s,u="all"){const a=new Y,l=u==="all"?E:u==="crown"?E.slice(1):E.slice(0,1),n=l.reduce((i,r)=>i+r[2],0),b=new G({roughness:.19,metalness:.32});b.onBeforeCompile=i=>{i.vertexShader=`varying vec3 facet;varying vec2 jewel;attribute vec3 edge;
`+i.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      facet=edge;
      jewel=vec2(position.y*.5+.5,instanceMatrix[3].x*3.+instanceMatrix[3].z*11.);`),i.uniforms.crystalTime=s,i.fragmentShader=`varying vec3 facet;varying vec2 jewel;uniform float crystalTime;
`+i.fragmentShader.replace("#include <emissivemap_fragment>",`
        vec3 edges=smoothstep(vec3(.0),max(fwidth(facet)*.73,vec3(.016)),facet);
        float rim=1.-min(min(edges.x,edges.y),edges.z);
        vec3 reflection=reflect(-normalize(vViewPosition),normal);
        float fac=dot(reflection,normalize(vec3(.7,.46,.4)));
        float glint=pow(max(0.,fac),16.);
        float spark=pow(.5+.5*sin(2.5*crystalTime+jewel.y+fac*2.+jewel.x*.6),13.);
        totalEmissiveRadiance+=diffuseColor.rgb*(.12+glint*.48+spark*.64+.14*jewel.x);
        totalEmissiveRadiance+=vec3(1.,.83,.57)*(rim*(.31+.32*spark)+glint*.6);`)};const f=$(!0),e=new R(f,b,n*5),h=new R(new Z(2,2),new J({transparent:!0,depthWrite:!1,blending:Q,uniforms:{clock:s},vertexShader:`uniform float clock;
      varying vec2 at;varying float power;
      void main(){
        vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        float w=instanceMatrix[3].x*3.+instanceMatrix[3].z;
        float breath=.92+.064*sin(clock*7.+w)+.059*cos(clock*4.-w*19.);
        power=breath*smoothstep(.1,3.,-p.z)*(1.-smoothstep(46.,81.,-p.z));
        p.xy+=position.xy*breath*vec2(1.42,1.68)*length(modelViewMatrix[0].xyz);
        at=position.xy;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`varying vec2 at;varying float power;
      void main(){
        float r=length(at);
        float bloom=(1.-smoothstep(.0,1.,r))*exp(-4.8*r)*.51;
        float flame=exp(-length(at*vec2(15.,9.)));
        float rays=exp(-39.*min(abs(at.x),abs(at.y))-5.4*r);
        gl_FragColor=vec4(mix(vec3(1.6,.54,.103),vec3(1.8,1.4,.62),flame),power*(bloom+.73*flame+.33*rays));
        #include <colorspace_fragment>
      }`}),n);h.renderOrder=5;const g=new R(new K(.019,.019,1,6,1,!0),new G({color:16693586,metalness:.42,roughness:.27,emissive:7680533}),n*5),w=new B,I=new A,m=new A,p=new A(0,1,0);let x=0,d=0;for(const[i,r,o]of l)for(let c=0;c<o;c++){const v=U*c/o;h.setMatrixAt(x++,new L().makeTranslation(S(v)*i,r+1.524,T(v)*i));for(let M=0;M<5;M++){const j=M/5,z=v+j*U/o,k=S(j*Math.PI),y=i+.34+.086*k;w.position.set(S(z)*y,r-.15-k*(r<1?.374:.58),T(z)*y),w.rotation.set(.13*k,z,.11*T(j*Math.PI));const P=M?.077:.147;w.scale.set(P,M?.103+.064*k:.296,P),w.updateMatrix(),e.setMatrixAt(d,w.matrix);const F=z+U/(5*o),q=S((M+1)/5*Math.PI),D=i+.34+.086*q;I.set(S(F)*D,r-.15-q*(r<1?.374:.58),T(F)*D),m.subVectors(I,w.position),w.position.lerp(I,.5),w.scale.set(1,m.length(),1),w.quaternion.setFromUnitVectors(p,m.normalize()),w.updateMatrix(),g.setMatrixAt(d,w.matrix),e.setColorAt(d++,a.setHex(M?16766859:c%2?7720678:16741729))}}return t.add(e,g,h),{pendants:e,wires:g,candle:h}}function ft(t){const s=new B,u=new Y,a=new R(t.geometry,t.material,96);a.instanceMatrix.setUsage(N),a.frustumCulled=!1;for(let n=0;n<a.count;n++)a.setColorAt(n,u.setHex([16766620,16749659,10469086,15644896][n%4]));a.visible=!1;function l(n,b){if(a.visible=n>=0&&n<1.89,!a.visible)return;const f=st((1.89-n)*2.7);for(let e=0;e<a.count;e++){const h=2.39996*e,g=S(h),w=T(h),I=1.9+4.5*(.5+.5*T(e*93.47)),m=2.1+6.5*S(e*5.7)**2,p=Math.max(0,n-.076*(e%3)),x=(m+Math.sqrt(m*m+19.2))/24,d=Math.max(0,p-x),i=Math.sqrt(m*m+19.2)*.38,r=p<x?.4+m*p-12*p*p:Math.max(0,d*(i-12*d)),o=8.31+I*(Math.min(x,p)+.46*Math.min(d,i/12)),c=(.049+.051*S(e*27.3)**2)*f,v=Math.min(p,x+i/12);if(s.position.set(g*o,r+c,w*o),s.rotation.set(e+v*9.7,v*4,1.3*e-v*8),s.scale.set(c,c*(1.4+.53*(e%4)),c),s.updateMatrix(),a.setMatrixAt(e,s.matrix),e%3===0&&r>.12){const M=[g*o,r+c,-w*o];b?.(M,c*4,f*.85)}}a.instanceMatrix.needsUpdate=!0}return{fragments:a,at:l}}export{ft as a,mt as b,lt as c,ct as d,dt as l,nt as s,rt as t};
