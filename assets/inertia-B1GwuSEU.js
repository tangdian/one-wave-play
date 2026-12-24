import{b as ze,G as Be}from"./three-renderer-Boc-7elY.js";import{bB as re}from"./journey-3n0dS6wS.js";import{bC as Fe,d3 as Pe,d1 as De,cq as Y,V as R,C as Re,al as Le,cL as ie,an as N,ch as G,bE as Z,cO as je,dc as ge,a1 as Ue,a3 as Ae,L as Te,M as ue,i as He,aB as Ee,cg as Ge,d8 as Oe,g as Ie,ah as Ne,ai as Ve,cy as T}from"./three-core-BH0AAOOT.js";const Tt=7684912,Ht=4534066,Et=11627319,Gt=2318439,Ot=16760137,It=16772031,Nt=12138279,Vt=2246244,qe=Math.PI*2;function pe(t){return()=>(t=t*16807%2147483647)/2147483647}const se=new Fe().toNonIndexed(),$e=new Pe(1),We=new De(1),le=new Map;function qt(t,e=47){const l=pe(e),i=new Y({vertexColors:!0,flatShading:!0,roughness:.91}),n=[],f=[],a=new R,s=new Re,o=new Z,r=new G,m=new R(0,1,0),d=new R;function h(v,w,p,g,c,b,u,M,z,B=0){const P=v.attributes.position;s.setHex(w);for(let x=0;x<P.count;x++){a.fromBufferAttribute(P,x);const D=1+B*a.y;a.set(a.x*b,a.y*u,a.z*M),z&&a.applyQuaternion(z),n.push(a.x+p,a.y+g,a.z+c),f.push(s.r*D,s.g*D,s.b*D)}}function k(v,w,p,g,c,b,u,M=0,z=0,B=0){h(se,v,w,p,g,c,b,u,M||z||B?r.setFromEuler(o.set(z,M,B,"YXZ")):void 0,.17)}function _(v,w,p,g,c,b,u,M,z=M){d.set(c-w,b-p,u-g);const B=d.length();h(se,v,(w+c)/2,(p+b)/2,(g+u)/2,M,B,z,r.setFromUnitVectors(m,d.normalize()))}function S(v,w,p,g,c,b,u=c,M=12,z=0,B=0){const P=Math.max(c,u),x=[M,c/P,u/P].join("/");let D=le.get(x);D||(D=new je(c/P,u/P,1,M).toNonIndexed(),le.set(x,D)),h(D,v,w,p,g,P,b,P,r.setFromEuler(o.set(z,B,0,"YXZ")),.24)}function F(v,w,p,g,c,b=c,u=c,M=!1){h(M?We:$e,v,w,p,g,c,b,u,r.setFromEuler(o.set(0,l()*qe,0)),.36)}function C(v,w,p,g,c=v){n.push(...w,...p,...g),s.setHex(v),f.push(s.r,s.g,s.b,s.r,s.g,s.b),s.setHex(c),f.push(s.r,s.g,s.b)}function y(){const v=new Le;v.setAttribute("position",new ie(n,3)),v.setAttribute("color",new ie(f,3)),v.computeVertexNormals(),v.computeBoundingBox();const w=new N(v,i);return w.castShadow=w.receiveShadow=!0,t.add(w),n.length=f.length=0,w}return{box:k,beam:_,cyl:S,clump:F,triangle:C,finish:y,rng:l,material:i}}const de="windmill.language";function Ke(){if(typeof document>"u")return!1;try{return localStorage.getItem(de)!=="en"}catch{return!0}}let j=Ke();function $t(){j=!j;try{localStorage.setItem(de,j?"zh-CN":"en")}catch{}}function Wt(){return`<button type="button" data-language lang="${j?"en":"zh-CN"}"
    title="${j?"切换到英文":"Switch to Simplified Chinese"}">${j?"English":"简体中文"}</button>`}function ce(t){return j&&Object.hasOwn(re,t)?re[t].zh:j&&Object.hasOwn(K,t)?K[t]:t}function Kt(t){return j?t.endsWith(" interrupted")&&!Object.hasOwn(K,t)?"已打断"+ce(t.slice(0,-12)):ce(t):t}const K={"ONE WAVE":"一波流","DEEP FREEZE":"冰封全场","JUST IN TIME":"千钧一发",MASSACRE:"风雪横扫","Twin Stairs":"双梯夹击","Lower Garden":"下层花园","Upper Garden":"上层花园","Chapel Steps":"礼拜堂台阶","Entrance Hall":"入口大厅",Practice:"练习模式",Keybinds:"按键设置",Staff:"法杖",Robe:"法袍",Trinket:"饰品",Common:"普通",Uncommon:"优秀",Rare:"稀有",Epic:"史诗",Legendary:"传说",Hailspire:"冰雹之锋",Stormcall:"唤风者",Splinter:"碎晶",Moonwell:"月井",Heartwood:"心木",Starweave:"星织",Windcloak:"逐风斗篷",Iceguard:"冰卫",Mistveil:"雾纱",Luckstone:"幸运石","Royal Seal":"王室印玺",Lodestar:"引路星",Snowbell:"雪铃",Riftkey:"裂隙之钥",Afterimage:"残影",Hourglass:"流光沙漏","High Tide":"潮涌",Seafoam:"海沫","Tide Pearl":"潮汐珍珠",Northwind:"北风",Snowdrift:"飞雪",Frostwing:"霜翼",Crowngilt:"鎏金王冠",Kingsilk:"御锦","Sun Coin":"曜日金币",Spellthorn:"魔棘",Nightfall:"夜幕","Soul Vial":"灵魂瓶",Deepwinter:"凛冬",Frostveil:"霜帷",Everice:"永恒之冰","Blizzard damage":"暴风雪伤害","Blizzard radius":"暴风雪半径","Frozen crit chance":"对冻结目标的暴击率","Blizzard mana cost":"暴风雪法力消耗","Max HP":"生命上限","Max mana":"法力上限","Move speed":"移动速度","Barrier strength":"护盾强度","Blink cooldown":"闪现术冷却","Mob gold":"怪物金币","Client fee":"雇主酬金","Magnet radius":"拾取半径","Nova cooldown":"冰霜新星冷却","Blink Reset":"闪现重置",Frostwave:"霜潮","Glacial Stride":"冰川步伐","Bounty Hunter":"赏金猎人","Mana Siphon":"法力虹吸",Permafrost:"永冻","Hit 20 foes in one Blizzard tick to reset Blink. 6s cooldown.":"暴风雪单跳命中 20 名敌人时重置闪现术，冷却 6 秒。","Frost Nova reaches 35% farther.":"冰霜新星半径扩大 35%。","Move 20% faster with Ice Barrier active.":"寒冰护体生效时移动速度提高 20%。","Double gold from elite kills.":"击杀精英获得双倍金币。","Cone of Cold restores 8 mana per frozen foe hit.":"冰锥术每命中一名冻结的敌人，恢复 8 点法力。","Each Blizzard hit has a 10% chance to freeze for 1.2s.":"暴风雪每次命中有 10% 的概率冻结敌人 1.2 秒。",Controls:"操作设置","Close controls":"关闭操作设置","Field guide":"战斗指南","Restore defaults":"恢复默认",Cancel:"取消","Save changes":"保存更改","Select a spell or item, then press a key. Occupied keys swap places.":"选择技能或物品后按下新按键。若按键已占用，将互换绑定。","Press key":"请按键","Movement, camera and interaction controls are fixed.":"移动、视角和交互按键不可修改。","Default keys selected. Save changes to apply them.":"已选用默认按键，保存后生效。","Applied for this session only. Browser storage is unavailable.":"浏览器存储不可用，按键仅在本次游戏中生效。","Mute sound":"静音","Enable sound":"开启声音","Controls & keybinds":"操作与按键设置","Gardens cleared":"花园已肃清","Run ended":"挑战结束",Target:"训练目标",Myrmidon:"侍卫",Defender:"盾卫",Wizard:"巫师",Sorcerer:"术士",Centurion:"百夫长",Slow:"减速术",Frost:"冰霜",Arcane:"奥术",Fleeing:"逃跑中","Fire Shield":"火焰护盾",Enrage:"狂怒",Guard:"防御","Battle Shout":"战斗怒吼",HP:"生命",Mana:"法力","Channel −2s":"引导缩短 2 秒","Channel interrupted":"引导被打断","Ice Block active":"寒冰屏障生效中","Blink blocked · Right-drag to turn":"闪现受阻 · 按住右键转身","Stand still":"请站定施法","On cooldown":"冷却中","Restock in the hub":"请在药铺补充药剂","Frost cooldowns reset":"冰霜技能冷却已重置",Casting:"施法中","Not ready yet":"尚未就绪","Select a target":"请选择目标","Out of range":"超出射程","Out of sight":"视线受阻","Face your target":"请面向目标","Low mana":"法力不足","Stand still to cast":"请站定施法","Aim inside the court":"请瞄准场内","Click to cast":"点击施放",Frostbolt:"寒冰箭",Special:"特殊技能",Blizzard:"暴风雪","Frost Nova":"冰霜新星","Cone of Cold":"冰锥术",Blink:"闪现术","Ice Block":"寒冰屏障","Ice Barrier":"寒冰护体","Ice Lance":"冰枪术","Cold Snap":"急速冷却","Arcane Explosion":"魔爆术","Swiftness Potion":"迅捷药水"};function Xe(){const e=pe(4177),l=new Float32Array(512*512),i=(o,r,m)=>{l[(r%512+512)%512*512+(o%512+512)%512]+=m};for(const[o,r]of[[16,.34],[38,.26],[86,.2],[190,.14]]){const m=Float32Array.from({length:o*o},e);for(let d=0;d<512;d++)for(let h=0;h<512;h++){const k=h/512*o,_=d/512*o,S=Math.floor(k),F=Math.floor(_);let C=k-S,y=_-F;C*=C*(3-2*C),y*=y*(3-2*y);const v=(w,p)=>m[p%o*o+w%o];l[d*512+h]+=r*((v(S,F)*(1-C)+v(S+1,F)*C)*(1-y)+(v(S,F+1)*(1-C)+v(S+1,F+1)*C)*y-.5)}}for(let o=0;o<420;o++){const r=Math.floor(e()*512),m=Math.floor(e()*512),d=1.5+e()*e()*6,h=.1+e()*.2;for(let k=-Math.ceil(d*1.6);k<=d*1.6;k++)for(let _=-Math.ceil(d*1.6);_<=d*1.6;_++){const S=Math.hypot(_,k*1.25)/d;S<1.6&&i(r+_,m+k,S<1?-h*(1-S*S):h*.3*Math.sin((S-1)/.6*Math.PI))}}for(let o=0;o<90;o++){let r=e()*512,m=e()*512;const d=e()*7,h=14+e()*50,k=.05+e()*.09;for(let _=0;_<h;_++)r+=Math.cos(d),m+=Math.sin(d),i(Math.floor(r),Math.floor(m),-k*Math.sin(_/h*Math.PI))}const n=new Uint8Array(512*512*4),f=(o,r)=>l[(r+512)%512*512+(o+512)%512],a=o=>Math.max(0,Math.min(255,127.5+127.5*o));for(let o=0;o<512;o++)for(let r=0;r<512;r++)n.set([a(f(r,o)*1.5),a((f(r+1,o)-f(r-1,o))*2.2),a((f(r,o+1)-f(r,o-1))*2.2),255],4*(o*512+r));const s=new ge(n,512,512);return s.wrapS=s.wrapT=Ue,s.magFilter=Ae,s.minFilter=Te,s.generateMipmaps=s.needsUpdate=!0,s.anisotropy=8,s}let Ye;function Ze(t){return(!t.transparent||t.polygonOffset)&&(!!t.map||!!t.userData.grain)&&!t.alphaTest}function Qe(t){t.uniforms.grainMap={value:Ye??=Xe()},t.vertexShader=`varying vec3 grainPoint;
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
    }`)}const he=new R(-.622,.284,-1).normalize();function Je(t){const e=t.shadow.camera,l=e.far-e.near,i=e.right-e.left;return`
    vec2 spacing=1./shadowMapSize;
    vec2 uv=shadowCoord.xy;
    float z=shadowCoord.z;
    mat2 rotateStep=mat2(-.73737,.67549,-.67549,-.73737);
    vec2 axis=vec2(.87,.49);
    float total=0.,hits=0.;
    for(int j=0;j<10;j++){
      axis=rotateStep*axis;
      vec2 offset=axis*spacing*(.55+float(j)*.91);
      float gap=(z-unpackRGBAToDepth(texture2D(shadowMap,uv+offset)))*${l.toFixed(2)};
      float nearHit=smoothstep(.045,.205,gap);
      total+=min(gap,6.)*nearHit;
      hits+=nearHit;
    }
    float separation=total/max(hits,1.);
    float radius=1.12+min(12.,separation*(.047*shadowMapSize.x/${i.toFixed(2)}));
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
  `}const fe=new WeakSet;function et(t,e){const l=ze.shadowmap_pars_fragment.replace(/#elif defined\( SHADOWMAP_TYPE_PCF_SOFT \)[\s\S]*?(?=#elif defined\( SHADOWMAP_TYPE_VSM \))/,`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
`+Je(e)+`
`);t.traverse(i=>{if(!(i instanceof N)||!i.receiveShadow)return;const n=i.material;if(!(n instanceof Y)||fe.has(n))return;fe.add(n);const f=Ze(n),a=n.onBeforeCompile,s=n.customProgramCacheKey();n.customProgramCacheKey=()=>s+"-morning"+(f?"-grain":""),n.onBeforeCompile=(o,r)=>{a.call(n,o,r),o.fragmentShader=o.fragmentShader.replace("#include <shadowmap_pars_fragment>",l),f&&Qe(o)}})}function Xt(t,e,l=new R(-83,91,23)){et(t,e);const i=l.clone().normalize(),n=new R().crossVectors(e.up,i).normalize(),f=new R().crossVectors(i,n),a=new R,s=e.shadow.camera;return(o,r)=>{const m=r?112:45;s.right!==m&&(Object.assign(s,{left:-m,right:m,top:m,bottom:-m}),s.updateProjectionMatrix());const d=2*m/e.shadow.mapSize.x,h=2*m/e.shadow.mapSize.y;a.set(o.x,o.y+3,o.z-8),e.target.position.copy(a).addScaledVector(n,Math.round(a.dot(n)/d)*d-a.dot(n)).addScaledVector(f,Math.round(a.dot(f)/h)*h-a.dot(f)),e.position.copy(e.target.position).add(l)}}function Yt(t){const e=new Set;t.traverse(l=>{if(!(l instanceof N))return;const i=l.material;if(!(i instanceof Y)||e.has(i))return;e.add(i);const n=i.onBeforeCompile,f=i.customProgramCacheKey();i.customProgramCacheKey=()=>f+"-fibre",i.onBeforeCompile=(a,s)=>{n.call(i,a,s),a.uniforms.skyRim={value:he},a.fragmentShader=`uniform vec3 skyRim;
`+a.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 rimDir=mat3(viewMatrix)*skyRim;
        float edgeLight=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.35);
        float backlight=smoothstep(-.42,.45,dot(normal,rimDir));
        outgoingLight+=vec3(1.,.673,.32)*edgeLight*backlight*(.096+.314*smoothstep(.08,.69,-rimDir.z));
        #include <opaque_fragment>
      `)}})}const Zt=t=>t==="blink"||t==="cone"?.52:t==="snap"?.84:.73,Qt=.36;function Jt(t){let e;for(const l of t.effects)switch(l.name){case"blink":if(!l.blinkCue)return"blink";if(l.blinkCue==="veil")return"veil";break;case"cone":case"lance":case"nova":e=l.name;break;case"shattered":e??="nova";break;case"barrier":e??="guard";break;case"snap":e??="snap";break}return e}const tt=""+new URL("AppleBasket-N94Vw9Gv.glb",import.meta.url).href,at=""+new URL("Axe-CGk0beKG.glb",import.meta.url).href,ot=""+new URL("Banner-DZQwc9LG.glb",import.meta.url).href,nt=""+new URL("Centurion-66c8FQlM.glb",import.meta.url).href,rt=""+new URL("Defender-D826OjTz.glb",import.meta.url).href,it=""+new URL("FireStaff-C06ES9ZQ.glb",import.meta.url).href,st=""+new URL("FlourSack-DJDkgTOa.glb",import.meta.url).href,lt=""+new URL("FrostStaff-DAOzX-j-.glb",import.meta.url).href,ct=""+new URL("Hammer-Boeph6kh.glb",import.meta.url).href,ft=""+new URL("Mallet-CJtbsrtq.glb",import.meta.url).href,mt=""+new URL("Myrmidon-D2PLnEnG.glb",import.meta.url).href,gt=""+new URL("Oar-DA_bHCXa.glb",import.meta.url).href,ut=""+new URL("Pitchfork-OUjxoesv.glb",import.meta.url).href,pt=""+new URL("Shield-D4l_T_PC.glb",import.meta.url).href,dt=""+new URL("Sickle-Dl6X7xCn.glb",import.meta.url).href,ht=""+new URL("Sorcerer-BDPBRbTC.glb",import.meta.url).href,vt=""+new URL("SpellBook-lDuqMPuI.glb",import.meta.url).href,bt=""+new URL("StrawHat-BZdqwBBD.glb",import.meta.url).href,wt=""+new URL("Sword-CHjvaAF9.glb",import.meta.url).href,_t=""+new URL("Wizard-BProoiJV.glb",import.meta.url).href,yt=`
  uniform float playerDepth;
  float coverage(vec3 eye){
    return playerDepth<=0.?1.:smoothstep(.3,.8,eye.z);
  }
`;function xt(t,e){t.uniforms.playerDepth=e,t.fragmentShader=yt+t.fragmentShader.replace("#include <clipping_planes_fragment>",`
    #include <clipping_planes_fragment>
    if(playerDepth>0.){
      float threshold=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
      if(coverage(vViewPosition)<=threshold)discard;
    }`)}function ea(t){return t.armorChill>0||t.cold>0||t.storm>0}const St=`
  vec3 chilledColor(vec3 paint) {
    float lightness = dot(paint, vec3(.30, .59, .11));
    vec3 blue = vec3(.006, .05, .2) + lightness * vec3(.13, .66, 1.72);
    return mix(paint * vec3(.5, .8, 1.3), blue, .74);
  }
`,Mt=`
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
`,H=[[0,0,0],[.15,.36,0],[-.15,.36,0],[.32,.72,0],[-.32,.72,0]],ta=["Body","ThighL","ThighR","UpperL","UpperR","Head","ShinL","ShinR","ForeL","ForeR","Cape"],X=[...H,H[0],[.18,.204,0],[-.18,.204,0],[.365,.585,0],[-.365,.585,0],H[0],H[0],H[0]],kt=[0,0,0,0,0,0,1,2,3,4,0,4,3],O=X.length*3,I=O+2;function Ct(t){const e=[];t.updateMatrixWorld(!0),t.traverse(n=>{n instanceof N&&e.push(n)});for(const n of e)n.geometry.applyMatrix4(n.matrixWorld);const l=e.find(n=>!n.name.includes("_lod"))??e[0],i=e.find(n=>n.name.includes("_lod"))??l;return{near:l.geometry,far:i.geometry,material:l.material,farMaterial:i.material}}let zt;const aa=()=>zt??=Bt();async function Bt(){const t=Object.assign({"../../models/bestiary/AppleBasket.glb":tt,"../../models/bestiary/Axe.glb":at,"../../models/bestiary/Banner.glb":ot,"../../models/bestiary/Centurion.glb":nt,"../../models/bestiary/Defender.glb":rt,"../../models/bestiary/FireStaff.glb":it,"../../models/bestiary/FlourSack.glb":st,"../../models/bestiary/FrostStaff.glb":lt,"../../models/bestiary/Hammer.glb":ct,"../../models/bestiary/Mallet.glb":ft,"../../models/bestiary/Myrmidon.glb":mt,"../../models/bestiary/Oar.glb":gt,"../../models/bestiary/Pitchfork.glb":ut,"../../models/bestiary/Shield.glb":pt,"../../models/bestiary/Sickle.glb":dt,"../../models/bestiary/Sorcerer.glb":ht,"../../models/bestiary/SpellBook.glb":vt,"../../models/bestiary/StrawHat.glb":bt,"../../models/bestiary/Sword.glb":wt,"../../models/bestiary/Wizard.glb":_t}),e=new Be;return new Map(await Promise.all(Object.entries(t).map(async([l,i])=>[l.split("/").pop().slice(0,-4),Ct((await e.loadAsync(i)).scene)])))}const U=(t,e,l,i)=>({rim:new R(...t),shadow:new R(...e),edge:l,lift:i}),Ft={town:U([1,.72,.42],[1,.95,.9],.25,.02),meadow:U([1,.78,.42],[1,.92,.8],.4,.035),rift:U([.42,.78,1],[.86,.9,1.2],.95,.12),abbey:U([1,.84,.56],[1,.94,1.08],.85,.11),sunstep:U([1,.86,.5],[.8,1,1.08],.95,.18),cinderwatch:U([.36,.95,1],[.5,1,1.3],1.15,.19)},Pt=`
  varying float vTall;
  uniform vec3 rimTint, shadowTint;
  uniform vec2 reliefPower;
  ${St}
  ${Mt}
  varying vec3 vBind;
  varying vec3 vUpward;
  varying vec4 vDye;
  varying vec4 vState;
  uniform vec3 skyRim;
`,W=`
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
    diffuseColor.rgb*=1.+dark*reliefPower.y*14.*(.35+.65*high);
    diffuseColor.rgb+=shadowTint*dark*reliefPower.y*(.25+.75*high);
    diffuseColor.rgb*=mix(1.-reliefPower.y*3.,1.+reliefPower.y,high);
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
`,ve=(t,e)=>`
      ${t?"attribute vec4 _bones; attribute vec4 _weights;":""}
      ${e?"attribute vec2 _jointGlow;":"attribute vec2 _feet; attribute vec2 _arms;"}
      mat4 joint(int i){
        int row=gl_InstanceID;
        vec4 a=texelFetch(table,ivec2(i*3,row),0);
        vec4 b=texelFetch(table,ivec2(i*3+1,row),0);
        vec4 c=texelFetch(table,ivec2(i*3+2,row),0);
        return mat4(a.x,b.x,c.x,0.,a.y,b.y,c.y,0.,a.z,b.z,c.z,0.,a.w,b.w,c.w,1.);
      }`,be=(t,e)=>t?`
      mat4 rig = joint(int(_bones.x)) * _weights.x;
      if (_weights.y>0.) rig+=joint(int(_bones.y))*_weights.y;
      if (_weights.z>0.) rig+=joint(int(_bones.z))*_weights.z;
      if (_weights.w>0.) rig+=joint(int(_bones.w))*_weights.w;
`:e?`
      mat4 rig=joint(int(_jointGlow.x+.5));
`:`
      float trunk=max(0.,1.-_feet.x-_feet.y-_arms.x-_arms.y);
      mat4 rig=joint(0)*trunk;
      if(_feet.x>.002)rig+=joint(1)*_feet.x;
      if(_feet.y>.002)rig+=joint(2)*_feet.y;
      if(_arms.x>.002)rig+=joint(3)*_arms.x;
      if(_arms.y>.002)rig+=joint(4)*_arms.y;`;function Dt(t,e,l){const i=new Ne({depthPacking:Ve});return i.customProgramCacheKey=()=>"bestiary-shadow-"+e+l,i.onBeforeCompile=n=>{n.uniforms.table=t,n.vertexShader=`uniform highp sampler2D table;
`+ve(e,l)+`
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        ${be(e,l)}
        transformed=(rig*vec4(transformed,1.)).xyz;`)},i}function Rt(t,e,l,i,n){const f=Ft[n],a=t.clone(),s=i&&t.vertexColors,o=s&&!!a.map;s||(a.metalness=.42),a.normalScale.set(.9,.9),a.vertexColors=s;for(const r of[a.map,a.normalMap])r&&(r.anisotropy=4);return a.customProgramCacheKey=()=>"bestiary-"+i+!!a.normalMap+s+o,a.onBeforeCompile=r=>{xt(r,e),r.uniforms.skyRim={value:he},r.uniforms.table=l,r.uniforms.rimTint={value:f.rim},r.uniforms.shadowTint={value:f.shadow},r.uniforms.reliefPower={value:new Ie(f.edge,f.lift)},r.vertexShader=`
      uniform highp sampler2D table;
      varying vec4 vDye;
      varying vec4 vState;
      varying float vTall;
      varying vec3 vBind;
      varying vec3 vUpward;
      ${i?ve(o,s)+(s?"varying float vGlow;":""):""}
      ${r.vertexShader}`,i&&(r.vertexShader=r.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
`+be(o,s)+(s?`
vGlow=_jointGlow.y;`:"")).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=normalize(mat3(rig)*objectNormal);`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed=(rig*vec4(transformed,1.)).xyz;`)),r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vTall=${i?"position.y":".8"};
      vBind=position;
      vUpward=objectNormal;
      vDye=texelFetch(table,ivec2(${O},gl_InstanceID),0);
      vState=texelFetch(table,ivec2(${O+1},gl_InstanceID),0);`);const m=o?W.replace("#include <map_fragment>",`
      if (vMapUv.x >= 0.) {
        #include <map_fragment>
      }`).replace("float glowMask=0.;","float glowMask=vGlow;").replace(/#ifdef USE_ROUGHNESSMAP[\s\S]*?#endif/,`
        vec3 pigment=diffuseColor.rgb;
        float brightness=max(max(pigment.r,pigment.g),pigment.b);
        float saturation=brightness-min(min(pigment.r,pigment.g),pigment.b);
        if(vMapUv.x>=0.) glowMask+=smoothstep(.39,.86,brightness)*smoothstep(.29,.66,saturation)*.61;`):W.replace("float glowMask=0.;","float glowMask=vGlow;");r.fragmentShader=Pt+(s?`varying float vGlow;
`:"")+r.fragmentShader.replace("#include <color_fragment>",s?"":"#include <color_fragment>").replace("#include <map_fragment>",s?`#include <color_fragment>
`+m:W).replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        if(vState.w<=0.)totalEmissiveRadiance+=diffuseColor.rgb*mix(glowMask*.85+.045,.13+.1*glowMask,iced);`).replace("#include <opaque_fragment>",`
        // The same warm sky rim that separates the hero from the ground.
        float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);
        float lit=smoothstep(-.42,.45,dot(normal,mat3(viewMatrix)*skyRim));
        outgoingLight+=mix(rimTint*reliefPower.x,vec3(.42,.86,1.25),iced)*rim*(.2+.8*lit);
        // Signed state shares the existing per-instance texture with collapse progress.
        if(vState.w<0.)outgoingLight+=vec3(1.54,.89,.19)*smoothstep(.04,.62,rim);
        if(vState.w>1.){
          float grain=sin(vBind.x*24.+sin(vBind.z*29.))*sin(vBind.y*26.);
          float edge=.15+.37*clamp(vTall,0.,1.85)+grain*.105-(vState.w-1.);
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
        #include <opaque_fragment>`),o&&(r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_maps>",`
        if (vMapUv.x>=0.) {
          #include <normal_fragment_maps>
        }`).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=vMapUv.x<0. ? .48 : clamp(roughnessFactor,.42,.95);
        roughnessFactor=mix(roughnessFactor,.2+.45*rime,iced);`).replace("#include <metalnessmap_fragment>",`
        #include <metalnessmap_fragment>
        metalnessFactor=vMapUv.x<0. ? .2 : metalnessFactor*.35;`))},a}function we(t,e,l,i,n,f,a="town"){const s=new Float32Array(I*4*i),o=new ge(s,I,i,He,Ee),r={value:o},m=new Ge(e,Rt(l,n,r,f,a),i),d=new ue;for(let h=0;h<i;h++)m.setMatrixAt(h,d);if(f||m.instanceMatrix.setUsage(Oe),m.count=0,m.frustumCulled=!1,m.castShadow=m.receiveShadow=!0,f){const h=l.vertexColors;m.customDepthMaterial=Dt(r,h&&!!l.map,h)}return t.add(m),{mesh:m,data:s,texture:o}}function _e({mesh:t,data:e},l,i,n,f=+!n){const a=(t.count*I+O)*4;e[a]=l?.r??0,e[a+1]=l?.g??0,e[a+2]=l?.b??0,e[a+3]=i,e[a+4]=n?.r??0,e[a+5]=n?.g??0,e[a+6]=n?.b??0,e[a+7]=f}function ye(t){for(const{mesh:e,texture:l}of t)e.visible=e.count>0,e.visible&&(l.needsUpdate=e.instanceMatrix.needsUpdate=!0)}function oa(t,e,l,i,n="town"){const f=[[e.near,e.material],[e.far,e.farMaterial]].map(([a,s])=>we(t,a,s,l,i,!0,n));return{begin(){for(const{mesh:a}of f)a.count=0},add(a,s,o,r,m,d=+!m){const h=f[+s],{mesh:k,data:_}=h,S=e.near.hasAttribute("_bones")?X.length:e.near.hasAttribute("_jointGlow")?6:5;for(let F=0;F<S;F++){const C=a[F]?F:kt[F],y=a[C].elements,[v,w,p]=X[C];let g=(k.count*I+F*3)*4;for(let c=0;c<3;c++,g+=4)_[g]=y[c],_[g+1]=y[4+c],_[g+2]=y[8+c],_[g+3]=y[12+c]-y[c]*v-y[4+c]*w-y[8+c]*p}_e(h,o,r,m,d),k.count++},end(){ye(f)}}}function na(t,e,l,i){const n=[[e.near,e.material],[e.far,e.farMaterial]].map(([f,a])=>we(t,f,a,l,i,!1));return{begin(){for(const{mesh:f}of n)f.count=0},add(f,a,s,o,r,m=+!r){const d=n[+a];d.mesh.setMatrixAt(d.mesh.count,f),_e(d,s,o,r,m),d.mesh.count++},end(){ye(n)}}}const Lt=[-.2,-.24,.16],E=[-.24,Math.PI/2,.58],L=(t,e=[.62,0,.2])=>({prop:t,joint:4,at:Lt,turn:e}),ra={Myrmidon:[L("Axe",E)],Defender:[L("Sword"),{prop:"Shield",joint:3,at:[.2,-.2,.3],turn:[0,.16,0]}],Wizard:[L("FireStaff")],Sorcerer:[L("FrostStaff")],Centurion:[{...L("Hammer",E),at:[-.16,-.1,.18]}]},me={prop:"StrawHat",joint:0,at:[0,1.5,-.05],turn:[-.12,0,0],dye:!0},ia={miller:{tool:L("Mallet",E),loads:[{prop:"FlourSack",joint:0,at:[0,.34,-.44],turn:[.08,Math.PI,0]}]},picker:{tool:L("Sickle",E),loads:[{prop:"AppleBasket",joint:0,at:[0,.32,-.44],turn:[.08,Math.PI,0]}]},boatman:{tool:L("Oar",E),loads:[me]},reaper:{tool:L("Pitchfork",[.5,0,.2]),loads:[me]},warden:{loads:[]},captain:{loads:[{prop:"Banner",joint:0,at:[.1,.4,-.42],turn:[-.1,0,-.08]}]},caller:{loads:[{prop:"SpellBook",joint:0,at:[0,.3,-.42],turn:[0,Math.PI,0]}]}},sa=t=>new ue().compose(new R(...t.at),new G().setFromEuler(new Z(...t.turn,"YXZ")),new R(1,1,1));function la(t,e,l=1,i=l){const n=new Map;t.rotation.order="YXZ";for(const[p,g]of Object.entries({Chest:0,Head:0,...e})){const c=t.getObjectByName(p);if(!c?.parent)continue;const b=c.parent.getWorldQuaternion(new G);n.set(p,{bone:c,frame:b,inverse:b.clone().invert(),clip:c.quaternion.clone(),follow:Array.isArray(g)?g:[g,g,0]})}const f=new G,a=new Z;function s(p,g,c,b){const u=n.get(p);u&&(f.setFromEuler(a.set(g,c,b)).multiply(u.frame).premultiply(u.inverse),u.bone.quaternion.premultiply(f))}const o=(p,g)=>{let c=0,b=0;return{step(u,M){for(let z=M;z>0;z-=1/120){const B=Math.min(.008333333333333333,z);b+=(p*(u-c)-g*b)*B,c+=b*B}return c},kick(u){b+=u},reset(){c=b=0}}},r=o(120,17),m=o(110,16),d=o(70,8.5),h=o(75,8),k=o(420,24),_=o(260,18),S=o(260,18),F=[r,m,d,h,k,_,S];let C=0,y=0,v=!1,w=0;return{reset(p){for(const g of F)g.reset();y=p,v=!1,C=0},hurt({effects:p,maxHP:g},c){let b=0,u=0,M=0,z=!1;for(const x of p){if(x.name!=="hurt"||x.periodic||!(x.amount||x.absorbed))continue;z=!0;const D=(x.amount??0)+.35*(x.absorbed??0);M+=D,b-=D*(x.incoming===void 0?-1:Math.cos(x.incoming+c)),u+=D*(x.incoming===void 0?0:Math.sin(x.incoming+c))}if(!z||C>0)return 0;C=.32;const B=Math.min(1,.7+4*M/g),P=Math.hypot(b,u);return _.kick(-11*B*(P?b/P:1)),S.kick(-11*B*(P?u/P:0)),B},release(){for(const{bone:p,clip:g}of n.values())p.quaternion.copy(g)},apply({yaw:p,vy:g,up:c},b,u,M,z,B){for(const{bone:A,clip:$}of n.values())$.copy(A.quaternion);const P=Math.atan2(Math.sin(p-y),Math.cos(p-y));y=p;const x=u>0?T.clamp(P/u,-7,7):0;c&&(w=g),v!==c&&(v=c,k.kick(v?1.5:T.clamp(w*.34,-3.2,-1.2)));const D=T.clamp(M/7,-1,1.4),Q=T.clamp(z/7,-1,1),J=1-.75*Math.min(1,B),ee=r.step(D*.105,u)*J,te=m.step(Q*.06+x*D*.022,u)*J;C=Math.max(0,C-u);const ae=1-.45*Math.min(1,B),V=_.step(0,u)*ae,q=S.step(0,u)*ae;t.rotation.x=V*.38*i,t.rotation.z=q*.38*i;const xe=v?T.clamp(-g*.035,-.12,.34):0,Se=d.step(D*.2+xe,u),oe=h.step(Q*.17+x*.032,u),ne=.022*Math.sin(b*1.7)+.014*Math.sin(b*2.9+1.3);s("Chest",ee*l+V*i,0,te*l+q*i),s("Head",-ee*.62*l+V*.45*i,0,-te*.7*l+q*.45*i);for(const[A,$]of n)if(A!=="Chest"&&A!=="Head"){const[Me,ke,Ce]=$.follow;s(A,Math.max(-.07,Se+ne)*Me,oe*Ce,(oe+ne*.6)*ke)}return k.step(0,u)}}}export{ia as A,ea as B,na as C,sa as D,aa as E,Kt as F,$t as G,Jt as H,Yt as I,Zt as a,Qt as b,Gt as c,pe as d,It as e,Ht as f,Ot as g,Et as h,Vt as i,ta as j,et as k,ce as l,he as m,Wt as n,Tt as o,la as p,yt as q,Nt as r,Xt as s,qe as t,xt as u,St as v,qt as w,ra as x,oa as y,j as z};
