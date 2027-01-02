import{aH as _}from"./scene-BHLEI96a.js";import{F as M}from"./three-renderer-CyiPFgX2.js";import{b as f,n as k,H as A,U as R,m as B,C as U,g as m,a as H,ak as O,cy as P}from"./three-core-rP5VFwKs.js";const G=2.1,K=`
  varying vec2 v;
  void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }
`,L=`
  varying vec2 v;
  uniform sampler2D frame;
  uniform sampler2D spill;
  uniform bool illuminated;
  uniform highp sampler2D depths;
  uniform vec2 pixel,clip;
  uniform float focus,stop;
  float depthAt(vec2 q){
    float z=texture2D(depths,q).r;
    return clip.x*clip.y/(clip.y-z*(clip.y-clip.x));
  }
  float luma(vec3 col){return dot(col,vec3(.2126,.7152,.0722));}
  vec3 picture(vec2 uv){
    vec3 c=texture2D(frame,uv).rgb;
    return illuminated?c+texture2D(spill,uv).rgb:c;
  }
  float coc(float z){return clamp((1.-focus/z)*1.51,-1.,1.)*stop;}
`;function Q(e,g,x=!1){const c=e.extensions.has("EXT_color_buffer_float")?A:R,a=new f(1,1,{type:c,samples:x?0:Math.min(4,e.capabilities.maxSamples),depthTexture:new k(1,1,B)}),i=new f(1,1,{type:c,depthBuffer:!1}),p=new f(1,1,{type:c,depthBuffer:!1}),v=new f(1,1,{type:c,depthBuffer:!1}),h=new f(1,1,{type:c,depthBuffer:!1}),C=_(e,g,a,x),z=new U,r=new m,w=new m,T=new m,o={frame:{value:a.texture},depths:{value:a.depthTexture},clip:{value:new m(g.near,g.far)},pixel:{value:T},focus:{value:2},stop:{value:.5},area:{value:w},fade:{value:1},pulse:{value:0},soft:{value:i.texture},spark:{value:p.texture},mist:{value:v.texture},spill:{value:h.texture},illuminated:{value:!1},lift:{value:new H(1,1,1)}},d=t=>new M(new O({uniforms:o,vertexShader:K,fragmentShader:L+t,depthTest:!1,depthWrite:!1})),q=d(`
    void main(){
      float z=depthAt(v),disc=coc(z),radius=abs(disc);
      vec3 c=picture(v);
      // Keep signed focus in alpha for the full resolution edge resolve.
      float plane=.5+.5*disc;
      if(radius<.1){gl_FragColor=vec4(c,plane);return;}
      vec3 total=c;
      float w=1.;
      vec2 s=vec2(.0,.121);
      // Golden-angle spiral, constant screen-space circle at all resolutions.
      vec2 extent=radius*.0064*vec2(1.,pixel.y/pixel.x);
      for(int i=0;i<26;++i){
        s=mat2(-.7373689,-.6754903,.6754903,-.7373689)*s;
        vec2 q=v+s*sqrt((float(i)+.3)*2.65)*extent;
        vec3 sampleColor=picture(q);
        float side=depthAt(q);
        // A sharp strand of hair cannot contribute to a distant bokeh
        // disc. Keep the foreground blur on its own side of the focal plane.
        float other=coc(side)*sign(disc);
        float weight=smoothstep(.014,.04+radius*.41,other);
        weight*=1.+min(1.8,max(luma(sampleColor)-.46,0.)*1.55);
        total+=sampleColor*weight;
        w+=weight;
      }
      gl_FragColor=vec4(total/w,plane);
    }
  `),D=d(`
    void main(){
      vec3 c=vec3(0.);
      for(int i=0;i<4;i++){
        vec2 shift=vec2((i==0||i==2)?-1.:1.,i<2?-1.:1.);
        vec3 color=picture(v+pixel*shift*1.4);
        float peak=max(color.r,max(color.g,color.b));
        float glow=max(smoothstep(.62,1.53,luma(color)),.28*smoothstep(1.,2.5,peak));
        c+=min(vec3(6.),color)*glow;
      }
      gl_FragColor=vec4(c*.25,1.);
    }
  `),F=d(`
    uniform sampler2D spark;
    void main(){
      vec3 total=vec3(0.);
      vec2 s=vec2(.0,.164);
      for(int i=0;i<21;i++){
        s=mat2(-.7373689,-.6754903,.6754903,-.7373689)*s;
          total+=texture2D(spark,v+s*(float(i)+1.)*.006*vec2(1.,pixel.y/pixel.x)).rgb;
      }
      gl_FragColor=vec4(total/21.,1.);
    }
  `),S=d(`
    uniform sampler2D mist,soft;
    uniform vec2 area;
    uniform float fade,pulse;
    uniform vec3 lift;
    void main(){
      vec2 q=(v-.5)/area+.5;
      if(any(greaterThan(abs(q-.5),vec2(.5)))){gl_FragColor=vec4(.004,.005,.008,1.);return;}
      float z=depthAt(q),disc=coc(z),radius=abs(disc);
      vec3 c=picture(q);
      float outOfFocus=smoothstep(.082,.46,radius);
      vec4 defocused=texture2D(soft,q);
      float gap=abs(defocused.a*2.-1.-disc);
      float matchDepth=1.-smoothstep(.05,.14+.56*radius,gap);
      c=mix(c,defocused.rgb,.98*outOfFocus*matchDepth);
      float behind=smoothstep(focus+.8,focus+11.,z);
      c*=mix(vec3(1.),vec3(.803,.829,.879),behind);
      c=mix(c,vec3(luma(c)),behind*.145);
      vec2 delta=pixel*1.55;
      float occ=0.;
      for(int i=0;i<6;i++){
        float a=float(i)*1.0471976;
        float nearer=z-depthAt(q+vec2(cos(a),sin(a))*delta*3.);
        occ+=smoothstep(.003,.052,nearer)*(1.-smoothstep(.06,.23,nearer));
      }
      c*=1.-.043*occ*(1.-outOfFocus);
      c+=texture2D(mist,q).rgb*.18;
      c+=pulse*vec3(.13,.077,.032);
      vec2 d=(q-.5)*1.41;
      float vignette=dot(d,d);
      c*=lift*(1.-.249*vignette*vignette);
      c=pow(max(c,vec3(.0)),vec3(1.093,1.079,1.064));
      c+=vec3(.003,.004,.009)*max(0.,1.-luma(c)*3.);
      c=mix(vec3(luma(c)),c,1.055);
      // Soft shoulder avoids losing skin tones to a white clip in the sun.
      c=mix(c,1.-.52*exp(-max(c-.48,vec3(0.))/.52),step(vec3(.48),c));
      gl_FragColor=vec4(max(vec3(.0),c)*fade,1.);
      #include <colorspace_fragment>
    }
  `);return{frameArea:w,get height(){return a.height},start(t=!1,n=G){e.getDrawingBufferSize(r);const u=Math.min(r.x,r.y*n);w.set(u/r.x,u/(n*r.y));const b=x||!1,s=t?420:Math.round(P.clamp(u,b?580:2048,4096)),l=Math.round(s/n);if(s!==a.width||l!==a.height){a.setSize(s,l),i.setSize(Math.ceil(s/2),Math.ceil(l/2));for(const y of[p,v])y.setSize(Math.ceil(s/5),Math.ceil(l/5));T.set(1/s,1/l)}e.setRenderTarget(a)},show(t,n,u,b,s,l){if(o.focus.value=t,o.stop.value=n,o.fade.value=u,o.pulse.value=b,o.lift.value.copy(s),o.illuminated.value=!1,l){h.setSize(i.width,i.height),e.setRenderTarget(h);const y=e.getClearAlpha();e.getClearColor(z),e.setClearColor(0,0),e.clear(!0,!1,!1),e.setClearColor(z,y),o.illuminated.value=C.render(l,!0)}e.setRenderTarget(i),q.render(e),e.setRenderTarget(p),D.render(e),e.setRenderTarget(v),F.render(e),e.setRenderTarget(null),S.render(e)},dispose(){C.dispose();for(const t of[a,i,p,v,h])t.dispose();for(const t of[q,D,F,S])t.material.dispose(),t.dispose()}}}export{Q as o,G as s};
