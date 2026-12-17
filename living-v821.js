/* FORGE 8.2 — The Living Realm. Local fictional game rules.
   All new state is optional in older backups. No training or cosmetic economy changes. */
const r82OpenPanels=new Set();
function r82TogglePanel(id,open){if(open)r82OpenPanels.add(id);else r82OpenPanels.delete(id)}
const r82Details=id=>'<details '+(r82OpenPanels.has(id)?'open ':'')+'ontoggle="r82TogglePanel(\''+id+'\',this.open)">';
const R82_DAYS={3:8,4:15,5:20,8:40,9:50,12:70,16:110,22:160};
const r82Gate=n=>!n||stDisc()>=n||stStats().days>=(R82_DAYS[n]??Infinity);
const r82GateText=n=>'Discipline Lv '+n+' or '+R82_DAYS[n]+' active training days';
const R82_PROJECTS=[
 {name:'Regional trading post',hall:4,cost:{silver:800,timber:50,stone:35,iron:20},desc:'One additional local resource bundle on every new voyage.'},
 {name:'Jarl’s trade quarter',hall:5,cost:{silver:2200,timber:100,stone:80,iron:45,relic:3},desc:'Two local resource bundles per voyage.'},
 {name:'Great charter of the realm',hall:6,cost:{silver:5500,timber:180,stone:140,iron:90,relic:8},desc:'Three local resource bundles per voyage; a permanent realm milestone.'}
];
const R82_SPECIAL=['Timber','Iron','Stone','Amber','Voyage seals','Dungeon provisions','Iron & stone','Runic stone & regional goods'];
const r82Fresh=()=>({version:1,deliveries:Array(8).fill(0),districts:[],secrets:0,clues:[],cluesUsed:0,fragments:Array(13).fill(0),heroicParts:0,mythicParts:0,reforges:Array(13).fill(0),attunements:[],attunement:null,visits:0,orders:0,projects:0,board:{active:null,next:0,done:0},outerOath:false,flagshipReturns:0});
const r82Get=w=>w.living||r82Fresh();
const r82Ensure=w=>w.living??=r82Fresh();
const r82District=(w,id)=>r82Get(w).districts.find(v=>v.id===id)||{id,level:0,visit:0,next:0};
function r82EnsureDistrict(w,id){let z=r82Ensure(w),v=z.districts.find(x=>x.id===id);if(!v){v={id,level:0,visit:0,next:0};z.districts.push(v)}return v}
const r82Arr=(a,n,max=Number.MAX_SAFE_INTEGER)=>Array.isArray(a)&&a.length===n&&a.every(x=>stInt(x,0,max));
function r82Validate(w){
 const z=w.living;if(z===undefined)return true;
 if(!stKeys(z,Object.keys(r82Fresh()))||z.version!==1||!r82Arr(z.deliveries,8)||!z.deliveries.every((n,i)=>n<=w.heritage.harvested[i]-w.heritage.stock[i])||!r82Arr(z.fragments,13)||!r82Arr(z.reforges,13)||!['secrets','cluesUsed','heroicParts','mythicParts','visits','orders','projects','flagshipReturns'].every(k=>stInt(z[k]))||z.flagshipReturns>w.completed||typeof z.outerOath!=='boolean')return false;
 if(!Array.isArray(z.clues)||z.clues.length>SG_SITES.length||new Set(z.clues).size!==z.clues.length||!z.clues.every(i=>stInt(i,0,SG_SITES.length-1)))return false;
 if(!Array.isArray(z.districts)||z.districts.length>w.homes.length||new Set(z.districts.map(x=>x.id)).size!==z.districts.length||!z.districts.every(x=>stKeys(x,['id','level','visit','next'])&&stInt(x.id,1,w.homes.length)&&w.homes[x.id-1].loc!==null&&stInt(x.level,0,3)&&(!x.level||w.homes[x.id-1].hall>=R82_PROJECTS[x.level-1].hall)&&stInt(x.visit)&&stInt(x.next)))return false;
 if(z.projects!==z.districts.reduce((n,v)=>n+v.level,0)||z.visits!==z.districts.reduce((n,v)=>n+v.visit,0)||z.orders>z.visits)return false;
 const validAtt=a=>stKeys(a,['slot','style','tier'])&&stInt(a.slot,0,12)&&stInt(a.style,0,2)&&stInt(a.tier,1,2),key=a=>a.slot+':'+a.style+':'+a.tier;
 if(!Array.isArray(z.attunements)||z.attunements.length>78||!z.attunements.every(validAtt)||new Set(z.attunements.map(key)).size!==z.attunements.length||!z.reforges.every((n,i)=>n===z.attunements.filter(a=>a.slot===i).length)||z.attunement!==null&&(!validAtt(z.attunement)||!z.attunements.some(a=>key(a)===key(z.attunement))))return false;
 let b=z.board;return stKeys(b,['active','next','done'])&&stInt(b.next)&&stInt(b.done)&&(b.active===null||stKeys(b.active,['kind','base'])&&stInt(b.active.kind,0,R82_ORDERS.length-1)&&stInt(b.active.base));
}
// New cargo measured in individual lots. Old stLootQty and old provision revisions stay unchanged.
const r82Base=(route,tier)=>route<5?stLootQty(route,tier):Math.max(1,([6,8,10][route-5]??10)+Math.floor((tier-REALMS[route].tier)/2));
const r82Extra=(route,tier,ext)=>Math.floor(r82Base(route,tier)*[0,.30,.60,1.10][ext]);
const r82Qty=(route,tier,ext=0)=>r82Base(route,tier)+r82Extra(route,tier,ext);
function r82Mats(route,rarity){
 let primary=['timber','stone','iron','stone','stone','iron','timber','relic'][route],
 n=primary==='relic'?1+Math.floor(rarity/4):1+Math.floor(route/2)+Math.floor(rarity/3),
 out={[primary]:n};
 if(rarity>=2&&primary!=='iron')out.iron=1+Math.floor(route/3);
 if((rarity>=4||route===4&&rarity>=3)&&primary!=='relic')out.relic=1;
 if(route===7)out.stone=3;
 return out
}
function r82Roll(route,tier,random=Math.random,ext=0){
 let r=REALMS[route],loot={},rarity=0,qty=r82Qty(route,tier,ext);
 for(let i=0;i<qty;i++){let n=random()*10000,k=0;while(k<5&&n>=r.odds[k])n-=r.odds[k++];const pool=R821_POOLS[k],key=pool[Math.min(pool.length-1,Math.floor(n/r.odds[k]*pool.length))];loot[key]=(loot[key]||0)+1;rarity=Math.max(rarity,k)}
 let materialGrade=-1;if(random()*100<h77MaterialChance(route,ext)){let n=random()*10000;materialGrade=0;while(materialGrade<5&&n>=r.odds[materialGrade])n-=r.odds[materialGrade++];Object.assign(loot,r82Mats(route,materialGrade))}
 return {rarity,loot,materialGrade}
}
function r82ValidCargo(v){
 if(!stKeys(v.cargo82,['version','project','materialGrade'])||![3,4].includes(v.cargo82.version)||!stInt(v.cargo82.project,0,3)||!stInt(v.cargo82.materialGrade,-1,5)||v.legacy!==null||v.tier<REALMS[v.route].tier||v.end!==v.start+h76Duration(v.route,v.crew,v.provision?.ext||0)||v.provision&&v.provision.rewardVersion!==3)return false;
 let keys=v.cargo82.version===3?VALUABLES:R821_ALL_VALUABLES,goods=Object.entries(v.loot).filter(([k])=>keys.includes(k)),mats=Object.fromEntries(Object.entries(v.loot).filter(([k])=>!keys.includes(k)));
 return goods.reduce((a,[k,n])=>a+n,0)===r82Qty(v.route,v.tier,v.provision?.ext||0)&&Math.max(...goods.map(([k])=>r821Rarity(k)))===v.rarity&&[v.cargo82.materialGrade<0?{}:r82Mats(v.route,v.cargo82.materialGrade)].some(x=>stKeys(mats,Object.keys(x))&&Object.keys(x).every(k=>mats[k]===x[k]))
}
function r82Expected(route,tier,ext=0){return Math.round(r82Qty(route,tier,ext)*REALMS[route].odds.reduce((n,x,i)=>n+x*SELL[VALUABLES[i]],0)/10000)}
function r82Return(w,v){
 if(!v.cargo82)return;
 let z=r82Ensure(w),theme=LOCATIONS[w.homes[v.home-1].loc].theme,n=v.cargo82.project;
 if(v.route===7)z.flagshipReturns++;
 if(n){const bonuses=[{timber:5},{iron:2},{stone:5},{amber:2},{},{},{iron:2,stone:2},{stone:2}][theme];for(let [k,q] of Object.entries(bonuses))w.inv[k]+=q*n;if(theme===4)w.legacy.seals+=n;if(theme===5)w.legacy.provisions+=2*n;if(theme===7)w.legacy.stock[7]+=2*n;}
}
function r82Project(){
 stChange(w=>{let h=stHome(w),d=r82District(w,h.id),p=R82_PROJECTS[d.level];if(h.loc===null||!p||h.hall<p.hall||!stAfford(w,p.cost))return;stSpend(w,p.cost);r82EnsureDistrict(w,h.id).level++;r82Ensure(w).projects++;stLog(w,'Constructed '+p.name+' at '+stName(h));return p.name+' complete.'})
}
function r82ProjectsHTML(w,h){
 if(h.loc===null)return '';let d=r82District(w,h.id),n=R82_PROJECTS[d.level],theme=LOCATIONS[h.loc].theme;
 return r82Details('project')+'<summary>Realm projects · '+d.level+'/3</summary><div class="row h76-guest">'+h76Art('building',Math.max(0,d.level-1),'Trade district')+'<div><h3>'+LOCATIONS[h.loc].region+' charter</h3><small>Local specialty: '+R82_SPECIAL[theme]+'</small></div></div><p>Invest in permanent infrastructure. Earn '+d.level+' regional bonus bundle(s) on each new voyage from this settlement. Existing departures retain their recorded rewards.</p>'+(n?'<div class="st-build"><b>'+n.name+'</b><p>'+n.desc+' Requires Hall '+n.hall+'.</p>'+stCostHTML(w,n.cost)+sgBtn('Construct','r82Project()',h.hall>=n.hall&&stAfford(w,n.cost),true)+'</div>':'<p class="good">Great charter completed.</p>')+'<small>Trade quarters move with their settlement; bonuses adapt to the new region. No additional Hearthmark cosmetics.</small></details>'
}
// Rotating visitors never expire, including after the original lore archive is finished.
const R82_VISITORS=['Traveling merchant','Harvest steward','Wandering skald','Runesmith','Harbor quartermaster','Story collector'];
function r82Offer(w,h){
 let d=r82District(w,h.id),tier=h76Home(w,h.id).inn,theme=LOCATIONS[h.loc].theme,k=(d.visit+theme)%6,z=r82Get(w);
 let crop=[0,3,4,1,2,5,6,7][(Math.floor(d.visit/6)+theme)%8];if(H76_CROPS[crop].tier>Math.max(1,h76Home(w,h.id).farm))crop=[0,3,4][(d.visit+theme)%3];
 let qty=5+tier*2,c=H76_CROPS[crop],site=SG_SITES.map((_,i)=>i).filter(i=>sgKnown(S.saga,i)&&!z.clues.includes(i))[(d.visit+theme)%Math.max(1,SG_SITES.filter((_,i)=>sgKnown(S.saga,i)&&!z.clues.includes(i)).length)];
 const material=['timber','iron','stone'][theme%3],n=2+tier,cost=Math.ceil(n*EXCHANGE[material]*.8);
 if(k===0)return {k,title:R82_VISITORS[k],text:'Offers '+n+' '+RES[material]+' for '+cost+' Silver.',cost:{silver:cost},reward:{[material]:n}};
 if(k===1||k===5)return {k,title:R82_VISITORS[k],text:'Requests '+qty+' '+c.name+' for '+(c.seed*2+tier*4)+' Silver and 1 '+RES[material]+'.',crop,qty,reward:{silver:c.seed*2+tier*4,[material]:1}};
 if(k===2&&site!==undefined)return {k,title:R82_VISITORS[k],text:'A hidden passage in '+SG_SITES[site].name+' is rumored to contain a cache. Pay '+(12+tier*4)+' Silver for the route. On a victorious return, recover bonus iron, stone and targeted crafting fragments. The clue stays until then.',cost:{silver:12+tier*4},clue:site};
 if(k===3)return {k,title:R82_VISITORS[k],text:'Trade 3 Iron and '+(10*tier)+' Silver for '+(tier+1)+' targeted fragments (selected equipment slot).',cost:{iron:3,silver:10*tier},fragment:tier+1};
 return {k,title:R82_VISITORS[k],text:'Deliver '+qty+' '+c.name+' for '+(tier+1)+' voyage seals.',crop,qty,seals:tier+1};
}
function r82Visitor(action){
 stChange(w=>{let h=stHome(w),b=h76Home(w,h.id),d=r82District(w,h.id);if(h.loc===null||!b.inn||Date.now()<d.next||!['accept','dismiss'].includes(action))return;
 let o=r82Offer(w,h),z=r82Ensure(w);if(action==='accept'){
 if(!stInt(sgSlot,0,12)&&o.fragment)return;
 if(o.cost&&!stAfford(w,o.cost)||o.crop!==undefined&&w.heritage.stock[o.crop]<o.qty)return;
 if(o.cost)stSpend(w,o.cost);if(o.crop!==undefined){w.heritage.stock[o.crop]-=o.qty;z.deliveries[o.crop]+=o.qty;z.orders++}
 if(o.reward)stAdd(w,o.reward);if(o.clue!==undefined)z.clues.push(o.clue);if(o.fragment)z.fragments[sgSlot]+=o.fragment;if(o.seals)w.legacy.seals+=o.seals;
 }
 d=r82EnsureDistrict(w,h.id);d.visit++;z.visits++;d.next=Date.now()+[0,24,18,12][b.inn]*H76_HOUR;stLog(w,o.title+(action==='accept'?' · agreement fulfilled':' · departed'));return action==='accept'?'Visitor agreement fulfilled.':'Visitor dismissed; another will arrive later.'
 })
}
function r82VisitorHTML(w,h,now){
 let b=h76Home(w,h.id);if(!b.inn)return '';let d=r82District(w,h.id),o=r82Offer(w,h),ready=now>=d.next,afford=(!o.cost||stAfford(w,o.cost))&&(o.crop===undefined||w.heritage.stock[o.crop]>=o.qty);
 return '<section><h3>Returning travelers</h3>'+(ready?'<div class="row h76-guest">'+h76Art('item',8+o.k%4,o.title)+'<div><b>'+o.title+'</b><p>'+o.text+'</p></div></div>'+(o.fragment?'<label>Fragment type <select onchange="sgSlot=+this.value;render()">'+SG_SLOTS.map((n,i)=>'<option value="'+i+'" '+(sgSlot===i?'selected':'')+'>'+n+'</option>').join('')+'</select></label>':'')+'<div class="row">'+sgBtn('Accept visitor offer',"r82Visitor('accept')",afford,true)+sgBtn('Dismiss',"r82Visitor('dismiss')")+'</div>':'<p id="r82GuestTimer">Next visitor in '+clock(d.next-now)+'</p>'+sgBtn('Check arrivals','render()'))+'<small>The traveler waits indefinitely until you accept or dismiss. New visitors continue after all 90 original tales.</small></section>'
}
const R82_ORDERS=[
 {name:'Voyage charter',desc:'Return from 3 more sea voyages',qty:3,value:(w,d)=>w.completed,reward:{iron:5,stone:5}},
 {name:'Adventurer’s charter',desc:'Clear 2 more dungeons',qty:2,value:(w,d)=>d.cleared,reward:{timber:8,iron:4}},
 {name:'Hearth supply charter',desc:'Deliver 2 more crop requests to visitors',qty:2,value:w=>r82Get(w).orders,reward:{stone:6,iron:3}},
 {name:'Harvester’s charter',desc:'Harvest 40 more crops',qty:40,value:w=>w.heritage.harvested.reduce((a,b)=>a+b,0),reward:{timber:6,stone:6}},
 {name:'Skald’s charter',desc:'Resolve 4 more dungeon encounters',qty:4,value:(w,d)=>d.events,reward:{iron:5,relic:1}}
];
function r82BoardAction(kind){
 sgChange((w,d)=>{if(stHome(w).loc===null)return;let b=r82Ensure(w).board;
 if(kind==='claim'){if(!b.active)return;let q=R82_ORDERS[b.active.kind];if(q.value(w,d)-b.active.base<q.qty)return;stAdd(w,q.reward);b.active=null;b.done++;b.next=Date.now()+7*ST_DAY;return 'Charter fulfilled; next board opens in seven days.'}
 if(kind==='abandon'){if(!b.active)return;b.active=null;return 'Charter released without penalty.'}
 if(!stInt(kind,0,R82_ORDERS.length-1)||b.active||Date.now()<b.next)return;let q=R82_ORDERS[kind];b.active={kind,base:q.value(w,d)};return 'Charter accepted; complete at your own pace.'
 })
}
function r82BoardHTML(w,d){
 let b=r82Get(w).board,a=b.active;return r82Details('board')+'<summary>Realm charter board · '+b.done+' fulfilled</summary><p>Choose one ongoing objective. No due date, no training streak requirement. After claiming, a new charter opens in seven days.</p>'+(a?(()=>{let q=R82_ORDERS[a.kind],n=Math.max(0,q.value(w,d)-a.base);return '<b>'+q.name+'</b><p>'+q.desc+' · '+Math.min(q.qty,n)+'/'+q.qty+'</p>'+sgBar(n,q.qty,'energy')+'<small>Reward: '+stText(q.reward)+'</small><div class="row">'+sgBtn('Claim charter',"r82BoardAction('claim')",n>=q.qty,true)+sgBtn('Choose another',"r82BoardAction('abandon')")+'</div>'})():Date.now()<b.next?'<p>New charters in '+clock(b.next-Date.now())+'</p>':R82_ORDERS.map((q,i)=>'<div class="st-build"><b>'+q.name+'</b><p>'+q.desc+'</p><small>'+stText(q.reward)+'</small>'+sgBtn('Accept charter','r82BoardAction('+i+')')+'</div>').join(''))+'</details>'
}
// Dismantle spare items into slot-specific crafting components. Only one active attunement.
const R82_STYLES=['Edge · extra strike','Ward · extra defense','Focus · extra skill'];
function r82Dismantle(id){sgChange((w,d)=>{if(d.run||!stInt(id,0,SG_ITEMS.length-1)||sgFreeGear(d,id)<1||!sgHouse(d,w.selected)[0])return;let it=SG_ITEMS[id];d.gear[id]--;r82Ensure(w).fragments[it.slot]+=it.rarity+1;w.inv.iron+=Math.floor(it.rarity/2);return 'Recovered '+(it.rarity+1)+' '+SG_SLOTS[it.slot]+' fragments.'})}
const r82HasAttunement=(z,slot,style,tier)=>z.attunements.some(a=>a.slot===slot&&a.style===style&&a.tier===tier);
function r82Reforge(slot,style,tier){
 sgChange((w,d)=>{if(d.run||!stInt(slot,0,12)||!stInt(style,0,2)||!stInt(tier,1,2)||stHome(w).loc===null)return;
 let z=r82Ensure(w),it=SG_ITEMS[d.equipped[slot]],cost={silver:tier===2?280:100,iron:tier===2?10:4};
 if(!it||it.rarity<(tier===2?4:2))return;
 if(r82HasAttunement(z,slot,style,tier)){if(z.attunement?.slot===slot&&z.attunement.style===style&&z.attunement.tier===tier)return;z.attunement={slot,style,tier};return 'Previously forged attunement activated for free.'}
 if(sgHouse(d,w.selected)[0]<(tier===2?3:2)||z.fragments[slot]<(tier===2?12:6)||(tier===2?z.mythicParts<2:z.heroicParts<2)||!stAfford(w,cost))return;
 stSpend(w,cost);z.fragments[slot]-=tier===2?12:6;if(tier===2)z.mythicParts-=2;else z.heroicParts-=2;z.attunement={slot,style,tier};z.attunements.push({...z.attunement});z.reforges[slot]++;return 'Forged '+R82_STYLES[style]+' attunement on '+SG_SLOTS[slot]+'. Only one active.'})
}
function r82ReforgeHTML(w,d){
 let z=r82Get(w),slot=sgSlot,it=SG_ITEMS[d.equipped[slot]],a=z.attunement;
 return r82Details('reforge')+'<summary>Reforging · '+z.heroicParts+' Heroic cores · '+z.mythicParts+' Mythic cores</summary><p>Salvage spare gear at the smith. Fragments + dungeon cores create a selectable attunement on a slot. Only one attunement is active across the warrior. Previously forged choices can be reactivated free when eligible equipment is worn.</p><p>'+SG_SLOTS[slot]+' fragments: '+z.fragments[slot]+'</p>'+(a?'<p class="good">Active: '+SG_SLOTS[a.slot]+' · '+R82_STYLES[a.style]+' · Tier '+a.tier+'</p>':'')+[1,2].map(t=>'<div class="st-build"><b>'+['','Heroic','Mythic'][t]+' attunement</b><small>Smith '+(t===2?3:2)+' · '+(t===2?'Legendary':'Rare')+' gear or better · '+(t===2?12:6)+' fragments · 2 cores · '+(t===2?'280 Silver, 10 Iron':'100 Silver, 4 Iron')+'</small><div class="row">'+R82_STYLES.map((n,i)=>{let owned=r82HasAttunement(z,slot,i,t),active=a?.slot===slot&&a.style===i&&a.tier===t;return sgBtn((active?'Active: ':owned?'Activate: ':'Forge: ')+n,'r82Reforge('+slot+','+i+','+t+')',!d.run&&!active&&!!it&&it.rarity>=(t===2?4:2)&&(owned||sgHouse(d,w.selected)[0]>=(t===2?3:2)&&z.fragments[slot]>=(t===2?12:6)&&(t===2?z.mythicParts>=2:z.heroicParts>=2)&&stAfford(w,{silver:t===2?280:100,iron:t===2?10:4})))}).join('')+'</div></div>').join('')+'</details>'
}
function r82Stats(v,d){let a=r82Get(S.settlement).attunement,it=a&&SG_ITEMS[d.equipped[a.slot]];if(it&&it.rarity>=(a.tier===2?4:2))v[['atk','def','skill'][a.style]]+=a.tier===2?5:3;return v}
function r82OuterOath(){sgChange((w,d)=>{if(d.run||r82Get(w).outerOath||!d.mastery.slice(12).every(m=>m[2]>0)||w.legacy.seals<20)return;w.legacy.seals-=20;r82Ensure(w).outerOath=true;return 'Oath of the Outer Realms sworn. Your original Legacy oaths are preserved.'})}
function r82OathHTML(w,d){return r82Details('oath')+'<summary>Oath of the Outer Realms · '+(r82Get(w).outerOath?'Sworn':'Not yet sworn')+'</summary><p>Clear all 12 Outer Realms sites on Mythic and offer 20 voyage seals. Honorary distinction, not a reset.</p>'+sgBtn('Swear oath','r82OuterOath()',!d.run&&!r82Get(w).outerOath&&d.mastery.slice(12).every(m=>m[2]>0)&&w.legacy.seals>=20,true)+'</details>'}
// New expeditions only; an older active dungeon keeps its original events and rewards.
const R82_EVENTS=[
 {title:'The sealed side chamber',text:'A stone door hides a secret cache. Spend two energy to open it carefully or force it at a health cost.',safe:'Careful opening · 2 energy',risk:'Force the door · health cost'},
 {title:'The broken crossing',text:'Choose the safer route with a short rest, or risk the narrow crossing to recover supplies.',safe:'Take the long path · restore health',risk:'Cross the ruins · materials'},
 {title:'The underground trader',text:'A wandering trader offers to exchange one of your carried draughts for recovered equipment.',safe:'Pass by · recover energy',risk:'Trade one draught · equipment'},
 {title:'The cursed reliquary',text:'An ancient offering promises a valuable relic at a cost. You can leave it untouched.',safe:'Leave it · restore energy',risk:'Claim reliquary · health cost'}
];
const R82_EVENT_TYPES=['secret','crossing','trader','reliquary'];
const R82_EVENT_NAMES={
 secret:'Hidden side chamber',crossing:'Broken crossing',trader:'A traveling merchant',reliquary:'Cursed reliquary'
};
const R82_EVENT_HINTS={
 secret:'Use energy or health to uncover a cache.',crossing:'Take shelter or risk the crossing for materials.',trader:'Exchange a draught for equipment, or pass.',reliquary:'Risk health for ancient valuables.'
};
const R82_THEMES=['Roots and thorns','Ancient stone','Flooded ruins','Rime and ice','Storm and mist','Embers and ash'];
function r82Opts(r){
 l72Opts(r);
 if(r.room===0||r.room===SG_SITES[r.site].rooms-1||r.options.length!==2)return;
 let theme=SG_SITES[r.site].theme;
 if(sgRand(r)<.64){let pool=theme===0?['secret','crossing','trader']:theme===1?['secret','reliquary','trader']:theme===2?['crossing','trader','secret']:theme===3?['crossing','secret','reliquary']:theme===4?['reliquary','crossing','trader']:['reliquary','trader','secret'];r.options[1]=sgPick(r,pool)}
 if(r.legacy.cacheRoom===r.room||r.depth82.clue&&!r.depth82.secrets)r.options[1]='secret';
}
function r82StartRun(r,w){r.depth82={version:1,secrets:0,clue:r82Get(w).clues.includes(r.site)}}
function r82ValidRun(r){let x=r.depth82;return x===undefined||stKeys(x,['version','secrets','clue'])&&x.version===1&&!!r.legacy&&stInt(x.secrets,0,r.room)&&typeof x.clue==='boolean'}
function r82EventCost(r){return Math.max(6,Math.ceil(r.stats.maxHP*[.10,.14,0,.22][r.event-3]*(1+r.difficulty*.18)))}
function r82EventOK(r,choice){if(choice==='safe')return r.event!==3||r.energy>=2;return r.event===5?r.potions>0:r.hp>r82EventCost(r)}
function r82EventAction(choice,rev){
 sgChange((w,d)=>{let r=d.run;if(!r?.depth82||r.mode!=='event'||r.event<3||r.rev!==rev||!['safe','risk'].includes(choice)||!r82EventOK(r,choice))return;
 let k=r.event;r.rev++;r.events++;d.events++;
 if(k===3){if(choice==='safe')r.energy-=2;else r.hp-=r82EventCost(r);r.depth82.secrets++;sgVal(r,3,Math.min(4,1+Math.floor(r.site/5)));sgDrop(r,5);sgNote(r,'You secured a secret cache.')}
 if(k===4){if(choice==='safe'){r.hp=Math.min(r.stats.maxHP,r.hp+Math.ceil(r.stats.maxHP*.10))}else{r.hp-=r82EventCost(r);let m=['timber','stone','iron'][SG_SITES[r.site].theme%3];r.loot[m]+=2+r.difficulty+Math.floor(r.site/8);sgNote(r,'Recovered '+RES[m]+' from the crossing.')}}
 if(k===5){if(choice==='safe')r.energy=Math.min(5,r.energy+2);else{r.potions--;sgDrop(r,6,Math.min(3,r.difficulty+1));sgNote(r,'Traded a draught for equipment.')}}
 if(k===6){if(choice==='safe')r.energy=Math.min(5,r.energy+1);else{r.hp-=r82EventCost(r);r.loot.relic+=r.difficulty>0?1:0;r.loot[r821DungeonVal(r,Math.min(4,2+r.difficulty))]+=1;sgNote(r,'The reliquary yields an ancient offering.')}}
 sgAdvance(r,d);return 'Encounter resolved.'
 })
}
function r82EventHTML(r){let ev=R82_EVENTS[r.event-3];return '<h3>'+ev.title+'</h3><p>'+ev.text+'</p><div class="sg-choice">'+sgBtn(ev.safe,"sgEvent('safe',"+r.rev+')',r82EventOK(r,'safe'))+sgBtn(ev.risk+(r.event===5?'':' · '+r82EventCost(r)+' HP'),"sgEvent('risk',"+r.rev+')',r82EventOK(r,'risk'),true)+'</div>'+(r.event===3&&!r82EventOK(r,'safe')&&!r82EventOK(r,'risk')?sgBtn('Leave chamber','r82Skip('+r.rev+')'):'')}
function r82Skip(rev){sgChange((w,d)=>{let r=d.run;if(!r?.depth82||r.rev!==rev||r.mode!=='event'||r.event!==3||r82EventOK(r,'safe')||r82EventOK(r,'risk'))return;r.rev++;sgAdvance(r,d);return 'Left the cache undisturbed.'})}
function r82PuzzleText(r){
 let a=r.puzzle,style=(r.site+r.room+r.difficulty+r.id)%4,seq,desc;
 if(style===0){seq=[(a+4)%6,(a+2)%6,a,(a+4)%6,(a+2)%6];desc='Repeat the three-rune inscription.'}
 if(style===1){seq=[(a+3)%6,(a+1)%6,(a+3)%6,(a+1)%6,(a+3)%6,(a+1)%6];desc='The repeating pair conceals a third rune: choose the rune immediately before the second rune of the pair.'}
 if(style===2){seq=[a,(a+1)%6,(a+1)%6,(a+2)%6,(a+2)%6,(a+3)%6,(a+3)%6,(a+4)%6,(a+4)%6,(a+5)%6,(a+5)%6];desc='Pairs climb around the rune wheel. Continue the cycle.'}
 if(style===3){seq=[(a+1)%6,(a+3)%6,(a+4)%6,(a+3)%6,(a+1)%6];desc='The lock asks for the rune immediately before the first and last rune in the inscription.'}
 return '<p>'+desc+' <b class="sg-rune">'+seq.map(i=>SG_WORDS[i]).join(' ')+' ?</b></p><small>'+seq.map(i=>SG_WORD_NAMES[i]).join(' · ')+' · ?<br>Rune wheel: '+SG_WORD_NAMES.join(' → ')+'</small>'
}
// Boss counterplay varies by site theme and is previewed before the choice.
const R82_BOSS_HINTS={
 1:'Raven curse: unguarded heavy attacks drain an additional energy.',
 3:'Ironroot carapace: basic strikes into Guard are weakened; use runic skills.',
 5:'Frost ward: skills are weakened above half health. Break the ward with strikes.',
 7:'Tidal pressure: unguarded heavy hits deal 18% more damage.',
 9:'Ember recoil: attacking into Guard scorches the party.',
 11:'Worldwyrm: piercing hits weaken unguarded energy reserves.',
 13:'Rune fracture: skills into Guard lose extra power.',
 15:'Stone Tyrant: repeated guards against heavy hits weaken protection further.',
 17:'Rime Queen: unguarded heavy hits above half health cost one energy.',
 19:'Abyss Leviathan: piercing attacks deal 15% more damage if unguarded.',
 21:'Cinder Colossus: attacks into Guard cause stronger ember recoil.',
 23:'Twilight Wyrm: second-phase heavy attacks punish unguarded strikes.'
};
function r82BossHint(r){return r.depth82&&r.enemy?.boss?' · '+R82_BOSS_HINTS[r.site]:''}
function r82BossDamage(r,action,intent,damage){if(!r.depth82||!r.enemy.boss)return damage;if(r.site===3&&intent==='Guard'&&action==='strike')return Math.max(1,Math.floor(damage*.75));if(r.site===13&&intent==='Guard'&&['skill','invocation'].includes(action))return Math.max(1,Math.floor(damage*.82));return damage}
function r82BossHarm(r,action,intent,harm){if(!r.depth82||!r.enemy.boss)return harm;let i=r.site,phase=r.enemy.hp<=r.enemy.max/2;
 if(i===15&&action==='guard'&&intent==='Heavy attack'&&r.legacy.guard>1)harm+=Math.max(1,Math.ceil(harm*.12));
 if(action==='guard')return harm;
 if(i===7&&intent==='Heavy attack'||i===19&&intent==='Piercing attack')harm+=Math.ceil(harm*(i===7?.18:.15));
 if(i===23&&phase&&intent==='Heavy attack'&&action==='strike')harm+=Math.ceil(harm*.15);
 if(i===1&&intent==='Heavy attack'||i===11&&intent==='Piercing attack'||i===17&&!phase&&intent==='Heavy attack')r.energy=Math.max(0,r.energy-1);
 return harm
}
function r82GuardRecoil(r,action,intent){if(r.depth82&&r.enemy.boss&&[9,21].includes(r.site)&&intent==='Guard'&&['strike','skill','invocation'].includes(action)){let n=Math.max(1,Math.ceil(r.stats.maxHP*(r.site===21?.05:.035)));r.hp=Math.max(1,r.hp-n);sgNote(r,'Ember recoil costs '+n+' health.');}}
function r82DungeonReturn(w,d,r,mode){
 if(!r.depth82||mode==='defeat')return;let z=r82Ensure(w);z.secrets+=r.depth82.secrets;
 if(mode!=='clear')return;
 if(r.difficulty===1){z.heroicParts+=1+Number(!!SG_SITES[r.site].boss);r.loot.iron+=2+Math.floor(r.site/8)}
 if(r.difficulty===2){z.mythicParts+=1+Number(!!SG_SITES[r.site].boss);r.loot.iron+=3+Math.floor(r.site/8);r.loot.relic++}
 if(r.depth82.clue&&z.clues.includes(r.site)){z.clues=z.clues.filter(i=>i!==r.site);z.cluesUsed++;r.loot.iron+=2+r.difficulty;r.loot.stone+=2;z.fragments[(r.site+r.difficulty)%SG_SLOTS.length]+=2;sgLog(d,'Skald’s hidden route recovered at '+SG_SITES[r.site].name)}
}
// Fertilizer modes and transactional bulk farm actions. Old plot records are kept.
const r82Seed=(crop,boost)=>H76_CROPS[crop].seed+(boost?H76_BONEMEAL_COST:0);
const r82CropQty=(crop,tier,yieldBoost=false)=>H76_CROPS[crop].yield+tier-1+(yieldBoost?Math.ceil(H76_CROPS[crop].yield/2):0);
function r82Plot(w,b,slot,crop,mode,now){
 let c=H76_CROPS[crop];if(!c||!b.farm||b.farm<c.tier||slot>=b.plots.length||b.plots[slot]!==null||!stInt(mode,0,2)||w.inv.silver<r82Seed(crop,mode))return false;
 w.inv.silver-=r82Seed(crop,mode);b.plots[slot]={crop,start:now,ready:now+h76GrowMs(crop,mode===1),qty:r82CropQty(crop,b.farm,mode===2),tier:b.farm,fertilized:mode===1,...(mode===2?{yieldBoost:true}:{})};return true
}
function r82Bulk(kind,crop=0,mode=0){
 stChange(w=>{let h=stHome(w),b=h76Home(w,h.id),now=Date.now(),n=0,x=w.heritage;if(!b.farm||!['plant','harvest','pack'].includes(kind))return;
 if(kind==='plant'){if(!stInt(crop,0,7)||!stInt(mode,0,2))return;let slots=b.plots.map((p,i)=>p===null?i:-1).filter(i=>i>=0);if(!slots.length||b.farm<H76_CROPS[crop].tier||w.inv.silver<slots.length*r82Seed(crop,mode))return;for(let i of slots)if(r82Plot(w,b,i,crop,mode,now))n++}
 if(kind==='harvest')for(let i=0;i<b.plots.length;i++){let p=b.plots[i];if(!p||p.ready>now)continue;x.stock[p.crop]+=p.qty;x.harvested[p.crop]+=p.qty;b.plots[i]=null;n++}
 if(kind==='pack')for(let i=0;i<x.stock.length;i++){n+=x.stock[i]*H76_CROPS[i].food;x.stock[i]&& (x.rations+=x.stock[i]*H76_CROPS[i].food);x.stock[i]=0}
 if(!n)return;return kind==='plant'?'Planted '+n+' empty plots.':kind==='harvest'?'Harvested '+n+' mature plots.':'Packed '+n+' sea rations.'
 })
}
let r82CropPick=0,r82FertPick=0;
function r82BulkHTML(w,h,now){let b=h76Home(w,h.id);if(!b.farm)return '';let slots=b.plots.filter(p=>p===null).length,r=H76_CROPS[r82CropPick];if(r.tier>b.farm){r82CropPick=0;r=H76_CROPS[0]}return r82Details('farm')+'<summary>Farm management · bulk actions</summary><label>Crop <select onchange="r82CropPick=+this.value;render()">'+H76_CROPS.map((c,i)=>'<option value="'+i+'" '+(i===r82CropPick?'selected':'')+' '+(c.tier>b.farm?'disabled':'')+'>'+c.name+' · '+c.seed+' Silver</option>').join('')+'</select></label><label>Bone meal <select onchange="r82FertPick=+this.value;render()">'+['None','Growth · 20% faster (+4 silver)','Yield · +50% base harvest (+4 silver)'].map((n,i)=>'<option value="'+i+'" '+(i===r82FertPick?'selected':'')+'>'+n+'</option>').join('')+'</select></label><p>'+slots+' free plots · '+slots*r82Seed(r82CropPick,r82FertPick)+' Silver total · '+r82CropQty(r82CropPick,b.farm,r82FertPick===2)+' crops per plot</p><div class="row">'+sgBtn('Plant all empty plots','r82Bulk(\'plant\','+r82CropPick+','+r82FertPick+')',slots>0&&w.inv.silver>=slots*r82Seed(r82CropPick,r82FertPick),true)+sgBtn('Harvest all ready plots','r82Bulk(\'harvest\')',b.plots.some(p=>p&&now>=p.ready)).replace('<button ','<button id="r82HarvestAll" ')+sgBtn('Pack all crops','r82Bulk(\'pack\')',w.heritage.stock.some(n=>n>0))+'</div><small>Keep crops unpacked for visitor requests. All plots remain available indefinitely and crops never spoil.</small></details>'}
