import{S as Pt,F as At}from"./three-renderer-CyiPFgX2.js";import{b as st,a as Z,d as _t,e as it}from"./windmill-DU7in-OC.js";import{dc as Ct,a as K,cy as Le,cJ as ct,b as xe,n as Dt,H as It,U as Fe,m as Et,g as H,ak as Nt}from"./three-core-rP5VFwKs.js";import{s as Rt,l as _}from"./light-PrLqcpvD.js";import{z as V,s as w}from"./i18n-CZw-8AD5.js";import{m as qt}from"./town-paving-eIBvXf15.js";import{b as Bt}from"./aerial-perspective-BC79aq9v.js";import{aH as Ft}from"./scene-BHLEI96a.js";import{p as zt,b as Ht,aD as Ut,aE as Ot,aF as Gt,aG as Vt,aH as Kt,aI as Xt,V as Yt,ay as ze,ae as He,aw as Ue,aJ as Oe,aK as Jt,m as se,ad as ie,as as lt,aL as Wt,ar as ut,o as U,af as ce,n as Te,ab as be,ai as Qt,ac as Ge,aj as ee,aa as Ve,ap as Ke,aM as pt,x as dt,ah as Xe,al as Zt,an as ea,ag as ye,am as $e,ak as we,z as ta,ao as aa,j as oa,aq as na,aN as ra,aB as sa,aO as ia,at as te,aP as ca,B as la,aQ as Ye,aR as ua,r as je,c as Pe,a as pa,T as ae,aS as Je,l as We}from"./language-preference-CAUXAmll.js";import{b as da,f as fa,e as ha,k as ma}from"./training-panel-BqLGXoP4.js";import{a as le,e as ga,c as D,P as pe,aC as ft,p as ht,i as va,j as xa,g as oe,w as ke,aD as Qe,an as mt,m as ne,aE as ba,k as ya,aF as $a,u as wa,aG as ka,aH as Sa,aI as Ma,s as Se}from"./journey-yKrTbD2S.js";import{m as Ae,s as La,p as I}from"./shortcuts-Cof8hTUm.js";import{o as Ta}from"./orientation-CAn_Ckl1.js";import{m as de}from"./heroic-EaHswthd.js";import{r as ja,c as Ze}from"./expedition-w13_tkzO.js";import{m as M}from"./symbols-CKsFiwgJ.js";import{a as Pa,_ as Aa,b as _a,c as Ca,d as Da,e as gt,f as vt,g as xt,h as bt,i as yt}from"./10-aurora-lake-CH8MnCjg.js";import{b as Me,d as et,c as tt,h as Ia}from"./stages-BWTpBDs4.js";import{a as Ea}from"./encounter-DCWNuKa5.js";function xo(t,e){const o=e<=540?151:196,a=t==="meadow";return{pitch:a?.166:t==="cinderwatch"?.233:.209,zoom:a?13.7:t==="rift"?15.1:16.2,offset:Math.min(a?.129:.158,Math.max(.03,(a?.392:.4)-o/e))}}const bo={pitch:.35,zoom:22};function yo(t,e){let o=0;for(const i of t)i.active&&i.hp>0&&(i.x-e.x)**2+(i.z-e.z)**2<100&&o++;const a=Math.min(1,Math.max(0,(o-3)/9));return a*a*(3-2*a)}const $o=(t,e,o)=>({pitch:t+o*Math.min(.24,Math.max(0,.6-t)),zoom:e+o*Math.min(4.5,Math.max(0,28-e))}),q=[];function P(t,e,o,a,i,n){q.push(new ct(new K(t-o/2,i,e-a/2),new K(t+o/2,n,e+a/2)))}const Na={house:11.5,clock:27,wheel:11.6,mill:22,stall:4.2};for(const t of st){const e=Z(t.x,t.z),o=Na[t.kind]??t.h;P(t.x,t.z,t.w,t.d,e,e+o),t.kind==="tree"&&P(t.x,t.z,4,4,e+2.7,e+6)}P(-11,59,14.4,12.7,6.2,12.7);P(-11,54.7,12.7,1.26,3.08,6.25);const _e=q.length;for(const t of _t)P(t.x,t.z,t.w,t.d,t.base,t.top);const Ce=q.length;for(const t of st){const e=Z(t.x,t.z);t.kind==="clock"&&P(t.x,t.z,10.28,10.28,e,e+18.3),t.kind==="house"&&P(t.x,t.z,t.w+1,t.d+1.4,e,e+12.3)}P(-11,60,12.76,10.7,2.88,7);P(0,-50,65.83,21.53,4,12.02);for(const t of[-1,1])P(58*t,-60,25.84,1.54,4,12.02);const De=q.length;for(const t of[-1,1])P(t*7.8,93.5,5.3,5.5,0,14),P(t*15,92,9.5,1.5,0,2.7);P(0,93.5,11,4.6,5.6,11);function Ra(t,e=.16,o){for(let a=0;a<De;a++)if(!(o&&a===_e&&it(t,o))&&q[a].distanceToPoint(t)<e)return!1;return t.y>Z(t.x,t.z)+.22}const Q=new Ct,fe=new K,at=new ct,he=new K;function wo(t,e,o){Q.origin.copy(t);for(const a of[1.8,.9]){const i=Q.direction.set(e.x-t.x,e.y+a*(o?1.45:1)-t.y,e.z-t.z),n=i.length();i.normalize();let r=!1;for(let c=0;c<Ce;c++)if(!(c===_e&&it(t,e))&&Q.intersectBox(q[c],fe)&&t.distanceToSquared(fe)<n*n){r=!0;break}if(!r){for(let c=.5;c<n;c+=.5)if(Z(t.x+i.x*c,t.z+i.z*c)>t.y+i.y*c){r=!0;break}if(!r)return!0}}return!1}function ot(t,e,o,a=!1){Q.set(t,e);let i=o;for(let n=0;n<De;n++){const r=q[n],c=r.distanceToPoint(t);if(c>i+.16)continue;const s=Math.min(.16,c*.5);at.copy(r).expandByScalar(s),Q.intersectBox(at,fe)&&(i=Math.min(i,t.distanceTo(fe)));const p=a?.51:.26,u=n>=_e&&n<Ce?3:1/0;for(let h=Math.max(.012,(c-s)/(1+p));h<i;h+=Math.min(.115,.006+h*.08)){he.copy(t).addScaledVector(e,h);const f=r.distanceToPoint(he)-s,g=Math.min(u,h*p);if(f>=g)continue;const l=Math.max(0,f)/g;i=Math.min(i,h+(o-h)*(a?l*l*(3-2*l):l))}}for(let n=.12;n<i;n+=.12)if(Z(t.x+e.x*n,t.z+e.z*n)>t.y+e.y*n-.22){i=n-.12;break}return Math.max(.035,i)}function qa(t){for(let e=Ce;e<De;e++){const{min:o,max:a}=q[e];if(t.y<o.y||t.y>a.y)continue;const i=t.x-(o.x+a.x)*.5,n=t.z-(o.z+a.z)*.5,r=Math.abs(i)-(a.x-o.x)*.5,c=Math.abs(n)-(a.z-o.z)*.5;r>=.41||c>=.41||(r>c?t.x+=Math.sign(i)*(.41-r):t.z+=Math.sign(n)*(.41-c))}}const Ba=new K;function ko(t,e,o){qa(t);const a=ot(t,e,o,!0);if(a>=6.7||o<=3.5)return a;const i=1-Le.smoothstep(a,.24,6.7),n=Math.hypot(e.x,e.z);if(n<.01)return a;const r=e.x/n,c=e.z/n,s=Math.min(i*.41,Math.max(0,ot(t,Ba.set(-r,0,-c),.5)-.035)),p=n*a+s*.34,u=Le.lerp(e.y*a,Math.min(o,6.83),i),h=Math.hypot(p,u);t.x-=s*r,t.z-=s*c,e.set(r*p,u,c*p).normalize();for(let f=.15;f<=h+.15;f+=.15)if(he.copy(t).addScaledVector(e,Math.min(f,h)),!Ra(he,.125))return Math.max(.035,f-.15);return h}function So(t,e){const{origin:o,direction:a}=t,i=.065,n=.1;for(let r=n;r<82;r+=i){const c=o.y+a.y*r;if(c<-.1)return;const s=e(o.x+a.x*r,o.z+a.z*r);if(!(s>=0&&c<=s))continue;let p=Math.max(n,r-i),u=r,h=s;for(let f=0;f<9;f++){const g=(p+u)*.5,l=e(o.x+a.x*g,o.z+a.z*g);l>=0&&o.y+a.y*g<=l?(u=g,h=l):p=g}return{x:o.x+a.x*u,y:h,z:o.z+a.z*u}}}function Mo(){let t=NaN,e=NaN,o=NaN,a=NaN,i=NaN,n=NaN,r=NaN,c=!1;return(s,p,u,h,f,g,l)=>{const m=s>=1,y=u.x===t&&u.y===e&&u.z===o&&h===a&&f===i&&g===n;return c=!m&&p&&(g>n||c&&g===n&&l>r),t=u.x,e=u.y,o=u.z,a=h,i=f,n=g,r=l,!m&&p&&y&&!c}}function Lo(t,e,o){return t>=e||o>=1?e:e-t<.025?t:t+(e-t)*(1-Math.exp(-o*5.6))}function To(t,e){const o=Math.cos(e),a=Math.sin(e);let i=0;for(const n of q){if(t.y<n.min.y||t.y>n.max.y)continue;const r=t.x-Math.max(n.min.x,Math.min(n.max.x,t.x)),c=t.z-Math.max(n.min.z,Math.min(n.max.z,t.z)),s=Math.hypot(r,c);if(!s||s>=1.45)continue;const p=(r*o+c*a)/s,u=p*Math.abs(p)*(1.45-s);Math.abs(u)>Math.abs(i)&&(i=u)}return i}function Fa(){let t=1,e=0,o=0,a=0,i=0,n=2;function r(){t=1,e=o=i=a=0,n=2}return{reset:r,get scale(){return t},frame(c,s){if(c<=0||c>=.15||(e+=c,o++,e<1))return 0;const p=Math.round(o/e);return e=o=0,s&&n<=0?(a=p<54?a+1:0,i=p>=58?i+1:0,(a>=2&&t>.75||i>=5&&t<1)&&(t+=a>=2?-.125:.125,n=3,a=i=0)):n>0&&n--,p}}}const za=!0;function jo(){const t=document.createElement("button");t.id="quality",t.className="glass",t.style.cssText="font-variant-numeric:tabular-nums;min-width:125px;justify-content:center;color:#ffe1a5",document.querySelector("nav").prepend(t);const e=document.createElement("button");e.id="lightMode",e.className="glass",e.onclick=Rt,t.after(e);const o=["auto","native","fine","speed"],a=new URLSearchParams(location.search);let i=Math.max(0,o.indexOf(a.get("quality")??"auto"));const n=Fa();window.addEventListener("resize",n.reset);let r=0;function c(){return i===1?1:i===2?1.25:i===3?.72:n.scale}function s(){const p=(V?["自动","原生","高清","流畅"]:["Auto","Native","Fine","Speed"])[i],u=Math.round(c()*100)+"%";t.innerHTML=(V?"画质":"Graphics")+"<span>"+p+(i===0&&c()<1?" "+u:"")+(r?" · "+r+" FPS":"")+" ⇄</span>",t.title=u,e.innerHTML=(V?"轻量画质":"Light scenery")+"<span>"+(_?V?"开":"On":V?"关":"Off")+" ⇄</span>",e.title=V?"减少模型细节，手机更流畅。切换后重开本关":"Simpler models for phones. Restarts the stage"}return t.onclick=()=>{i=(i+1)%o.length,n.reset();const p=new URL(location.href);p.searchParams.set("quality",o[i]),history.replaceState(null,"",p),t.blur(),s()},s(),{scale:c,label:s,tick(p){const u=n.frame(p,i===0);u&&(r=u,s())}}}function Po(t,e){const o=t.extensions.has("EXT_color_buffer_float"),a=new xe(1,1,{type:o?It:Fe,samples:0,depthTexture:new Dt(1,1,Et)}),i=new xe(1,1,{depthBuffer:!1,type:_?Fe:a.texture.type}),n=Ft(t,e,a,_),r=()=>new xe(1,1,{type:a.texture.type,depthBuffer:!1}),c=o?new Pt:null,s=c?r():null,p=r(),u=r(),h=r(),f=r(),g=r(),l=new K,m=Bt(),y=new H,b=new H,x=new H(1,1),$={...m.uniforms,sun:{value:l},emitter:{value:p.texture},horizontal:{value:u.texture},atmosphere:{value:h.texture},veil:{value:f.texture},aura:{value:g.texture},beauty:{value:a.texture},depths:{value:a.depthTexture},bounce:{value:i.texture},clip:{value:new H(e.near,e.far)},pixel:{value:y},combat:{value:new H},shift:{value:new H},clarity:{value:0},proj:{value:new H}},S=`
    uniform sampler2D beauty;
    uniform highp sampler2D depths;
    uniform vec2 pixel,proj,clip,shift;
    varying vec2 v;
    float depthAt(vec2 p){
      float z=texture2D(depths,p).r;
      return clip.x*clip.y/(clip.y-z*(clip.y-clip.x));
    }
    vec3 point(vec2 p){
      p=(floor(p/pixel)+.5)*pixel;
      return vec3((2.*p-1.+shift)/proj,-1.)*depthAt(p);
    }
  `;function k(L){return new At(new Nt({vertexShader:"varying vec2 v; void main(){ v=uv;gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:S+L,uniforms:$,depthTest:!1,depthWrite:!1}))}const E=k(`
    void main(){
      vec2 base=(floor(v/pixel)+.5)*pixel;
      vec3 p=point(base);
      vec3 left=p-point(base-vec2(pixel.x,0.)),right=point(base+vec2(pixel.x,0.))-p;
      vec3 down=p-point(base-vec2(0.,pixel.y)),up=point(base+vec2(0.,pixel.y))-p;
      vec3 normal=normalize(cross(abs(left.z)<abs(right.z)?left:right,abs(down.z)<abs(up.z)?down:up));
      float ao=0.;
      vec3 glow=vec3(0.);
      float w=0.;
      float radius=clamp(.37*proj.y/(-p.z),.007,.04);
      // Turn the spiral per pixel. The depth-aware filter in the final pass
      // averages the turns, so few samples leave neither bands nor grain.
      float spin=6.2832*fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))));
      vec2 d=vec2(cos(spin),sin(spin));
      float open=0.;
      float broad=clamp(1.7*proj.y/(-p.z),.03,.17);
      for(int i=0;i<${_?4:12};i++){
        float f=(float(i)+.5)/${_?4:12}.;
        d=mat2(-.7374,.6755,-.6755,-.7374)*d;
        vec3 delta=point(base+d*vec2(pixel.x/pixel.y,1.)*(f*broad))-p;
        float dist=length(delta);
        open+=max(0.,dot(delta,normal)-.05-.13*dist)/(dist+.02)*(1.-smoothstep(1.1,4.4,dist));
      }
      for(int i=0;i<${_?5:14};i++){
        float f=(float(i)+.6)/${_?5:14}.;
        d=mat2(-.7374,.6755,-.6755,-.7374)*d;
        vec2 disk=d*vec2(pixel.x/pixel.y,1.);
        vec3 delta=point(base+disk*(f*radius))-p;
        float dist=length(delta);
        float alignment=max(0.,dot(delta,normal)-.014-.105*dist)/(dist+.002);
        ao+=alignment*(1.-smoothstep(.17,1.25,dist));
        vec3 shine=texture2D(beauty,v+disk*f*.024).rgb;
        float weight=1.-f*.75;
        glow+=min(vec3(2.),max(vec3(0.),shine-.72))*weight;
        w+=weight;
      }
      gl_FragColor=vec4(glow/w*vec3(.226,.194,.133),clamp(ao*${_?.6:.215}+open*${_?.315:.105},0.,.7));
    }
  `),G=k(`
    void main(){
      vec3 bright=vec3(0.);
      float exposed=0.;
      for(int i=0;i<4;i++){
        vec2 uv=v+pixel*vec2(i%2==0?-1.:1.,i<2?-1.:1.);
        vec3 color=texture2D(beauty,uv).rgb;
        float peak=max(color.r,max(color.g,color.b));
        bright+=min(color,vec3(3.5))*smoothstep(.71,1.48,peak);
        exposed+=smoothstep(264.,315.,depthAt(uv));
      }
      gl_FragColor=vec4(bright*.229,exposed*.25);
    }
  `),X=k(`
    uniform sampler2D emitter;
    void main(){
      vec4 light=texture2D(emitter,v)*.227027;
      for(int j=0;j<2;j++){
        vec2 offset=vec2(j==0?-1.:1.,0.)*pixel*5.8;
        light+=texture2D(emitter,v+offset*1.3846)*.316216;
        light+=texture2D(emitter,v+offset*3.2308)*.070270;
      }
      gl_FragColor=light;
    }
  `),N=k(`
    uniform sampler2D horizontal,emitter;
    uniform vec3 sun;
    void main(){
      vec3 light=texture2D(horizontal,v).rgb*.227027;
      for(int j=0;j<2;j++){
        vec2 offset=vec2(0.,j==0?-1.:1.)*pixel*5.8;
        light+=texture2D(horizontal,v+offset*1.3846).rgb*.316216;
        light+=texture2D(horizontal,v+offset*3.2308).rgb*.070270;
      }
      vec2 delta=sun.xy-v;
      float dist=length(delta*vec2(pixel.y/pixel.x,1.));
      float shaft=0.;
      if(sun.z>0. && dist<.76){
        for(int j=0;j<${_?12:36};j++){
          float f=(float(j)+.5)/${_?12:36}.;
          vec2 tap=sun.xy-delta*f*f;
          shaft+=texture2D(emitter,tap).a*(1.-.72*f);
        }
        shaft*=sun.z*(1.-smoothstep(.0,.76,dist))/${_?7.68:23.04};
      }
      gl_FragColor=vec4(light,shaft);
    }
  `),A=(L,F)=>k(`
    uniform sampler2D ${L};
    void main(){
      vec3 light=texture2D(${L},v).rgb*.2;
      for(int j=1;j<5;j++){
        vec2 offset=vec2(${F})*pixel*16.*(float(j)*1.45-.4);
        float w=j==1?.19:j==2?.12:j==3?.062:.028;
        light+=(texture2D(${L},v+offset).rgb+texture2D(${L},v-offset).rgb)*w;
      }
      gl_FragColor=vec4(light,1.);
    }
  `),z=A("atmosphere","1.,0."),T=A("veil","0.,1."),me=k(`
    uniform sampler2D bounce,atmosphere,aura;
    uniform vec3 highAir,lowAir;
    uniform vec2 layer;
    uniform vec4 altitude;
    uniform float clarity;
    uniform vec2 combat;
    // Restore local contrast after SMAA and upscaling. Bound each channel by
    // the local range so a dark silhouette cannot develop a bright outline.
    vec3 detail(vec3 c,float depth){
      if(depth>=42.)return c;
      vec2 stepUV=pixel*.85;
      vec3 a=texture2D(beauty,v+vec2(stepUV.x,0.)).rgb;
      vec3 b=texture2D(beauty,v-vec2(stepUV.x,0.)).rgb;
      vec3 d=texture2D(beauty,v+vec2(0.,stepUV.y)).rgb;
      vec3 e=texture2D(beauty,v-vec2(0.,stepUV.y)).rgb;
      vec3 lo=min(min(a,b),min(d,e)),hi=max(max(a,b),max(d,e));
      vec3 edge=c-(a+b+d+e)*.25;
      vec3 strength=clarity*(1.-smoothstep(22.,42.,depth))/(1.+1.7*(hi-lo));
      return clamp(c+edge*strength,min(c,lo),max(c,hi));
    }
    uniform vec3 sun;
    // At silhouettes, compare depth toward the projected sun with the
    // surface behind the edge. A gradual slope must not light up like a rim.
    float highlight(float z){
      if(sun.z==0.||z>=131.)return 0.;
      vec2 d=(sun.xy-v)/pixel;
      vec2 stepUV=d/max(1.,length(d))*pixel;
      float w=clamp(62./z,1.,3.7);
      float back=depthAt(v-stepUV*w)-z;
      float forward=depthAt(v+stepUV*w)-z;
      float outer=depthAt(v+stepUV*w*2.1)-z;
      float discontinuity=max(0.,forward+min(back,0.));
      float lip=max(0.,outer+min(back*2.1,0.));
      float strength=.58*smoothstep(.2,1.7,discontinuity)+.27*smoothstep(.6,2.9,lip);
      float intoSky=smoothstep(150.,300.,outer);
      return strength*(.092+.46*intoSky)*sun.z*(1.-smoothstep(50.,131.,z));
    }
    void main(){
      vec3 c=texture2D(beauty,v).rgb;
      float depth=depthAt(v);
      // Nine half-size texels, but only across the same surface: contact shade
      // of a figure never bleeds onto the ground far behind it.
      vec4 light=vec4(0.);
      float total=0.,reach=.05+.024*depth;
      for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
        vec2 tap=v+vec2(i,j)*pixel*2.;
        float w=(i==0?1.:.72)*(j==0?1.:.72)*(.004+exp(-abs(depthAt(tap)-depth)/reach));
        light+=texture2D(bounce,tap)*w;
        total+=w;
      }
      light/=total;
      c=detail(c,depth);
      c*=1.-light.a*vec3(1.22,1.15,.93)*(1.-smoothstep(53.,113.,depth));
      vec4 mist=texture2D(atmosphere,v);
      vec2 delta=(v-sun.xy)*vec2(pixel.y/pixel.x,1.);
      float r=length(delta);
      float rays=mist.a*(.028+.238*exp(-r*6.));
      // The broad aureole is in the air. Only sky pixels see the solar disc.
      float visible=smoothstep(270.,315.,depth);
      float through=0.;
      if(sun.z>0. && r<1.05){
        for(int j=0;j<4;j++){
          vec2 tap=vec2(j%2==0?-1.:1.,j<2?-1.:1.)*pixel*4.;
          through+=.25*texture2D(atmosphere,clamp(sun.xy+tap,.002,.998)).a;
        }
      }
      float halo=0.;
      if(sun.z>0. && r<1.05){
      float a=atan(delta.y,delta.x);
      float star=pow(abs(cos(a*4.+.56)),94.);
      float beams=pow(max(0.,cos(a*24.+sin(a*13.)*.9)),9.);
      rays+=mist.a*beams*.147*exp(-r*4.);
      halo=sun.z*((.086*exp(-r*6.)+.94*exp(-r*37.))*(.09+through)
          +through*star*2.49*exp(-r*32.)+
          visible*9.*exp(-r*r*10600.));
      }
      // Resolve the low haze in world space, including off-axis chase cameras.
      // The silhouettes of overhead objects and the sky stay out of this layer.
      vec3 ray=vec3((2.*v-1.+shift)/proj,-1.);
      float height=altitude.w+depth*.78*dot(altitude.xyz,ray);
      float low=1.-smoothstep(layer.x,layer.x+layer.y,height);
      float airDepth=smoothstep(16.,99.,depth)*(1.-visible);
      c=mix(c,c*.79+mix(highAir,lowAir,low),airDepth);
      c+=vec3(1.,.639,.199)*(rays+halo);
      c+=vec3(1.,.655,.292)*highlight(depth);
      c+=light.rgb+mist.rgb*vec3(.116,.108,.099)+texture2D(aura,v).rgb*vec3(.075,.072,.069);
      float luma=dot(c,vec3(.2126,.7152,.0722));
      float shade=1.-smoothstep(.012,.29,luma);
      // Model the midtones before the shoulder, so lacquer and spell highlights
      // keep their colour while the shadow side reads as cooler, deeper planes.
      c*=.83+.20*smoothstep(.009,.51,luma);
      c*=mix(vec3(1.039,1.023,1.006),vec3(.944,1.,1.11),shade);
      c+=vec3(.0018,.0024,.0051)*shade;
      c=pow(max(vec3(0.),c),vec3(1.109,1.091,1.075));
      // A smooth highlight shoulder preserves the glaze and warm glass colours.
      c=mix(c,1.-.43*exp(-(c-.57)/.43),step(vec3(.57),c));
      float distant=combat.x*smoothstep(combat.y+7.,combat.y+38.,depth);
      c=mix(c,vec3(dot(c,vec3(.213,.715,.072)))*.85,.26*distant);
      vec2 corner=(v-.5)*1.39;
      c*=1.-.184*pow(dot(corner,corner),1.54);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }
  `);let B=za;return(L,F=1,Y=0,d=0)=>{if(m.update(L,e),$.combat.value.set(Y,d),t.getDrawingBufferSize(b).multiplyScalar(F).round().max(x),a.width!==b.x||a.height!==b.y){a.setSize(b.x,b.y),c?.setSize(b.x,b.y),s?.setSize(b.x,b.y),i.setSize(Math.ceil(b.x/2),Math.ceil(b.y/2));for(const v of[p,u,h])v.setSize(Math.ceil(b.x/4),Math.ceil(b.y/4));for(const v of[f,g])v.setSize(Math.ceil(b.x/16),Math.ceil(b.y/16));y.set(1/b.x,1/b.y)}if($.clarity.value=.56+Math.max(0,1-F)*1.8,$.shift.value.set(e.projectionMatrix.elements[8],e.projectionMatrix.elements[9]),$.proj.value.set(e.projectionMatrix.elements[0],e.projectionMatrix.elements[5]),l.copy(qt).transformDirection(e.matrixWorldInverse),l.z<-.1&&!L.userData.noSun){l.applyMatrix4(e.projectionMatrix);const v=Math.max(Math.abs(l.x),Math.abs(l.y));l.set(.5*l.x+.5,.5*l.y+.5,1-Le.smoothstep(v,1,1.26))}else l.set(0,0,0);t.setRenderTarget(a),B&&(B=!1,t.compile(L,e)),t.render(L,e),c&&s&&(c.render(t,s,a,0,!1),$.beauty.value=s.texture),t.setRenderTarget(i),E.render(t),n.render(L),t.setRenderTarget(p),G.render(t),t.setRenderTarget(u),X.render(t),t.setRenderTarget(h),N.render(t),t.setRenderTarget(f),z.render(t),t.setRenderTarget(g),T.render(t),t.setRenderTarget(null),me.render(t)}}function Ha(t,e,o){const a=Math.hypot(t,e),i=Math.min(a/o,1),n=Math.max(0,(i-.12)/.88),r=t/(a||1),c=e/(a||1);return{side:r*n,forward:-c*n,x:r*i*o,y:c*i*o}}function Ao(){return navigator.maxTouchPoints>0||matchMedia("(pointer: coarse)").matches}function $t(t,e,o,a){let i=-1/0;t.addEventListener("pointerdown",n=>{if(n.button!==0||a&&n.pointerType!=="touch"||(n.preventDefault(),e.has(t)))return;const r=o(n);if(!r)return;t.setPointerCapture(n.pointerId),t.classList.add("pressed");let c=n.clientX,s=n.clientY;function p(h){h.pointerId===n.pointerId&&(r?.move?.(h,h.clientX-c,h.clientY-s),c=h.clientX,s=h.clientY)}function u(h){h&&h.pointerId!==n.pointerId||(i=performance.now(),e.delete(t),t.classList.remove("pressed"),t.removeEventListener("pointermove",p),t.removeEventListener("pointerup",u),t.removeEventListener("pointercancel",u),t.removeEventListener("lostpointercapture",u),t.hasPointerCapture(n.pointerId)&&t.releasePointerCapture(n.pointerId),h?.type==="pointerup"?r?.end?.(h):r?.cancel?.())}e.set(t,u),t.addEventListener("pointermove",p),t.addEventListener("pointerup",u),t.addEventListener("pointercancel",u),t.addEventListener("lostpointercapture",u)}),t.addEventListener("click",n=>{(n.pointerType==="touch"||n.detail&&(!a||performance.now()-i<500))&&(n.stopImmediatePropagation(),n.preventDefault())},!0),t.addEventListener("contextmenu",n=>{(e.has(t)||n.pointerType==="touch")&&(n.preventDefault(),n.stopImmediatePropagation())},!0)}function _o(t,e,o){$t(t,e,a=>o(a.pointerType),!1),t.addEventListener("keydown",a=>{if(a.code!=="Space"&&a.code!=="Enter"&&a.code!=="NumpadEnter"||(a.preventDefault(),a.stopPropagation(),a.repeat||e.has(t)))return;const i=o("keyboard");if(!i)return;t.classList.add("pressed");function n(c){c&&c.code!==a.code||(t.removeEventListener("keyup",n),t.removeEventListener("blur",r),t.classList.remove("pressed"),e.delete(t),c?i?.end?.():i?.cancel?.())}const r=()=>n();e.set(t,r),t.addEventListener("blur",r),t.addEventListener("keyup",n)}),t.onclick=()=>{e.has(t)||o("activation")?.end?.()}}function Co(t,e){document.body.classList.add("touch");const o=document.createElement("div");o.id="touchControls",o.innerHTML=`
    <div id="stick" role="group" aria-label="移动摇杆"><i></i></div>
    <div id="touchActions">
      <button id="touchTarget"></button>
      <button id="touchJump"></button>
    </div>`,document.querySelector("footer").append(o);const a=o.querySelector("#stick"),i=a.querySelector("i"),n=o.querySelector("#touchJump"),r=o.querySelector("#touchTarget");document.getElementById("skills").before(o.querySelector("#touchActions"));const c={side:0,forward:0},s=new Map;let p=null;function u(){for(const f of s.values())f()}function h(f,g){$t(f,s,l=>{if(!(p&&f!==t&&f!==a||e.blocked()))return e.wake(),g(l)},!0)}h(a,f=>{const g=a.getBoundingClientRect();function l(y){const b=Ha(y.clientX-g.left-g.width/2,y.clientY-g.top-g.height/2,g.width*.34);c.side=b.side,c.forward=b.forward,i.style.transform="translate("+b.x+"px,"+b.y+"px)"}function m(){c.side=c.forward=0,i.style.transform=""}return l(f),{move:l,end:m,cancel:m}}),h(t,f=>{let g=!1;return{move(l,m,y){Math.hypot(l.clientX-f.clientX,l.clientY-f.clientY)>7&&(g=!0),g&&e.turn(m,y)},end(l){g||e.blocked()||Math.hypot(l.clientX-f.clientX,l.clientY-f.clientY)>7||(p?p(l):e.tap(l))}}});for(const[f,g]of[[n,e.jump],[r,e.target]])h(f,()=>(g(),{})),f.addEventListener("click",()=>{!p&&!e.blocked()&&g()});return{axes:c,reset:u,explore(f){!!f!=!!p&&(u(),document.body.classList.toggle("exploring",!!f)),p=f},update(f,g){p&&s.size&&e.blocked()&&u();const l=g?f?"取消":"Cancel":f?"切换":"Target";r.dataset.label!==l&&(r.dataset.label=l,r.textContent=l,r.setAttribute("aria-label",g?l:f?"切换目标":"Switch target"),r.classList.toggle("cancel",g),n.textContent=f?"跳跃":"Jump",n.setAttribute("aria-label",f?"跳跃":"Jump"))}}}function Do(t,{changed:e,restart:o,fighting:a},i=!1,n,r){const c=()=>le(n??ga(i),t),s=()=>t==="paladin"?zt(c(),i):Ht(c(),i),p=f=>t==="paladin"?Ut(f,i):Ot(f,i);let u=r??s();const h=document.createElement("dialog");return document.body.append(h),{dialog:h,get plan(){return u},taken(){},open(f){const g=c(),l=a();r||(u=s()),da(h,{role:t,initial:u,max:g,heading:f,restart:l,commit(m){return!r&&!p(m)?!1:(u=m,!0)},onSaved(){e(),l&&o()}})}}}const Ua={mage:{[se]:w.lance,[U]:w.storm,[Te]:w.nova,[ce]:w.blink,[lt]:w.barrier,[ut]:w.block,[ie]:w.cone,[na]:w.snap,[oa]:w.potion}};let O;function Io(t=sa,e=[]){O=kt(t,e)}function Eo(t){const e=Kt(a=>t.includes(a)),o=kt(e,t);return{hp:e.hp,spells:Xt.map(a=>{const{name:i,detail:n,text:r,art:c}=o[a];return{id:a,name:i[0],detail:n,description:r,icon:Ae(c)}})}}function Ie(t,e){const o=ta[t][e];return" "+o.name+" · "+o.description}function No(t=ia,e=[],o=!1){O=wt(t,e,o)}function Ro(t){const e=Gt(a=>t.includes(a)),o=wt(e,t);return{hp:e.hp,spells:Vt.map(a=>{const{name:i,detail:n,text:r,art:c}=o[a];return{id:a,name:i[0],detail:n,description:r,icon:Ae(c)}})}}function wt(t,e,o=!1){const{seal:a,spear:i,hallow:n,toss:r,ride:c,bubble:s,judgment:p}=t,u=l=>l?l+" 秒冷却":"无冷却",h={[Ke]:{name:w.spear,detail:`${i.range} 码 · ${u(i.cd)}`,text:`投出光矛，造成 ${i.damage} 点基础伤害。按住可边走边连发。光矛命中时叠加 ${i.stacks} 层印记，最多 ${a.max} 层，每次刷新至 ${a.time} 秒。印记到期消失，不会自动引爆。`,art:["#ffe082","#95511d","lances"]},[Ve]:{name:w.hallow,detail:`${n.range} 码 · ${u(n.cd)}`,text:`站定，瞄准地面，按住蓄力，松手施放。蓄到 ${n.min} / ${n.mid} / ${n.max} 秒，落地一次叠加 1 / 2 / 3 层印记。点按自动读完第一档。半径从 ${n.radius} 扩至 ${n.fullRadius} 码，减速从 ${Math.round(n.slow*100)}% 提高到 ${Math.round(n.fullSlow*100)}%，持续 ${n.time} 至 ${n.fullTime} 秒。后进圈的敌人只会减速，出圈即解除。新法阵会替换旧法阵。移动或跳跃打断读条。${n.ward?`蓄满获得 ${n.ward} 点护盾，持续 6 秒。`:""}`,art:["#ffe08a","#8a5a10",I.hallow]},[ee]:{name:w.steed,detail:u(c.cd),text:`骑行 ${c.time} 秒，移速翻倍。骑马时可用光矛和飞盾。施放印记法阵、引爆印记或无敌盾时会下马，也可再按一次主动下马。`,art:["#ffcf73","#8a3d10",I.steed]},[Ge]:{name:w.toss,detail:`${r.range} 码 · ${u(r.cd)}`,text:`向目标投出飞盾，每次跳跃最远 ${r.hop} 码，最多命中 ${r.targets} 个敌人。每次命中造成 ${r.damage} 点基础伤害、叠加 ${r.stacks} 层印记，并沉默普通法师 ${r.silence} 秒。瞄准两群怪之间的敌人可以接通印记。${r.extra?`额外弹射最多 ${r.extra} 个已参战目标。`:""}`,art:["#8fd0ff","#1f3f8f",I.toss]},[Qt]:{name:w.bubble,detail:u(s.cd),text:`免疫伤害 ${s.time} 秒，解除定身与减速。可以移动并保留仇恨，期间不能攻击或施法。再按一次提前解除。`,art:["#fff3b3","#946000",I.immune]},[be]:{name:w.judgment,detail:`${p.range} 码 · ${u(p.cd)}`,text:`引爆选中敌人的印记，向相距不超过 ${p.hop} 码、彼此可见的印记传递。未选中时从最近的可见印记开始。每个带印记的敌人按层数受到 ${p.damage.join(" / ")} 点基础伤害，对 ${p.splashRadius} 码内其他敌人溅射 ${p.splash.join(" / ")} 点。每名带印敌人只爆一次，溅射叠加无上限。没连上的印记保留。`,art:["#fff0b8","#a86a12",I.swing]}};o&&(h[Ge].text+=" 优先打断破阵重击。打断或躲出红圈都会反击圈内敌人。");const f={fire:ee,stampede:ee,fortress:Ve,wave:Ke,angel:be};for(const{nodes:l}of pt.paladin)for(const[m,,,y]of l)m in f&&e.includes(m)&&(h[f[m]].text+=" "+y);const g=dt(e,"paladin");return g!==void 0&&(h[g===2?be:ee].text+=Ie("paladin",g)),h}function kt(t,e){const o={[we]:{name:w.grab,detail:`按住抡 · 松手扔 · ${t.grab.cd} 秒冷却`,text:`抓起身边的敌人旋转，扫中敌人可获得怒气，期间仍会受伤。松手将目标扔出，最远 ${t.grab.range} 码，沿途的敌人也会被卷过去。`,art:["#e7b27a","#5a2f16",I.grab]},[$e]:{name:w.brace,detail:`持续 ${t.brace.time} 秒 · ${t.brace.cd} 秒冷却`,text:"受到的伤害降低 70%，仍能积攒怒气。适合在敌群中蓄力飞扑。",art:["#c9d0d6","#3f4a55",I.brace]},[aa]:{name:w.claw,detail:"开局自动攻击 · 按键开关",text:"前方 180°（含正左、正右）有已参战的敌人进入攻击范围时，自动挥爪横扫周围。每命中一个敌人积攒怒气并恢复 0.3% 最大生命，最多计 6 个。普通整图和英雄副本中，剩下的敌人越少，挥爪的伤害越高，每次命中获得的怒气也越多。",art:["#f3dfb8","#5b4028",I.claw]},[ye]:{name:w.leap,detail:"按住蓄力 · 松手起跳",text:`按住飞扑，怒气不足时仍可移动和挥爪攻击。攒够 ${ue(t.rage.least*100)} 点怒气自动蓄力。施放冲撞或腾空时，可提前按住，落地再蓄力。蓄力越久，跳得越远，伤害和范围越大。蓄力时会挨打，腾空后可躲避攻击。落点中心伤害最高，砸中越多，回血越多。`,art:["#ffc24d","#7a3a10",I.leap]},[ea]:{name:w.roar,detail:`${t.roar.cd} 秒冷却`,text:`引来周围 ${t.roar.range} 码内能听到吼声的敌人，迫使远处的法师停止施法并靠近。每引来一队获得 13 点怒气。移动中可用。`,art:["#ff9a4d","#6b2412",I.roar]},[Zt]:{name:w.charge,detail:`${t.dash.cd} 秒冷却`,text:`向前冲撞最多 ${t.dash.range} 码，选中前方射程内可见的敌人时冲向目标。目标迎面靠近时收步接敌，遇墙或密集敌群时提前停下。对落点周围的敌人造成 ${t.dash.damage} 点基础伤害，击倒普通敌人 0.8 秒，获得 10 点怒气。`,art:["#ffad5c","#7a3310","move"]},[Xe]:{name:w.regen,detail:`${t.regen.cost*100} 怒气 · ${t.regen.cd} 秒冷却`,text:`在 ${t.regen.time} 秒内持续恢复 ${Math.round(t.regen.heal*100)}% 最大生命。移动与施法中均可用，与飞扑共享怒气。`,art:["#94f59f","#1e6637","health"]}};for(const[i,n]of pt.bear.entries())for(const[r,,,c]of n.nodes){if(!e.includes(r))continue;const s=r==="pain"?Xe:[ye,$e,we][i];o[s].text+=" "+c}const a=dt(e,"bear");return a!==void 0&&(o[a===0?$e:a===1?ye:we].text+=Ie("bear",a)),o}function nt(t,e,o=!0){return(O?.[e]?.name??Ua[t][e])[o?0:1]}const ue=t=>+t.toFixed(2);function qo(t,e,o=!0){if(O){const s=O;return Oe.filter(p=>s[p]).map(p=>({id:p,name:nt(t,p,o),detail:s[p].detail,description:s[p].text}))}const{mage:a}=Yt,i=ue(e.radius),n=ue(e.range),r=e.extra("Permafrost")?1:0,c=[o?`面朝目标发射冰枪，射程 ${a.range} 码。命中造成 ${e.primary} 点伤害。冻结时造成三倍伤害并破冰。普通整图和英雄副本中，对生命不超过 40% 的敌人额外造成两倍基础伤害。可边跑边打，按住连发。`:`Face a target within ${a.range} yd. Fire on the move for ${e.primary}. Triple damage against frozen targets breaks the freeze. In full normal and heroic maps, Ice Spear adds twice its base damage at or below 40% enemy health. Hold to repeat.`,o?`按键瞄准，点左键或再按一次技能键施放暴风雪。半径 ${i} 码，站定引导 ${a.time} 秒，每秒造成 ${e.area} 伤害并减速 ${e.slow}%（精英 ${e.eliteSlow}%），持续 ${e.chill} 秒。引导中可预瞄。移动取消，直接受伤扣 2 秒引导。`:`Aim, then click or press again. Deal ${e.area} every ${a.tick}s within ${i} yd and slow by ${e.slow}% (${e.eliteSlow}% on elites) for ${e.chill}s per tick. Channel for ${a.time}s. Aim the next storm while channeling. Movement cancels. Direct damage cuts 2s.`,o?`对周围 ${n} 码内的敌人造成 ${e.nova} 点伤害，定身 ${a.freeze} 秒（精英 ${Ue(!0)} 秒）。敌人仍能近身攻击和施法，趁机跑开。`:`Deal ${e.nova} and root enemies within ${n} yd for ${a.freeze}s (${Ue(!0)}s for elites). They can still swing and cast. Move away.`,o?`沿角色朝向闪现 ${a.blink} 码，解除减速和眩晕，遇墙停下。前方不足 1 码时不消耗。冰封结束前 ${ze} 秒内可预按闪现，冰封解除时尝试闪现。`:`Blink up to ${a.blink} yd forward, clearing slows and daze. Stops at walls. No cost or cooldown if blocked within 1 yd. Press within ${ze}s before Ice Shell ends to attempt Blink on exit without ending Ice Shell early.`,o?`吸收 ${e.shield} 点伤害，最多持续 ${a.barrier} 秒。护盾存在时免疫眩晕和减速。`:`Absorb ${e.shield} damage for up to ${a.barrier}s and ignore slows and daze.`,o?`原地免疫伤害 ${a.block} 秒，保留仇恨。术士仍会施法，命中时才判定免疫。再按一次提前解除。`:`Keep aggro and become immune for ${a.block}s. Casters keep casting. Immunity is checked on impact. Press again to exit early.`,o?`瞬发，对面前 ${a.coneAngle}°、${He} 码内的敌人造成 ${e.cone} 点伤害，减速 ${e.coneSlow}%，持续 ${e.cold} 秒。移动和跳跃中可用。新手探索中可打断读条，封锁同系法术 10 秒。`:`Instant. Deal ${e.cone} in a ${a.coneAngle}° cone up to ${He} yd ahead and slow by ${e.coneSlow}% for ${e.cold}s. Usable while moving. In chapters, interrupt casts and lock that school for 10s.`,o?"重置冰环、吹风、冰盾和冰封的冷却。冰封或暴风雪引导期间也能使用。闪现不受影响。全部就绪时不消耗。":"Reset Frost Ring, Icy Gust, Ice Shield and Ice Shell, even during Ice Shell or Snowstorm. Excludes Blink. Only spent if a spell is cooling down."];return Oe.map((s,p)=>{const u=ue(e.cd[s]),h=u?u>=60&&u%60===0?u/60+(o?" 分钟冷却":" min cooldown"):u+(o?" 秒冷却":"s cooldown"):o?"无冷却":"No cooldown",f=(Jt[s]?.mana??0)+(o?" 法力":" mana")+" · "+h,g=nt(t,s,o);let l=c[p];if(s===se&&e.fingers&&(l+=o?` 消耗 1 层冰能改发穿透射线，长 ${te.length} 码、宽 ${te.width} 码。对沿途所有可见敌人造成三倍碎冰伤害，不递减，不破冰。`:` Spend one stack of Ice Charge to fire a ${te.length}-yd Piercing Beam, ${te.width} yd wide. It hits every foe in line of sight along its path for triple shatter damage without falloff or breaking freeze.`),s===ie&&e.frozenOrb&&(l+=o?" 同时向前推出持续 6 秒的冰球，遇怪减速停留，持续造成范围减速伤害并积攒冰能。":" Also launches a 6s Frost Orb that slows on contact, pulses AoE damage and grants Ice Charge."),s===lt){const{attackDelay:y,duration:b}=Wt;e.barrierNova&&(l+=o?" 破盾冰环会在护盾被击破时自动释放一次免费冰环，不影响手动冷却。":" Shield Break releases a free Frost Ring when Ice Shield breaks, without affecting its cooldown."),e.armorSlow&&(l+=o?` 冰甲会使近战命中你的敌人移速降低 ${e.armorSlow}%，攻击间隔延长 ${y*100}%，持续 ${b} 秒。有无护盾均可触发。`:` Passive Ice Armor chills melee attackers for ${b}s, slowing movement by ${e.armorSlow}% and extending attack intervals by ${y*100}%, with or without Ice Shield.`),e.extra("Glacial Stride")&&(l+=o?"护盾存在时移速提高 20%。":" Move 20% faster while protected.")}if(s===ut&&e.barrierNova&&(l+=o?" 若近战围攻足以击破冰盾，冰封解除时先在原地触发冰环，再执行预按的闪现。":" If melee pressure breaks Ice Shield, Frost Ring fires before a buffered Blink."),!e.learned(s)){const y=ra(ca[s]);l=(o?"通关新手探索第 "+y+" 关后学会。":"Clear Exploration stage "+y+" to learn. ")+l}s===U&&e.crystal&&(l+=o?" 命中敌群时可凝结最多 2 枚冰晶，引导期间按冰枪引爆，不会打断暴风雪。":" Spawns Frost Crystals you can shatter with Ice Spear without breaking the channel."),s===U&&e.permafrost&&(l+=o?" 第 4 跳将外围普通敌人拉近 2 码。":" Tick 4 pulls outer non-elites 2 yd inward."),s===U&&r&&(l+=o?"永冻使减速延长 1 秒。":" Slow lasts 1s longer."),s===U&&e.glacier&&(l+=o?" 完整引导后砸下冰陨石并引爆冰晶。满 3 跳后提前收招也会触发，陨石伤害减半。":" Finish to drop a meteor and shatter crystals. Cancel after 3 ticks for a half-strength meteor."),s===U&&e.permafrost&&(l+=o?" 完整引导留下 4 秒冻土。":" Finish to leave ice for 4s."),s===ce&&e.blinkCharges>1&&(l+=o?` 拥有 ${e.blinkCharges} 次充能。`:` Holds ${e.blinkCharges} charges.`),s===ce&&e.mirrorImages&&(l+=o?" 起点留下 6 秒镜像分身（最多 2 个），接管暴风雪并复制一次冰枪或吹风。":" Leaves a 6s mirror image (max 2) that finishes Snowstorm and echoes Ice Spear or Icy Gust once."),s===Te&&e.mirrorNova&&(l+=o?" 闪现后 3 秒内施放，起点也会释放一次冰环。":" Cast within 3s of Blink to mirror Frost Ring at the starting point."),s===Te&&e.chain&&(l+=o?" 冻结的敌人死亡时爆裂，冻结周围敌人。":" Frozen kills explode and freeze nearby enemies."),e.link!==void 0&&s===[ie,ce,se][e.link]&&(o?l+=Ie("mage",e.link):l+=" "+["While Snowstorm is falling, hit an enemy in the storm with Icy Gust to trigger an avalanche.","Blink while channeling Snowstorm to summon a second storm at your destination for 3s.","After Blink, your next Ice Spear fires a Piercing Beam from both positions without spending Ice Charge."][e.link]);const m=s===U||s===ie;return(m||s===se)&&e.shatter&&(l+=o?" 对冻结目标或消耗冰能时，伤害提高 "+e.shatter+"%。":" +"+e.shatter+"% shatter damage."),m&&e.extra("Mana Siphon")&&(l+=o?"单次命中至少 5 人，冰盾冷却缩短 0.25 秒。":" Hit 5+ to recover 0.25s of guard cooldown."),m&&e.extra("Blink Reset")&&(l+=o?"单次命中至少 20 人，重置闪现，每 12 秒一次。":" Hit 20+ to reset movement, once every 12s."),{id:s,name:g,detail:f,description:l}})}function Oa(t,e){return O?.[e]?O[e].art:La(e)}function Bo(t,e){return Ae(Oa(t,e))}function St(t,e,o){new URLSearchParams(location.search).get("heroic")==="1"&&(t.innerHTML='<a class="route" href="'+e+'">'+(o?"普通模式":"Normal")+"</a>");const a=document.createElement("a");a.className="heroicChoice",a.href=e+"&heroic=1",a.title=o?"随机词缀":"Modifiers",a.textContent=o?"英雄模式":"Heroic",t.append(a)}function Fo(t,e,o){const a=t.affixes.map(i=>de[i][e?0:1]+" · "+de[i][e?2:3]);return t.onslaught&&a.unshift(e?"猛攻 · 敌人伤害翻倍，进攻间隔缩短 20%。橙色菱标刺客会加速截路，冲锋、锁链拉人和毒雾会预判走位。看见落点再变向。":"Onslaught · Double damage, 20% shorter attack gaps. Flankers marked with orange diamonds sprint ahead. Change direction after the rush, chain or miasma marker appears."),a.push(e?"蓝盾掩护身后同伴。优先击杀戴冠指挥官和绿十字治疗者。":"Blue shields cover allies. Focus crowned captains and green-cross medics."),a.push(e?"引怪达到 11 / 21 / 31 / 51 只会依次触发包抄、协同、狂暴和精英连招。":"Pulls of 11 / 21 / 31 / 51 unlock flanks, paired casts, frenzy and elite combos."),o||a.push(e?"正式冒险只在完整关掉装备。英雄难度必得英雄级装备，30% 概率再得一件。新手探索每关只掉一件本职业装备，首通依次获得绿色武器、护具和背饰（盾骑士为盾牌），重刷掉普通级绿蓝装。":"Only the full Adventure stage drops gear. Heroic guarantees a Heroic item with a 30% chance of another. Lite drops one Normal item for your class per clear. First clears grant a green weapon, armor and back item (shield for Shield Knights) in order. Replays grant green or blue gear."),(!o||o.boss)&&a.push(t.title[e?0:1]+" · "+t.title[e?4:5]),a.join(`
`)}const Ga={fury:"fire",burst:"burst",frost:"ice",drain:"heart",revenge:"sword",hunt:"foot"},Va=["foot","pull","stars","fire","sword"];function zo(){const t=document.createElement("aside");t.id="heroicEncounter",t.hidden=!0,document.body.append(t);let e="";return(o,a)=>{const i=o.heroic;if(t.hidden=!i||!!o.outcome,!i||o.outcome)return;const n=i.boss&&i.boss.hp>0?i.boss:void 0,r=n?Math.ceil(100*n.hp/n.maxHP):0,c=n?i.title[a?0:1]+(a?" · 阶段 ":" · Phase ")+i.phase:(a?["追击","侧翼包抄","协同施法","群体狂暴","精英连招"]:["Pursuit","Flanking","Paired casts","Frenzy","Elite combo"])[i.tier],s=n?`<div class="heroHP" role="meter" aria-label="${c}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${r}"><i style="width:${r}%"></i><strong>${r}%</strong></div>`:"",p=o.run.tower?o.run.tower.boss?a?"首领层":"Boss floor":a?"无尽之塔":"Endless Tower":i.onslaught?a?"英雄 · 猛攻":"Heroic · Onslaught":a?"英雄模式":"Heroic",u=(y,b,x="")=>`<i role="img" data-icon="${y}" aria-label="${b}" title="${b}">${fa(y)}${x}</i>`,h=i.affixes.map(y=>u(Ga[y],de[y][a?0:1]+" · "+de[y][a?2:3])).join(""),f=n?"":`<span class="threat">${u(Va[i.tier],c,String(i.tier+1))}</span>`,g=i.poison?u("flask",(a?"中毒":"Poison")+" ×"+i.poison,"×"+i.poison):"",l=n?`<b data-phase="${i.phase}">${i.title[a?0:1]}${u("flag",c,String(i.phase))}</b>`:"",m=`<div class="heroicTitle">${u("crown",p)}${h}${f}${g}</div>${l}${s}`;m!==e&&(t.innerHTML=m,e=m)}}const Ka=""+new URL("town-valley-CZqjL5I3.png",import.meta.url).href,Xa=""+new URL("town-fourth-CLaxM0Sy.jpg",import.meta.url).href,Ya=[Xa,Ka],Ja=t=>Ya[t-1],rt={town:yt,rift:bt,abbey:xt,sunstep:vt,cinderwatch:gt,harbor:Da,swamp:Ca,kite:_a,ice:Aa,puppet:Pa};function Wa(t,e,o,a,i,n){const r=(x,$)=>o?x:$,c=x=>r(oe[x][0].title,oe[x][0].name).replace(/ Lite$/,""),s={meadow:r("广场聚怪","Gather the pack"),rift:r("躲避盾击","Keep your distance"),abbey:r("绕柱聚怪","Circle the pillars"),sunstep:r("躲避魔力爆炸","Dodge the blast"),cinderwatch:r("巡逻与合流","Unite the patrols")},p={meadow:yt,rift:bt,abbey:xt,sunstep:vt,cinderwatch:gt},u=e.chapters,h=x=>e.practice||xa(u,x,1),f=x=>u[va(x,1)],g=D.filter(f).length,l=!i?.adventure&&i?.chapter||D[g]||D[D.length-1],m=e.guest==="bear"?r("巨熊","Great Bear"):e.guest==="paladin"?r("盾骑士","Shield Knight"):"";t.classList.add("journey"),t.setAttribute("aria-labelledby","stageName"),t.innerHTML=`<div class="panorama">
    <img class="horizon" alt="">
    <div class="chapterName"><i></i>${r("新手探索","Exploration")} · ${m||(e.practice?r("练习","Practice"):r("通关 ","Cleared ")+g+"/"+D.length+" · "+r("天赋点 ","Talents ")+le(e)+"/"+la)}</div>
    <button class="exitMap" aria-label="${r("返回","Back")}">×</button>
    <div class="stageInfo" aria-live="polite"></div><div class="stageControls"></div>
  </div>
  <div class="trail">${D.map((x,$)=>{const S=!h(x),k=f(x),E=S?r("锁定","Locked"):k?r("已通关","Cleared"):"";return`<button data-chapter="${x}" class="${S?"sealed":k?"cleared":"open"}" aria-label="${$+1} ${c(x)} ${E}">
      <span><img alt="" src="${p[x]}">${S?M("lock"):k?"<b>"+k.grade+"</b>":""}</span>
      <strong>${$+1}<em>${c(x)}</em></strong></button>`}).join("")}</div>
  <div class="mapLinks">
    ${pe(e)&&le(e)?`<a href="?trainer=1${e.practice?"&practice=1":""}${e.guest?"&tavern="+e.guest:""}">${M("book")}${r("天赋","Talents")}</a>`:""}
    <details><summary>${r("攻略","Guide")}</summary><div><p></p></div></details>
    ${ft(e)?`<button class="oldRoutes">${e.practice?r("全图练习","All maps"):r("正式冒险","Adventure")} ↗</button>`:`<span class="townLock">${M("lock")}${r("通关全部 "+D.length+" 关，开启正式冒险","Clear all five to open the adventure")}</span>`}
    ${pe(e)?e.practice?`<a href="?door">${r("正式冒险","Adventure")} ↗</a>`:`<a href="${ht(e)}">${r("自由练习","Practice")} ↗</a>`:""}
  </div>`;const y=t.querySelectorAll("[data-chapter]");function b(x){const $=oe[x][0],S=f(x),k=h(x),E=Math.max(0,Ye(ke(x))-Math.max(Ye(ke(x)-1),le(e))),{slot:G}=ua(je(e.guest),ke(x)-1),X=S?r("最佳 ","Best ")+S.time.toFixed(1)+"s · "+S.grade+r(" · 装备 ×1"," · 1 item"):r("首通 · 绿"+Pe.slotsFor(je(e.guest))[G],"First clear · Green "+["weapon","armor",e.guest==="paladin"?"shield":"accessory"][G])+(E?r(" · 天赋 +"," · Talents +")+E:"");y.forEach(T=>T.setAttribute("aria-pressed",String(T.dataset.chapter===x))),t.querySelector(".horizon").src=p[x],t.querySelector(".stageInfo").innerHTML=`<h2 id="stageName">${r($.title,$.name)}</h2><div class="targets">
      <span>${s[x]}</span><span>${M("enemy")}${$.spawns.length} ${r("只怪","foes")}</span><span>${M("clock")}${r($.fast+" 秒内",$.fast+"s")}</span>
      ${e.practice?"":`<span>${M("star")}${X}</span>`}</div>`;const N=t.querySelector("details");N.open=!1,N.querySelector("p").textContent=m?r("N 分配职业天赋 · 暂停查看打法","N for talents · Pause for class tips"):r($.tip,$.hint);const A=t.querySelector(".stageControls"),z=$===i?r("重跑","Retry"):e.practice?r("练习","Practice"):S?r("重跑","Replay"):r("出发","Play");if(k)n?(A.innerHTML=`<button>${z} ${M("arrow")}</button>`,A.querySelector("button").onclick=()=>{t.close(),n($)}):A.innerHTML=`<a class="route" href="${Qe(x,1,e.practice)+(e.guest?"&hero="+e.guest:"")}">${z} ${M("arrow")}</a>`;else{const T=oe[D[D.indexOf(x)-1]][0];A.innerHTML=`<span class="barred">${M("lock")}${r("先通关 ","Clear ")}${r(T.title,T.name)}</span>`}k&&mt(e,$)&&St(A,Qe(x,1,e.practice)+(e.guest?"&hero="+e.guest:""),o)}y.forEach((x,$)=>{x.onclick=()=>b(D[$]),x.onkeydown=S=>{if(S.key!=="ArrowLeft"&&S.key!=="ArrowRight")return;S.preventDefault();const k=y[$+(S.key==="ArrowLeft"?-1:1)];k?.focus(),k?.click()}}),t.querySelector(".panorama").addEventListener("click",()=>t.querySelector("details").open=!1),t.querySelector(".exitMap").onclick=()=>t.close(),t.querySelector(".oldRoutes")?.addEventListener("click",a),b(l),t.querySelector(".stageControls :is(a,button)")?.setAttribute("autofocus","")}function re(t,e,o=!0,a,i,n=!1,r=!a||!a.chapter||!!a.adventure,c){if(!r||!ft(e)){Wa(t,e,o,()=>re(t,e,o,a,i,n,!0),a,i);return}const s=(d,v)=>o?d:v,p=d=>s(d.title,d.name),u=pa[e.profession],h=e.guest==="bear"?s("巨熊","Great Bear"):e.guest==="paladin"?s("盾骑士","Shield Knight"):"",f=e.guest?s("生命不低于一半","stay at or above half HP"):s("未掉血","no HP lost"),g=new URLSearchParams(location.search),l=c??(a?a.adventure?a.chapter:"town":Me.find(d=>d===g.get("act")&&ne(e,d,1))??(e.practice?void 0:ba(e)?.chapter)),m=l==="town"?void 0:l,y=m?ya[m]:ja,b=d=>m?ne(e,m,d):wa(e,d),x=d=>m?e.depthBook[tt(m,d)]:e.best[d],$=d=>m?e.depthBook[tt(m,d)]?.grade:e.grades[d],S=m?et(m):1,k=d=>m?rt[m]:Ja(d),E=d=>d===1?s("引导关","Orientation"):s("全关","Full map"),G=a&&a.chapter===m&&!!a.adventure==!!m,X=e.practice?Ze:m?x(1)||x(2)?2:1:$a(e);let N=G&&(!e.practice||!c)?a.level:X;t.classList.add("journey"),t.setAttribute("aria-labelledby","stageName"),t.innerHTML=`
    <div class="panorama">
      <img class="horizon" alt="" data-land="${m??"town"}" src="${rt[m??"town"]}">
      <div class="chapterName"><i></i>${e.practice?s("自由练习","Practice"):`<select aria-label="${s("冒险章节","Adventure chapter")}">
          <option value="town">1 · ${s(Je.meadow,ae.meadow)}</option>
          ${Me.map(d=>`<option value="${d}" ${d===m?"selected":""} ${ne(e,d,1)?"":"disabled"}>${et(d)} · ${s(We[d],ae[d])}${ne(e,d,1)?"":s("（待解锁）"," (Locked)")}</option>`).join("")}
        </select>`}
        · ${h||s(u.name,u.en)} ${n&&!m?s("　首通试穿"," · Trial"):""}
      </div>
      <button class="exitMap" aria-label="${s(a?"返回":"返回大厅","Back")}">×</button>
      <div class="stageInfo" aria-live="polite"></div>
      <div class="stageControls"></div>
    </div>
    ${e.practice?`<div class="practiceMaps" role="group" aria-label="${s("全图练习","Practice maps")}">
      ${["town",...Me].map((d,v)=>{const j=d==="town"?s(Je.meadow,ae.meadow):s(We[d],ae[d]);return`<button data-map="${d}" aria-pressed="${d===(m??"town")}"><small>${v+1}</small>${j}</button>`}).join("")}
    </div>`:""}
    <div class="trail">${y.map(d=>{const v=d.level,j=!b(v),R=j?s("锁定","Locked"):x(v)?s("已通关","Cleared"):"";return`<button data-level="${v}" class="${j?"sealed":x(v)?"cleared":"open"}" aria-label="${S}–${v} ${E(v)} ${p(d)} ${R}" title="${p(d)} ${R}">
        <span><img alt="" src="${k(v)}">${j?M("lock"):x(v)?"<b>"+($(v)??"✓")+"</b>":""}</span>
        <strong>${v} · ${E(v)}<em>${p(d)}</em></strong></button>`}).join("")}</div>
    <div class="mapLinks">
      <button class="oldRoutes">${s("新手探索","Exploration")} ↗</button>
      ${pe(e)?`<a href="?trainer=1${e.practice?"&practice=1":""}${e.guest?"&tavern="+e.guest:""}">${M("book")}${s("天赋","Talents")}</a>`:""}
      <details><summary>${M("book")}${s("攻略","Guide")}</summary>
        <div><p></p><p>S　${s("一波通关，清空追兵后 3 秒内接怪","Clear in one pull. After the last pursuer falls, pull again within 3s.")}</p>
        <p>SSS　${s("一波 + ","One pull + ")}<span class="sssLimit"></span> + ${f}</p>
        <p class="kitLine"></p>
        </div>
      </details>
      ${e.practice&&!m&&!h?`<a class="trialKit">${n?s("自由练习","Practice"):s("试穿","Try gear")}</a>`:""}
      ${pe(e)?e.practice?`<a href="?door">${s("正式冒险","Adventure")} ↗</a>`:`<a href="${ht(e)}">${s("自由练习","Practice")} ↗</a>`:""}
    </div>`;const A=Array.from(t.querySelectorAll("[data-level]")),z=t.querySelector(".stageInfo"),T=t.querySelector(".stageControls"),me=t.querySelector(".horizon"),B=t.querySelector("details"),L=t.querySelector(".trialKit");function F(d){N=d;const v=y[d-1],j=b(d),R=x(d);A.forEach((C,J)=>C.setAttribute("aria-pressed",String(J===d-1))),matchMedia("(prefers-reduced-motion: reduce)").matches||(me.animate([{opacity:.5,transform:"scale(1.03)"},{opacity:1,transform:"scale(1)"}],{duration:150,easing:"ease-out"}),z.animate([{opacity:.1,transform:"translateX(-10px)"},{opacity:1,transform:"translateX(0)"}],{duration:120}));let ge=s(v.tip,v.hint);if(m==="sunstep"){const C=Ea[d-1].waves,J=Math.max(...v.spawns.map(W=>W.group))+1-C.reduce((W,jt)=>W+jt,0),ve=v.spawns.filter(W=>W.group<J).length,Be=v.spawns.length-ve;ge=s(`开场 ${ve} 只都参战后，四门就会出第一波援军。开场怪群血量剩 75%、50%、25% 时各来一波，共 ${Be} 只。`,`Once all ${ve} starting foes have joined, reinforcements rush through all four gates. More arrive at 75%, 50% and 25% of the starting pack’s health, ${Be} reinforcements in total.`),d===2&&(ge+=s("英雄模式全员同时在场。"," Heroic starts with all foes."))}B.querySelector(".sssLimit").textContent=v.fast+s(" 秒内"," s");const Ee=je(e.guest),Mt=Pe.featured[Ee][ka(v)].map(C=>Pe.name(Ee,C)).join("、");B.querySelector("p").textContent=d===1?Ta(v,o,e.guest).join(" "):ge+(o&&d===2?"　全关特色系列以普通级紫装为例，有"+Mt+"。":"");const Lt=n&&!m?ha(e.profession,d,e.training):e;B.querySelector(".kitLine").textContent=ma(Lt,o,`
`),L&&(L.href=Sa(e,d)+(n?"":"&build=first"),L.title=n?s("练习","Practice"):s("试穿","Try gear")),B.open=!1;const Ne=Ma(e,v),Tt=[Ne?"+"+Ne+s(" 天赋点"," talents"):"",e.practice?s("练习 · 无掉落","Practice · No drops"):d===Ze?s("必掉装备","Gear guaranteed"):s("无装备","No gear")].filter(Boolean).join(" · "),Re=e.heroicBest[Ia(v)];z.innerHTML=`<h2 id="stageName">${p(v)}</h2>
      <div class="targets">
        <span>${M("enemy")}${v.spawns.length} ${s("只怪","foes")}</span>
        <span>${M("clock")}${d===1?s("1 分钟内","Under 1 min"):s("2–4 分钟","2–4 min")}</span>
        <span>${Tt}${Re?s(" · 英雄 "," · Heroic ")+Re.toFixed(1)+"s":R?s(" · 最佳 "," · Best ")+R.seconds.toFixed(1)+"s":""}</span>
      </div>`;const qe=v===a?s("重跑","Retry"):n&&!m?s("试穿练习","Try gear"):e.practice?s("练习","Practice"):R?s("重跑","Replay"):s("出发","Play");if(j?i?(T.innerHTML=`<button>${qe} ${M("arrow")}</button>`,T.querySelector("button").onclick=()=>{t.close(),i(v)}):T.innerHTML=`<a class="route" href="${Se(v,e.practice,e.guest)}">${qe} ${M("arrow")}</a>`:T.innerHTML=`<span class="barred">${M("lock")}${s("先通关上一章","Clear previous chapter")}</span>`,j&&d===1&&!e.practice){const C=document.createElement("a");C.textContent=s("跳过引导","Skip intro"),C.className="skipOrientation",C.href=Se(y[1],e.practice,e.guest),i&&(C.onclick=J=>{J.preventDefault(),t.close(),i(y[1])}),T.append(C)}j&&mt(e,v)&&St(T,Se(v,e.practice,e.guest),o)}t.querySelector(".exitMap").onclick=()=>t.close(),t.querySelector(".oldRoutes").onclick=()=>re(t,e,o,a,i,n,!1);const Y=t.querySelector("select");Y&&(Y.onchange=()=>re(t,e,o,a,i,n,!0,Y.value));for(const d of t.querySelectorAll("[data-map]"))d.onclick=()=>{const v=d.dataset.map;re(t,e,o,a,i,n,!0,v),t.querySelector("[data-map][aria-pressed=true]")?.focus({preventScroll:!0})};return A.forEach((d,v)=>{d.onclick=()=>{N!==v+1&&F(v+1)},d.onkeydown=j=>{if(j.key!=="ArrowLeft"&&j.key!=="ArrowRight")return;j.preventDefault();const R=A[v+(j.key==="ArrowLeft"?-1:1)];R?.focus(),R?.click()}}),t.querySelector(".panorama").addEventListener("click",()=>B.open=!1),F(N),T.firstElementChild?.setAttribute("autofocus",""),{select:F,get level(){return N}}}export{To as A,ko as B,Ra as C,ot as D,$o as E,Bo as a,Eo as b,Do as c,Po as d,xo as e,Lo as f,Fa as g,qo as h,nt as i,ue as j,Oa as k,_o as l,wo as m,zo as n,Io as o,Ro as p,jo as q,No as r,re as s,Ao as t,Fo as u,Co as v,So as w,bo as x,Mo as y,yo as z};
