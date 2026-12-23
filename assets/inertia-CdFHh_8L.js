import{b as we,G as _e}from"./three-renderer-DphcvY7j.js";import{cx as J}from"./journey-BaRpLYJw.js";import{bC as Se,d3 as xe,d1 as ke,cq as K,V as M,C as Ce,al as Me,cL as ee,an as N,ch as E,bE as Y,cO as ze,dc as re,a1 as Ae,a3 as Re,L as Fe,M as ie,i as Pe,aB as Be,cg as Ie,d8 as Le,g as Te,ah as De,ai as He,cy as H}from"./three-core-R30cZf2G.js";const Tt=7684912,Dt=4534066,Ht=11627319,Ut=2318439,Ot=16760137,Gt=16772031,Nt=12138279,Et=2246244,Ue=Math.PI*2;function se(t){return()=>(t=t*16807%2147483647)/2147483647}const te=new Se().toNonIndexed(),Oe=new xe(1),Ge=new ke(1),ae=new Map;function jt(t,e=47){const c=se(e),i=new K({vertexColors:!0,flatShading:!0,roughness:.91}),a=[],o=[],n=new M,s=new Ce,l=new Y,r=new E,f=new M(0,1,0),g=new M;function h(d,u,m,y,w,x,C,k,A,F=0){const R=d.attributes.position;s.setHex(u);for(let I=0;I<R.count;I++){n.fromBufferAttribute(R,I);const P=1+F*n.y;n.set(n.x*x,n.y*C,n.z*k),A&&n.applyQuaternion(A),a.push(n.x+m,n.y+y,n.z+w),o.push(s.r*P,s.g*P,s.b*P)}}function S(d,u,m,y,w,x,C,k=0,A=0,F=0){h(te,d,u,m,y,w,x,C,k||A||F?r.setFromEuler(l.set(A,k,F,"YXZ")):void 0,.17)}function _(d,u,m,y,w,x,C,k,A=k){g.set(w-u,x-m,C-y);const F=g.length();h(te,d,(u+w)/2,(m+x)/2,(y+C)/2,k,F,A,r.setFromUnitVectors(f,g.normalize()))}function v(d,u,m,y,w,x,C=w,k=12,A=0,F=0){const R=Math.max(w,C),I=[k,w/R,C/R].join("/");let P=ae.get(I);P||(P=new ze(w/R,C/R,1,k).toNonIndexed(),ae.set(I,P)),h(P,d,u,m,y,R,x,R,r.setFromEuler(l.set(A,F,0,"YXZ")),.24)}function z(d,u,m,y,w,x=w,C=w,k=!1){h(k?Ge:Oe,d,u,m,y,w,x,C,r.setFromEuler(l.set(0,c()*Ue,0)),.36)}function p(d,u,m,y,w=d){a.push(...u,...m,...y),s.setHex(d),o.push(s.r,s.g,s.b,s.r,s.g,s.b),s.setHex(w),o.push(s.r,s.g,s.b)}function b(){const d=new Me;d.setAttribute("position",new ee(a,3)),d.setAttribute("color",new ee(o,3)),d.computeVertexNormals(),d.computeBoundingBox();const u=new N(d,i);return u.castShadow=u.receiveShadow=!0,t.add(u),a.length=o.length=0,u}return{box:S,beam:_,cyl:v,clump:z,triangle:p,finish:b,rng:c,material:i}}const le="windmill.language";function Ne(){if(typeof document>"u")return!1;try{return localStorage.getItem(le)!=="en"}catch{return!0}}let B=Ne();function Wt(){B=!B;try{localStorage.setItem(le,B?"zh-CN":"en")}catch{}}function Kt(){return`<button type="button" data-language lang="${B?"en":"zh-CN"}"
    title="${B?"切换到英文":"Switch to Simplified Chinese"}">${B?"English":"简体中文"}</button>`}function T(t){return B&&Object.hasOwn(J,t)?J[t].zh:B&&Object.hasOwn(V,t)?V[t]:t}function qt(t){if(!B)return t;const e=/^(\d+)( .+)$/.exec(t);if(e)return e[1]+T(e[2]);const c=/^Mage! I’ll pay (\d+)G for (.+)!$/.exec(t);if(c)return`法师，我出 ${c[1]} 金收购「${T(c[2])}」！`;const i=/^(.+) salvaged for \+(\d+)G\.$/.exec(t);if(i)return`已分解「${T(i[1])}」，获得 ${i[2]} 金。`;const a=/^Another (.+)! Salvage the extra\.$/.exec(t);if(a)return`又一件「${T(a[1])}」！多余的就分解吧。`;const o=/^(.+)! Nice pull!$/.exec(t);return o?`「${T(o[1])}」！这波拉得好！`:T(t)}function $t(t){if(!B)return t;const e=/^Cast delayed ([\d.]+)s$/.exec(t);return e?"施法延迟 "+e[1]+" 秒":t.endsWith(" mana")?t.slice(0,-5)+" 法力":t.endsWith(" interrupted")&&!Object.hasOwn(V,t)?"已打断"+T(t.slice(0,-12)):T(t)}const V={"One Wave":"一波流","ONE WAVE":"一波流","DEEP FREEZE":"冰封全场","JUST IN TIME":"千钧一发",MASSACRE:"风雪横扫",UNTOUCHABLE:"无伤通关","PHOTO FINISH":"压秒五星","Pull bonus":"拉怪加成","One Wave bonus":"一波流奖励","That’s everyone! Who’s guarding the door?":"全来了！那谁还在看门？","Mum will never believe we got them all in one go.":"一趟就全搞定了，回去跟妈妈说她肯定不信！","You’re going pale. Is that part of the spell?":"你脸都白了……这也是法术的一部分吗？","I thought that ice was going to be your tomb!":"差点就要在冰块上给你刻名字了！","One left. I can still hear the boots.":"还剩一个，我听见靴子声了。","A new record! We’ve got time for cake.":"破纪录啦！还来得及去买块蛋糕。","Third time down. Can we take the scenic route?":"都倒三回了，咱们绕点路也行啊。","The entire payroll, in one place. Excellent.":"全员到齐。很好，省得挨个点名了。","One trip, as promised. Put the bonus on my tab.":"说好一趟就是一趟。奖金记我账上。","I kept the receipt. Just in case.":"幸好我留着发票。","Good save. Funerals are expensive.":"救得好。办葬礼可不便宜。","One left. I’m paying by the minute.":"还差一个。我可是按分钟付钱的。","Our fastest run yet. I’ll move lunch up.":"最快的一趟。午餐可以提前了。","Three refunds. My accountant has questions.":"连退三笔款，我的会计有话要问。","All in! Nobody blink. Except you, mage.":"全押了！谁都别闪。法师，你可以。","The whole house in one hand! Pay up!":"一把通吃！给钱！","Still breathing? I’ll let it ride.":"还有气？那我接着押。","I had you at ninety-nine to one!":"刚才赌你能活，赔率都到一赔九十九了！","One left. Bet you a copper he runs.":"还剩一个。赌一铜币，他肯定跑。","Fastest yet! Bet you can beat it again.":"新纪录！我赌你还能更快。","Three losses. The next one’s a sure thing!":"连输三把，下把稳赢！","One Wave • Frost Mage":"一波流 · 冰霜法师","SCARLET GARDENS":"血色花园","Scarlet Gardens":"血色花园","Scarlet Monastery":"血色修道院","First Frost":"初霜","Gather both packs, freeze them, then cast Blizzard.":"把两群怪拉到一起，先用冰霜新星定身，再放暴风雪。","West Flank":"西翼巡卫","Tag the west patrol with Ice Lance before your first kill.":"首杀前用冰枪术引来西侧巡逻队，试试一波拉齐。","Shield Line":"盾墙","Freeze both Defenders before they close to bash you.":"左右两翼各有一名盾卫，趁他们贴身盾击前冻住他们。","Arcane Ambush":"奥术伏击","Step back from the Wizards before their explosions land.":"巫师开始施放奥爆术时，先拉开距离再输出。","The Long Circuit":"长路巡回","Take one staircase up to the chapel and return by the other.":"沿一侧楼梯上行，绕过礼拜堂台阶，再从另一侧返回。","Twin Stairs":"双梯夹击","Watch for Wizards on both stairs. Save a freeze for the way down.":"两侧楼梯都有巫师，下楼前留一次冻结。","Blind Corner":"转角断法","Turn tightly around the pool to draw both Sorcerers in.":"紧贴水池拐角绕行，截断视线，把两名术士引到一起。",Crossfire:"交叉火力","Pull the two upper flanks behind cover before you channel.":"上层两翼都有法师，先借掩体聚怪，再引导暴风雪。","Rear Guard":"殿后卫队","Check the southwest flank before you head up the stairs.":"上楼前先检查西南侧的法师，别让他落单。","Last Procession":"最后的仪仗队","Draw in all three Centurions. Save mana for a second Blizzard.":"拉齐三名百夫长，预留第二轮暴风雪的法力。",Whiteout:"极寒风暴",Splinterstorm:"冰晶迸裂",Frostwake:"霜痕闪现","Blizzard deals 40% more damage from tick 4.":"暴风雪从第 4 跳起，伤害提高 40%。","Frozen Ice Lance hits add 35% splash within 4 yd.":"冰枪术命中冻结的主目标时，向 4 码内额外溅射 35% 伤害。","Blink freezes pursuers within 8 yd of departure for 3s.":"闪现时冻结起点 8 码内的追兵，持续 3 秒。","Full Monastery":"修道院全境","Lower Garden":"下层花园","Upper Garden":"上层花园","Chapel Steps":"礼拜堂台阶","Entrance Hall":"入口大厅","Stair Landing":"楼梯平台",Cathedral:"大教堂",Practice:"练习模式",Tavern:"酒馆","Talent Tree":"天赋树",Records:"战绩",Keybinds:"按键设置","Reset Save":"清空存档","Reset Save? All gold, floor records, gear, talents and potions will be erased.":"确定清空存档吗？所有金币、关卡记录、装备、天赋和药水都会被删除。","Unable to reset local storage.":"无法清空本地存档。","Local storage unavailable. Progress may not persist.":"本地存储不可用，进度可能无法保存。",Gold:"金币",Unrated:"暂无评分","Personal Records":"个人战绩",Floor:"关卡",Clears:"通关次数",Fastest:"最快用时","Max pull":"最多引怪","Kill streak":"最高连杀","Best GPM":"每分钟最高金币","Clears only. Gold per minute includes loot, salvage, client payouts and sales of this run’s drops. First clear bonuses and sales of previously equipped gear don’t count. Select a floor to deploy.":"仅统计通关记录。每分钟金币计入怪物掉落、分解、雇主报酬和本局掉落装备的出售收入，不含首通奖励和旧装备售价。点击关卡即可前往酒馆备战。","Select floor":"选择关卡","Full map":"全地图","Choose a client":"选择雇主","First attempt":"首次挑战",Potions:"药水",Immunity:"无敌药水",Swiftness:"迅捷药水","5 seconds of immunity":"免疫伤害，持续 5 秒","50% faster for 10 seconds":"移动速度提高 50%，持续 10 秒","Immune 5s":"免疫 5 秒","+50% speed 10s":"加速 50%，持续 10 秒","Buy 1":"购买","Client payout":"雇主报酬","Take the job":"接受委托",overtime:"超时",CAPSTONE:"终极天赋",Mastered:"已满级",Upgrade:"升级",Available:"可学习","Hover to trace prerequisites. One rank in each is enough. Stats include gear.":"悬停查看前置天赋。每项投入 1 点即可解锁后续天赋。数值已计入装备加成。","Frost Mastery":"冰霜专精","Kiting & Survival":"风筝与生存","Blizzard Damage":"暴风雪伤害","+12% damage per tick":"每跳伤害提高 12%","Piercing Lance":"穿刺冰枪","Ice Lance pierces up to 3 extra targets":"冰枪术最多额外穿透 3 个目标","Blizzard Radius":"暴风雪范围","+1 yd radius":"半径增加 1 码","Ice Shards":"寒冰碎片","Frozen targets splash damage within 4 yd":"命中冻结目标时，对 4 码内的敌人造成溅射伤害","Efficient Blizzard":"节能暴风雪","−10% Blizzard mana cost":"暴风雪法力消耗降低 10%","Slow and damage a frontal cone":"对前方锥形区域内的敌人造成伤害并减速","−2.5s CD (12s minimum), +0.5 yd radius":"冷却缩短 2.5 秒（最低 12 秒），半径增加 0.5 码",Shatter:"碎冰","Frozen direct crits only, excludes Blizzard":"仅强化对冻结目标的直接暴击，不含暴风雪","Flash Freeze":"瞬间冻结","Free Nova on exiting Ice Block":"寒冰屏障结束时免费施放冰霜新星","Teleport up to 20 yd":"向前闪现最多 20 码","Max Health":"生命上限","+120 max HP":"生命上限提高 120 点","Arcane Reserves":"奥术储备","+120 mana and +6 per 2s":"法力上限提高 120 点，每 2 秒额外恢复 6 点法力","Absorb damage, freeze on break":"吸收伤害，破裂时冻结附近敌人","Fleet Footed":"疾步","+4% movement speed":"移动速度提高 4%","Frozen Armor":"冰霜护甲","+90 shield and −2s Blink cooldown":"护盾值提高 90 点，闪现术冷却缩短 2 秒",Breakaway:"脱身","Barrier breaks grant +30% speed for 3s":"护盾破裂时移速提高 30%，持续 3 秒","Cryo Recovery":"寒冰复苏","Heal 40% HP over a full Ice Block":"完整维持寒冰屏障可恢复 40% 生命值","Run receipt":"本局结算","Floor Cleared":"通关成功","Party Wipe":"队伍覆灭","Floor 5 available · Full monastery unlocked":"已解锁第 5 层 · 修道院全境开放","Final floor complete":"已通关最后一层","Mob loot kept · Client fee forfeited":"保留怪物掉落，失去雇主报酬","Clear time":"通关用时","Wipe at":"团灭时间","Longest kill streak":"最高连杀","Gold per minute":"每分钟金币","Excludes sales of previously equipped gear":"不计入旧装备出售收入","Reward breakdown & combat stats":"奖励明细与战斗统计","Mob Loot Gold":"怪物掉落","Gear Sales":"装备出售","First clear bonus":"首通奖励","Client Fee":"雇主酬金","Speed Tip":"速通小费","Largest pull":"最多引怪","Peak Enemies Hit":"单次最多命中","Gear Drops":"装备掉落","Back to Tavern":"返回酒馆","Quick Retry":"再来一局","Total earned":"本局收入",PB:"新纪录","Standard Client":"普通雇主",Nell:"奈尔","The courier":"信使","Take your time. I promised Mum I’d be back in one piece.":"慢慢来，我答应过妈妈要平安回家的。","Were all those footsteps here before?":"刚才就有这么多脚步声吗？","Oh good, a hiding place. Room for two?":"太好了，有地方躲了。挤得下两个人吗？"," in one storm! Can you do that to the rain?":" 个！一场暴风雪就搞定了。下雨天你也能这么干吗？","We can still catch the last coach.":"还能赶上末班马车。","I’ll write Mum a note.":"我还是给妈妈捎个信吧。","Back in time for tea! First round’s on me.":"正好赶上下午茶！第一轮我请。","Safe and sound. Thank you.":"平安到啦。谢谢你！","Next time I’m packing a spare pair of boots.":"下次我要多带一双靴子。","Wrap that in my scarf. Don’t scratch it!":"拿我的围巾包好，别刮花了！","A legend in my satchel! Wait till Mum hears.":"我包里装着传说装备！得赶紧告诉妈妈。","Normal patience":"耐心消耗正常","Steady income":"稳定收入","Speedrun Whale":"速通大客户",Bram:"布拉姆","The magnate":"富商","I can spare the gold. I can’t spare the afternoon.":"金币我有的是，可没空陪你耗一下午。","One trip. I like your arithmetic.":"一趟全拉了。这笔账你算得不错。","That ice had better be tax deductible.":"这块冰最好能抵税。"," in one cast! Now that’s a bargain.":" 个！一发就搞定，划算。","There goes your tip.":"你的小费没了。","My lunch meeting just became dinner.":"我的午餐会已经变成晚宴了。","Five stars. Put the next run on my tab.":"五星！下趟也记我账上。","Time’s money. Here’s what’s left.":"时间就是金钱。剩下的都给你。","I’m billing you for the carriage home.":"回家的车钱算你的。","Name your price. Quickly.":"开个价。快点。","Cancel lunch. I’m buying that.":"午餐取消。这件我要了。","25% faster drain":"耐心消耗加快 25%","1.65× at 5★":"五星报酬 1.65 倍","High-Risk Client":"高风险雇主",Pip:"皮普","The gambler":"赌徒","I brought my lucky coin. Let’s make it two.":"我带了枚幸运金币。咱们把它变成两枚吧。","Double or nothing. Grab the rest!":"要么翻倍，要么赔光。把剩下的也拉来！","Ten gold says it cracks before they do.":"我赌十个金币，这冰比他们先碎。"," on ice! I like those odds.":" 个冻成了冰棍！这把有戏。","Still got a good feeling.":"我还是觉得运气不错。","Last roll. Make it count.":"最后一掷，抓紧了。","That’s a streak! Roll again?":"连胜！再来一把？","Still breathing. I’ll take it.":"还活着。行，我认了。","Who swapped my lucky coin?":"谁掉包了我的幸运金币？","Knew it! Never doubted that coin.":"我就知道！这枚金币从没让我失望。","GOLD! Nobody move. I’m doing that roll again.":"出金了！都别动，我再掷一次。","16% faster enemies":"敌人移速提高 16%","+40% gear · 2× legendary":"装备掉率 +40% · 传说概率翻倍","Refund!":"退钱！",Staff:"法杖",Robe:"法袍",Trinket:"饰品",Common:"普通",Uncommon:"优秀",Rare:"稀有",Epic:"史诗",Legendary:"传说",Empty:"空位",Hailspire:"冰雹之锋",Stormcall:"唤风者",Splinter:"碎晶",Moonwell:"月井",Heartwood:"心木",Starweave:"星织",Windcloak:"逐风斗篷",Iceguard:"冰卫",Mistveil:"雾纱",Luckstone:"幸运石","Royal Seal":"王室印玺",Lodestar:"引路星",Snowbell:"雪铃",Riftkey:"裂隙之钥",Afterimage:"残影",Hourglass:"流光沙漏","High Tide":"潮涌",Seafoam:"海沫","Tide Pearl":"潮汐珍珠",Northwind:"北风",Snowdrift:"飞雪",Frostwing:"霜翼",Crowngilt:"鎏金王冠",Kingsilk:"御锦","Sun Coin":"曜日金币",Spellthorn:"魔棘",Nightfall:"夜幕","Soul Vial":"灵魂瓶",Deepwinter:"凛冬",Frostveil:"霜帷",Everice:"永恒之冰","Blizzard damage":"暴风雪伤害","Blizzard radius":"暴风雪半径","Frozen crit chance":"对冻结目标的暴击率","Blizzard mana cost":"暴风雪法力消耗","Max HP":"生命上限","Max mana":"法力上限","Move speed":"移动速度","Barrier strength":"护盾强度","Blink cooldown":"闪现术冷却","Mob gold":"怪物金币","Client fee":"雇主酬金","Magnet radius":"拾取半径","Nova cooldown":"冰霜新星冷却","Blink Reset":"闪现重置",Frostwave:"霜潮","Glacial Stride":"冰川步伐","Bounty Hunter":"赏金猎人","Mana Siphon":"法力虹吸",Permafrost:"永冻","Hit 20 foes in one Blizzard tick to reset Blink. 6s cooldown.":"暴风雪单跳命中 20 名敌人时重置闪现术，冷却 6 秒。","Frost Nova reaches 35% farther.":"冰霜新星半径扩大 35%。","Move 20% faster with Ice Barrier active.":"寒冰护体生效时移动速度提高 20%。","Double gold from elite kills.":"击杀精英获得双倍金币。","Cone of Cold restores 8 mana per frozen foe hit.":"冰锥术每命中一名冻结的敌人，恢复 8 点法力。","Each Blizzard hit has a 10% chance to freeze for 1.2s.":"暴风雪每次命中有 10% 的概率冻结敌人 1.2 秒。","Auto-Salvage":"自动分解","Equipped Gear":"已穿戴装备","Clear packs for a chance to find gear. Choose what to equip on your receipt.":"击败敌人有机会获得装备，在结算时选择是否穿戴。",Attribute:"属性",Equipped:"已穿戴",Drop:"新掉落",Change:"变化","Already active in another slot · Does not stack":"其他部位已激活此被动，效果不叠加",Equip:"穿戴","Keep & Equip":"保留并穿戴","Sell to Client":"卖给雇主",Vendor:"出售","Auto-sell value":"自动出售价格",Controls:"操作设置","Close controls":"关闭操作设置","Field guide":"战斗指南","Restore defaults":"恢复默认",Cancel:"取消","Save changes":"保存更改","Select a spell or item, then press a key. Occupied keys swap places.":"选择技能或物品后按下新按键。若按键已占用，将互换绑定。","Press key":"请按键","Movement, camera and interaction controls are fixed.":"移动、视角和交互按键不可修改。","Default keys selected. Save changes to apply them.":"已选用默认按键，保存后生效。","Applied for this session only. Browser storage is unavailable.":"浏览器存储不可用，按键仅在本次游戏中生效。","Client Patience":"雇主耐心","Party chat":"队伍聊天",Alive:"存活",Defeated:"已击败",Aggroed:"已引怪",Timer:"计时",Reset:"重来","End Run":"结束本局","End this run? Keep all mob gold and forfeit the client fee.":"确定结束本局吗？保留怪物掉落的金币，但失去雇主报酬。","Mute sound":"静音","Enable sound":"开启声音","Controls & keybinds":"操作与按键设置","Open chest":"开启宝箱","Monastery Cleared":"修道院已肃清","Gardens Cleared":"花园已肃清","Gardens cleared":"花园已肃清","Courtyard cleared":"庭院已肃清","Run ended":"挑战结束","Chest to the right →":"宝箱在右侧 →","← Chest to the left":"← 宝箱在左侧","Approach the chest":"靠近宝箱",Target:"训练目标",Myrmidon:"侍卫",Defender:"盾卫",Wizard:"巫师",Sorcerer:"术士",Centurion:"百夫长",Slow:"减速术",Frost:"冰霜",Arcane:"奥术",Fleeing:"逃跑中","Fire Shield":"火焰护盾",Enrage:"狂怒",Guard:"防御","Battle Shout":"战斗怒吼",HP:"生命",Mana:"法力","Shield Bash":"盾击","Bandage interrupted":"绷带治疗被打断","Channel −2s":"引导缩短 2 秒","Channel interrupted":"引导被打断","Ice Block active":"寒冰屏障生效中","Blink blocked · Right-drag to turn":"闪现受阻 · 按住右键转身","Unlock in Talent Tree":"在天赋树解锁","Stand still":"请站定施法","On cooldown":"冷却中","Restock in the hub":"请在药铺补充药剂","Buy potions in Deploy":"在酒馆购买药水","Frost cooldowns reset":"冰霜技能冷却已重置","No cast interrupted":"未打断施法",Casting:"施法中","Not ready yet":"尚未就绪","Arcane locked":"奥术系被封锁","Frost locked":"冰霜系被封锁","No rubies left":"法力红宝石已用完","Mana full":"法力已满","Health full":"生命已满","Select a target":"请选择目标","Aim inside the courtyard":"请瞄准庭院内","Out of range":"超出射程","Out of sight":"视线受阻","Face your target":"请面向目标","Low mana":"法力不足","Stand still to cast":"请站定施法","Blink ready":"闪现术已就绪","Aim inside the court":"请瞄准场内","Click to cast":"点击施放",Frostbolt:"寒冰箭",Special:"特殊技能",Blizzard:"暴风雪","Frost Nova":"冰霜新星","Cone of Cold":"冰锥术",Blink:"闪现术","Ice Block":"寒冰屏障","Ice Barrier":"寒冰护体","Ice Lance":"冰枪术","Cold Snap":"急速冷却",Counterspell:"法术反制","Arcane Explosion":"魔爆术","Arcane Exp.":"魔爆术","Blizzard I":"暴风雪 I",Evocation:"唤醒","Mana Ruby":"法力红宝石","Mana Shield":"法力护盾","Fire Blast":"火焰冲击",Polymorph:"变形术","Explosion I":"魔爆术 I","Cone I":"冰锥术 I","Frostbolt XI":"寒冰箭 XI",Bandage:"绷带","Invulnerability Potion":"无敌药水","Swiftness Potion":"迅捷药水","Invulnerability Potion · Immune for 5s":"无敌药水 · 免疫伤害，持续 5 秒","Swiftness Potion · +50% speed for 10s":"迅捷药水 · 移速提高 50%，持续 10 秒","Rank 1 · 36 yd · 1s cast. Deals 20 damage and slows by 50% for 8s.":"等级 1 · 射程 36 码，施法 1 秒。造成 20 点伤害，减速 50%，持续 8 秒。","Rank 6 · 36 yd · 8 yd radius. Channel for 8s, dealing 162 each second. Slows by 75% for 5s. Mana paid up front.":"等级 6 · 射程 36 码，半径 8 码。引导 8 秒，每秒造成 162 点伤害，减速 75%，持续 5 秒。开始引导时扣除全部法力消耗。","Rank 1 · Freeze enemies within 12 yd for up to 8s. Damage does not break the freeze.":"等级 1 · 冻结 12 码内的敌人，最多持续 8 秒。受到伤害不会解除冻结。","Rank 5 · 12 yd cone. Deals 380 damage. Shares a cooldown with rank 1. Slows by 60% for 11s.":"等级 5 · 对前方 12 码锥形区域造成 380 点伤害，减速 60%，持续 11 秒。与 1 级冰锥术共享冷却。","Blink up to 20 yd forward and clear Daze. Stops before obstacles.":"向前闪现最多 20 码并解除眩晕，遇到障碍物时停下。","Become immune and immobile for up to 10s. Cast again to cancel immediately.":"免疫伤害且无法移动，最多持续 10 秒。再次施放可立即解除。","Rank 4 · Absorb 818 damage for up to 60s. When broken by damage, freeze nearby foes within 10 yd for 8s.":"等级 4 · 吸收 818 点伤害，持续 60 秒。护盾被击破时，冻结 10 码内的敌人 8 秒。","Rank 1 · Instant · 36 yd. Fires on the move. Deals 186 damage, tripled against frozen targets.":"等级 1 · 瞬发，射程 36 码。可移动施放，造成 186 点伤害，对冻结目标造成三倍伤害。","Instant · Resets Frost Nova, Cone of Cold, Ice Block and Ice Barrier. Off the global cooldown.":"瞬发 · 重置冰霜新星、冰锥术、寒冰屏障和寒冰护体的冷却。不占用公共冷却。","Instant · 30 yd. Interrupt a cast and lock its school for 10s. Stops your own cast. Off the global cooldown.":"瞬发 · 射程 30 码。打断目标施法并封锁该法术系 10 秒。会停止自身施法，不占用公共冷却。","Rank 6 · Instant. Deals 254 damage to visible enemies within 10 yd, even while moving.":"等级 6 · 瞬发。对 10 码内可见的敌人造成 254 点伤害，可移动施放。","Rank 1 · 36 yd · 8 yd radius. Channel for 8s, dealing 25 each second. Slows by 75% for 5s. Mana paid up front.":"等级 1 · 射程 36 码，半径 8 码。引导 8 秒，每秒造成 25 点伤害，减速 75%，持续 5 秒。开始引导时扣除全部法力消耗。","Channel for 8s. Restores 1,020 mana on each 2s spirit tick. Movement ends the channel.":"引导 8 秒，每 2 秒恢复 1,020 点法力。移动会中断引导。","Start with 3 rubies. Restore 1,000–1,200 mana instantly without interrupting casts. One minute between uses.":"初始持有 3 颗，瞬间恢复 1,000–1,200 点法力，不打断施法。每分钟可使用一次。","Rank 6 · Absorb up to 570 physical damage for 60s. Costs 1 mana per point absorbed after Ice Barrier.":"等级 6 · 60 秒内最多吸收 570 点物理伤害。优先消耗寒冰护体，之后每吸收 1 点伤害消耗 1 点法力。","Rank 7 · 20 yd. Deal 471 Fire damage instantly, even while moving.":"等级 7 · 射程 20 码。瞬间造成 471 点火焰伤害，可移动施放。","Rank 4 · 30 yd · 1.5s cast. Turn a foe into a sheep for up to 50s. It heals quickly. Damage breaks the effect. One sheep at a time.":"等级 4 · 射程 30 码，施法 1.5 秒。将一名敌人变成绵羊，最多持续 50 秒。绵羊会快速回血，受伤后恢复原形。同时只能变形一个目标。","Rank 1 · Instant. Deal 35 Arcane damage within 10 yd.":"等级 1 · 瞬发。对 10 码内的敌人造成 35 点奥术伤害。","Rank 1 · 12 yd cone. Deals 104 damage and slows by 60% for 11s. Shares a cooldown with rank 5.":"等级 1 · 对前方 12 码锥形区域造成 104 点伤害，减速 60%，持续 11 秒。与 5 级冰锥术共享冷却。","Rank 11 · 36 yd · 2.5s cast. Deals 536 Frost damage and slows by 50% for 12s.":"等级 11 · 射程 36 码，施法 2.5 秒。造成 536 点冰霜伤害，减速 50%，持续 12 秒。","Heavy Runecloth · Channel for 8s. Heal 250 per second. Taking damage or moving stops first aid.":"厚符文布绷带 · 引导 8 秒，每秒恢复 250 点生命。受到伤害或移动会中断急救。"};function Ee(){const e=se(4177),c=new Float32Array(512*512),i=(l,r,f)=>{c[(r%512+512)%512*512+(l%512+512)%512]+=f};for(const[l,r]of[[16,.34],[38,.26],[86,.2],[190,.14]]){const f=Float32Array.from({length:l*l},e);for(let g=0;g<512;g++)for(let h=0;h<512;h++){const S=h/512*l,_=g/512*l,v=Math.floor(S),z=Math.floor(_);let p=S-v,b=_-z;p*=p*(3-2*p),b*=b*(3-2*b);const d=(u,m)=>f[m%l*l+u%l];c[g*512+h]+=r*((d(v,z)*(1-p)+d(v+1,z)*p)*(1-b)+(d(v,z+1)*(1-p)+d(v+1,z+1)*p)*b-.5)}}for(let l=0;l<420;l++){const r=Math.floor(e()*512),f=Math.floor(e()*512),g=1.5+e()*e()*6,h=.1+e()*.2;for(let S=-Math.ceil(g*1.6);S<=g*1.6;S++)for(let _=-Math.ceil(g*1.6);_<=g*1.6;_++){const v=Math.hypot(_,S*1.25)/g;v<1.6&&i(r+_,f+S,v<1?-h*(1-v*v):h*.3*Math.sin((v-1)/.6*Math.PI))}}for(let l=0;l<90;l++){let r=e()*512,f=e()*512;const g=e()*7,h=14+e()*50,S=.05+e()*.09;for(let _=0;_<h;_++)r+=Math.cos(g),f+=Math.sin(g),i(Math.floor(r),Math.floor(f),-S*Math.sin(_/h*Math.PI))}const a=new Uint8Array(512*512*4),o=(l,r)=>c[(r+512)%512*512+(l+512)%512],n=l=>Math.max(0,Math.min(255,127.5+127.5*l));for(let l=0;l<512;l++)for(let r=0;r<512;r++)a.set([n(o(r,l)*1.5),n((o(r+1,l)-o(r-1,l))*2.2),n((o(r,l+1)-o(r,l-1))*2.2),255],4*(l*512+r));const s=new re(a,512,512);return s.wrapS=s.wrapT=Ae,s.magFilter=Re,s.minFilter=Fe,s.generateMipmaps=s.needsUpdate=!0,s.anisotropy=8,s}let je;function We(t){return(!t.transparent||t.polygonOffset)&&(!!t.map||!!t.userData.grain)&&!t.alphaTest}function Ke(t){t.uniforms.grainMap={value:je??=Ee()},t.vertexShader=`varying vec3 grainPoint;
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
    }`)}const ce=new M(-.622,.284,-1).normalize();function qe(t){const e=t.shadow.camera,c=e.far-e.near,i=e.right-e.left;return`
    vec2 spacing=1./shadowMapSize;
    vec2 uv=shadowCoord.xy;
    float z=shadowCoord.z;
    mat2 rotateStep=mat2(-.73737,.67549,-.67549,-.73737);
    vec2 axis=vec2(.87,.49);
    float total=0.,hits=0.;
    for(int j=0;j<10;j++){
      axis=rotateStep*axis;
      vec2 offset=axis*spacing*(.55+float(j)*.91);
      float gap=(z-unpackRGBAToDepth(texture2D(shadowMap,uv+offset)))*${c.toFixed(2)};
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
  `}const oe=new WeakSet;function $e(t,e){const c=we.shadowmap_pars_fragment.replace(/#elif defined\( SHADOWMAP_TYPE_PCF_SOFT \)[\s\S]*?(?=#elif defined\( SHADOWMAP_TYPE_VSM \))/,`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
`+qe(e)+`
`);t.traverse(i=>{if(!(i instanceof N)||!i.receiveShadow)return;const a=i.material;if(!(a instanceof K)||oe.has(a))return;oe.add(a);const o=We(a),n=a.onBeforeCompile,s=a.customProgramCacheKey();a.customProgramCacheKey=()=>s+"-morning"+(o?"-grain":""),a.onBeforeCompile=(l,r)=>{n.call(a,l,r),l.fragmentShader=l.fragmentShader.replace("#include <shadowmap_pars_fragment>",c),o&&Ke(l)}})}function Vt(t,e,c=new M(-83,91,23)){$e(t,e);const i=c.clone().normalize(),a=new M().crossVectors(e.up,i).normalize(),o=new M().crossVectors(i,a),n=new M,s=e.shadow.camera;return(l,r)=>{const f=r?112:45;s.right!==f&&(Object.assign(s,{left:-f,right:f,top:f,bottom:-f}),s.updateProjectionMatrix());const g=2*f/e.shadow.mapSize.x,h=2*f/e.shadow.mapSize.y;n.set(l.x,l.y+3,l.z-8),e.target.position.copy(n).addScaledVector(a,Math.round(n.dot(a)/g)*g-n.dot(a)).addScaledVector(o,Math.round(n.dot(o)/h)*h-n.dot(o)),e.position.copy(e.target.position).add(c)}}function Xt(t){const e=new Set;t.traverse(c=>{if(!(c instanceof N))return;const i=c.material;if(!(i instanceof K)||e.has(i))return;e.add(i);const a=i.onBeforeCompile,o=i.customProgramCacheKey();i.customProgramCacheKey=()=>o+"-fibre",i.onBeforeCompile=(n,s)=>{a.call(i,n,s),n.uniforms.skyRim={value:ce},n.fragmentShader=`uniform vec3 skyRim;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 rimDir=mat3(viewMatrix)*skyRim;
        float edgeLight=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.35);
        float backlight=smoothstep(-.42,.45,dot(normal,rimDir));
        outgoingLight+=vec3(1.,.673,.32)*edgeLight*backlight*(.096+.314*smoothstep(.08,.69,-rimDir.z));
        #include <opaque_fragment>
      `)}})}const Ve=""+new URL("AppleBasket-N94Vw9Gv.glb",import.meta.url).href,Xe=""+new URL("Axe-CGk0beKG.glb",import.meta.url).href,Ye=""+new URL("Banner-DZQwc9LG.glb",import.meta.url).href,Ze=""+new URL("Centurion-66c8FQlM.glb",import.meta.url).href,Qe=""+new URL("Defender-D826OjTz.glb",import.meta.url).href,Je=""+new URL("FireStaff-C06ES9ZQ.glb",import.meta.url).href,et=""+new URL("FlourSack-DJDkgTOa.glb",import.meta.url).href,tt=""+new URL("FrostStaff-DAOzX-j-.glb",import.meta.url).href,at=""+new URL("Hammer-Boeph6kh.glb",import.meta.url).href,ot=""+new URL("Mallet-CJtbsrtq.glb",import.meta.url).href,nt=""+new URL("Myrmidon-D2PLnEnG.glb",import.meta.url).href,rt=""+new URL("Oar-DA_bHCXa.glb",import.meta.url).href,it=""+new URL("Pitchfork-OUjxoesv.glb",import.meta.url).href,st=""+new URL("Shield-D4l_T_PC.glb",import.meta.url).href,lt=""+new URL("Sickle-Dl6X7xCn.glb",import.meta.url).href,ct=""+new URL("Sorcerer-BDPBRbTC.glb",import.meta.url).href,ft=""+new URL("SpellBook-lDuqMPuI.glb",import.meta.url).href,dt=""+new URL("StrawHat-BZdqwBBD.glb",import.meta.url).href,mt=""+new URL("Sword-CHjvaAF9.glb",import.meta.url).href,ht=""+new URL("Wizard-BProoiJV.glb",import.meta.url).href,ut=`
  uniform float playerDepth;
  float coverage(vec3 eye){
    return playerDepth<=0.?1.:smoothstep(.3,.8,eye.z);
  }
`;function gt(t,e){t.uniforms.playerDepth=e,t.fragmentShader=ut+t.fragmentShader.replace("#include <clipping_planes_fragment>",`
    #include <clipping_planes_fragment>
    if(playerDepth>0.){
      float threshold=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
      if(coverage(vViewPosition)<=threshold)discard;
    }`)}function Yt(t){return t.armorChill>0||t.cold>0||t.storm>0||t.frost>0}const pt=`
  vec3 chilledColor(vec3 paint) {
    float lightness = dot(paint, vec3(.30, .59, .11));
    vec3 blue = vec3(.006, .05, .2) + lightness * vec3(.13, .66, 1.72);
    return mix(paint * vec3(.5, .8, 1.3), blue, .74);
  }
`,vt=`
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
`,O=[[0,0,0],[.15,.36,0],[-.15,.36,0],[.32,.72,0],[-.32,.72,0]],Zt=["Body","ThighL","ThighR","UpperL","UpperR","Head","ShinL","ShinR","ForeL","ForeR","Cape"],X=[...O,O[0],[.18,.204,0],[-.18,.204,0],[.365,.585,0],[-.365,.585,0],O[0],O[0],O[0]],yt=[0,0,0,0,0,0,1,2,3,4,0,4,3],j=X.length*3,W=j+2;function bt(t){const e=[];t.updateMatrixWorld(!0),t.traverse(a=>{a instanceof N&&e.push(a)});for(const a of e)a.geometry.applyMatrix4(a.matrixWorld);const c=e.find(a=>!a.name.includes("_lod"))??e[0],i=e.find(a=>a.name.includes("_lod"))??c;return{near:c.geometry,far:i.geometry,material:c.material,farMaterial:i.material}}let wt;const Qt=()=>wt??=_t();async function _t(){const t=Object.assign({"../../models/bestiary/AppleBasket.glb":Ve,"../../models/bestiary/Axe.glb":Xe,"../../models/bestiary/Banner.glb":Ye,"../../models/bestiary/Centurion.glb":Ze,"../../models/bestiary/Defender.glb":Qe,"../../models/bestiary/FireStaff.glb":Je,"../../models/bestiary/FlourSack.glb":et,"../../models/bestiary/FrostStaff.glb":tt,"../../models/bestiary/Hammer.glb":at,"../../models/bestiary/Mallet.glb":ot,"../../models/bestiary/Myrmidon.glb":nt,"../../models/bestiary/Oar.glb":rt,"../../models/bestiary/Pitchfork.glb":it,"../../models/bestiary/Shield.glb":st,"../../models/bestiary/Sickle.glb":lt,"../../models/bestiary/Sorcerer.glb":ct,"../../models/bestiary/SpellBook.glb":ft,"../../models/bestiary/StrawHat.glb":dt,"../../models/bestiary/Sword.glb":mt,"../../models/bestiary/Wizard.glb":ht}),e=new _e;return new Map(await Promise.all(Object.entries(t).map(async([c,i])=>[c.split("/").pop().slice(0,-4),bt((await e.loadAsync(i)).scene)])))}const D=(t,e,c,i)=>({rim:new M(...t),shadow:new M(...e),edge:c,lift:i}),St={town:D([1,.72,.42],[1,.95,.9],.25,.02),meadow:D([1,.78,.42],[1,.92,.8],.4,.035),rift:D([.42,.78,1],[.86,.9,1.2],.95,.12),abbey:D([1,.84,.56],[1,.94,1.08],.85,.11),sunstep:D([1,.86,.5],[.8,1,1.08],.95,.18),cinderwatch:D([.36,.95,1],[.5,1,1.3],1.15,.19)},xt=`
  varying float vTall;
  uniform vec3 rimTint, shadowTint;
  uniform vec2 reliefPower;
  ${pt}
  ${vt}
  varying vec3 vBind;
  varying vec3 vUpward;
  varying vec4 vDye;
  varying vec4 vState;
  uniform vec3 skyRim;
`,$=`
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
`,fe=(t,e)=>`
      ${t?"attribute vec4 _bones; attribute vec4 _weights;":""}
      ${e?"attribute vec2 _jointGlow;":"attribute vec2 _feet; attribute vec2 _arms;"}
      mat4 joint(int i){
        int row=gl_InstanceID;
        vec4 a=texelFetch(table,ivec2(i*3,row),0);
        vec4 b=texelFetch(table,ivec2(i*3+1,row),0);
        vec4 c=texelFetch(table,ivec2(i*3+2,row),0);
        return mat4(a.x,b.x,c.x,0.,a.y,b.y,c.y,0.,a.z,b.z,c.z,0.,a.w,b.w,c.w,1.);
      }`,de=(t,e)=>t?`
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
      if(_arms.y>.002)rig+=joint(4)*_arms.y;`;function kt(t,e,c){const i=new De({depthPacking:He});return i.customProgramCacheKey=()=>"bestiary-shadow-"+e+c,i.onBeforeCompile=a=>{a.uniforms.table=t,a.vertexShader=`uniform highp sampler2D table;
`+fe(e,c)+`
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        ${de(e,c)}
        transformed=(rig*vec4(transformed,1.)).xyz;`)},i}function Ct(t,e,c,i,a){const o=St[a],n=t.clone(),s=i&&t.vertexColors,l=s&&!!n.map;s||(n.metalness=.42),n.normalScale.set(.9,.9),n.vertexColors=s;for(const r of[n.map,n.normalMap])r&&(r.anisotropy=4);return n.customProgramCacheKey=()=>"bestiary-"+i+!!n.normalMap+s+l,n.onBeforeCompile=r=>{gt(r,e),r.uniforms.skyRim={value:ce},r.uniforms.table=c,r.uniforms.rimTint={value:o.rim},r.uniforms.shadowTint={value:o.shadow},r.uniforms.reliefPower={value:new Te(o.edge,o.lift)},r.vertexShader=`
      uniform highp sampler2D table;
      varying vec4 vDye;
      varying vec4 vState;
      varying float vTall;
      varying vec3 vBind;
      varying vec3 vUpward;
      ${i?fe(l,s)+(s?"varying float vGlow;":""):""}
      ${r.vertexShader}`,i&&(r.vertexShader=r.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
`+de(l,s)+(s?`
vGlow=_jointGlow.y;`:"")).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=normalize(mat3(rig)*objectNormal);`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed=(rig*vec4(transformed,1.)).xyz;`)),r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vTall=${i?"position.y":".8"};
      vBind=position;
      vUpward=objectNormal;
      vDye=texelFetch(table,ivec2(${j},gl_InstanceID),0);
      vState=texelFetch(table,ivec2(${j+1},gl_InstanceID),0);`);const f=l?$.replace("#include <map_fragment>",`
      if (vMapUv.x >= 0.) {
        #include <map_fragment>
      }`).replace("float glowMask=0.;","float glowMask=vGlow;").replace(/#ifdef USE_ROUGHNESSMAP[\s\S]*?#endif/,`
        vec3 pigment=diffuseColor.rgb;
        float brightness=max(max(pigment.r,pigment.g),pigment.b);
        float saturation=brightness-min(min(pigment.r,pigment.g),pigment.b);
        if(vMapUv.x>=0.) glowMask+=smoothstep(.39,.86,brightness)*smoothstep(.29,.66,saturation)*.61;`):$.replace("float glowMask=0.;","float glowMask=vGlow;");r.fragmentShader=xt+(s?`varying float vGlow;
`:"")+r.fragmentShader.replace("#include <color_fragment>",s?"":"#include <color_fragment>").replace("#include <map_fragment>",s?`#include <color_fragment>
`+f:$).replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        if(vState.w<=0.)totalEmissiveRadiance+=diffuseColor.rgb*mix(glowMask*.85+.045,.13+.1*glowMask,iced);`).replace("#include <opaque_fragment>",`
        // The same warm sky rim that separates the hero from the ground.
        float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);
        float lit=smoothstep(-.42,.45,dot(normal,mat3(viewMatrix)*skyRim));
        outgoingLight+=mix(rimTint*reliefPower.x,vec3(.42,.86,1.25),iced)*rim*(.2+.8*lit);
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
        #include <opaque_fragment>`),l&&(r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_maps>",`
        if (vMapUv.x>=0.) {
          #include <normal_fragment_maps>
        }`).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=vMapUv.x<0. ? .48 : clamp(roughnessFactor,.42,.95);
        roughnessFactor=mix(roughnessFactor,.2+.45*rime,iced);`).replace("#include <metalnessmap_fragment>",`
        #include <metalnessmap_fragment>
        metalnessFactor=vMapUv.x<0. ? .2 : metalnessFactor*.35;`))},n}function me(t,e,c,i,a,o,n="town"){const s=new Float32Array(W*4*i),l=new re(s,W,i,Pe,Be),r={value:l},f=new Ie(e,Ct(c,a,r,o,n),i),g=new ie;for(let h=0;h<i;h++)f.setMatrixAt(h,g);if(o||f.instanceMatrix.setUsage(Le),f.count=0,f.frustumCulled=!1,f.castShadow=f.receiveShadow=!0,o){const h=c.vertexColors;f.customDepthMaterial=kt(r,h&&!!c.map,h)}return t.add(f),{mesh:f,data:s,texture:l}}function he({mesh:t,data:e},c,i,a){const o=(t.count*W+j)*4;e[o]=c?.r??0,e[o+1]=c?.g??0,e[o+2]=c?.b??0,e[o+3]=i,e[o+4]=a?.r??0,e[o+5]=a?.g??0,e[o+6]=a?.b??0,e[o+7]=+!a}function ue(t){for(const{mesh:e,texture:c}of t)e.visible=e.count>0,e.visible&&(c.needsUpdate=e.instanceMatrix.needsUpdate=!0)}function Jt(t,e,c,i,a="town"){const o=[[e.near,e.material],[e.far,e.farMaterial]].map(([n,s])=>me(t,n,s,c,i,!0,a));return{begin(){for(const{mesh:n}of o)n.count=0},add(n,s,l,r,f){const g=o[+s],{mesh:h,data:S}=g,_=e.near.hasAttribute("_bones")?X.length:e.near.hasAttribute("_jointGlow")?6:5;for(let v=0;v<_;v++){const z=n[v]?v:yt[v],p=n[z].elements,[b,d,u]=X[z];let m=(h.count*W+v*3)*4;for(let y=0;y<3;y++,m+=4)S[m]=p[y],S[m+1]=p[4+y],S[m+2]=p[8+y],S[m+3]=p[12+y]-p[y]*b-p[4+y]*d-p[8+y]*u}he(g,l,r,f),h.count++},end(){ue(o)}}}function ea(t,e,c,i){const a=[[e.near,e.material],[e.far,e.farMaterial]].map(([o,n])=>me(t,o,n,c,i,!1));return{begin(){for(const{mesh:o}of a)o.count=0},add(o,n,s,l,r){const f=a[+n];f.mesh.setMatrixAt(f.mesh.count,o),he(f,s,l,r),f.mesh.count++},end(){ue(a)}}}const Mt=[-.2,-.24,.16],G=[-.24,Math.PI/2,.58],L=(t,e=[.62,0,.2])=>({prop:t,joint:4,at:Mt,turn:e}),ta={Myrmidon:[L("Axe",G)],Defender:[L("Sword"),{prop:"Shield",joint:3,at:[.2,-.2,.3],turn:[0,.16,0]}],Wizard:[L("FireStaff")],Sorcerer:[L("FrostStaff")],Centurion:[{...L("Hammer",G),at:[-.16,-.1,.18]}]},ne={prop:"StrawHat",joint:0,at:[0,1.5,-.05],turn:[-.12,0,0],dye:!0},aa={miller:{tool:L("Mallet",G),loads:[{prop:"FlourSack",joint:0,at:[0,.34,-.44],turn:[.08,Math.PI,0]}]},picker:{tool:L("Sickle",G),loads:[{prop:"AppleBasket",joint:0,at:[0,.32,-.44],turn:[.08,Math.PI,0]}]},boatman:{tool:L("Oar",G),loads:[ne]},reaper:{tool:L("Pitchfork",[.5,0,.2]),loads:[ne]},warden:{loads:[]},captain:{loads:[{prop:"Banner",joint:0,at:[.1,.4,-.42],turn:[-.1,0,-.08]}]},caller:{loads:[{prop:"SpellBook",joint:0,at:[0,.3,-.42],turn:[0,Math.PI,0]}]}},oa=t=>new ie().compose(new M(...t.at),new E().setFromEuler(new Y(...t.turn,"YXZ")),new M(1,1,1)),zt={Peach:`
  outgoingLight+=baseTint*vec3(.73,.625,.56)*softKey*shade;
  outgoingLight+=vec3(.09,.035,.025)*pow(1.-facing,2.)*softKey;
 `,Glass:`
  outgoingLight+=baseTint*(.32+.37*softKey)+vec3(.18,.41,.63)*pow(1.-facing,3.);
  outgoingLight+=vec3(.82,.95,1.)*pow(facet,130.);
 `,"Honey silk":`
  outgoingLight+=baseTint*vec3(.6,.5,.42)*softKey*shade;
  // Two lobes slide along each fibre: a clear one near the root and a honey one below it.
  vec3 fibre=normalize(hairAlong+normal*(.62*(strand-.5)-.1));
  vec3 fibre2=normalize(hairAlong+normal*(.62*(strand-.5)+.22));
  vec3 halfway=normalize(viewDir+studioKey);
  float th=dot(fibre,halfway),th2=dot(fibre2,halfway);
  float gleam=pow(max(0.,1.-th*th),70.),honey=pow(max(0.,1.-th2*th2),16.);
  outgoingLight+=softKey*lockDepth*(vec3(1.,.9,.68)*.3*gleam*(.35+strand)+vec3(.62,.36,.12)*.2*honey);
  outgoingLight+=vec3(.36,.20,.073)*pow(1.-facing,3.)*softKey*lockDepth;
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
 `,"Chestnut leather":"outgoingLight+=baseTint*.45*softKey*shade;",Pelt:"outgoingLight+=baseTint*.43*softKey*shade;",Satin:"outgoingLight+=baseTint*.43*softKey*shade;","Ivory and lapis":"outgoingLight+=baseTint*.35*softKey*shade;"},At=`
  #include <map_fragment>
  vec2 hairUv=vMapUv;
  float wander=.35*hNoise(vec2(hairUv.HAIR_ACROSS*3.,hairUv.HAIR_ALONG*2.3));
  float coarse=hNoise(vec2(hairUv.HAIR_ACROSS*HAIR_N+wander*4.,hairUv.HAIR_ALONG*1.6));
  float middle=hNoise(vec2(hairUv.HAIR_ACROSS*HAIR_N*3.1+wander*9.,hairUv.HAIR_ALONG*2.4+7.));
  float fine=hNoise(vec2(hairUv.HAIR_ACROSS*HAIR_N*8.3+wander*17.,hairUv.HAIR_ALONG*3.7+3.));
  float detail=1.-smoothstep(.35,1.4,fwidth(hairUv.HAIR_ACROSS)*HAIR_N*8.3);
  float strand=.46*coarse+.34*middle+.2*mix(.5,fine,detail);
  // The closing face of a lock squeezes the whole texture into a sliver. Leave it in shade.
  strand=mix(strand,.24,smoothstep(.05,.14,fwidth(hairUv.HAIR_ACROSS)));
  float lockDepth=smoothstep(.12,.56,strand);
  diffuseColor.rgb*=mix(vec3(.4,.29,.22),vec3(.98,.9,.78),lockDepth)*(.84+.28*fine*detail+.08);
`,Rt=`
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
`,Ft=`
  #include <normal_fragment_maps>
  vec3 hairPx=dFdx(vViewPosition),hairPy=dFdy(vViewPosition);
  vec2 hairUx=dFdx(vMapUv),hairUy=dFdy(vMapUv);
  vec3 hairAlong=hairPy*hairUx.HAIR_ACROSS-hairPx*hairUy.HAIR_ACROSS;
  hairAlong=hairAlong-normal*dot(hairAlong,normal);
  hairAlong=length(hairAlong)>1e-9?normalize(hairAlong):vec3(0.,1.,0.);
  // Round each strand from the slope of its own height.
  vec3 hairSide=cross(hairAlong,normal);
  float slope=dFdx(strand)*dot(hairPx,hairSide)/max(1e-9,dot(hairPx,hairPx))+dFdy(strand)*dot(hairPy,hairSide)/max(1e-9,dot(hairPy,hairPy));
  slope*=1.-smoothstep(.04,.1,abs(hairUx.HAIR_ACROSS)+abs(hairUy.HAIR_ACROSS));
  normal=normalize(normal+hairSide*clamp(slope*.011,-.55,.55));
`;function Pt(t){const{position:e,normal:c,color:i}=t.attributes;if(t.userData.settled||!i)return;t.userData.settled=!0;const a=new M,o=new M;for(let n=0;n<e.count;n++){const s=e.getX(n),l=e.getY(n),r=e.getZ(n);o.set(s/.05,(l-.69)/.055,(r+.1)/.045).normalize(),a.fromBufferAttribute(c,n),a.dot(o)>0&&a.lerp(o,.58).normalize(),c.setXYZ(n,a.x,a.y,a.z);const f=Math.atan2(s,-r-.1)+.35*(l-.7),g=.5+.3*Math.sin(f*5.3+1.1)+.2*Math.sin(f*11.7+4),h=.8+.3*g;i.setXYZ(n,i.getX(n)*h,i.getY(n)*h*(.97+.04*g),i.getZ(n)*h*(.9+.14*g))}c.needsUpdate=i.needsUpdate=!0}function na(t){const e={value:0},c=new Set;t.traverse(a=>{if(!(a instanceof N)||!(a.material instanceof K))return;a.name==="CrownSatin"&&Pt(a.geometry),(a.name==="StarWandCrystalSatin"||a.name==="ClaspJewelSatin")&&(a.material=a.material.clone(),a.material.emissive.setRGB(.028,.38,.73),a.material.roughness=.21);const o=a.material,n=zt[o.name]??(o.name==="Glow"?" ":void 0);if(!n||c.has(o))return;c.add(o);for(const r of[o.map,o.normalMap,o.roughnessMap])r&&(r.anisotropy=8);const s=o.onBeforeCompile,l=o.customProgramCacheKey();o.customProgramCacheKey=()=>l+"-aurora-"+o.name,o.onBeforeCompile=function(r,f){s.call(this,r,f),r.uniforms.auroraVeil=e,o.name==="Honey silk"&&(r.fragmentShader=`#define HAIR_ACROSS x
#define HAIR_ALONG y
#define HAIR_N 9.
`+Rt+r.fragmentShader.replace("#include <map_fragment>",At).replace("#include <normal_fragment_maps>",Ft)),r.fragmentShader=`uniform float auroraVeil;
`+r.fragmentShader.replace("#include <opaque_fragment>",`
       {
         vec3 baseTint=diffuseColor.rgb;
         vec3 viewDir=normalize(vViewPosition);
         float facing=clamp(dot(normal,viewDir),0.,1.);
         vec3 studioKey=normalize(vec3(-.48,.57,.86));
         float softKey=.36+.64*smoothstep(-.54,.98,dot(normal,studioKey));
         float facet=clamp(dot(normal,normalize(viewDir+studioKey)),0.,1.);
         float shade=1.-smoothstep(.27,1.12,dot(outgoingLight,vec3(.25,.65,.1)));
         ${n}
         float coolEdge=smoothstep(.13,.84,dot(normal,normalize(vec3(.9,.38,-.22))));
         outgoingLight+=vec3(.115,.30,.48)*coolEdge*pow(1.-facing,1.8)${o.name==="Pelt"?"*.3":""};
         // A steady cool outline keeps the mage readable inside a pack.
         outgoingLight+=vec3(.27,.56,.84)*smoothstep(.52,.95,1.-facing)*(1.-auroraVeil)*${o.name==="Pelt"?".14":".62"};
         if(auroraVeil>0.){
           float rim=pow(1.-facing,1.65);
           vec3 silver=vec3(.14,.17,.43)+rim*vec3(.48,.89,1.25);
           outgoingLight=mix(outgoingLight,silver+.21*outgoingLight,auroraVeil);
           diffuseColor.a*=mix(1.,.24+.62*rim,auroraVeil);
         }
       }
       #include <opaque_fragment>
     `)}});const i=[...c].filter(a=>!a.transparent);return a=>{const o=H.smoothstep(a,0,.42);if(e.value>0!=o>0)for(const n of i)n.transparent=o>0,n.needsUpdate=!0;e.value=o}}function ra(t,e,c=1){const i=new Map;for(const[p,b]of Object.entries({Chest:0,Head:0,...e})){const d=t.getObjectByName(p);if(!d?.parent)continue;const u=d.parent.getWorldQuaternion(new E);i.set(p,{bone:d,frame:u,inverse:u.clone().invert(),clip:d.quaternion.clone(),follow:Array.isArray(b)?b:[b,b,0]})}const a=new E,o=new Y;function n(p,b,d,u){const m=i.get(p);m&&(a.setFromEuler(o.set(b,d,u)).multiply(m.frame).premultiply(m.inverse),m.bone.quaternion.premultiply(a))}const s=(p,b)=>{let d=0,u=0;return{step(m,y){for(let w=y;w>0;w-=1/120){const x=Math.min(.008333333333333333,w);u+=(p*(m-d)-b*u)*x,d+=u*x}return d},kick(m){u+=m},reset(){d=u=0}}},l=s(120,17),r=s(110,16),f=s(70,8.5),g=s(75,8),h=s(420,24),S=[l,r,f,g,h];let _=0,v=!1,z=0;return{reset(p){for(const b of S)b.reset();_=p,v=!1},release(){for(const{bone:p,clip:b}of i.values())p.quaternion.copy(b)},apply({yaw:p,vy:b,up:d},u,m,y,w,x){for(const{bone:U,clip:q}of i.values())q.copy(U.quaternion);const C=Math.atan2(Math.sin(p-_),Math.cos(p-_));_=p;const k=m>0?H.clamp(C/m,-7,7):0;d&&(z=b),v!==d&&(v=d,h.kick(v?1.5:H.clamp(z*.34,-3.2,-1.2)));const A=H.clamp(y/7,-1,1.4),F=H.clamp(w/7,-1,1),R=1-.75*Math.min(1,x),I=l.step(A*.105,m)*R,P=r.step(F*.06+k*A*.022,m)*R,ge=v?H.clamp(-b*.035,-.12,.34):0,pe=f.step(A*.2+ge,m),Z=g.step(F*.17+k*.032,m),Q=.022*Math.sin(u*1.7)+.014*Math.sin(u*2.9+1.3);n("Chest",I*c,0,P*c),n("Head",-I*.62*c,0,-P*.7*c);for(const[U,q]of i)if(U!=="Chest"&&U!=="Head"){const[ve,ye,be]=q.follow;n(U,Math.max(-.07,pe+Q)*ve,Z*be,(Z+Q*.6)*ye)}return h.step(0,m)}}}export{ta as A,Jt as B,aa as C,ea as D,oa as E,Qt as F,Wt as G,Xt as H,Ut as a,Dt as b,Gt as c,se as d,Et as e,$e as f,Ot as g,Ht as h,T as i,Zt as j,qt as k,$t as l,ce as m,Yt as n,Tt as o,Kt as p,ra as q,Nt as r,Vt as s,Ue as t,na as u,ut as v,jt as w,gt as x,pt as y,B as z};
