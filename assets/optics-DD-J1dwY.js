import{aC as _}from"./scene-yUiojIxf.js";import{F as M}from"./three-renderer-DjCNnOUR.js";import{b as f,n as A,H as R,U as k,m as B,C as U,g as d,a as O,ak as P,cy as G}from"./three-core-cwktTCUo.js";const H=2.1,L=`
  varying vec2 v;
  void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }
`,V=`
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
`;function X(e,g,x=!1){const c=e.extensions.has("EXT_color_buffer_float")?R:k,a=new f(1,1,{type:c,samples:x?0:Math.min(4,e.capabilities.maxSamples),depthTexture:new A(1,1,B)}),i=new f(1,1,{type:c,depthBuffer:!1}),v=new f(1,1,{type:c,depthBuffer:!1}),p=new f(1,1,{type:c,depthBuffer:!1}),m=new f(1,1,{type:c,depthBuffer:!1}),y=_(e,g,a,x),z=new U,r=new d,w=new d,T=new d,o={frame:{value:a.texture},depths:{value:a.depthTexture},clip:{value:new d(g.near,g.far)},pixel:{value:T},focus:{value:2},stop:{value:.5},area:{value:w},fade:{value:1},pulse:{value:0},soft:{value:i.texture},spark:{value:v.texture},mist:{value:p.texture},spill:{value:m.texture},illuminated:{value:!1},lift:{value:new O(1,1,1)}},h=t=>new M(new P({uniforms:o,vertexShader:L,fragmentShader:V+t,depthTest:!1,depthWrite:!1})),q=h(`
    void main(){
      float z=depthAt(v),radius=abs(coc(z));
      vec3 c=picture(v);
      if(radius<.10){gl_FragColor=vec4(c,1.);return;}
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
        float weight=z>focus?smoothstep(.91,1.05,side/focus):1.;
        weight*=1.+min(2.,max(luma(sampleColor)-.41,0.)*1.6);
        total+=sampleColor*weight;
        w+=weight;
      }
      gl_FragColor=vec4(total/w,1.);
    }
  `),D=h(`
    void main(){
      vec3 c=vec3(0.);
      for(int i=0;i<4;i++){
        vec2 shift=vec2((i==0||i==2)?-1.:1.,i<2?-1.:1.);
        vec3 color=picture(v+pixel*shift*1.4);
        c+=min(vec3(6.),color)*smoothstep(.62,1.53,luma(color));
      }
      gl_FragColor=vec4(c*.25,1.);
    }
  `),F=h(`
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
  `),S=h(`
    uniform sampler2D mist,soft;
    uniform vec2 area;
    uniform float fade,pulse;
    uniform vec3 lift;
    void main(){
      vec2 q=(v-.5)/area+.5;
      if(any(greaterThan(abs(q-.5),vec2(.5)))){gl_FragColor=vec4(.004,.005,.008,1.);return;}
      float z=depthAt(q),radius=abs(coc(z));
      vec3 c=picture(q);
      float outOfFocus=smoothstep(.055,.49,radius);
      vec3 defocused=texture2D(soft,q).rgb;
      c=mix(c,defocused,.975*outOfFocus);
      float behind=smoothstep(focus+.8,focus+11.,z);
      c*=1.-behind*.16;
      c=mix(c,vec3(luma(c)),behind*.13);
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
  `);return{frameArea:w,get height(){return a.height},start(t=!1,n=H){e.getDrawingBufferSize(r);const u=Math.min(r.x,r.y*n);w.set(u/r.x,u/(n*r.y));const b=x||!1,s=t?420:Math.round(G.clamp(u,b?580:2048,4096)),l=Math.round(s/n);if(s!==a.width||l!==a.height){a.setSize(s,l),i.setSize(Math.ceil(s/2),Math.ceil(l/2));for(const C of[v,p])C.setSize(Math.ceil(s/5),Math.ceil(l/5));T.set(1/s,1/l)}e.setRenderTarget(a)},show(t,n,u,b,s,l){if(o.focus.value=t,o.stop.value=n,o.fade.value=u,o.pulse.value=b,o.lift.value.copy(s),o.illuminated.value=!1,l){m.setSize(i.width,i.height),e.setRenderTarget(m);const C=e.getClearAlpha();e.getClearColor(z),e.setClearColor(0,0),e.clear(!0,!1,!1),e.setClearColor(z,C),o.illuminated.value=y.render(l,!0)}e.setRenderTarget(i),q.render(e),e.setRenderTarget(v),D.render(e),e.setRenderTarget(p),F.render(e),e.setRenderTarget(null),S.render(e)},dispose(){y.dispose();for(const t of[a,i,v,p,m])t.dispose();for(const t of[q,D,F,S])t.material.dispose(),t.dispose()}}}export{X as o,H as s};
