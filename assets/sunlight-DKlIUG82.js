import{f as L}from"./land-DxucNTP8.js";import{b as U}from"./three-renderer-DhwF2H2J.js";import{bC as K,d3 as q,d1 as $,cq as H,V as A,C as Y,al as Q,cL as R,an as I,ch as X,bE as Z,cO as J,d4 as ee,a1 as te,a3 as ae,L as ne}from"./three-core-CcEycMgp.js";const ye=7684912,ve=4534066,Se=11627319,xe=2318439,Me=16760137,be=16772031,ze=12138279,Ce=2246244,oe=Math.PI*2;function G(t){return()=>(t=t*16807%2147483647)/2147483647}const T=new K().toNonIndexed(),re=new q(1),ie=new $(1),N=new Map;function ke(t,a=47){const g=G(a),s=new H({vertexColors:!0,flatShading:!0,roughness:.91}),i=[],c=[],o=new A,n=new Y,e=new Z,r=new X,u=new A(0,1,0),d=new A;function p(l,f,h,v,m,b,S,x,C,P=0){const k=l.attributes.position;n.setHex(f);for(let D=0;D<k.count;D++){o.fromBufferAttribute(k,D);const B=1+P*o.y;o.set(o.x*b,o.y*S,o.z*x),C&&o.applyQuaternion(C),i.push(o.x+h,o.y+v,o.z+m),c.push(n.r*B,n.g*B,n.b*B)}}function M(l,f,h,v,m,b,S,x=0,C=0,P=0){p(T,l,f,h,v,m,b,S,x||C||P?r.setFromEuler(e.set(C,x,P,"YXZ")):void 0,.17)}function w(l,f,h,v,m,b,S,x,C=x){d.set(m-f,b-h,S-v);const P=d.length();p(T,l,(f+m)/2,(h+b)/2,(v+S)/2,x,P,C,r.setFromUnitVectors(u,d.normalize()))}function y(l,f,h,v,m,b,S=m,x=12,C=0,P=0){const k=Math.max(m,S),D=[x,m/k,S/k].join("/");let B=N.get(D);B||(B=new J(m/k,S/k,1,x).toNonIndexed(),N.set(D,B)),p(B,l,f,h,v,k,b,k,r.setFromEuler(e.set(C,P,0,"YXZ")),.24)}function E(l,f,h,v,m,b=m,S=m,x=!1){p(x?ie:re,l,f,h,v,m,b,S,r.setFromEuler(e.set(0,g()*oe,0)),.36)}function z(l,f,h,v,m=l){i.push(...f,...h,...v),n.setHex(l),c.push(n.r,n.g,n.b,n.r,n.g,n.b),n.setHex(m),c.push(n.r,n.g,n.b)}function _(){const l=new Q;l.setAttribute("position",new R(i,3)),l.setAttribute("color",new R(c,3)),l.computeVertexNormals(),l.computeBoundingBox();const f=new I(l,s);return f.castShadow=f.receiveShadow=!0,t.add(f),i.length=c.length=0,f}return{box:M,beam:w,cyl:y,clump:E,triangle:z,finish:_,rng:g,material:s}}const W="windmill.language";function se(){if(typeof document>"u")return!1;try{return localStorage.getItem(W)!=="en"}catch{return!0}}let F=se();function Fe(){F=!F;try{localStorage.setItem(W,F?"zh-CN":"en")}catch{}}function Pe(){return`<button type="button" data-language lang="${F?"en":"zh-CN"}"
    title="${F?"English":"简体中文"}">${F?"English":"简体中文"}</button>`}function j(t){return F&&Object.hasOwn(L,t)?L[t].zh:F&&Object.hasOwn(O,t)?O[t]:t}function Be(t){return F?t.endsWith(" interrupted")&&!Object.hasOwn(O,t)?"已打断"+j(t.slice(0,-12)):j(t):t}const O={"ONE WAVE":"一波流","DEEP FREEZE":"冰封全场","JUST IN TIME":"千钧一发",MASSACRE:"风雪横扫","Twin Stairs":"双梯夹击","Lower Garden":"下层花园","Upper Garden":"上层花园","Chapel Steps":"礼拜堂台阶","Entrance Hall":"入口大厅",Practice:"练习模式",Keybinds:"按键设置",Staff:"法杖",Robe:"法袍",Trinket:"饰品",Common:"普通",Uncommon:"优秀",Rare:"稀有",Epic:"史诗",Legendary:"传说",Hailspire:"冰雹之锋",Stormcall:"唤风者",Splinter:"碎晶",Moonwell:"月井",Heartwood:"心木",Starweave:"星织",Windcloak:"逐风斗篷",Iceguard:"冰卫",Mistveil:"雾纱",Luckstone:"幸运石","Royal Seal":"王室印玺",Lodestar:"引路星",Snowbell:"雪铃",Riftkey:"裂隙之钥",Afterimage:"残影",Hourglass:"流光沙漏","High Tide":"潮涌",Seafoam:"海沫","Tide Pearl":"潮汐珍珠",Northwind:"北风",Snowdrift:"飞雪",Frostwing:"霜翼",Crowngilt:"鎏金王冠",Kingsilk:"御锦","Sun Coin":"曜日金币",Spellthorn:"魔棘",Nightfall:"夜幕","Soul Vial":"灵魂瓶",Deepwinter:"凛冬",Frostveil:"霜帷",Everice:"永恒之冰","Blizzard damage":"暴风雪伤害","Blizzard radius":"暴风雪半径","Frozen crit chance":"对冻结目标的暴击率","Blizzard mana cost":"暴风雪法力消耗","Max HP":"生命上限","Max mana":"法力上限","Move speed":"移动速度","Barrier strength":"护盾强度","Blink cooldown":"闪现术冷却","Mob gold":"怪物金币","Client fee":"雇主酬金","Magnet radius":"拾取半径","Nova cooldown":"冰霜新星冷却","Blink Reset":"闪现重置",Frostwave:"霜潮","Glacial Stride":"冰川步伐","Bounty Hunter":"赏金猎人","Mana Siphon":"法力虹吸",Permafrost:"永冻","Hit 20 foes in one Blizzard tick to reset Blink. 6s cooldown.":"暴风雪单跳命中 20 名敌人时重置闪现术，冷却 6 秒。","Frost Nova reaches 35% farther.":"冰霜新星半径扩大 35%。","Move 20% faster with Ice Barrier active.":"寒冰护体生效时移动速度提高 20%。","Double gold from elite kills.":"击杀精英获得双倍金币。","Cone of Cold restores 8 mana per frozen foe hit.":"冰锥术每命中一名冻结的敌人，恢复 8 点法力。","Each Blizzard hit has a 10% chance to freeze for 1.2s.":"暴风雪每次命中有 10% 的概率冻结敌人 1.2 秒。",Controls:"操作设置","Close controls":"关闭操作设置","Field guide":"战斗指南","Restore defaults":"恢复默认",Cancel:"取消","Save changes":"保存更改","Select a spell or item, then press a key. Occupied keys swap places.":"选择技能或物品后按下新按键。若按键已占用，将互换绑定。","Press key":"请按键","Movement, camera and interaction controls are fixed.":"移动、视角和交互按键不可修改。","Default keys selected. Save changes to apply them.":"已选用默认按键，保存后生效。","Applied for this session only. Browser storage is unavailable.":"浏览器存储不可用，按键仅在本次游戏中生效。","Mute sound":"静音","Enable sound":"开启声音","Controls & keybinds":"操作与按键设置","Gardens cleared":"花园已肃清","Run ended":"挑战结束",Target:"训练目标",Myrmidon:"侍卫",Defender:"盾卫",Wizard:"巫师",Sorcerer:"术士",Centurion:"百夫长",Slow:"减速术",Frost:"冰霜",Arcane:"奥术",Fleeing:"逃跑中","Fire Shield":"火焰护盾",Enrage:"狂怒",Guard:"防御","Battle Shout":"战斗怒吼",HP:"生命",Mana:"法力","Channel −2s":"引导缩短 2 秒","Channel interrupted":"引导被打断","Ice Block active":"寒冰屏障生效中","Blink blocked · Right-drag to turn":"闪现受阻 · 按住右键转身","Stand still":"请站定施法","On cooldown":"冷却中","Restock in the hub":"请在药铺补充药剂","Frost cooldowns reset":"冰霜技能冷却已重置",Casting:"施法中","Not ready yet":"尚未就绪","Select a target":"请选择目标","Out of range":"超出射程","Out of sight":"视线受阻","Face your target":"请面向目标","Low mana":"法力不足","Stand still to cast":"请站定施法","Aim inside the court":"请瞄准场内","Click to cast":"点击施放",Frostbolt:"寒冰箭",Special:"特殊技能",Blizzard:"暴风雪","Frost Nova":"冰霜新星","Cone of Cold":"冰锥术",Blink:"闪现术","Ice Block":"寒冰屏障","Ice Barrier":"寒冰护体","Ice Lance":"冰枪术","Cold Snap":"急速冷却","Arcane Explosion":"魔爆术","Swiftness Potion":"迅捷药水"};function le(){const a=G(4177),g=new Float32Array(512*512),s=(e,r,u)=>{g[(r%512+512)%512*512+(e%512+512)%512]+=u};for(const[e,r]of[[16,.34],[38,.26],[86,.2],[190,.14]]){const u=Float32Array.from({length:e*e},a);for(let d=0;d<512;d++)for(let p=0;p<512;p++){const M=p/512*e,w=d/512*e,y=Math.floor(M),E=Math.floor(w);let z=M-y,_=w-E;z*=z*(3-2*z),_*=_*(3-2*_);const l=(f,h)=>u[h%e*e+f%e];g[d*512+p]+=r*((l(y,E)*(1-z)+l(y+1,E)*z)*(1-_)+(l(y,E+1)*(1-z)+l(y+1,E+1)*z)*_-.5)}}for(let e=0;e<420;e++){const r=Math.floor(a()*512),u=Math.floor(a()*512),d=1.5+a()*a()*6,p=.1+a()*.2;for(let M=-Math.ceil(d*1.6);M<=d*1.6;M++)for(let w=-Math.ceil(d*1.6);w<=d*1.6;w++){const y=Math.hypot(w,M*1.25)/d;y<1.6&&s(r+w,u+M,y<1?-p*(1-y*y):p*.3*Math.sin((y-1)/.6*Math.PI))}}for(let e=0;e<90;e++){let r=a()*512,u=a()*512;const d=a()*7,p=14+a()*50,M=.05+a()*.09;for(let w=0;w<p;w++)r+=Math.cos(d),u+=Math.sin(d),s(Math.floor(r),Math.floor(u),-M*Math.sin(w/p*Math.PI))}const i=new Uint8Array(512*512*4),c=(e,r)=>g[(r+512)%512*512+(e+512)%512],o=e=>Math.max(0,Math.min(255,127.5+127.5*e));for(let e=0;e<512;e++)for(let r=0;r<512;r++)i.set([o(c(r,e)*1.5),o((c(r+1,e)-c(r-1,e))*2.2),o((c(r,e+1)-c(r,e-1))*2.2),255],4*(e*512+r));const n=new ee(i,512,512);return n.wrapS=n.wrapT=te,n.magFilter=ae,n.minFilter=ne,n.generateMipmaps=n.needsUpdate=!0,n.anisotropy=8,n}let ce;function de(t){return(!t.transparent||t.polygonOffset)&&(!!t.map||!!t.userData.grain)&&!t.alphaTest}function fe(t){t.uniforms.grainMap={value:ce??=le()},t.vertexShader=`varying vec3 grainPoint;
`+t.vertexShader.replace("#include <project_vertex>",`
    #include <project_vertex>
    vec4 grainAt=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      grainAt=instanceMatrix*grainAt;
    #endif
    grainPoint=(modelMatrix*grainAt).xyz;`),t.fragmentShader=`varying vec3 grainPoint;
uniform sampler2D grainMap;
`+t.fragmentShader.replace("#include <normal_fragment_maps>",`
    #include <normal_fragment_maps>
    {
      float close=1.-smoothstep(7.,24.,length(vViewPosition));
      if(close>0.){
        vec3 side=abs(cross(dFdx(grainPoint),dFdy(grainPoint)));
        bool flat_=side.y>max(side.x,side.z),east=side.x>side.z;
        vec2 at=flat_?grainPoint.xz:east?grainPoint.zy:grainPoint.xy;
        vec3 a=texture2D(grainMap,at*.52).rgb-.5;
        vec3 b=texture2D(grainMap,vec2(at.y,-at.x)*1.37+.31).rgb-.5;
        float tone=a.r*.62+b.r*.5;
        diffuseColor.rgb*=1.+close*tone*.62;
        vec2 slope=(a.gb+vec2(-b.b,b.g)*.8)*close*.62;
        vec3 tilt=flat_?vec3(slope.x,0.,slope.y):east?vec3(0.,slope.y,slope.x):vec3(slope,0.);
        normal=normalize(normal-mat3(viewMatrix)*tilt);
        roughnessFactor=clamp(roughnessFactor-close*tone*.35,.12,1.);
      }
    }`)}const ue=new A(-.622,.284,-1).normalize();function pe(t){const a=t.shadow.camera,g=a.far-a.near,s=a.right-a.left;return`
    vec2 spacing=1./shadowMapSize;
    vec2 uv=shadowCoord.xy;
    float z=shadowCoord.z;
    mat2 rotateStep=mat2(-.73737,.67549,-.67549,-.73737);
    vec2 axis=vec2(.87,.49);
    float total=0.,hits=0.;
    for(int j=0;j<10;j++){
      axis=rotateStep*axis;
      vec2 offset=axis*spacing*(.55+float(j)*.91);
      float gap=(z-unpackRGBAToDepth(texture2D(shadowMap,uv+offset)))*${g.toFixed(2)};
      float nearHit=smoothstep(.045,.205,gap);
      total+=min(gap,6.)*nearHit;
      hits+=nearHit;
    }
    float separation=total/max(hits,1.);
    float radius=1.12+min(12.,separation*(.047*shadowMapSize.x/${s.toFixed(2)}));
    // With no blocker the radius is only 1.12 texels. Use a small disk
    // here and preserve the full filter wherever a penumbra can form.
    int taps=hits==0.?8:32;
    // Rotate the sampling spiral slightly per pixel to avoid
    // quantized steps on the much wider shadows beneath the trees.
    float angle=.38*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
    axis=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*axis;
    float coverage=0.;
    for(int j=0;j<taps;j++){
      axis=rotateStep*axis;
      float size=sqrt((float(j)+.45)/float(taps))*radius;
      float bias=min(.00023,size*.000039);
      coverage+=texture2DCompare(shadowMap,uv+axis*spacing*size,z-bias);
    }
    float fade=smoothstep(.0,.085,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
    shadow=mix(1.,coverage/float(taps),fade);
  `}const V=new WeakSet;function me(t,a){const g=U.shadowmap_pars_fragment.replace(/#elif defined\( SHADOWMAP_TYPE_PCF_SOFT \)[\s\S]*?(?=#elif defined\( SHADOWMAP_TYPE_VSM \))/,`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
`+pe(a)+`
`);t.traverse(s=>{if(!(s instanceof I)||!s.receiveShadow)return;const i=s.material;if(!(i instanceof H)||V.has(i))return;V.add(i);const c=de(i),o=i.onBeforeCompile,n=i.customProgramCacheKey();i.customProgramCacheKey=()=>n+"-morning"+(c?"-grain":""),i.onBeforeCompile=(e,r)=>{o.call(i,e,r),e.fragmentShader=e.fragmentShader.replace("#include <shadowmap_pars_fragment>",g),c&&fe(e)}})}function Ae(t,a,g=new A(-83,91,23)){me(t,a);const s=g.clone().normalize(),i=new A().crossVectors(a.up,s).normalize(),c=new A().crossVectors(s,i),o=new A,n=a.shadow.camera;return(e,r)=>{const u=r?112:45;n.right!==u&&(Object.assign(n,{left:-u,right:u,top:u,bottom:-u}),n.updateProjectionMatrix());const d=2*u/a.shadow.mapSize.x,p=2*u/a.shadow.mapSize.y;o.set(e.x,e.y+3,e.z-8),a.target.position.copy(o).addScaledVector(i,Math.round(o.dot(i)/d)*d-o.dot(i)).addScaledVector(c,Math.round(o.dot(c)/p)*p-o.dot(c)),a.position.copy(a.target.position).add(g)}}function Ee(t){const a=new Set;t.traverse(g=>{if(!(g instanceof I))return;const s=g.material;if(!(s instanceof H)||a.has(s))return;a.add(s);const i=s.onBeforeCompile,c=s.customProgramCacheKey();s.customProgramCacheKey=()=>c+"-fibre",s.onBeforeCompile=(o,n)=>{i.call(s,o,n),o.uniforms.skyRim={value:ue},o.fragmentShader=`uniform vec3 skyRim;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 rimDir=mat3(viewMatrix)*skyRim;
        float edgeLight=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.35);
        float backlight=smoothstep(-.42,.45,dot(normal,rimDir));
        outgoingLight+=vec3(1.,.673,.32)*edgeLight*backlight*(.096+.314*smoothstep(.08,.69,-rimDir.z));
        #include <opaque_fragment>
      `)}})}export{ve as a,Ce as b,be as c,G as d,Ae as e,me as f,Me as g,Se as h,j as i,Be as j,Fe as k,Pe as l,ue as m,Ee as n,ye as o,ze as r,xe as s,oe as t,ke as w,F as z};
