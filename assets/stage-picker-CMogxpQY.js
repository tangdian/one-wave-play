import{S as Mt,F as St}from"./three-renderer-DjCNnOUR.js";import{b as nt,a as Z,d as Lt,e as rt}from"./windmill-Dw8Kdzyz.js";import{db as Ct,a as V,cy as Le,cJ as st,b as de,n as Pt,H as Tt,U as Fe,m as At,g as H,ak as jt}from"./three-core-cwktTCUo.js";import{s as _t,l as T}from"./light-PrLqcpvD.js";import{z as U}from"./i18n-DinzuOwW.js";import{m as Bt}from"./town-paving-KyknJaiz.js";import{aC as Dt}from"./scene-yUiojIxf.js";import{p as Nt,b as zt,aA as Et,aB as qt,aC as Ft,aD as Rt,aE as Ht,aF as It,R as Ut,aw as Re,aa as He,au as Ie,aG as Ce,aH as Ot,j as me,a9 as he,aq as Vt,aI as Gt,ap as Xt,m as O,ab as ve,l as Ue,a8 as Oe,af as ee,ae as Ve,am as Jt,a6 as ge,al as Kt,a7 as xe,an as be,q as it,ad as Ge,ah as Yt,aj as Wt,ac as ye,ai as $e,ag as we,aJ as Qt,h as Zt,x as ea,ak as ta,aK as aa,ay as oa,aL as na,ar as te,aM as ra,z as sa,aN as Xe,c as Pe,r as ct,i as ia,S as Je}from"./enemies-DNbet1pE.js";import{b as ca,f as la,e as fa,k as ua}from"./training-panel-BZgwLAX1.js";import{a as re,e as pa,c as D,Q as ie,aD as lt,p as ft,i as da,j as ma,g as ae,w as ke,aE as Ke,ao as ut,m as oe,aF as ha,k as va,aG as ga,u as xa,aH as ba,aI as ya,aJ as $a,s as Me}from"./journey-Cnha1Jss.js";import{m as Te,s as wa,p as A}from"./shortcuts-jz-U-jXr.js";import{o as ka}from"./orientation-D2nY3i0n.js";import{m as ce}from"./heroic--WAKrixr.js";import{r as Ma,c as Ye}from"./expedition-DCJ_W4_l.js";import{m as M}from"./symbols-CKsFiwgJ.js";import{e as pt,f as dt,g as mt,h as ht,i as Sa,a as La,_ as Ca,b as Pa,c as Ta,d as Aa}from"./10-aurora-lake-CH8MnCjg.js";import{b as Se,d as We,e as Qe,c as Ze,h as ja}from"./stages-DGSEylBG.js";import{i as et}from"./types-DDVZjXde.js";import{a as _a}from"./encounter-Bn2QAfxk.js";function vo(e,t){const o=t<=540?151:196,a=e==="meadow";return{pitch:a?.166:e==="cinderwatch"?.233:.209,zoom:a?13.7:e==="rift"?15.1:16.2,offset:Math.min(a?.129:.158,Math.max(.03,(a?.392:.4)-o/t))}}const go={pitch:.35,zoom:22};function xo(e,t){let o=0;for(const s of e)s.active&&s.hp>0&&(s.x-t.x)**2+(s.z-t.z)**2<100&&o++;const a=Math.min(1,Math.max(0,(o-3)/9));return a*a*(3-2*a)}const bo=(e,t,o)=>({pitch:e+o*Math.min(.24,Math.max(0,.6-e)),zoom:t+o*Math.min(4.5,Math.max(0,28-t))}),E=[];function P(e,t,o,a,s,r){E.push(new st(new V(e-o/2,s,t-a/2),new V(e+o/2,r,t+a/2)))}const Ba={house:11.5,clock:27,wheel:11.6,mill:22,stall:4.2};for(const e of nt){const t=Z(e.x,e.z),o=Ba[e.kind]??e.h;P(e.x,e.z,e.w,e.d,t,t+o),e.kind==="tree"&&P(e.x,e.z,4,4,t+2.7,t+6)}P(-11,59,14.4,12.7,6.2,12.7);P(-11,54.7,12.7,1.26,3.08,6.25);const Ae=E.length;for(const e of Lt)P(e.x,e.z,e.w,e.d,e.base,e.top);const je=E.length;for(const e of nt){const t=Z(e.x,e.z);e.kind==="clock"&&P(e.x,e.z,10.28,10.28,t,t+18.3),e.kind==="house"&&P(e.x,e.z,e.w+1,e.d+1.4,t,t+12.3)}P(-11,60,12.76,10.7,2.88,7);P(0,-50,65.83,21.53,4,12.02);for(const e of[-1,1])P(58*e,-60,25.84,1.54,4,12.02);const _e=E.length;for(const e of[-1,1])P(e*7.8,93.5,5.3,5.5,0,14),P(e*15,92,9.5,1.5,0,2.7);P(0,93.5,11,4.6,5.6,11);function Da(e,t=.16,o){for(let a=0;a<_e;a++)if(!(o&&a===Ae&&rt(e,o))&&E[a].distanceToPoint(e)<t)return!1;return e.y>Z(e.x,e.z)+.22}const Q=new Ct,le=new V,tt=new st,fe=new V;function yo(e,t,o){Q.origin.copy(e);for(const a of[1.8,.9]){const s=Q.direction.set(t.x-e.x,t.y+a*(o?1.45:1)-e.y,t.z-e.z),r=s.length();s.normalize();let i=!1;for(let c=0;c<je;c++)if(!(c===Ae&&rt(e,t))&&Q.intersectBox(E[c],le)&&e.distanceToSquared(le)<r*r){i=!0;break}if(!i){for(let c=.5;c<r;c+=.5)if(Z(e.x+s.x*c,e.z+s.z*c)>e.y+s.y*c){i=!0;break}if(!i)return!0}}return!1}function at(e,t,o,a=!1){Q.set(e,t);let s=o;for(let r=0;r<_e;r++){const i=E[r],c=i.distanceToPoint(e);if(c>s+.16)continue;const n=Math.min(.16,c*.5);tt.copy(i).expandByScalar(n),Q.intersectBox(tt,le)&&(s=Math.min(s,e.distanceTo(le)));const u=a?.51:.26,p=r>=Ae&&r<je?3:1/0;for(let m=Math.max(.012,(c-n)/(1+u));m<s;m+=Math.min(.115,.006+m*.08)){fe.copy(e).addScaledVector(t,m);const d=i.distanceToPoint(fe)-n,v=Math.min(p,m*u);if(d>=v)continue;const l=Math.max(0,d)/v;s=Math.min(s,m+(o-m)*(a?l*l*(3-2*l):l))}}for(let r=.12;r<s;r+=.12)if(Z(e.x+t.x*r,e.z+t.z*r)>e.y+t.y*r-.22){s=r-.12;break}return Math.max(.035,s)}function Na(e){for(let t=je;t<_e;t++){const{min:o,max:a}=E[t];if(e.y<o.y||e.y>a.y)continue;const s=e.x-(o.x+a.x)*.5,r=e.z-(o.z+a.z)*.5,i=Math.abs(s)-(a.x-o.x)*.5,c=Math.abs(r)-(a.z-o.z)*.5;i>=.41||c>=.41||(i>c?e.x+=Math.sign(s)*(.41-i):e.z+=Math.sign(r)*(.41-c))}}const za=new V;function $o(e,t,o){Na(e);const a=at(e,t,o,!0);if(a>=6.7||o<=3.5)return a;const s=1-Le.smoothstep(a,.24,6.7),r=Math.hypot(t.x,t.z);if(r<.01)return a;const i=t.x/r,c=t.z/r,n=Math.min(s*.41,Math.max(0,at(e,za.set(-i,0,-c),.5)-.035)),u=r*a+n*.34,p=Le.lerp(t.y*a,Math.min(o,6.83),s),m=Math.hypot(u,p);e.x-=n*i,e.z-=n*c,t.set(i*u,p,c*u).normalize();for(let d=.15;d<=m+.15;d+=.15)if(fe.copy(e).addScaledVector(t,Math.min(d,m)),!Da(fe,.125))return Math.max(.035,d-.15);return m}function wo(e,t){const{origin:o,direction:a}=e,s=.065,r=.1;for(let i=r;i<82;i+=s){const c=o.y+a.y*i;if(c<-.1)return;const n=t(o.x+a.x*i,o.z+a.z*i);if(!(n>=0&&c<=n))continue;let u=Math.max(r,i-s),p=i,m=n;for(let d=0;d<9;d++){const v=(u+p)*.5,l=t(o.x+a.x*v,o.z+a.z*v);l>=0&&o.y+a.y*v<=l?(p=v,m=l):u=v}return{x:o.x+a.x*p,y:m,z:o.z+a.z*p}}}function ko(){let e=NaN,t=NaN,o=NaN,a=NaN,s=NaN,r=NaN,i=NaN,c=!1;return(n,u,p,m,d,v,l)=>{const h=n>=1,x=p.x===e&&p.y===t&&p.z===o&&m===a&&d===s&&v===r;return c=!h&&u&&(v>r||c&&v===r&&l>i),e=p.x,t=p.y,o=p.z,a=m,s=d,r=v,i=l,!h&&u&&x&&!c}}function Mo(e,t,o){return e>=t||o>=1?t:t-e<.025?e:e+(t-e)*(1-Math.exp(-o*5.6))}function So(e,t){const o=Math.cos(t),a=Math.sin(t);let s=0;for(const r of E){if(e.y<r.min.y||e.y>r.max.y)continue;const i=e.x-Math.max(r.min.x,Math.min(r.max.x,e.x)),c=e.z-Math.max(r.min.z,Math.min(r.max.z,e.z)),n=Math.hypot(i,c);if(!n||n>=1.45)continue;const u=(i*o+c*a)/n,p=u*Math.abs(u)*(1.45-n);Math.abs(p)>Math.abs(s)&&(s=p)}return s}function Ea(){let e=1,t=0,o=0,a=0,s=0,r=2;function i(){e=1,t=o=s=a=0,r=2}return{reset:i,get scale(){return e},frame(c,n){if(c<=0||c>=.15||(t+=c,o++,t<1))return 0;const u=Math.round(o/t);return t=o=0,n&&r<=0?(a=u<54?a+1:0,s=u>=58?s+1:0,(a>=2&&e>.75||s>=5&&e<1)&&(e+=a>=2?-.125:.125,r=3,a=s=0)):r>0&&r--,u}}}const qa=!0;function Lo(){const e=document.createElement("button");e.id="quality",e.className="glass",e.style.cssText="font-variant-numeric:tabular-nums;min-width:125px;justify-content:center;color:#ffe1a5",document.querySelector("nav").prepend(e);const t=document.createElement("button");t.id="lightMode",t.className="glass",t.onclick=_t,e.after(t);const o=["auto","native","fine","speed"],a=new URLSearchParams(location.search);let s=Math.max(0,o.indexOf(a.get("quality")??"auto"));const r=Ea();window.addEventListener("resize",r.reset);let i=0;function c(){return s===1?1:s===2?1.25:s===3?.72:r.scale}function n(){const u=(U?["自动","原生","高清","流畅"]:["Auto","Native","Fine","Speed"])[s],p=Math.round(c()*100)+"%";e.innerHTML=(U?"画质":"Graphics")+"<span>"+u+(s===0&&c()<1?" "+p:"")+(i?" · "+i+" FPS":"")+" ⇄</span>",e.title=p,t.innerHTML=(U?"轻量画质":"Light scenery")+"<span>"+(T?U?"开":"On":U?"关":"Off")+" ⇄</span>",t.title=U?"减少模型细节，手机更流畅。切换后重开本关":"Simpler models for phones. Restarts the stage"}return e.onclick=()=>{s=(s+1)%o.length,r.reset();const u=new URL(location.href);u.searchParams.set("quality",o[s]),history.replaceState(null,"",u),e.blur(),n()},n(),{scale:c,label:n,tick(u){const p=r.frame(u,s===0);p&&(i=p,n())}}}function Co(e,t){const o=e.extensions.has("EXT_color_buffer_float"),a=new de(1,1,{type:o?Tt:Fe,samples:0,depthTexture:new Pt(1,1,At)}),s=new de(1,1,{depthBuffer:!1,type:T?Fe:a.texture.type}),r=Dt(e,t,a,T),i=()=>new de(1,1,{type:a.texture.type,depthBuffer:!1}),c=o?new Mt:null,n=c?i():null,u=i(),p=i(),m=i(),d=i(),v=i(),l=new V,h=new H,x=new H,w=new H(1,1),g={sun:{value:l},emitter:{value:u.texture},horizontal:{value:p.texture},atmosphere:{value:m.texture},veil:{value:d.texture},aura:{value:v.texture},beauty:{value:a.texture},depths:{value:a.depthTexture},bounce:{value:s.texture},clip:{value:new H(t.near,t.far)},pixel:{value:h},combat:{value:new H},shift:{value:new H},clarity:{value:0},proj:{value:new H}},y=`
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
  `;function $(k){return new St(new jt({vertexShader:"varying vec2 v; void main(){ v=uv;gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:y+k,uniforms:g,depthTest:!1,depthWrite:!1}))}const S=$(`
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
      for(int i=0;i<${T?4:12};i++){
        float f=(float(i)+.5)/${T?4:12}.;
        d=mat2(-.7374,.6755,-.6755,-.7374)*d;
        vec3 delta=point(base+d*vec2(pixel.x/pixel.y,1.)*(f*broad))-p;
        float dist=length(delta);
        open+=max(0.,dot(delta,normal)-.05-.13*dist)/(dist+.02)*(1.-smoothstep(1.1,4.4,dist));
      }
      for(int i=0;i<${T?5:14};i++){
        float f=(float(i)+.6)/${T?5:14}.;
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
      gl_FragColor=vec4(glow/w*vec3(.226,.194,.133),clamp(ao*${T?.6:.215}+open*${T?.315:.105},0.,.7));
    }
  `),N=$(`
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
  `),I=$(`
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
  `),G=$(`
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
        for(int j=0;j<${T?12:36};j++){
          float f=(float(j)+.5)/${T?12:36}.;
          vec2 tap=sun.xy-delta*f*f;
          shaft+=texture2D(emitter,tap).a*(1.-.72*f);
        }
        shaft*=sun.z*(1.-smoothstep(.0,.76,dist))/${T?7.68:23.04};
      }
      gl_FragColor=vec4(light,shaft);
    }
  `),B=(k,q)=>$(`
    uniform sampler2D ${k};
    void main(){
      vec3 light=texture2D(${k},v).rgb*.2;
      for(int j=1;j<5;j++){
        vec2 offset=vec2(${q})*pixel*16.*(float(j)*1.45-.4);
        float w=j==1?.19:j==2?.12:j==3?.062:.028;
        light+=(texture2D(${k},v+offset).rgb+texture2D(${k},v-offset).rgb)*w;
      }
      gl_FragColor=vec4(light,1.);
    }
  `),j=B("atmosphere","1.,0."),R=B("veil","0.,1."),L=$(`
    uniform sampler2D bounce,atmosphere,aura;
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
      float airDepth=smoothstep(18.,118.,depth)*(1.-visible);
      c+=vec3(.059,.127,.189)*airDepth*.25;
      c+=vec3(1.,.639,.199)*(rays+halo);
      c+=vec3(1.,.655,.292)*highlight(depth);
      c+=light.rgb+mist.rgb*vec3(.115,.103,.078)+texture2D(aura,v).rgb*vec3(.075,.071,.066);
      float luma=dot(c,vec3(.2126,.7152,.0722));
      float shade=1.-smoothstep(.012,.29,luma);
      c=c*mix(vec3(1.043,1.024,1.012),vec3(.96,1.,1.095),shade);
      c+=vec3(.0018,.0024,.0051)*shade;
      c=pow(max(vec3(0.),c),vec3(1.109,1.091,1.075));
      // A smooth highlight shoulder preserves the glaze and warm glass colours.
      c=mix(c,1.-.43*exp(-(c-.57)/.43),step(vec3(.57),c));
      float distant=combat.x*smoothstep(combat.y+7.,combat.y+38.,depth);
      c=mix(c,vec3(dot(c,vec3(.213,.715,.072)))*.85,.26*distant);
      vec2 corner=(v-.5)*1.39;
      c*=1.-.128*pow(dot(corner,corner),1.64);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }
  `);let X=qa;return(k,q=1,J=0,K=0)=>{if(g.combat.value.set(J,K),e.getDrawingBufferSize(x).multiplyScalar(q).round().max(w),a.width!==x.x||a.height!==x.y){a.setSize(x.x,x.y),c?.setSize(x.x,x.y),n?.setSize(x.x,x.y),s.setSize(Math.ceil(x.x/2),Math.ceil(x.y/2));for(const f of[u,p,m])f.setSize(Math.ceil(x.x/4),Math.ceil(x.y/4));for(const f of[d,v])f.setSize(Math.ceil(x.x/16),Math.ceil(x.y/16));h.set(1/x.x,1/x.y)}if(g.clarity.value=.56+Math.max(0,1-q)*1.8,g.shift.value.set(t.projectionMatrix.elements[8],t.projectionMatrix.elements[9]),g.proj.value.set(t.projectionMatrix.elements[0],t.projectionMatrix.elements[5]),l.copy(Bt).transformDirection(t.matrixWorldInverse),l.z<-.1&&!k.userData.noSun){l.applyMatrix4(t.projectionMatrix);const f=Math.max(Math.abs(l.x),Math.abs(l.y));l.set(.5*l.x+.5,.5*l.y+.5,1-Le.smoothstep(f,1,1.26))}else l.set(0,0,0);e.setRenderTarget(a),X&&(X=!1,e.compileAsync(k,t)),e.render(k,t),c&&n&&(c.render(e,n,a,0,!1),g.beauty.value=n.texture),e.setRenderTarget(s),S.render(e),r.render(k),e.setRenderTarget(u),N.render(e),e.setRenderTarget(p),I.render(e),e.setRenderTarget(m),G.render(e),e.setRenderTarget(d),j.render(e),e.setRenderTarget(v),R.render(e),e.setRenderTarget(null),L.render(e)}}function Fa(e,t,o){const a=Math.hypot(e,t),s=Math.min(a/o,1),r=Math.max(0,(s-.12)/.88),i=e/(a||1),c=t/(a||1);return{side:i*r,forward:-c*r,x:i*s*o,y:c*s*o}}function Po(){return navigator.maxTouchPoints>0||matchMedia("(pointer: coarse)").matches}function vt(e,t,o,a){let s=-1/0;e.addEventListener("pointerdown",r=>{if(r.button!==0||a&&r.pointerType!=="touch"||(r.preventDefault(),t.has(e)))return;const i=o(r);if(!i)return;e.setPointerCapture(r.pointerId),e.classList.add("pressed");let c=r.clientX,n=r.clientY;function u(m){m.pointerId===r.pointerId&&(i?.move?.(m,m.clientX-c,m.clientY-n),c=m.clientX,n=m.clientY)}function p(m){m&&m.pointerId!==r.pointerId||(s=performance.now(),t.delete(e),e.classList.remove("pressed"),e.removeEventListener("pointermove",u),e.removeEventListener("pointerup",p),e.removeEventListener("pointercancel",p),e.removeEventListener("lostpointercapture",p),e.hasPointerCapture(r.pointerId)&&e.releasePointerCapture(r.pointerId),m?.type==="pointerup"?i?.end?.(m):i?.cancel?.())}t.set(e,p),e.addEventListener("pointermove",u),e.addEventListener("pointerup",p),e.addEventListener("pointercancel",p),e.addEventListener("lostpointercapture",p)}),e.addEventListener("click",r=>{(r.pointerType==="touch"||r.detail&&(!a||performance.now()-s<500))&&(r.stopImmediatePropagation(),r.preventDefault())},!0),e.addEventListener("contextmenu",r=>{(t.has(e)||r.pointerType==="touch")&&(r.preventDefault(),r.stopImmediatePropagation())},!0)}function To(e,t,o){vt(e,t,a=>o(a.pointerType),!1),e.addEventListener("keydown",a=>{if(a.code!=="Space"&&a.code!=="Enter"&&a.code!=="NumpadEnter"||(a.preventDefault(),a.stopPropagation(),a.repeat||t.has(e)))return;const s=o("keyboard");if(!s)return;e.classList.add("pressed");function r(c){c&&c.code!==a.code||(e.removeEventListener("keyup",r),e.removeEventListener("blur",i),e.classList.remove("pressed"),t.delete(e),c?s?.end?.():s?.cancel?.())}const i=()=>r();t.set(e,i),e.addEventListener("blur",i),e.addEventListener("keyup",r)}),e.onclick=()=>{t.has(e)||o("activation")?.end?.()}}function Ao(e,t){document.body.classList.add("touch");const o=document.createElement("div");o.id="touchControls",o.innerHTML=`
    <div id="stick" role="group" aria-label="移动摇杆"><i></i></div>
    <div id="touchActions">
      <button id="touchTarget"></button>
      <button id="touchJump"></button>
    </div>`,document.querySelector("footer").append(o);const a=o.querySelector("#stick"),s=a.querySelector("i"),r=o.querySelector("#touchJump"),i=o.querySelector("#touchTarget");document.getElementById("skills").before(o.querySelector("#touchActions"));const c={side:0,forward:0},n=new Map;let u=null;function p(){for(const d of n.values())d()}function m(d,v){vt(d,n,l=>{if(!(u&&d!==e&&d!==a||t.blocked()))return t.wake(),v(l)},!0)}m(a,d=>{const v=a.getBoundingClientRect();function l(x){const w=Fa(x.clientX-v.left-v.width/2,x.clientY-v.top-v.height/2,v.width*.34);c.side=w.side,c.forward=w.forward,s.style.transform="translate("+w.x+"px,"+w.y+"px)"}function h(){c.side=c.forward=0,s.style.transform=""}return l(d),{move:l,end:h,cancel:h}}),m(e,d=>{let v=!1;return{move(l,h,x){Math.hypot(l.clientX-d.clientX,l.clientY-d.clientY)>7&&(v=!0),v&&t.turn(h,x)},end(l){v||t.blocked()||Math.hypot(l.clientX-d.clientX,l.clientY-d.clientY)>7||(u?u(l):t.tap(l))}}});for(const[d,v]of[[r,t.jump],[i,t.target]])m(d,()=>(v(),{})),d.addEventListener("click",()=>{!u&&!t.blocked()&&v()});return{axes:c,reset:p,explore(d){!!d!=!!u&&(p(),document.body.classList.toggle("exploring",!!d)),u=d},update(d,v){u&&n.size&&t.blocked()&&p();const l=v?d?"取消":"Cancel":d?"切换":"Target";i.dataset.label!==l&&(i.dataset.label=l,i.textContent=l,i.setAttribute("aria-label",v?l:d?"切换目标":"Switch target"),i.classList.toggle("cancel",v),r.textContent=d?"跳跃":"Jump",r.setAttribute("aria-label",d?"跳跃":"Jump"))}}}function jo(e,{changed:t,restart:o,fighting:a},s=!1,r,i){const c=()=>re(r??pa(s),e),n=()=>e==="paladin"?Nt(c(),s):zt(c(),s),u=d=>e==="paladin"?Et(d,s):qt(d,s);let p=i??n();const m=document.createElement("dialog");return document.body.append(m),{dialog:m,get plan(){return p},taken(){},open(d){const v=c(),l=a();i||(p=n()),ca(m,{role:e,initial:p,max:v,heading:d,restart:l,commit(h){return!i&&!u(h)?!1:(p=h,!0)},onSaved(){t(),l&&o()}})}}}const Ra={mage:[["冰枪术","Ice Lance"],["暴风雪","Blizzard"],["冰霜新星","Frost Nova"],["闪现术","Blink"],["寒冰护体","Ice Barrier"],["寒冰屏障","Ice Block"],["冰锥术","Cone of Cold"],["急速冷却","Cold Snap"]]};let F;function _o(e=oa,t=[]){F=xt(e,t)}function Bo(e){const t=Ht(a=>e.includes(a)),o=xt(t,e);return{hp:t.hp,spells:It.map(a=>{const{name:s,detail:r,text:i,art:c}=o[a];return{id:a,name:s,detail:r,description:i,icon:Te(c)}})}}function Be(e,t){const o=ea[e][t];return" "+o.name+" · "+o.description}function Do(e=na,t=[],o=!1,a=0){F=gt(e,t,o,a)}function No(e){const t=Ft(a=>e.includes(a)),o=gt(t,e);return{hp:t.hp,spells:Rt.map(a=>{const{name:s,detail:r,text:i,art:c}=o[a];return{id:a,name:s,detail:r,description:i,icon:Te(c)}})}}function gt(e,t,o=!1,a=0){const s=u=>Math.round(u*100)+"%",r=e.judgment,i={[be]:{name:"正义之锤",detail:"开局自动攻击 · 按键开关",text:"前方 180°（含正左、正右）有已参战的敌人进入攻击范围时，每 0.5 秒自动挥锤，横扫周围已参战的敌人。"+(o?"敌人越少，挥锤和神圣风暴对生命不超过 30% 的敌人伤害越高，最多翻倍。":"普通整图和英雄副本中，命中 3、2、1 个目标时，挥锤基础伤害分别提高 15%、30%、45%。")+"每 3 次命中触发一次重击，获得 1 颗圣能。可以边走边施放其他技能。"+(e.ride.mountedCombat?"骑马时也能自动攻击。":"骑马时暂停，下马后继续。"),art:["#ffd36b","#6e4210",A.swing]},[xe]:{name:"神圣风暴",detail:`2 颗圣能 · ${e.storm.cd} 秒冷却`,text:`横扫周围 ${e.storm.radius} 码${e.ride.mountedCombat?"（骑马时 "+Math.min(12,e.storm.radius*1.5)+" 码）":""}，每命中 1 个敌人回血 1%，最多 ${s(e.storm.maxHeal)}。每击杀 5 个敌人返还 1 颗圣能，最多 2 颗。`,art:["#fff2a8","#b06a12",A.immune]},[Kt]:{name:"荣耀圣令",detail:"1 颗圣能 · 1 秒冷却",text:`立即恢复 ${s(e.mercy.heal)} 最大生命。`+(a?`过量治疗转成 6 秒护盾，最多 ${a} 点。满血也可施放。`:"满血时不消耗圣能。"),art:["#c8ffd4","#1f7a4a",A.mercy]},[ge]:{name:"奉献",detail:"2 颗圣能 · 8 秒冷却",text:`脚下 ${e.hallow.radius} 码内灼烧敌人 ${e.hallow.time} 秒。站在圣地内，每次重击额外获得 1 颗圣能。`,art:["#ffe08a","#8a5a10",A.hallow]},[Ve]:{name:"复仇之怒",detail:`${e.wings.cost} 颗圣能 · ${e.wings.cd} 秒冷却`,text:`展开双翼 ${e.wings.time} 秒，下一锤重击。普攻范围扩大，普攻和风暴增伤 30%。重击多得 1 颗圣能，风暴只花 1 颗。开翼后每消耗 1 颗圣能，巨锤强化 1 层，最多 ${r.max} 层。再按一次免费施放天国审判，结束双翼并砸向脚下。到期自动落锤。对周围 ${r.radius} 码内已参战的敌人造成 ${r.damage} 点基础伤害。每层伤害 +${r.perLevel}、半径 +1 码，满层 ${Jt(r)} 点、${r.radius+r.max} 码。`,art:["#fff0b8","#a86a12",A.judgment]},[ee]:{name:"神圣战马",detail:`${e.ride.charges} 次充能 · 每 ${e.ride.cd} 秒恢复 1 次`,text:`骑马 ${e.ride.time} 秒，移速翻倍，撞倒沿途敌人。仍会受伤。再按一次提前下马。`,art:["#ffcf73","#8a3d10",A.steed]},[Oe]:{name:"复仇者之盾",detail:`${e.toss.cd} 秒冷却`,text:`向 28 码内的敌人投掷飞盾，最多弹射 ${e.toss.targets} 个目标，沉默法师 ${e.toss.silence} 秒。命中至少 3 个目标获得 1 颗圣能。`,art:["#8fd0ff","#1f3f8f",A.toss]}},c=(u,p,m)=>{t.includes(p)&&(i[u].text+=" "+m)};e.storm.wingHeal>e.storm.maxHeal&&(i[xe].text+=" 复仇之怒期间，单次回血上限提高到 "+s(e.storm.wingHeal)+"。"),o&&(i[Oe].text+=" 拉齐后，未选目标时优先沉默最远的施法者，让它靠近。遇到破阵重击则优先打断。打断或在重击落下时站在圈外，都会反击红圈内的敌人，基础伤害等于满层巨锤。"),c(ee,"fire","沿路留下 4 秒圣火，拉齐或首杀后灼烧追兵。"),c(ee,"stampede","下马时，骑兵把前方两侧的普通敌人推向中间。"),c(ge,"shelter","最大生命提高 20%，站在奉献内减伤 12%。"),c(ge,"fortress","主动施放时，圣盾打击周围 10 码内已参战的敌人，并沉默施法者。"),c(be,"verdict","重击伤害提高 50%，挥锤范围扩大 1 码。"),c(be,"wave","重击向前打出一道 11 码的圣光，贯穿沿途敌人。"),c(Ve,"angel","天国审判额外向范围外最多两群敌人各落一把小锤。");const n=it(t,"paladin");return n!==void 0&&(i[n===2?xe:ee].text+=Be("paladin",n)),i}function xt(e,t){const o={[we]:{name:"抡人",detail:`按住抡 · 松手扔 · ${e.grab.cd} 秒冷却`,text:`抓起身边的敌人旋转，扫中敌人可获得怒气，期间仍会受伤。松手将目标扔出，最远 ${e.grab.range} 码，沿途的敌人也会被卷过去。`,art:["#e7b27a","#5a2f16",A.grab]},[$e]:{name:"硬扛",detail:`持续 ${e.brace.time} 秒 · ${e.brace.cd} 秒冷却`,text:"受到的伤害降低 70%，仍能积攒怒气。适合在敌群中蓄力飞扑。",art:["#c9d0d6","#3f4a55",A.brace]},[ta]:{name:"挥爪",detail:"开局自动攻击 · 按键开关",text:"前方 180°（含正左、正右）有已参战的敌人进入攻击范围时，自动挥爪横扫周围。每命中一个敌人积攒怒气并恢复 0.3% 最大生命，最多计 6 个。普通整图和英雄副本中，剩下的敌人越少，挥爪越重，每次命中获得的怒气也越多。",art:["#f3dfb8","#5b4028",A.claw]},[ye]:{name:"飞扑",detail:"按住蓄力 · 松手起跳",text:`按住飞扑，怒气不足时仍可移动和挥爪。攒够 ${se(e.rage.least*100)} 点怒气自动蓄力。冲锋或腾空时，可提前按住，落地再蓄力。蓄力越久，跳得越远，伤害和范围越大。蓄力时会挨打，腾空后可躲避攻击。落点中心伤害最高，砸中越多，回血越多。`,art:["#ffc24d","#7a3a10",A.leap]},[Wt]:{name:"咆哮",detail:`${e.roar.cd} 秒冷却`,text:`引来周围 ${e.roar.range} 码内能听到咆哮的敌人，迫使远处的法师停止施法并靠近。每引来一队获得 13 点怒气。移动中可用。`,art:["#ff9a4d","#6b2412",A.roar]},[Yt]:{name:"野性冲锋",detail:`${e.dash.cd} 秒冷却`,text:`向前冲锋最多 ${e.dash.range} 码，选中前方射程内可见的敌人时冲向目标。目标迎面靠近时收步接敌，遇墙或密集敌群时提前停下。对落点周围的敌人造成 ${e.dash.damage} 点基础伤害，击倒普通敌人 0.8 秒，获得 10 点怒气。`,art:["#ffad5c","#7a3310","move"]},[Ge]:{name:"狂暴回复",detail:`${e.regen.cost*100} 怒气 · ${e.regen.cd} 秒冷却`,text:`在 ${e.regen.time} 秒内持续恢复 ${Math.round(e.regen.heal*100)}% 最大生命。移动与施法中均可用，与飞扑共享怒气。`,art:["#94f59f","#1e6637","health"]}};for(const[s,r]of Qt.bear.entries())for(const[i,,,c]of r.nodes){if(!t.includes(i))continue;const n=i==="pain"?Ge:[ye,$e,we][s];o[n].text+=" "+c}const a=it(t,"bear");return a!==void 0&&(o[a===0?$e:a===1?ye:we].text+=Be("bear",a)),o}function ot(e,t,o=!0){return F?.[t]?F[t].name:t===Zt?o?"迅捷药剂":"Swiftness Potion":Ra[e][Ce.indexOf(t)][o?0:1]}const se=e=>+e.toFixed(2);function zo(e,t,o=!0){if(F){const n=F;return Ce.filter(u=>n[u]).map(u=>({id:u,name:ot(e,u,o),detail:n[u].detail,description:n[u].text}))}const{mage:a}=Ut,s=se(t.radius),r=se(t.range),i=t.extra("Permafrost")?1:0,c=[o?`面朝目标发射冰枪，射程 ${a.range} 码。命中造成 ${t.primary} 点伤害。冻结时造成三倍伤害并破冰。普通整图和英雄副本中，对生命不超过 40% 的敌人额外造成两倍基础伤害。可边跑边打，按住连发。`:`Face a target within ${a.range} yd. Fire on the move for ${t.primary}. Triple damage against frozen targets breaks the freeze. In full normal and heroic maps, Ice Lance adds twice its base damage at or below 40% enemy health. Hold to repeat.`,o?`按键瞄准，左键或再按一次落雪。半径 ${s} 码，站定引导 ${a.time} 秒，每秒造成 ${t.area} 伤害并减速 ${t.slow}%（精英 ${t.eliteSlow}%），持续 ${t.chill} 秒。引导中可预瞄。移动取消，直接受伤扣 2 秒引导。`:`Aim, then click or press again. Deal ${t.area} every ${a.tick}s within ${s} yd and slow by ${t.slow}% (${t.eliteSlow}% on elites) for ${t.chill}s per tick. Channel for ${a.time}s. Aim the next storm while channeling. Movement cancels. Direct damage cuts 2s.`,o?`对周围 ${r} 码内的敌人造成 ${t.nova} 点伤害，定身 ${a.freeze} 秒（精英 ${Ie(!0)} 秒）。敌人仍能近身攻击和施法，趁机跑开。`:`Deal ${t.nova} and root enemies within ${r} yd for ${a.freeze}s (${Ie(!0)}s for elites). They can still swing and cast. Move away.`,o?`沿角色朝向闪现 ${a.blink} 码，解除减速和眩晕，遇墙停下。前方不足 1 码时不消耗。寒冰屏障结束前 ${Re} 秒内可预按闪现术，屏障解除时尝试闪现。`:`Blink up to ${a.blink} yd forward, clearing slows and daze. Stops at walls. No cost or cooldown if blocked within 1 yd. Press within ${Re}s before Ice Block ends to attempt Blink on exit without cancelling the block.`,o?`吸收 ${t.shield} 点伤害，最多持续 ${a.barrier} 秒。护盾存在时免疫眩晕和减速。`:`Absorb ${t.shield} damage for up to ${a.barrier}s and ignore slows and daze.`,o?`原地免疫伤害 ${a.block} 秒，保留仇恨。术士仍会施法，命中时才判定免疫。再按一次提前解除。`:`Keep aggro and become immune for ${a.block}s. Casters keep casting. Immunity is checked on impact. Press again to exit early.`,o?`瞬发，向面前 ${a.coneAngle}°、${He} 码内的敌人吹风，造成 ${t.cone} 点伤害，减速 ${t.coneSlow}%，持续 ${t.cold} 秒。移动和跳跃中可用。新手探索中可打断读条，封锁同系法术 10 秒。`:`Instant. Deal ${t.cone} in a ${a.coneAngle}° cone up to ${He} yd ahead and slow by ${t.coneSlow}% for ${t.cold}s. Usable while moving. In chapters, interrupt casts and lock that school for 10s.`,o?"重置冰霜新星、冰锥术、寒冰护体和寒冰屏障的冷却。寒冰屏障或暴风雪引导期间也能使用。闪现术不受影响。全部就绪时不消耗。":"Reset Nova, Cone, Barrier and Block, even during Ice Block or Blizzard. Excludes Blink. Only spent if a spell is cooling down."];return Ce.map((n,u)=>{const p=se(t.cd[n]),m=p?p>=60&&p%60===0?p/60+(o?" 分钟冷却":" min cooldown"):p+(o?" 秒冷却":"s cooldown"):o?"无冷却":"No cooldown",d=(Ot[n]?.mana??0)+(o?" 法力":" mana")+" · "+m,v=ot(e,n,o);let l=c[u];if(n===me&&t.fingers&&(l+=o?` 消耗 1 层寒冰指改发冰霜射线，长 ${te.length} 码、宽 ${te.width} 码。对沿途所有可见敌人造成三倍碎冰伤害，不递减，不破冰。`:` Spend one stack of Fingers of Frost to fire a ${te.length}-yd Frost Ray, ${te.width} yd wide. It hits every foe in line of sight along its path for triple shatter damage without falloff or breaking freeze.`),n===he&&t.frozenOrb&&(l+=o?" 同时向前推出持续 6 秒的寒冰宝珠，遇怪减速停留，持续造成范围减速伤害并积攒寒冰指。":" Also launches a 6s Frozen Orb that slows on contact, pulses AoE damage and grants Fingers of Frost."),n===Vt){const{attackDelay:x,duration:w}=Gt;t.barrierNova&&(l+=o?" 破盾冰环会在护盾被击破时自动释放一次免费冰环，不影响手动冷却。":" A broken Barrier releases a free Nova without affecting its cooldown."),t.armorSlow&&(l+=o?` 冰甲术会使近战命中你的敌人移速降低 ${t.armorSlow}%，攻击间隔延长 ${x*100}%，持续 ${w} 秒。有无护盾均可触发。`:` Passive Ice Armor chills melee attackers for ${w}s, slowing movement by ${t.armorSlow}% and extending attack intervals by ${x*100}%, with or without Barrier.`),t.extra("Glacial Stride")&&(l+=o?"护盾存在时移速提高 20%。":" Move 20% faster while protected.")}if(n===Xt&&t.barrierNova&&(l+=o?" 若近战围攻足以击破冰盾，屏障解除时先在原地触发冰霜新星，再执行预按的闪现。":" If melee pressure breaks Barrier, Nova fires before a buffered Blink."),!t.learned(n)){const x=aa(ra[n]);l=(o?"通关新手探索第 "+x+" 关后学会。":"Clear Exploration stage "+x+" to learn. ")+l}n===O&&t.crystal&&(l+=o?" 命中敌群时可凝结最多 2 枚霜晶，引导期间按冰枪引爆，不会打断暴风雪。":" Spawns Frost Crystals you can shatter with Ice Lance without breaking the channel."),n===O&&t.permafrost&&(l+=o?" 第 4 跳将外围普通敌人拉近 2 码。":" Tick 4 pulls outer non-elites 2 yd inward."),n===O&&i&&(l+=o?"永冻使减速延长 1 秒。":" Slow lasts 1s longer."),n===O&&t.glacier&&(l+=o?" 完整引导后砸下冰陨石并引爆霜晶。满 3 跳后提前收招也会触发，陨石伤害减半。":" Finish to drop a meteor and shatter crystals. Cancel after 3 ticks for a half-strength meteor."),n===O&&t.permafrost&&(l+=o?" 完整引导留下 4 秒冻土。":" Finish to leave ice for 4s."),n===ve&&t.blinkCharges>1&&(l+=o?` 拥有 ${t.blinkCharges} 次充能。`:` Holds ${t.blinkCharges} charges.`),n===ve&&t.mirrorImages&&(l+=o?" 起点留下 6 秒镜像分身（最多 2 个），接管暴风雪并复制一次冰枪或冰锥。":" Leaves a 6s mirror image (max 2) that finishes Blizzard and echoes Lance or Cone once."),n===Ue&&t.mirrorNova&&(l+=o?" 闪现后 3 秒内施放，起点也会释放一次冰环。":" Cast within 3s of Blink to mirror Nova at the starting point."),n===Ue&&t.chain&&(l+=o?" 冻结的敌人死亡时爆裂，冻结周围敌人。":" Frozen kills explode and freeze nearby enemies."),t.link!==void 0&&n===[he,ve,me][t.link]&&(o?l+=Be("mage",t.link):l+=" "+["While Blizzard is falling, hit an enemy in the storm with Cone of Cold to trigger an avalanche.","Blink while channeling Blizzard to summon a second storm at your destination for 3s.","After Blink, your next Ice Lance fires a Frost Ray from both positions without spending Fingers of Frost."][t.link]);const h=n===O||n===he;return(h||n===me)&&t.shatter&&(l+=o?" 对冻结与寒冰指目标伤害提高 "+t.shatter+"%。":" +"+t.shatter+"% shatter damage."),h&&t.extra("Mana Siphon")&&(l+=o?"单次命中至少 5 人，寒冰护体冷却缩短 0.25 秒。":" Hit 5+ to recover 0.25s of guard cooldown."),h&&t.extra("Blink Reset")&&(l+=o?"单次命中至少 20 人，重置闪现，每 12 秒一次。":" Hit 20+ to reset movement, once every 12s."),{id:n,name:v,detail:d,description:l}})}function Ha(e,t){return F?.[t]?F[t].art:wa(t)}function Eo(e,t){return Te(Ha(e,t))}function bt(e,t,o){new URLSearchParams(location.search).get("heroic")==="1"&&(e.innerHTML='<a class="route" href="'+t+'">'+(o?"普通模式":"Normal")+"</a>");const a=document.createElement("a");a.className="heroicChoice",a.href=t+"&heroic=1",a.title=o?"随机词缀":"Modifiers",a.textContent=o?"英雄模式":"Heroic",e.append(a)}function qo(e,t,o){const a=e.affixes.map(s=>ce[s][t?0:1]+" · "+ce[s][t?2:3]);return e.onslaught&&a.unshift(t?"猛攻 · 敌人伤害翻倍，进攻间隔缩短 20%。橙色菱标刺客会加速截路，冲锋、死亡之握和毒雾会预判走位。看见落点再变向。":"Onslaught · Double damage, 20% shorter attack gaps. Flankers marked with orange diamonds sprint ahead. Change direction after the rush, grip or plague marker appears."),a.push(t?"蓝盾掩护身后同伴。优先击杀戴冠指挥官和绿十字治疗者。":"Blue shields cover allies. Focus crowned captains and green-cross medics."),a.push(t?"引怪达到 11 / 21 / 31 / 51 只会依次触发包抄、协同、狂暴和精英连招。":"Pulls of 11 / 21 / 31 / 51 unlock flanks, paired casts, frenzy and elite combos."),o||a.push(t?"正式冒险只在完整关掉装备。英雄难度必得英雄级装备，30% 概率再得一件。新手探索每关只掉一件本职业装备，首通依次获得绿色武器、护具和背饰（圣骑士为盾牌），重刷掉普通级绿蓝装。":"Only the full Adventure stage drops gear. Heroic guarantees a Heroic item with a 30% chance of another. Lite drops one Normal item for your class per clear. First clears grant a green weapon, armor and back item (shield for Paladins) in order. Replays grant green or blue gear."),(!o||o.boss)&&a.push(e.title[t?0:1]+" · "+e.title[t?4:5]),a.join(`
`)}const Ia={fury:"fire",burst:"burst",frost:"ice",drain:"heart",revenge:"sword",hunt:"foot"},Ua=["foot","pull","stars","fire","sword"];function Fo(){const e=document.createElement("aside");e.id="heroicEncounter",e.hidden=!0,document.body.append(e);let t="";return(o,a)=>{const s=o.heroic;if(e.hidden=!s||!!o.outcome,!s||o.outcome)return;const r=s.boss&&s.boss.hp>0?s.boss:void 0,i=r?Math.ceil(100*r.hp/r.maxHP):0,c=r?s.title[a?0:1]+(a?" · 阶段 ":" · Phase ")+s.phase:(a?["追击","侧翼包抄","协同施法","群体狂暴","精英连招"]:["Pursuit","Flanking","Paired casts","Frenzy","Elite combo"])[s.tier],n=r?`<div class="heroHP"><i style="width:${i}%"></i><strong>${i}%</strong></div>`:"",u=o.run.tower?o.run.tower.boss?"首领层":"无尽之塔":s.onslaught?a?"英雄 · 猛攻":"Heroic · Onslaught":a?"英雄模式":"Heroic",p=(h,x,w="")=>'<i role="img" aria-label="'+x+'" title="'+x+'">'+la(h)+w+"</i>",m=s.affixes.map(h=>p(Ia[h],ce[h][a?0:1]+" · "+ce[h][a?2:3])).join(""),d=r?"<b>"+s.title[a?0:1]+p("flag",c,String(s.phase))+"</b>":p(Ua[s.tier],c,String(s.tier+1)),v=s.poison?'<b class="poison">'+p("flask",a?"中毒":"Poison","×"+s.poison)+"</b>":"",l='<div class="heroicTitle">'+p("crown",u)+m+(r?"":d)+"</div>"+(r?d:"")+n+v;l!==t&&(e.innerHTML=l,t=l)}}const Oa=""+new URL("town-valley-CZqjL5I3.png",import.meta.url).href,Va=""+new URL("town-fourth-CLaxM0Sy.jpg",import.meta.url).href,Ga=[Va,Oa],Xa=e=>Ga[e-1],Ja={rift:ht,abbey:mt,sunstep:dt,cinderwatch:pt,harbor:Aa,swamp:Ta,kite:Pa,ice:Ca,puppet:La};function Ka(e,t,o,a,s,r){const i=(g,y)=>o?g:y,c=g=>i(ae[g][0].title,ae[g][0].name).replace(/ Lite$/,""),n={meadow:i("广场聚怪","Gather the pack"),rift:i("躲避盾击","Keep your distance"),abbey:i("绕柱聚怪","Circle the pillars"),sunstep:i("躲避奥爆","Dodge the blast"),cinderwatch:i("巡逻与合流","Unite the patrols")},u={meadow:Sa,rift:ht,abbey:mt,sunstep:dt,cinderwatch:pt},p=t.chapters,m=g=>t.practice||ma(p,g,1),d=g=>p[da(g,1)],v=D.filter(d).length,l=!s?.adventure&&s?.chapter||D[v]||D[D.length-1],h=t.guest==="bear"?i("熊","Bear"):t.guest==="paladin"?i("圣骑士","Paladin"):"";e.classList.add("journey"),e.setAttribute("aria-labelledby","stageName"),e.innerHTML=`<div class="panorama">
    <img class="horizon" alt="">
    <div class="chapterName"><i></i>${i("新手探索","Exploration")} · ${h||(t.practice?i("练习","Practice"):i("通关 ","Cleared ")+v+"/"+D.length+" · "+i("天赋点 ","Talents ")+re(t)+"/"+sa)}</div>
    <button class="exitMap" aria-label="${i("返回","Back")}">×</button>
    <div class="stageInfo" aria-live="polite"></div><div class="stageControls"></div>
  </div>
  <div class="trail">${D.map((g,y)=>{const $=!m(g),S=d(g),N=$?i("锁定","Locked"):S?i("已通关","Cleared"):"";return`<button data-chapter="${g}" class="${$?"sealed":S?"cleared":"open"}" aria-label="${y+1} ${c(g)} ${N}">
      <span><img alt="" src="${u[g]}">${$?M("lock"):S?"<b>"+S.grade+"</b>":""}</span>
      <strong>${y+1}<em>${c(g)}</em></strong></button>`}).join("")}</div>
  <div class="mapLinks">
    ${ie(t)&&re(t)?`<a href="?trainer=1${t.practice?"&practice=1":""}${t.guest?"&tavern="+t.guest:""}">${M("book")}${i("天赋","Talents")}</a>`:""}
    <details><summary>${i("攻略","Guide")}</summary><div><p></p></div></details>
    ${lt(t)?`<button class="oldRoutes">${t.practice?i("全图练习","All maps"):i("正式冒险","Adventure")} ↗</button>`:`<span class="townLock">${M("lock")}${i("通关全部 "+D.length+" 关，开启正式冒险","Clear all three to open the adventure")}</span>`}
    ${ie(t)?t.practice?`<a href="?door">${i("正式冒险","Adventure")} ↗</a>`:`<a href="${ft(t)}">${i("自由练习","Practice")} ↗</a>`:""}
  </div>`;const x=e.querySelectorAll("[data-chapter]");function w(g){const y=ae[g][0],$=d(g),S=m(g),N=Math.max(0,Xe(ke(g))-Math.max(Xe(ke(g)-1),re(t))),I=ke(g)-1,G=$?i("最佳 ","Best ")+$.time.toFixed(1)+"s · "+$.grade+i(" · 装备 ×1"," · 1 item"):i("首通 · 绿"+Pe.slotsFor(ct(t.guest))[I],"First clear · Green "+["weapon","armor",t.guest==="paladin"?"shield":"accessory"][I])+(N?i(" · 天赋 +"," · Talents +")+N:"");x.forEach(L=>L.setAttribute("aria-pressed",String(L.dataset.chapter===g))),e.querySelector(".horizon").src=u[g],e.querySelector(".stageInfo").innerHTML=`<h2 id="stageName">${i(y.title,y.name)}</h2><div class="targets">
      <span>${n[g]}</span><span>${M("enemy")}${y.spawns.length} ${i("只怪","foes")}</span><span>${M("clock")}${i(y.fast+" 秒内",y.fast+"s")}</span>
      ${t.practice?"":`<span>${M("star")}${G}</span>`}</div>`;const B=e.querySelector("details");B.open=!1,B.querySelector("p").textContent=h?i("N 分配职业天赋 · 暂停查看打法","N for talents · Pause for class tips"):i(y.tip,y.hint);const j=e.querySelector(".stageControls"),R=y===s?i("重跑","Retry"):t.practice?i("练习","Practice"):$?i("重跑","Replay"):i("出发","Play");if(S)r?(j.innerHTML=`<button>${R} ${M("arrow")}</button>`,j.querySelector("button").onclick=()=>{e.close(),r(y)}):j.innerHTML=`<a class="route" href="${Ke(g,1,t.practice)+(t.guest?"&hero="+t.guest:"")}">${R} ${M("arrow")}</a>`;else{const L=ae[D[D.indexOf(g)-1]][0];j.innerHTML=`<span class="barred">${M("lock")}${i("先通关 ","Clear ")}${i(L.title,L.name)}</span>`}S&&ut(t,y)&&bt(j,Ke(g,1,t.practice)+(t.guest?"&hero="+t.guest:""),o)}x.forEach((g,y)=>{g.onclick=()=>w(D[y]),g.onkeydown=$=>{if($.key!=="ArrowLeft"&&$.key!=="ArrowRight")return;$.preventDefault();const S=x[y+($.key==="ArrowLeft"?-1:1)];S?.focus(),S?.click()}}),e.querySelector(".panorama").addEventListener("click",()=>e.querySelector("details").open=!1),e.querySelector(".exitMap").onclick=()=>e.close(),e.querySelector(".oldRoutes")?.addEventListener("click",a),w(l),e.querySelector(".stageControls :is(a,button)")?.setAttribute("autofocus","")}function ne(e,t,o=!0,a,s,r=!1,i=!a||!a.chapter||!!a.adventure,c){if(!i||!lt(t)){Ka(e,t,o,()=>ne(e,t,o,a,s,r,!0),a,s);return}const n=(f,b)=>o?f:b,u=f=>n(f.title,f.name),p=ia[t.profession],m=t.guest==="bear"?n("熊","Bear"):t.guest==="paladin"?n("圣骑士","Paladin"):"",d=t.guest?n("生命不低于一半","stay at or above half HP"):n("未掉血","no HP lost"),v=new URLSearchParams(location.search),l=c??(a?a.adventure?a.chapter:"town":Se.find(f=>f===v.get("act")&&oe(t,f,1))??(t.practice?void 0:ha(t)?.chapter)),h=l==="town"?void 0:l,x=h?va[h]:Ma,w=f=>h?oe(t,h,f):xa(t,f),g=f=>h?t.depthBook[Ze(h,f)]:t.best[f],y=f=>h?t.depthBook[Ze(h,f)]?.grade:t.grades[f],$=h?We(h):1,S=f=>h?Ja[h]:Xa(f),N=f=>f===1?n("引导关","Orientation"):n("全关","Full map"),I=a&&a.chapter===h&&!!a.adventure==!!h,G=t.practice?Ye:h?g(1)||g(2)?2:1:ga(t);let B=I&&(!t.practice||!c)?a.level:G;e.classList.add("journey"),e.setAttribute("aria-labelledby","stageName"),e.innerHTML=`
    <div class="panorama">
      <img class="horizon" alt="">
      <div class="chapterName"><i></i>${t.practice?n("自由练习","Practice"):`<select aria-label="${n("冒险章节","Adventure chapter")}">
          <option value="town">1 · ${n("风车镇","Windmill")}</option>
          ${Se.map(f=>`<option value="${f}" ${f===h?"selected":""} ${oe(t,f,1)?"":"disabled"}>${We(f)} · ${n(Qe[f],et(f)?Je[f].en:f)}${oe(t,f,1)?"":n("（待解锁）"," (Locked)")}</option>`).join("")}
        </select>`}
        · ${m||n(p.name,p.en)} ${r&&!h?n("　首通试穿"," · Trial"):""}
      </div>
      <button class="exitMap" aria-label="${n(a?"返回":"返回大厅","Back")}">×</button>
      <div class="stageInfo" aria-live="polite"></div>
      <div class="stageControls"></div>
    </div>
    ${t.practice?`<div class="practiceMaps" role="group" aria-label="${n("全图练习","Practice maps")}">
      ${["town",...Se].map((f,b)=>{const C=f==="town"?n("风车镇","Windmill"):n(Qe[f],et(f)?Je[f].en:f);return`<button data-map="${f}" aria-pressed="${f===(h??"town")}"><small>${b+1}</small>${C}</button>`}).join("")}
    </div>`:""}
    <div class="trail">${x.map(f=>{const b=f.level,C=!w(b),z=C?n("锁定","Locked"):g(b)?n("已通关","Cleared"):"";return`<button data-level="${b}" class="${C?"sealed":g(b)?"cleared":"open"}" aria-label="${$}–${b} ${N(b)} ${u(f)} ${z}" title="${u(f)} ${z}">
        <span><img alt="" src="${S(b)}">${C?M("lock"):g(b)?"<b>"+(y(b)??"✓")+"</b>":""}</span>
        <strong>${b} · ${N(b)}<em>${u(f)}</em></strong></button>`}).join("")}</div>
    <div class="mapLinks">
      <button class="oldRoutes">${n("新手探索","Exploration")} ↗</button>
      ${ie(t)?`<a href="?trainer=1${t.practice?"&practice=1":""}${t.guest?"&tavern="+t.guest:""}">${M("book")}${n("天赋","Talents")}</a>`:""}
      <details><summary>${M("book")}${n("攻略","Guide")}</summary>
        <div><p></p><p>S　${n("一波通关，清空追兵后 3 秒内接怪","Clear in one pull. After the last pursuer falls, pull again within 3s.")}</p>
        <p>SSS　${n("一波 + ","One pull + ")}<span class="sssLimit"></span> + ${d}</p>
        <p class="kitLine"></p>
        </div>
      </details>
      ${t.practice&&!h&&!m?`<a class="trialKit">${r?n("自由练习","Practice"):n("试穿","Try gear")}</a>`:""}
      ${ie(t)?t.practice?`<a href="?door">${n("正式冒险","Adventure")} ↗</a>`:`<a href="${ft(t)}">${n("自由练习","Practice")} ↗</a>`:""}
    </div>`;const j=Array.from(e.querySelectorAll("[data-level]")),R=e.querySelector(".stageInfo"),L=e.querySelector(".stageControls"),X=e.querySelector(".horizon"),k=e.querySelector("details"),q=e.querySelector(".trialKit");function J(f){B=f;const b=x[f-1],C=w(f),z=g(f);j.forEach((_,Y)=>_.setAttribute("aria-pressed",String(Y===f-1))),X.src=S(f),matchMedia("(prefers-reduced-motion: reduce)").matches||(X.animate([{opacity:.5,transform:"scale(1.03)"},{opacity:1,transform:"scale(1)"}],{duration:150,easing:"ease-out"}),R.animate([{opacity:.1,transform:"translateX(-10px)"},{opacity:1,transform:"translateX(0)"}],{duration:120}));let ue=n(b.tip,b.hint);if(h==="sunstep"){const _=_a[f-1].waves,Y=Math.max(...b.spawns.map(W=>W.group))+1-_.reduce((W,kt)=>W+kt,0),pe=b.spawns.filter(W=>W.group<Y).length,qe=b.spawns.length-pe;ue=n(`拉齐开场 ${pe} 只，四门就会出第一波援军。开场怪群血量剩 75%、50%、25% 时各来一波，共 ${qe} 只。`,`Pull all ${pe} starting foes for the first wave through all four gates. More arrive at 75%, 50% and 25% of the starting pack’s health, ${qe} reinforcements in total.`),f===2&&(ue+=n("英雄模式全员同时在场。"," Heroic starts with all foes."))}k.querySelector(".sssLimit").textContent=b.fast+n(" 秒内"," s");const De=ct(t.guest),yt=Pe.featured[De][ba(b)].map(_=>Pe.name(De,_)).join("、");k.querySelector("p").textContent=f===1?ka(b,o,t.guest).join(" "):ue+(o&&f===2?"　全关特色系列以普通级紫装为例，有"+yt+"。":"");const $t=r&&!h?fa(t.profession,f,t.training):t;k.querySelector(".kitLine").textContent=ua($t,o,`
`),q&&(q.href=ya(t,f)+(r?"":"&build=first"),q.title=r?n("练习","Practice"):n("试穿","Try gear")),k.open=!1;const Ne=$a(t,b),wt=[Ne?"+"+Ne+n(" 天赋点"," talents"):"",t.practice?n("练习 · 无掉落","Practice · No drops"):f===Ye?n("必掉装备","Gear guaranteed"):n("无装备","No gear")].filter(Boolean).join(" · "),ze=t.heroicBest[ja(b)];R.innerHTML=`<h2 id="stageName">${u(b)}</h2>
      <div class="targets">
        <span>${M("enemy")}${b.spawns.length} ${n("只怪","foes")}</span>
        <span>${M("clock")}${f===1?n("1 分钟内","Under 1 min"):n("2–4 分钟","2–4 min")}</span>
        <span>${wt}${ze?n(" · 英雄 "," · Heroic ")+ze.toFixed(1)+"s":z?n(" · 最佳 "," · Best ")+z.seconds.toFixed(1)+"s":""}</span>
      </div>`;const Ee=b===a?n("重跑","Retry"):r&&!h?n("试穿练习","Try gear"):t.practice?n("练习","Practice"):z?n("重跑","Replay"):n("出发","Play");if(C?s?(L.innerHTML=`<button>${Ee} ${M("arrow")}</button>`,L.querySelector("button").onclick=()=>{e.close(),s(b)}):L.innerHTML=`<a class="route" href="${Me(b,t.practice,t.guest)}">${Ee} ${M("arrow")}</a>`:L.innerHTML=`<span class="barred">${M("lock")}${n("先通关上一章","Clear previous chapter")}</span>`,C&&f===1&&!t.practice){const _=document.createElement("a");_.textContent=n("跳过引导","Skip intro"),_.className="skipOrientation",_.href=Me(x[1],t.practice,t.guest),s&&(_.onclick=Y=>{Y.preventDefault(),e.close(),s(x[1])}),L.append(_)}C&&ut(t,b)&&bt(L,Me(b,t.practice,t.guest),o)}e.querySelector(".exitMap").onclick=()=>e.close(),e.querySelector(".oldRoutes").onclick=()=>ne(e,t,o,a,s,r,!1);const K=e.querySelector("select");K&&(K.onchange=()=>ne(e,t,o,a,s,r,!0,K.value));for(const f of e.querySelectorAll("[data-map]"))f.onclick=()=>{const b=f.dataset.map;ne(e,t,o,a,s,r,!0,b),e.querySelector("[data-map][aria-pressed=true]")?.focus({preventScroll:!0})};return j.forEach((f,b)=>{f.onclick=()=>{B!==b+1&&J(b+1)},f.onkeydown=C=>{if(C.key!=="ArrowLeft"&&C.key!=="ArrowRight")return;C.preventDefault();const z=j[b+(C.key==="ArrowLeft"?-1:1)];z?.focus(),z?.click()}}),e.querySelector(".panorama").addEventListener("click",()=>k.open=!1),J(B),L.firstElementChild?.setAttribute("autofocus",""),{select:J,get level(){return B}}}export{So as A,$o as B,Da as C,at as D,bo as E,Eo as a,Bo as b,jo as c,Co as d,vo as e,Mo as f,Ea as g,zo as h,ot as i,se as j,Ha as k,To as l,yo as m,Fo as n,_o as o,No as p,Lo as q,Do as r,ne as s,Po as t,qo as u,Ao as v,wo as w,go as x,ko as y,xo as z};
