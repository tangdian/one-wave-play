import{aY as kt,aZ as Mt,a_ as St,a$ as Lt,R as Pt,aw as Fe,aa as Re,au as He,b0 as Me,aR as Tt,z as fe,a9 as pe,aq as Ct,b1 as At,ap as jt,B as O,ab as de,A as Ie,a8 as Ue,af as ee,ae as Oe,am as Bt,a6 as me,al as Dt,a7 as he,an as ve,a as ot,ad as _e,ah as zt,aj as Nt,ac as ge,ai as xe,ag as be,b2 as Et,y as qt,l as Ft,ak as Rt,b3 as Ht,b4 as It,ay as Ut,b5 as Ot,ar as te,p as _t,m as Vt,b6 as Gt,b7 as Xt,h as Yt,b8 as Ve,d as Se,r as nt,j as Kt,S as Ge}from"./enemies-DnCm-kCn.js";import{m as Te,p as A,s as Jt}from"./spell-art-Dk3l_bag.js";import{S as Wt,F as Qt}from"./three-renderer-C9Wml-GL.js";import{b as rt,a as Z,f as Zt,g as st}from"./windmill-D1x19VsP.js";import{dd as ea,a as V,cJ as it,cy as Le,b as ye,n as ta,H as aa,U as Xe,m as oa,g as I,ak as na}from"./three-core-rPrUbU8l.js";import{s as ra,l as C}from"./light-PrLqcpvD.js";import{z as _}from"./i18n-CrIKOl8l.js";import{m as sa}from"./town-paving-CxUqtTYU.js";import{b8 as ia}from"./scene-D5jjdCly.js";import{t as ca,c as la,k as ua}from"./choose-gear-MXQ6YTuQ.js";import{F as re,l as fa,J as z,aB as ct,G as lt,O as pa,P as da,N as ae,_ as $e,aC as Ye,ah as ut,S as oe,aD as ma,R as ha,aE as va,Q as ga,aF as xa,aG as ba,aH as ya,K as we}from"./journey-B1JkDeYK.js";import{o as $a}from"./orientation-BKA07gO9.js";import{m as Pe}from"./heroic-BQSvgPR4.js";import{r as wa,c as Ke}from"./expedition-B1qluN5Z.js";import{m as k}from"./symbols-DoW87Ctf.js";import{c as ft,a as pt,b as dt,r as mt,m as ka,p as Ma,i as Sa,k as La,s as Pa,h as Ta}from"./10-aurora-lake-D441ui4_.js";import{b as ke,d as Je,e as We,c as Qe,h as Ca}from"./stages-DpJmewd8.js";import{i as Ze}from"./types-DDVZjXde.js";import{b as Aa}from"./encounter-81ylQMPG.js";function ja(){let e=1,t=0,o=0,a=0,i=0,r=2;function s(){e=1,t=o=i=a=0,r=2}return{reset:s,get scale(){return e},frame(c,n){if(c<=0||c>=.15||(t+=c,o++,t<1))return 0;const f=Math.round(o/t);return t=o=0,n&&r<=0?(a=f<54?a+1:0,i=f>=58?i+1:0,(a>=2&&e>.75||i>=5&&e<1)&&(e+=a>=2?-.125:.125,r=3,a=i=0)):r>0&&r--,f}}}const Ba=!0;function fo(){const e=document.createElement("button");e.id="quality",e.className="glass",e.style.cssText="font-variant-numeric:tabular-nums;min-width:125px;justify-content:center;color:#ffe1a5",document.querySelector("nav").prepend(e);const t=document.createElement("button");t.id="lightMode",t.className="glass",t.onclick=ra,e.after(t);const o=["auto","native","fine","speed"],a=new URLSearchParams(location.search);let i=Math.max(0,o.indexOf(a.get("quality")??"auto"));const r=ja();window.addEventListener("resize",r.reset);let s=0;function c(){return i===1?1:i===2?1.25:i===3?.72:r.scale}function n(){const f=(_?["自动","原生","高清","流畅"]:["Auto","Native","Fine","Speed"])[i],p=Math.round(c()*100)+"%";e.innerHTML=(_?"画质":"Graphics")+"<span>"+f+(i===0&&c()<1?" "+p:"")+(s?" · "+s+" FPS":"")+" ⇄</span>",e.title=p,t.innerHTML=(_?"轻量画质":"Light scenery")+"<span>"+(C?_?"开":"On":_?"关":"Off")+" ⇄</span>",t.title=_?"减少模型细节，手机更流畅。切换后重开本关":"Simpler models for phones. Restarts the stage"}return e.onclick=()=>{i=(i+1)%o.length,r.reset();const f=new URL(location.href);f.searchParams.set("quality",o[i]),history.replaceState(null,"",f),e.blur(),n()},n(),{scale:c,label:n,tick(f){const p=r.frame(f,i===0);p&&(s=p,n())}}}const Da={mage:[["冰枪术","Ice Lance"],["暴风雪","Blizzard"],["冰霜新星","Frost Nova"],["闪现术","Blink"],["寒冰护体","Ice Barrier"],["寒冰屏障","Ice Block"],["冰锥术","Cone of Cold"],["急速冷却","Cold Snap"]]};let R;function po(e=Ut,t=[]){R=vt(e,t)}function mo(e){const t=St(a=>e.includes(a)),o=vt(t,e);return{hp:t.hp,spells:Lt.map(a=>{const{name:i,detail:r,text:s,art:c}=o[a];return{id:a,name:i,detail:r,description:s,icon:Te(c)}})}}function Ce(e,t){const o=Ft[e][t];return" "+o.name+" · "+o.description}function ho(e=Ot,t=[],o=!1,a=0){R=ht(e,t,o,a)}function vo(e){const t=kt(a=>e.includes(a)),o=ht(t,e);return{hp:t.hp,spells:Mt.map(a=>{const{name:i,detail:r,text:s,art:c}=o[a];return{id:a,name:i,detail:r,description:s,icon:Te(c)}})}}function ht(e,t,o=!1,a=0){const i=f=>Math.round(f*100)+"%",r=e.judgment,s={[ve]:{name:"正义之锤",detail:"开局自动攻击 · 按键开关",text:"前方 180°（含正左、正右）有已参战的敌人进入攻击范围时，每 0.5 秒自动挥锤，横扫周围已参战的敌人。"+(o?"敌人越少，挥锤和神圣风暴对生命不超过 30% 的敌人伤害越高，最多翻倍。":"普通整图和英雄副本中，命中 3、2、1 个目标时，挥锤基础伤害分别提高 15%、30%、45%。")+"每 3 次命中触发一次重击，获得 1 颗圣能。可以边走边施放其他技能。"+(e.ride.mountedCombat?"骑马时也能自动攻击。":"骑马时暂停，下马后继续。"),art:["#ffd36b","#6e4210",A.swing]},[he]:{name:"神圣风暴",detail:`2 颗圣能 · ${e.storm.cd} 秒冷却`,text:`横扫周围 ${e.storm.radius} 码${e.ride.mountedCombat?"（骑马时 "+Math.min(12,e.storm.radius*1.5)+" 码）":""}，每命中 1 个敌人回血 1%，最多 ${i(e.storm.maxHeal)}。每击杀 5 个敌人返还 1 颗圣能，最多 2 颗。`,art:["#fff2a8","#b06a12",A.immune]},[Dt]:{name:"荣耀圣令",detail:"1 颗圣能 · 1 秒冷却",text:`立即恢复 ${i(e.mercy.heal)} 最大生命。`+(a?`过量治疗转成 6 秒护盾，最多 ${a} 点。满血也可施放。`:"满血时不消耗圣能。"),art:["#c8ffd4","#1f7a4a",A.mercy]},[me]:{name:"奉献",detail:"2 颗圣能 · 8 秒冷却",text:`脚下 ${e.hallow.radius} 码内灼烧敌人 ${e.hallow.time} 秒。站在圣地内，每次重击额外获得 1 颗圣能。`,art:["#ffe08a","#8a5a10",A.hallow]},[Oe]:{name:"复仇之怒",detail:`${e.wings.cost} 颗圣能 · ${e.wings.cd} 秒冷却`,text:`展开双翼 ${e.wings.time} 秒，下一锤重击。普攻范围扩大，普攻和风暴增伤 30%。重击多得 1 颗圣能，风暴只花 1 颗。开翼后每消耗 1 颗圣能，巨锤强化 1 层，最多 ${r.max} 层。再按一次免费施放天国审判，结束双翼并砸向脚下。到期自动落锤。对周围 ${r.radius} 码内已参战的敌人造成 ${r.damage} 点基础伤害。每层伤害 +${r.perLevel}、半径 +1 码，满层 ${Bt(r)} 点、${r.radius+r.max} 码。`,art:["#fff0b8","#a86a12",A.judgment]},[ee]:{name:"神圣战马",detail:`${e.ride.charges} 次充能 · 每 ${e.ride.cd} 秒恢复 1 次`,text:`骑马 ${e.ride.time} 秒，移速翻倍，撞倒沿途敌人。仍会受伤。再按一次提前下马。`,art:["#ffcf73","#8a3d10",A.steed]},[Ue]:{name:"复仇者之盾",detail:`${e.toss.cd} 秒冷却`,text:`向 28 码内的敌人投掷飞盾，最多弹射 ${e.toss.targets} 个目标，沉默法师 ${e.toss.silence} 秒。命中至少 3 个目标获得 1 颗圣能。`,art:["#8fd0ff","#1f3f8f",A.toss]}},c=(f,p,m)=>{t.includes(p)&&(s[f].text+=" "+m)};e.storm.wingHeal>e.storm.maxHeal&&(s[he].text+=" 复仇之怒期间，单次回血上限提高到 "+i(e.storm.wingHeal)+"。"),o&&(s[Ue].text+=" 拉齐后，未选目标时优先沉默最远的施法者，让它靠近。遇到破阵重击则优先打断。打断或在重击落下时站在圈外，都会反击红圈内的敌人，基础伤害等于满层巨锤。"),c(ee,"fire","沿路留下 4 秒圣火，拉齐或首杀后灼烧追兵。"),c(ee,"stampede","下马时，骑兵把前方两侧的普通敌人推向中间。"),c(me,"shelter","最大生命提高 20%，站在奉献内减伤 12%。"),c(me,"fortress","主动施放时，圣盾打击周围 10 码内已参战的敌人，并沉默施法者。"),c(ve,"verdict","重击伤害提高 50%，挥锤范围扩大 1 码。"),c(ve,"wave","重击向前打出一道 11 码的圣光，贯穿沿途敌人。"),c(Oe,"angel","天国审判额外向范围外最多两群敌人各落一把小锤。");const n=ot(t,"paladin");return n!==void 0&&(s[n===2?he:ee].text+=Ce("paladin",n)),s}function vt(e,t){const o={[be]:{name:"抡人",detail:`按住抡 · 松手扔 · ${e.grab.cd} 秒冷却`,text:`抓起身边的敌人旋转，扫中敌人可获得怒气，期间仍会受伤。松手将目标扔出，最远 ${e.grab.range} 码，沿途的敌人也会被卷过去。`,art:["#e7b27a","#5a2f16",A.grab]},[xe]:{name:"硬扛",detail:`持续 ${e.brace.time} 秒 · ${e.brace.cd} 秒冷却`,text:"受到的伤害降低 70%，仍能积攒怒气。适合在敌群中蓄力飞扑。",art:["#c9d0d6","#3f4a55",A.brace]},[Rt]:{name:"挥爪",detail:"开局自动攻击 · 按键开关",text:"前方 180°（含正左、正右）有已参战的敌人进入攻击范围时，自动挥爪横扫周围。每命中一个敌人积攒怒气并恢复 0.3% 最大生命，最多计 6 个。普通整图和英雄副本中，剩下的敌人越少，挥爪越重，每次命中获得的怒气也越多。",art:["#f3dfb8","#5b4028",A.claw]},[ge]:{name:"飞扑",detail:"按住蓄力 · 松手起跳",text:`按住飞扑，怒气不足时仍可移动和挥爪。攒够 ${se(e.rage.least*100)} 点怒气自动蓄力。冲锋或腾空时，可提前按住，落地再蓄力。蓄力越久，跳得越远，伤害和范围越大。蓄力时会挨打，腾空后可躲避攻击。落点中心伤害最高，砸中越多，回血越多。`,art:["#ffc24d","#7a3a10",A.leap]},[Nt]:{name:"咆哮",detail:`${e.roar.cd} 秒冷却`,text:`引来周围 ${e.roar.range} 码内能听到咆哮的敌人，迫使远处的法师停止施法并靠近。每引来一队获得 13 点怒气。移动中可用。`,art:["#ff9a4d","#6b2412",A.roar]},[zt]:{name:"野性冲锋",detail:`${e.dash.cd} 秒冷却`,text:`向前冲锋最多 ${e.dash.range} 码，选中前方射程内可见的敌人时冲向目标。目标迎面靠近时收步接敌，遇墙或密集敌群时提前停下。对落点周围的敌人造成 ${e.dash.damage} 点基础伤害，击倒普通敌人 0.8 秒，获得 10 点怒气。`,art:["#ffad5c","#7a3310","move"]},[_e]:{name:"狂暴回复",detail:`${e.regen.cost*100} 怒气 · ${e.regen.cd} 秒冷却`,text:`在 ${e.regen.time} 秒内持续恢复 ${Math.round(e.regen.heal*100)}% 最大生命。移动与施法中均可用，与飞扑共享怒气。`,art:["#94f59f","#1e6637","health"]}};for(const[i,r]of Et.bear.entries())for(const[s,,,c]of r.nodes){if(!t.includes(s))continue;const n=s==="pain"?_e:[ge,xe,be][i];o[n].text+=" "+c}const a=ot(t,"bear");return a!==void 0&&(o[a===0?xe:a===1?ge:be].text+=Ce("bear",a)),o}function et(e,t,o=!0){return R?.[t]?R[t].name:t===qt?o?"迅捷药剂":"Swiftness Potion":Da[e][Me.indexOf(t)][o?0:1]}const se=e=>+e.toFixed(2);function go(e,t,o=!0){if(R){const n=R;return Me.filter(f=>n[f]).map(f=>({id:f,name:et(e,f,o),detail:n[f].detail,description:n[f].text}))}const{mage:a}=Pt,i=se(t.radius),r=se(t.range),s=t.extra("Permafrost")?1:0,c=[o?`面朝目标发射冰枪，射程 ${a.range} 码。命中造成 ${t.primary} 点伤害。冻结时造成三倍伤害并破冰。普通整图和英雄副本中，对生命不超过 40% 的敌人额外造成两倍基础伤害。可边跑边打，按住连发。`:`Face a target within ${a.range} yd. Fire on the move for ${t.primary}. Triple damage against frozen targets breaks the freeze. In full normal and heroic maps, Ice Lance adds twice its base damage at or below 40% enemy health. Hold to repeat.`,o?`按键瞄准，左键或再按一次落雪。半径 ${i} 码，站定引导 ${a.time} 秒，每秒造成 ${t.area} 伤害并减速 ${t.slow}%（精英 ${t.eliteSlow}%），持续 ${t.chill} 秒。引导中可预瞄。移动取消，直接受伤扣 2 秒引导。`:`Aim, then click or press again. Deal ${t.area} every ${a.tick}s within ${i} yd and slow by ${t.slow}% (${t.eliteSlow}% on elites) for ${t.chill}s per tick. Channel for ${a.time}s. Aim the next storm while channeling. Movement cancels. Direct damage cuts 2s.`,o?`对周围 ${r} 码内的敌人造成 ${t.nova} 点伤害，定身 ${a.freeze} 秒（精英 ${He(!0)} 秒）。敌人仍能近身攻击和施法，趁机跑开。`:`Deal ${t.nova} and root enemies within ${r} yd for ${a.freeze}s (${He(!0)}s for elites). They can still swing and cast. Move away.`,o?`沿角色朝向闪现 ${a.blink} 码，解除减速和眩晕，遇墙停下。前方不足 1 码时不消耗。寒冰屏障结束前 ${Fe} 秒内可预按闪现术，屏障解除时尝试闪现。`:`Blink up to ${a.blink} yd forward, clearing slows and daze. Stops at walls. No cost or cooldown if blocked within 1 yd. Press within ${Fe}s before Ice Block ends to attempt Blink on exit without cancelling the block.`,o?`吸收 ${t.shield} 点伤害，最多持续 ${a.barrier} 秒。护盾存在时免疫眩晕和减速。`:`Absorb ${t.shield} damage for up to ${a.barrier}s and ignore slows and daze.`,o?`原地免疫伤害 ${a.block} 秒，保留仇恨。术士仍会施法，命中时才判定免疫。再按一次提前解除。`:`Keep aggro and become immune for ${a.block}s. Casters keep casting. Immunity is checked on impact. Press again to exit early.`,o?`瞬发，向面前 ${a.coneAngle}°、${Re} 码内的敌人吹风，造成 ${t.cone} 点伤害，减速 ${t.coneSlow}%，持续 ${t.cold} 秒。移动和跳跃中可用。新手探索中可打断读条，封锁同系法术 10 秒。`:`Instant. Deal ${t.cone} in a ${a.coneAngle}° cone up to ${Re} yd ahead and slow by ${t.coneSlow}% for ${t.cold}s. Usable while moving. In chapters, interrupt casts and lock that school for 10s.`,o?"重置冰霜新星、冰锥术、寒冰护体和寒冰屏障的冷却。寒冰屏障或暴风雪引导期间也能使用。闪现术不受影响。全部就绪时不消耗。":"Reset Nova, Cone, Barrier and Block, even during Ice Block or Blizzard. Excludes Blink. Only spent if a spell is cooling down."];return Me.map((n,f)=>{const p=se(t.cd[n]),m=p?p>=60&&p%60===0?p/60+(o?" 分钟冷却":" min cooldown"):p+(o?" 秒冷却":"s cooldown"):o?"无冷却":"No cooldown",d=(Tt[n]?.mana??0)+(o?" 法力":" mana")+" · "+m,h=et(e,n,o);let l=c[f];if(n===fe&&t.fingers&&(l+=o?` 消耗 1 层寒冰指改发冰霜射线，长 ${te.length} 码、宽 ${te.width} 码。对沿途所有可见敌人造成三倍碎冰伤害，不递减，不破冰。`:` Spend one stack of Fingers of Frost to fire a ${te.length}-yd Frost Ray, ${te.width} yd wide. It hits every foe in line of sight along its path for triple shatter damage without falloff or breaking freeze.`),n===pe&&t.frozenOrb&&(l+=o?" 同时向前推出持续 6 秒的寒冰宝珠，遇怪减速停留，持续造成范围减速伤害并积攒寒冰指。":" Also launches a 6s Frozen Orb that slows on contact, pulses AoE damage and grants Fingers of Frost."),n===Ct){const{attackDelay:x,duration:M}=At;t.barrierNova&&(l+=o?" 破盾冰环会在护盾被击破时自动释放一次免费冰环，不影响手动冷却。":" A broken Barrier releases a free Nova without affecting its cooldown."),t.armorSlow&&(l+=o?` 冰甲术会使近战命中你的敌人移速降低 ${t.armorSlow}%，攻击间隔延长 ${x*100}%，持续 ${M} 秒。有无护盾均可触发。`:` Passive Ice Armor chills melee attackers for ${M}s, slowing movement by ${t.armorSlow}% and extending attack intervals by ${x*100}%, with or without Barrier.`),t.extra("Glacial Stride")&&(l+=o?"护盾存在时移速提高 20%。":" Move 20% faster while protected.")}if(n===jt&&t.barrierNova&&(l+=o?" 若近战围攻足以击破冰盾，屏障解除时先在原地触发冰霜新星，再执行预按的闪现。":" If melee pressure breaks Barrier, Nova fires before a buffered Blink."),!t.learned(n)){const x=Ht(It[n]);l=(o?"通关新手探索第 "+x+" 关后学会。":"Clear Exploration stage "+x+" to learn. ")+l}n===O&&t.crystal&&(l+=o?" 命中敌群时可凝结最多 2 枚霜晶，引导期间按冰枪引爆，不会打断暴风雪。":" Spawns Frost Crystals you can shatter with Ice Lance without breaking the channel."),n===O&&t.permafrost&&(l+=o?" 第 4 跳将外围普通敌人拉近 2 码。":" Tick 4 pulls outer non-elites 2 yd inward."),n===O&&s&&(l+=o?"永冻使减速延长 1 秒。":" Slow lasts 1s longer."),n===O&&t.glacier&&(l+=o?" 完整引导后砸下冰陨石并引爆霜晶。满 3 跳后提前收招也会触发，陨石伤害减半。":" Finish to drop a meteor and shatter crystals. Cancel after 3 ticks for a half-strength meteor."),n===O&&t.permafrost&&(l+=o?" 完整引导留下 4 秒冻土。":" Finish to leave ice for 4s."),n===de&&t.blinkCharges>1&&(l+=o?` 拥有 ${t.blinkCharges} 次充能。`:` Holds ${t.blinkCharges} charges.`),n===de&&t.mirrorImages&&(l+=o?" 起点留下 6 秒镜像分身（最多 2 个），接管暴风雪并复制一次冰枪或冰锥。":" Leaves a 6s mirror image (max 2) that finishes Blizzard and echoes Lance or Cone once."),n===Ie&&t.mirrorNova&&(l+=o?" 闪现后 3 秒内施放，起点也会释放一次冰环。":" Cast within 3s of Blink to mirror Nova at the starting point."),n===Ie&&t.chain&&(l+=o?" 冻结的敌人死亡时爆裂，冻结周围敌人。":" Frozen kills explode and freeze nearby enemies."),t.link!==void 0&&n===[pe,de,fe][t.link]&&(o?l+=Ce("mage",t.link):l+=" "+["While Blizzard is falling, hit an enemy in the storm with Cone of Cold to trigger an avalanche.","Blink while channeling Blizzard to summon a second storm at your destination for 3s.","After Blink, your next Ice Lance fires a Frost Ray from both positions without spending Fingers of Frost."][t.link]);const g=n===O||n===pe;return(g||n===fe)&&t.shatter&&(l+=o?" 对冻结与寒冰指目标伤害提高 "+t.shatter+"%。":" +"+t.shatter+"% shatter damage."),g&&t.extra("Mana Siphon")&&(l+=o?"单次命中至少 5 人，寒冰护体冷却缩短 0.25 秒。":" Hit 5+ to recover 0.25s of guard cooldown."),g&&t.extra("Blink Reset")&&(l+=o?"单次命中至少 20 人，重置闪现，每 12 秒一次。":" Hit 20+ to reset movement, once every 12s."),{id:n,name:h,detail:d,description:l}})}function za(e,t){return R?.[t]?R[t].art:Jt(t)}function xo(e,t){return Te(za(e,t))}function bo(e,t){const o=t<=540?151:196,a=e==="meadow";return{pitch:a?.166:e==="cinderwatch"?.233:.209,zoom:a?13.7:e==="rift"?15.1:16.2,offset:Math.min(a?.129:.158,Math.max(.03,(a?.392:.4)-o/t))}}const yo={pitch:.35,zoom:22};function $o(e,t){let o=0;for(const i of e)i.active&&i.hp>0&&(i.x-t.x)**2+(i.z-t.z)**2<100&&o++;const a=Math.min(1,Math.max(0,(o-3)/9));return a*a*(3-2*a)}const wo=(e,t,o)=>({pitch:e+o*Math.min(.24,Math.max(0,.6-e)),zoom:t+o*Math.min(4.5,Math.max(0,28-t))}),q=[];function T(e,t,o,a,i,r){q.push(new it(new V(e-o/2,i,t-a/2),new V(e+o/2,r,t+a/2)))}const Na={house:11.5,clock:27,wheel:11.6,mill:22,stall:4.2};for(const e of rt){const t=Z(e.x,e.z),o=Na[e.kind]??e.h;T(e.x,e.z,e.w,e.d,t,t+o),e.kind==="tree"&&T(e.x,e.z,4,4,t+2.7,t+6)}T(-11,59,14.4,12.7,6.2,12.7);T(-11,54.7,12.7,1.26,3.08,6.25);const Ae=q.length;for(const e of Zt)T(e.x,e.z,e.w,e.d,e.base,e.top);const je=q.length;for(const e of rt){const t=Z(e.x,e.z);e.kind==="clock"&&T(e.x,e.z,10.28,10.28,t,t+18.3),e.kind==="house"&&T(e.x,e.z,e.w+1,e.d+1.4,t,t+12.3)}T(-11,60,12.76,10.7,2.88,7);T(0,-50,65.83,21.53,4,12.02);for(const e of[-1,1])T(58*e,-60,25.84,1.54,4,12.02);const Be=q.length;for(const e of[-1,1])T(e*7.8,93.5,5.3,5.5,0,14),T(e*15,92,9.5,1.5,0,2.7);T(0,93.5,11,4.6,5.6,11);function Ea(e,t=.16,o){for(let a=0;a<Be;a++)if(!(o&&a===Ae&&st(e,o))&&q[a].distanceToPoint(e)<t)return!1;return e.y>Z(e.x,e.z)+.22}const Q=new ea,ie=new V,tt=new it,ce=new V;function ko(e,t,o){Q.origin.copy(e);for(const a of[1.8,.9]){const i=Q.direction.set(t.x-e.x,t.y+a*(o?1.45:1)-e.y,t.z-e.z),r=i.length();i.normalize();let s=!1;for(let c=0;c<je;c++)if(!(c===Ae&&st(e,t))&&Q.intersectBox(q[c],ie)&&e.distanceToSquared(ie)<r*r){s=!0;break}if(!s){for(let c=.5;c<r;c+=.5)if(Z(e.x+i.x*c,e.z+i.z*c)>e.y+i.y*c){s=!0;break}if(!s)return!0}}return!1}function at(e,t,o,a=!1){Q.set(e,t);let i=o;for(let r=0;r<Be;r++){const s=q[r],c=s.distanceToPoint(e);if(c>i+.16)continue;const n=Math.min(.16,c*.5);tt.copy(s).expandByScalar(n),Q.intersectBox(tt,ie)&&(i=Math.min(i,e.distanceTo(ie)));const f=a?.51:.26,p=r>=Ae&&r<je?3:1/0;for(let m=Math.max(.012,(c-n)/(1+f));m<i;m+=Math.min(.115,.006+m*.08)){ce.copy(e).addScaledVector(t,m);const d=s.distanceToPoint(ce)-n,h=Math.min(p,m*f);if(d>=h)continue;const l=Math.max(0,d)/h;i=Math.min(i,m+(o-m)*(a?l*l*(3-2*l):l))}}for(let r=.12;r<i;r+=.12)if(Z(e.x+t.x*r,e.z+t.z*r)>e.y+t.y*r-.22){i=r-.12;break}return Math.max(.035,i)}function qa(e){for(let t=je;t<Be;t++){const{min:o,max:a}=q[t];if(e.y<o.y||e.y>a.y)continue;const i=e.x-(o.x+a.x)*.5,r=e.z-(o.z+a.z)*.5,s=Math.abs(i)-(a.x-o.x)*.5,c=Math.abs(r)-(a.z-o.z)*.5;s>=.41||c>=.41||(s>c?e.x+=Math.sign(i)*(.41-s):e.z+=Math.sign(r)*(.41-c))}}const Fa=new V;function Mo(e,t,o){qa(e);const a=at(e,t,o,!0);if(a>=6.7||o<=3.5)return a;const i=1-Le.smoothstep(a,.24,6.7),r=Math.hypot(t.x,t.z);if(r<.01)return a;const s=t.x/r,c=t.z/r,n=Math.min(i*.41,Math.max(0,at(e,Fa.set(-s,0,-c),.5)-.035)),f=r*a+n*.34,p=Le.lerp(t.y*a,Math.min(o,6.83),i),m=Math.hypot(f,p);e.x-=n*s,e.z-=n*c,t.set(s*f,p,c*f).normalize();for(let d=.15;d<=m+.15;d+=.15)if(ce.copy(e).addScaledVector(t,Math.min(d,m)),!Ea(ce,.125))return Math.max(.035,d-.15);return m}function So(e,t){const{origin:o,direction:a}=e,i=.065,r=.1;for(let s=r;s<82;s+=i){const c=o.y+a.y*s;if(c<-.1)return;const n=t(o.x+a.x*s,o.z+a.z*s);if(!(n>=0&&c<=n))continue;let f=Math.max(r,s-i),p=s,m=n;for(let d=0;d<9;d++){const h=(f+p)*.5,l=t(o.x+a.x*h,o.z+a.z*h);l>=0&&o.y+a.y*h<=l?(p=h,m=l):f=h}return{x:o.x+a.x*p,y:m,z:o.z+a.z*p}}}function Lo(){let e=NaN,t=NaN,o=NaN,a=NaN,i=NaN,r=NaN,s=NaN,c=!1;return(n,f,p,m,d,h,l)=>{const g=n>=1,x=p.x===e&&p.y===t&&p.z===o&&m===a&&d===i&&h===r;return c=!g&&f&&(h>r||c&&h===r&&l>s),e=p.x,t=p.y,o=p.z,a=m,i=d,r=h,s=l,!g&&f&&x&&!c}}function Po(e,t,o){return e>=t||o>=1?t:t-e<.025?e:e+(t-e)*(1-Math.exp(-o*5.6))}function To(e,t){const o=Math.cos(t),a=Math.sin(t);let i=0;for(const r of q){if(e.y<r.min.y||e.y>r.max.y)continue;const s=e.x-Math.max(r.min.x,Math.min(r.max.x,e.x)),c=e.z-Math.max(r.min.z,Math.min(r.max.z,e.z)),n=Math.hypot(s,c);if(!n||n>=1.45)continue;const f=(s*o+c*a)/n,p=f*Math.abs(f)*(1.45-n);Math.abs(p)>Math.abs(i)&&(i=p)}return i}function Co(e,t){const o=e.extensions.has("EXT_color_buffer_float"),a=new ye(1,1,{type:o?aa:Xe,samples:0,depthTexture:new ta(1,1,oa)}),i=new ye(1,1,{depthBuffer:!1,type:C?Xe:a.texture.type}),r=ia(e,t,a,C),s=()=>new ye(1,1,{type:a.texture.type,depthBuffer:!1}),c=o?new Wt:null,n=c?s():null,f=s(),p=s(),m=s(),d=s(),h=s(),l=new V,g=new I,x=new I,M=new I(1,1),v={sun:{value:l},emitter:{value:f.texture},horizontal:{value:p.texture},atmosphere:{value:m.texture},veil:{value:d.texture},aura:{value:h.texture},beauty:{value:a.texture},depths:{value:a.depthTexture},bounce:{value:i.texture},clip:{value:new I(t.near,t.far)},pixel:{value:g},combat:{value:new I},shift:{value:new I},clarity:{value:0},proj:{value:new I}},y=`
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
  `;function $(w){return new Qt(new na({vertexShader:"varying vec2 v; void main(){ v=uv;gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:y+w,uniforms:v,depthTest:!1,depthWrite:!1}))}const S=$(`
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
      for(int i=0;i<${C?4:12};i++){
        float f=(float(i)+.5)/${C?4:12}.;
        d=mat2(-.7374,.6755,-.6755,-.7374)*d;
        vec3 delta=point(base+d*vec2(pixel.x/pixel.y,1.)*(f*broad))-p;
        float dist=length(delta);
        open+=max(0.,dot(delta,normal)-.05-.13*dist)/(dist+.02)*(1.-smoothstep(1.1,4.4,dist));
      }
      for(int i=0;i<${C?5:14};i++){
        float f=(float(i)+.6)/${C?5:14}.;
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
      gl_FragColor=vec4(glow/w*vec3(.226,.194,.133),clamp(ao*${C?.6:.215}+open*${C?.315:.105},0.,.7));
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
  `),U=$(`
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
        for(int j=0;j<${C?12:36};j++){
          float f=(float(j)+.5)/${C?12:36}.;
          vec2 tap=sun.xy-delta*f*f;
          shaft+=texture2D(emitter,tap).a*(1.-.72*f);
        }
        shaft*=sun.z*(1.-smoothstep(.0,.76,dist))/${C?7.68:23.04};
      }
      gl_FragColor=vec4(light,shaft);
    }
  `),D=(w,F)=>$(`
    uniform sampler2D ${w};
    void main(){
      vec3 light=texture2D(${w},v).rgb*.2;
      for(int j=1;j<5;j++){
        vec2 offset=vec2(${F})*pixel*16.*(float(j)*1.45-.4);
        float w=j==1?.19:j==2?.12:j==3?.062:.028;
        light+=(texture2D(${w},v+offset).rgb+texture2D(${w},v-offset).rgb)*w;
      }
      gl_FragColor=vec4(light,1.);
    }
  `),j=D("atmosphere","1.,0."),H=D("veil","0.,1."),L=$(`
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
  `);let X=Ba;return(w,F=1,Y=0,K=0)=>{if(v.combat.value.set(Y,K),e.getDrawingBufferSize(x).multiplyScalar(F).round().max(M),a.width!==x.x||a.height!==x.y){a.setSize(x.x,x.y),c?.setSize(x.x,x.y),n?.setSize(x.x,x.y),i.setSize(Math.ceil(x.x/2),Math.ceil(x.y/2));for(const u of[f,p,m])u.setSize(Math.ceil(x.x/4),Math.ceil(x.y/4));for(const u of[d,h])u.setSize(Math.ceil(x.x/16),Math.ceil(x.y/16));g.set(1/x.x,1/x.y)}if(v.clarity.value=.56+Math.max(0,1-F)*1.8,v.shift.value.set(t.projectionMatrix.elements[8],t.projectionMatrix.elements[9]),v.proj.value.set(t.projectionMatrix.elements[0],t.projectionMatrix.elements[5]),l.copy(sa).transformDirection(t.matrixWorldInverse),l.z<-.1&&!w.userData.noSun){l.applyMatrix4(t.projectionMatrix);const u=Math.max(Math.abs(l.x),Math.abs(l.y));l.set(.5*l.x+.5,.5*l.y+.5,1-Le.smoothstep(u,1,1.26))}else l.set(0,0,0);e.setRenderTarget(a),X&&(X=!1,e.compileAsync(w,t)),e.render(w,t),c&&n&&(c.render(e,n,a,0,!1),v.beauty.value=n.texture),e.setRenderTarget(i),S.render(e),r.render(w),e.setRenderTarget(f),N.render(e),e.setRenderTarget(p),U.render(e),e.setRenderTarget(m),G.render(e),e.setRenderTarget(d),j.render(e),e.setRenderTarget(h),H.render(e),e.setRenderTarget(null),L.render(e)}}function Ao(e,{changed:t,restart:o,fighting:a},i=!1,r,s){const c=()=>re(r??fa(i),e),n=()=>e==="paladin"?_t(c(),i):Vt(c(),i),f=d=>e==="paladin"?Gt(d,i):Xt(d,i);let p=s??n();const m=document.createElement("dialog");return document.body.append(m),{dialog:m,get plan(){return p},taken(){},open(d){const h=c(),l=a();s||(p=n()),ca(m,{role:e,initial:p,max:h,heading:d,restart:l,commit(g){return!s&&!f(g)?!1:(p=g,!0)},onSaved(){t(),l&&o()}})}}}function gt(e,t,o){new URLSearchParams(location.search).get("heroic")==="1"&&(e.innerHTML='<a class="route" href="'+t+'">'+(o?"普通模式":"Normal")+"</a>");const a=document.createElement("a");a.className="heroicChoice",a.href=t+"&heroic=1",a.title=o?"随机词缀":"Modifiers",a.textContent=o?"英雄模式":"Heroic",e.append(a)}function jo(e,t,o){const a=e.affixes.map(i=>Pe[i][t?0:1]+" · "+Pe[i][t?2:3]);return e.onslaught&&a.unshift(t?"猛攻 · 敌人伤害翻倍，进攻间隔缩短 20%。橙色菱标刺客会加速截路，冲锋、死亡之握和毒雾会预判走位。看见落点再变向。":"Onslaught · Double damage, 20% shorter attack gaps. Flankers marked with orange diamonds sprint ahead. Change direction after the rush, grip or plague marker appears."),a.push(t?"蓝盾掩护身后同伴。优先击杀戴冠指挥官和绿十字治疗者。":"Blue shields cover allies. Focus crowned captains and green-cross medics."),a.push(t?"引怪达到 11 / 21 / 31 / 51 只会依次触发包抄、协同、狂暴和精英连招。":"Pulls of 11 / 21 / 31 / 51 unlock flanks, paired casts, frenzy and elite combos."),o||a.push(t?"正式冒险只在完整关掉装备。英雄难度必得英雄级装备，30% 概率再得一件。新手探索每关只掉一件本职业装备，首通依次获得绿色武器、护具和背饰（圣骑士为盾牌），重刷掉普通级绿蓝装。":"Only the full Adventure stage drops gear. Heroic guarantees a Heroic item with a 30% chance of another. Lite drops one Normal item for your class per clear. First clears grant a green weapon, armor and back item (shield for Paladins) in order. Replays grant green or blue gear."),(!o||o.boss)&&a.push(e.title[t?0:1]+" · "+e.title[t?4:5]),a.join(`
`)}function Bo(){const e=document.createElement("aside");e.id="heroicEncounter",e.hidden=!0,document.body.append(e);let t="";return(o,a)=>{const i=o.heroic;if(e.hidden=!i||!!o.outcome,!i||o.outcome)return;const r=i.boss&&i.boss.hp>0?i.boss:void 0,s=r?Math.ceil(100*r.hp/r.maxHP):0,c=r?i.title[a?0:1]+(a?" · 阶段 ":" · Phase ")+i.phase:(a?["追击","侧翼包抄","协同施法","群体狂暴","精英连招"]:["Pursuit","Flanking","Paired casts","Frenzy","Elite combo"])[i.tier],n=r?`<div class="heroHP"><i style="width:${s}%"></i><strong>${s}%</strong></div>`:"",p=`<div class="heroicTitle">${o.run.tower?o.run.tower.boss?"首领层":"无尽之塔":i.onslaught?a?"英雄 · 猛攻":"Heroic · Onslaught":a?"英雄模式":"Heroic"}</div><span>${i.affixes.map(m=>Pe[m][a?0:1]).join(" · ")}</span><b>${c}</b>${n}`+(i.poison?`<b class="poison">${a?"中毒":"Poison"} ×${i.poison}</b>`:"");p!==t&&(e.innerHTML=p,t=p)}}const Ra=""+new URL("town-valley-CZqjL5I3.png",import.meta.url).href,Ha=""+new URL("town-fourth-CLaxM0Sy.jpg",import.meta.url).href,Ia=[Ha,Ra],Ua=e=>Ia[e-1],Oa={rift:mt,abbey:dt,sunstep:pt,cinderwatch:ft,harbor:Ta,swamp:Pa,kite:La,ice:Sa,puppet:Ma};function _a(e,t,o,a,i,r){const s=(v,y)=>o?v:y,c=v=>s(ae[v][0].title,ae[v][0].name).replace(/ Lite$/,""),n={meadow:s("广场聚怪","Gather the pack"),rift:s("躲避盾击","Keep your distance"),abbey:s("绕柱聚怪","Circle the pillars"),sunstep:s("躲避奥爆","Dodge the blast"),cinderwatch:s("巡逻与合流","Unite the patrols")},f={meadow:ka,rift:mt,abbey:dt,sunstep:pt,cinderwatch:ft},p=t.chapters,m=v=>t.practice||da(p,v,1),d=v=>p[pa(v,1)],h=z.filter(d).length,l=!i?.adventure&&i?.chapter||z[h]||z[z.length-1],g=t.guest==="bear"?s("熊","Bear"):t.guest==="paladin"?s("圣骑士","Paladin"):"";e.classList.add("journey"),e.setAttribute("aria-labelledby","stageName"),e.innerHTML=`<div class="panorama">
    <img class="horizon" alt="">
    <div class="chapterName"><i></i>${s("新手探索","Exploration")} · ${g||(t.practice?s("练习","Practice"):s("通关 ","Cleared ")+h+"/"+z.length+" · "+s("天赋点 ","Talents ")+re(t)+"/"+Yt)}</div>
    <button class="exitMap" aria-label="${s("返回","Back")}">×</button>
    <div class="stageInfo" aria-live="polite"></div><div class="stageControls"></div>
  </div>
  <div class="trail">${z.map((v,y)=>{const $=!m(v),S=d(v),N=$?s("锁定","Locked"):S?s("已通关","Cleared"):"";return`<button data-chapter="${v}" class="${$?"sealed":S?"cleared":"open"}" aria-label="${y+1} ${c(v)} ${N}">
      <span><img alt="" src="${f[v]}">${$?k("lock"):S?"<b>"+S.grade+"</b>":""}</span>
      <strong>${y+1}<em>${c(v)}</em></strong></button>`}).join("")}</div>
  <div class="mapLinks">
    ${re(t)?`<a href="?trainer=1${t.practice?"&practice=1":""}${t.guest?"&tavern="+t.guest:""}">${k("book")}${s("天赋","Talents")}</a>`:""}
    <details><summary>${s("攻略","Guide")}</summary><div><p></p></div></details>
    ${ct(t)?`<button class="oldRoutes">${t.practice?s("全图练习","All maps"):s("正式冒险","Adventure")} ↗</button>`:`<span class="townLock">${k("lock")}${s("通关全部 "+z.length+" 关，开启正式冒险","Clear all three to open the adventure")}</span>`}
    ${t.practice?`<a href="?door">${s("正式冒险","Adventure")} ↗</a>`:`<a href="${lt(t)}">${s("自由练习","Practice")} ↗</a>`}
  </div>`;const x=e.querySelectorAll("[data-chapter]");function M(v){const y=ae[v][0],$=d(v),S=m(v),N=Math.max(0,Ve($e(v))-Math.max(Ve($e(v)-1),re(t))),U=$e(v)-1,G=$?s("最佳 ","Best ")+$.time.toFixed(1)+"s · "+$.grade+s(" · 装备 ×1"," · 1 item"):s("首通 · 绿"+Se.slotsFor(nt(t.guest))[U],"First clear · Green "+["weapon","armor",t.guest==="paladin"?"shield":"accessory"][U])+(N?s(" · 天赋 +"," · Talents +")+N:"");x.forEach(L=>L.setAttribute("aria-pressed",String(L.dataset.chapter===v))),e.querySelector(".horizon").src=f[v],e.querySelector(".stageInfo").innerHTML=`<h2 id="stageName">${s(y.title,y.name)}</h2><div class="targets">
      <span>${n[v]}</span><span>${k("enemy")}${y.spawns.length} ${s("只怪","foes")}</span><span>${k("clock")}${s(y.fast+" 秒内",y.fast+"s")}</span>
      ${t.practice?"":`<span>${k("star")}${G}</span>`}</div>`;const D=e.querySelector("details");D.open=!1,D.querySelector("p").textContent=g?s("N 分配职业天赋 · 暂停查看打法","N for talents · Pause for class tips"):s(y.tip,y.hint);const j=e.querySelector(".stageControls"),H=y===i?s("重跑","Retry"):t.practice?s("练习","Practice"):$?s("重跑","Replay"):s("出发","Play");if(S)r?(j.innerHTML=`<button>${H} ${k("arrow")}</button>`,j.querySelector("button").onclick=()=>{e.close(),r(y)}):j.innerHTML=`<a class="route" href="${Ye(v,1,t.practice)+(t.guest?"&hero="+t.guest:"")}">${H} ${k("arrow")}</a>`;else{const L=ae[z[z.indexOf(v)-1]][0];j.innerHTML=`<span class="barred">${k("lock")}${s("先通关 ","Clear ")}${s(L.title,L.name)}</span>`}S&&ut(t,y)&&gt(j,Ye(v,1,t.practice)+(t.guest?"&hero="+t.guest:""),o)}x.forEach((v,y)=>{v.onclick=()=>M(z[y]),v.onkeydown=$=>{if($.key!=="ArrowLeft"&&$.key!=="ArrowRight")return;$.preventDefault();const S=x[y+($.key==="ArrowLeft"?-1:1)];S?.focus(),S?.click()}}),e.querySelector(".panorama").addEventListener("click",()=>e.querySelector("details").open=!1),e.querySelector(".exitMap").onclick=()=>e.close(),e.querySelector(".oldRoutes")?.addEventListener("click",a),M(l),e.querySelector(".stageControls :is(a,button)")?.setAttribute("autofocus","")}function ne(e,t,o=!0,a,i,r=!1,s=!a||!a.chapter||!!a.adventure,c){if(!s||!ct(t)){_a(e,t,o,()=>ne(e,t,o,a,i,r,!0),a,i);return}const n=(u,b)=>o?u:b,f=u=>n(u.title,u.name),p=Kt[t.profession],m=t.guest==="bear"?n("熊","Bear"):t.guest==="paladin"?n("圣骑士","Paladin"):"",d=t.guest?n("生命不低于一半","stay at or above half HP"):n("未掉血","no HP lost"),h=new URLSearchParams(location.search),l=c??(a?a.adventure?a.chapter:"town":ke.find(u=>u===h.get("act")&&oe(t,u,1))??(t.practice?void 0:ma(t)?.chapter)),g=l==="town"?void 0:l,x=g?ha[g]:wa,M=u=>g?oe(t,g,u):ga(t,u),v=u=>g?t.depthBook[Qe(g,u)]:t.best[u],y=u=>g?t.depthBook[Qe(g,u)]?.grade:t.grades[u],$=g?Je(g):1,S=u=>g?Oa[g]:Ua(u),N=u=>u===1?n("引导关","Orientation"):n("全关","Full map"),U=a&&a.chapter===g&&!!a.adventure==!!g,G=t.practice?Ke:g?v(1)||v(2)?2:1:va(t);let D=U&&(!t.practice||!c)?a.level:G;e.classList.add("journey"),e.setAttribute("aria-labelledby","stageName"),e.innerHTML=`
    <div class="panorama">
      <img class="horizon" alt="">
      <div class="chapterName"><i></i>${t.practice?n("自由练习","Practice"):`<select aria-label="${n("冒险章节","Adventure chapter")}">
          <option value="town">1 · ${n("风车镇","Windmill")}</option>
          ${ke.map(u=>`<option value="${u}" ${u===g?"selected":""} ${oe(t,u,1)?"":"disabled"}>${Je(u)} · ${n(We[u],Ze(u)?Ge[u].en:u)}${oe(t,u,1)?"":n("（待解锁）"," (Locked)")}</option>`).join("")}
        </select>`}
        · ${m||n(p.name,p.en)} ${r&&!g?n("　首通试穿"," · Trial"):""}
      </div>
      <button class="exitMap" aria-label="${n(a?"返回":"返回大厅","Back")}">×</button>
      <div class="stageInfo" aria-live="polite"></div>
      <div class="stageControls"></div>
    </div>
    ${t.practice?`<div class="practiceMaps" role="group" aria-label="${n("全图练习","Practice maps")}">
      ${["town",...ke].map((u,b)=>{const P=u==="town"?n("风车镇","Windmill"):n(We[u],Ze(u)?Ge[u].en:u);return`<button data-map="${u}" aria-pressed="${u===(g??"town")}"><small>${b+1}</small>${P}</button>`}).join("")}
    </div>`:""}
    <div class="trail">${x.map(u=>{const b=u.level,P=!M(b),E=P?n("锁定","Locked"):v(b)?n("已通关","Cleared"):"";return`<button data-level="${b}" class="${P?"sealed":v(b)?"cleared":"open"}" aria-label="${$}–${b} ${N(b)} ${f(u)} ${E}" title="${f(u)} ${E}">
        <span><img alt="" src="${S(b)}">${P?k("lock"):v(b)?"<b>"+(y(b)??"✓")+"</b>":""}</span>
        <strong>${b} · ${N(b)}<em>${f(u)}</em></strong></button>`}).join("")}</div>
    <div class="mapLinks">
      <button class="oldRoutes">${n("新手探索","Exploration")} ↗</button>
      <a href="?trainer=1${t.practice?"&practice=1":""}${t.guest?"&tavern="+t.guest:""}">${k("book")}${n("天赋","Talents")}</a>
      <details><summary>${k("book")}${n("攻略","Guide")}</summary>
        <div><p></p><p>S　${n("首杀前拉齐开场的怪","Pull all starting foes before the first kill")}</p>
        <p>SSS　${n("一波 + ","One pull + ")}<span class="sssLimit"></span> + ${d}</p>
        <p class="kitLine"></p>
        </div>
      </details>
      ${t.practice&&!g&&!m?`<a class="trialKit">${r?n("自由练习","Practice"):n("试穿","Try gear")}</a>`:""}
      ${t.practice?`<a href="?door">${n("正式冒险","Adventure")} ↗</a>`:`<a href="${lt(t)}">${n("自由练习","Practice")} ↗</a>`}
    </div>`;const j=Array.from(e.querySelectorAll("[data-level]")),H=e.querySelector(".stageInfo"),L=e.querySelector(".stageControls"),X=e.querySelector(".horizon"),w=e.querySelector("details"),F=e.querySelector(".trialKit");function Y(u){D=u;const b=x[u-1],P=M(u),E=v(u);j.forEach((B,J)=>B.setAttribute("aria-pressed",String(J===u-1))),X.src=S(u),matchMedia("(prefers-reduced-motion: reduce)").matches||(X.animate([{opacity:.5,transform:"scale(1.03)"},{opacity:1,transform:"scale(1)"}],{duration:150,easing:"ease-out"}),H.animate([{opacity:.1,transform:"translateX(-10px)"},{opacity:1,transform:"translateX(0)"}],{duration:120}));let le=n(b.tip,b.hint);if(g==="sunstep"){const B=Aa[u-1].waves,J=Math.max(...b.spawns.map(W=>W.group))+1-B.reduce((W,wt)=>W+wt,0),ue=b.spawns.filter(W=>W.group<J).length,qe=b.spawns.length-ue;le=n(`拉齐开场 ${ue} 只，四门就会出第一波援军。开场怪群血量剩 75%、50%、25% 时各来一波，共 ${qe} 只。`,`Pull all ${ue} starting foes for the first wave through all four gates. More arrive at 75%, 50% and 25% of the starting pack’s health, ${qe} reinforcements in total.`),u===2&&(le+=n("英雄模式全员同时在场。"," Heroic starts with all foes."))}w.querySelector(".sssLimit").textContent=b.fast+n(" 秒内"," s");const De=nt(t.guest),bt=Se.featured[De][xa(b)].map(B=>Se.name(De,B)).join("、");w.querySelector("p").textContent=u===1?$a(b,o).join(" "):le+(o&&u===2?"　全关特色系列以普通级紫装为例，有"+bt+"。":"");const yt=r&&!g?la(t.profession,u,t.training):t;w.querySelector(".kitLine").textContent=ua(yt,o,`
`),F&&(F.href=ba(t,u)+(r?"":"&build=first"),F.title=r?n("练习","Practice"):n("试穿","Try gear")),w.open=!1;const ze=ya(t,b),$t=[ze?"+"+ze+n(" 天赋点"," talents"):"",t.practice?n("练习 · 无掉落","Practice · No drops"):u===Ke?n("必掉装备","Gear guaranteed"):n("无装备","No gear")].filter(Boolean).join(" · "),Ne=t.heroicBest[Ca(b)];H.innerHTML=`<h2 id="stageName">${f(b)}</h2>
      <div class="targets">
        <span>${k("enemy")}${b.spawns.length} ${n("只怪","foes")}</span>
        <span>${k("clock")}${u===1?n("1 分钟内","Under 1 min"):n("2–4 分钟","2–4 min")}</span>
        <span>${$t}${Ne?n(" · 英雄 "," · Heroic ")+Ne.toFixed(1)+"s":E?n(" · 最佳 "," · Best ")+E.seconds.toFixed(1)+"s":""}</span>
      </div>`;const Ee=b===a?n("重跑","Retry"):r&&!g?n("试穿练习","Try gear"):t.practice?n("练习","Practice"):E?n("重跑","Replay"):n("出发","Play");if(P?i?(L.innerHTML=`<button>${Ee} ${k("arrow")}</button>`,L.querySelector("button").onclick=()=>{e.close(),i(b)}):L.innerHTML=`<a class="route" href="${we(b,t.practice,t.guest)}">${Ee} ${k("arrow")}</a>`:L.innerHTML=`<span class="barred">${k("lock")}${n("先通关上一章","Clear previous chapter")}</span>`,P&&u===1&&!t.practice){const B=document.createElement("a");B.textContent=n("跳过引导","Skip intro"),B.className="skipOrientation",B.href=we(x[1],t.practice,t.guest),i&&(B.onclick=J=>{J.preventDefault(),e.close(),i(x[1])}),L.append(B)}P&&ut(t,b)&&gt(L,we(b,t.practice,t.guest),o)}e.querySelector(".exitMap").onclick=()=>e.close(),e.querySelector(".oldRoutes").onclick=()=>ne(e,t,o,a,i,r,!1);const K=e.querySelector("select");K&&(K.onchange=()=>ne(e,t,o,a,i,r,!0,K.value));for(const u of e.querySelectorAll("[data-map]"))u.onclick=()=>{const b=u.dataset.map;ne(e,t,o,a,i,r,!0,b),e.querySelector("[data-map][aria-pressed=true]")?.focus({preventScroll:!0})};return j.forEach((u,b)=>{u.onclick=()=>{D!==b+1&&Y(b+1)},u.onkeydown=P=>{if(P.key!=="ArrowLeft"&&P.key!=="ArrowRight")return;P.preventDefault();const E=j[b+(P.key==="ArrowLeft"?-1:1)];E?.focus(),E?.click()}}),e.querySelector(".panorama").addEventListener("click",()=>w.open=!1),Y(D),L.firstElementChild?.setAttribute("autofocus",""),{select:Y,get level(){return D}}}function Va(e,t,o){const a=Math.hypot(e,t),i=Math.min(a/o,1),r=Math.max(0,(i-.12)/.88),s=e/(a||1),c=t/(a||1);return{side:s*r,forward:-c*r,x:s*i*o,y:c*i*o}}function Do(){return navigator.maxTouchPoints>0||matchMedia("(pointer: coarse)").matches}function xt(e,t,o,a){let i=-1/0;e.addEventListener("pointerdown",r=>{if(r.button!==0||a&&r.pointerType!=="touch"||(r.preventDefault(),t.has(e)))return;const s=o(r);if(!s)return;e.setPointerCapture(r.pointerId),e.classList.add("pressed");let c=r.clientX,n=r.clientY;function f(m){m.pointerId===r.pointerId&&(s?.move?.(m,m.clientX-c,m.clientY-n),c=m.clientX,n=m.clientY)}function p(m){m&&m.pointerId!==r.pointerId||(i=performance.now(),t.delete(e),e.classList.remove("pressed"),e.removeEventListener("pointermove",f),e.removeEventListener("pointerup",p),e.removeEventListener("pointercancel",p),e.removeEventListener("lostpointercapture",p),e.hasPointerCapture(r.pointerId)&&e.releasePointerCapture(r.pointerId),m?.type==="pointerup"?s?.end?.(m):s?.cancel?.())}t.set(e,p),e.addEventListener("pointermove",f),e.addEventListener("pointerup",p),e.addEventListener("pointercancel",p),e.addEventListener("lostpointercapture",p)}),e.addEventListener("click",r=>{(r.pointerType==="touch"||r.detail&&(!a||performance.now()-i<500))&&(r.stopImmediatePropagation(),r.preventDefault())},!0),e.addEventListener("contextmenu",r=>{(t.has(e)||r.pointerType==="touch")&&(r.preventDefault(),r.stopImmediatePropagation())},!0)}function zo(e,t,o){xt(e,t,a=>o(a.pointerType),!1),e.addEventListener("keydown",a=>{if(a.code!=="Space"&&a.code!=="Enter"&&a.code!=="NumpadEnter"||(a.preventDefault(),a.stopPropagation(),a.repeat||t.has(e)))return;const i=o("keyboard");if(!i)return;e.classList.add("pressed");function r(c){c&&c.code!==a.code||(e.removeEventListener("keyup",r),e.removeEventListener("blur",s),e.classList.remove("pressed"),t.delete(e),c?i?.end?.():i?.cancel?.())}const s=()=>r();t.set(e,s),e.addEventListener("blur",s),e.addEventListener("keyup",r)}),e.onclick=()=>{t.has(e)||o("activation")?.end?.()}}function No(e,t){document.body.classList.add("touch");const o=document.createElement("div");o.id="touchControls",o.innerHTML=`
    <div id="stick" role="group" aria-label="移动摇杆"><i></i></div>
    <div id="touchActions">
      <button id="touchTarget"></button>
      <button id="touchJump"></button>
    </div>`,document.querySelector("footer").append(o);const a=o.querySelector("#stick"),i=a.querySelector("i"),r=o.querySelector("#touchJump"),s=o.querySelector("#touchTarget");document.getElementById("skills").before(o.querySelector("#touchActions"));const c={side:0,forward:0},n=new Map;let f=null;function p(){for(const d of n.values())d()}function m(d,h){xt(d,n,l=>{if(!(f&&d!==e&&d!==a||t.blocked()))return t.wake(),h(l)},!0)}m(a,d=>{const h=a.getBoundingClientRect();function l(x){const M=Va(x.clientX-h.left-h.width/2,x.clientY-h.top-h.height/2,h.width*.34);c.side=M.side,c.forward=M.forward,i.style.transform="translate("+M.x+"px,"+M.y+"px)"}function g(){c.side=c.forward=0,i.style.transform=""}return l(d),{move:l,end:g,cancel:g}}),m(e,d=>{let h=!1;return{move(l,g,x){Math.hypot(l.clientX-d.clientX,l.clientY-d.clientY)>7&&(h=!0),h&&t.turn(g,x)},end(l){h||t.blocked()||Math.hypot(l.clientX-d.clientX,l.clientY-d.clientY)>7||(f?f(l):t.tap(l))}}});for(const[d,h]of[[r,t.jump],[s,t.target]])m(d,()=>(h(),{})),d.addEventListener("click",()=>{!f&&!t.blocked()&&h()});return{axes:c,reset:p,explore(d){!!d!=!!f&&(p(),document.body.classList.toggle("exploring",!!d)),f=d},update(d,h){f&&n.size&&t.blocked()&&p();const l=h?d?"取消":"Cancel":d?"切换":"Target";s.dataset.label!==l&&(s.dataset.label=l,s.textContent=l,s.setAttribute("aria-label",h?l:d?"切换目标":"Switch target"),s.classList.toggle("cancel",h),r.textContent=d?"跳跃":"Jump",r.setAttribute("aria-label",d?"跳跃":"Jump"))}}}export{To as A,Mo as B,Ea as C,at as D,wo as E,xo as a,mo as b,Ao as c,Co as d,bo as e,Po as f,ja as g,go as h,et as i,se as j,za as k,zo as l,ko as m,Bo as n,po as o,vo as p,fo as q,ho as r,ne as s,Do as t,jo as u,No as v,So as w,yo as x,Lo as y,$o as z};
