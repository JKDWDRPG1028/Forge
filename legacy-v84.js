/* FORGE V7.2 — Warrior's Legacy: additional game rules, not physiology.
   Existing V7.1 games migrate without re-crediting past XP or confiscating items. */
const L72_W=()=>({seals:0,provisions:0,stock:Array(8).fill(0)});
const L72_D=()=>({extra:0,blessings:null,talents:Array(6).fill(-1),prestige:0});
const L72_REGION=[
 ['Woodland','Ironwood','+2 Timber after voyages',{timber:2}],
 ['Cliffs','Fjord Iron','+1 Iron after voyages',{iron:1}],
 ['Mountain valley','Highland Stone','+2 Stone after voyages',{stone:2}],
 ['Frozen north','Frost Amber','+1 Amber after voyages',{amber:1}],
 ['Storm islands','Stormglass','+1 voyage seal on voyages of 4h or longer',{}],
 ['Fertile plains','Golden Grain','+2 provisions after voyages',{}],
 ['Volcanic land','Ember Ore','+1 Iron and 1 Stone after voyages',{iron:1,stone:1}],
 ['Ancient ruins','Rune Fragment','+1 curiosity and 1 stone after voyages',{curio:1,stone:1}]
];
const L72_BLESS=[
 ['Bear’s Might','Chest, delts, triceps',[0,1,2,4],'Attack'],
 ['Wolf’s Grip','Lats, arms and grip',[5,6,7,13,15],'Guard penetration'],
 ['Ox’s Endurance','Legs and hips',[8,9,10,11,17],'Health'],
 ['Shield’s Resolve','Core and back',[12,14,15,16],'Defense'],
 ['Raven’s Wind','Conditioning',null,'Starting energy / skill'],
 ['Jarl’s Stewardship','Discipline',null,'Skill / luck']
];
const L72_TALENTS=[
 ['Trailfinder','Quartermaster'],['Shield Wall','Counterguard'],['Seafarer','Path Guide'],['Vanguard','Weapon Master'],['Fury','Iron Will'],['Mender','Rune Sage']
];
const L72_TRAITS=['Piercing','Ward','Focus','Surge','Sage','Recovery'];
const L72_TRAIT_DESC=['Strikes penetrate enemy guard','Reduces a portion of incoming damage','Extra energy when guarding a heavy hit','Boosts the first runic skill of each fight','Increases the power of runic skills','Improves healing draughts'];
const L72_STEPS=[2,4,7,10,15,25];
const L72_SLOT_BOSS=[1,3,5,7,9,11,11,1,3,5,7,9,11];
const l72Rank=x=>typeof level==='function'?level(x||0):1;
function l72Training(){
 const xp=Array.isArray(S?.xp)?S.xp:Array(18).fill(0),r=L72_BLESS.map((b,i)=>b[2]?Math.max(1,...b[2].map(j=>l72Rank(xp[j]))):i===4?(typeof cardioTotal==='function'?l72Rank(cardioTotal()):1):(typeof disciplineTotal==='function'?l72Rank(disciplineTotal()):1));
 return r;
}
function l72Ranks(){return l72Training().map(n=>L72_STEPS.filter(k=>n>=k).length)}
function l72Selected(d){let tiers=l72Ranks(),wanted=d.legacy?.blessings;return wanted===null||wanted===undefined?tiers.map((_,i)=>i).filter(i=>tiers[i]>0).sort((a,b)=>tiers[b]-tiers[a]||a-b).slice(0,2):wanted.filter(i=>tiers[i]>0).slice(0,2)}
function l72Trait(id){if(id<0||!SG_ITEMS[id]||SG_ITEMS[id].rarity<2||SG_ITEMS[id].slot>=7)return -1;return (SG_ITEMS[id].slot+SG_ITEMS[id].rarity-2)%6}
function l72Effects(d,crew){
 const tiers=l72Ranks(),chosen=l72Selected(d),fx=Array(6).fill(0);
 for(let id of d.equipped){let t=l72Trait(id);if(t>=0)fx[t]=Math.min(2,fx[t]+1)}
 const t=d.legacy?.talents||Array(6).fill(-1);
 for(let i of crew){if(t[i]>=0&&sgCompLevel(d.crewXP[i])>=5){let f=[[4,5],[1,0],[2,1],[3,0],[3,1],[5,4]][i][t[i]];fx[f]=Math.min(2,fx[f]+1)}}
 if(chosen.includes(1))fx[0]=Math.min(3,fx[0]+Math.ceil(tiers[1]/2));
 if(chosen.includes(3))fx[1]=Math.min(3,fx[1]+Math.ceil(tiers[3]/2));
 if(chosen.includes(4))fx[2]=Math.min(3,fx[2]+Math.ceil(tiers[4]/2));
 return fx
}
function l72Stats(v,d,h,crew){
 let tier=l72Ranks(),chosen=l72Selected(d),raw=typeof overall==='function'?overall():1;
 // Overall is a reversible display-derived bonus, not a permanent gate. No exclusion gives permanent power.
 v.maxHP+=Math.min(8,Math.max(0,raw-1));v.skill+=Math.min(4,Math.floor(Math.max(0,raw-1)/3));
 if(chosen.includes(0))v.atk+=tier[0];
 if(chosen.includes(2))v.maxHP+=tier[2]*3;
 if(chosen.includes(3))v.def+=Math.ceil(tier[3]/2);
 if(chosen.includes(4)){v.skill+=Math.ceil(tier[4]/2);v.energy=Math.min(5,v.energy+1)}
 if(chosen.includes(5)){v.luck+=tier[5];v.skill+=Math.ceil(tier[5]/2)}
 const t=d.legacy?.talents||[];
 for(let i of crew){let l=sgCompLevel(d.crewXP[i]);if(l>=10&&t[i]>=0){if(t[i]===0)v.skill+=Math.floor(l/5);else v.luck+=Math.floor(l/5)}}
 return v
}
function l72SelectBless(i,on){if(!stInt(i,0,5))return;sgChange((w,d)=>{if(d.run||!l72Ranks()[i])return;let a=l72Selected(d).filter(x=>x!==i);if(on){if(a.length>=2)return;a.push(i)}d.legacy.blessings=a;return 'Warrior blessings updated'})}
function l72AutoBless(){sgChange((w,d)=>{if(d.run)return;d.legacy.blessings=null;return 'Automatic blessings selected'})}
function l72SetTalent(i,t){if(!stInt(i,0,5)||!stInt(t,-1,1))return;sgChange((w,d)=>{if(d.run||!w.troops.includes(i)||stCrewBusy(w,i)||sgCompLevel(d.crewXP[i])<5)return;d.legacy.talents[i]=t;return 'Companion talent selected'})}
function l72BlessHTML(w,d){
 const trainingRanks=l72Training(),tiers=l72Ranks(),active=l72Selected(d),h=stHome(w),base=sgStats(d,h,[],false),total=sgStats(d,h,[]),delta=Object.keys(base).filter(k=>total[k]>base[k]).map(k=>'+'+(total[k]-base[k])+' '+({maxHP:'health',atk:'attack',def:'defense',skill:'skill',luck:'luck',energy:'energy',potions:'draughts',treasury:'treasury',watch:'scouting'}[k])).join(' · ');
 // Read the actual current disclosure state before render replaces the DOM.
 // Each view has its own panel ID, so entering Equipment or Explore starts closed.
 const panelId='l72BlessPanel-'+sgView,expanded=document.getElementById(panelId)?.open===true;
 return '<details id="'+panelId+'" class="l72-legacy" '+(expanded?'open':'')+'><summary>Warrior’s Legacy · '+(typeof overall==='function'?overall():1)+' Warrior level · '+(typeof ranks!=='undefined'&&Array.isArray(ranks)?esc(ranks[overall()-1])+' · ':'')+(active.map(i=>L72_BLESS[i][0]).join(' / ')||'No blessings')+'</summary><p class="good">Training contribution: '+(delta||'Unlock blessings by progressing')+'</p><p>Real training ranks contribute to your adventurer. Choose up to two blessings; automatic mode selects your strongest unlocked blessings. Rank milestones: 2, 4, 7, 10, 15, 25. No particular muscle or lifting load is mandatory. A tier-3 blessing, Mythic weapon or Legendary/Mythic runic relic unlocks Oathstrike, a once-per-run 3-energy ability.</p><div class="l72-grid">'+L72_BLESS.map((v,i)=>'<div class="l72-perk"><b>'+v[0]+'</b><small>'+v[1]+' · Lv '+trainingRanks[i]+'</small><span class="'+(tiers[i]?'good':'muted')+'">'+(tiers[i]?v[3]+' · Tier '+tiers[i]+'/6':'Unlocks at level 2')+'</span><small>'+ (tiers[i]<6?'Next tier: Lv '+L72_STEPS[tiers[i]]:'Maximum blessing')+'</small><label><input type="checkbox" '+(active.includes(i)?'checked':'')+' '+stDisabled(!d.run&&tiers[i]>0&&(active.includes(i)||active.length<2))+' onchange="l72SelectBless('+i+',this.checked)"> Active</label></div>').join('')+'</div><button onclick="l72AutoBless()" '+stDisabled(!d.run)+'>Auto-select strongest</button><small>Training-derived game bonuses are estimates of fictional abilities, not strength or readiness measures. A run snapshots its bonuses at departure.</small></details>'
}
function l72TalentHTML(w,d,i){let lv=sgCompLevel(d.crewXP[i]),t=d.legacy?.talents[i]??-1;return '<small>Talent unlocks at Lv 5; stronger contribution at Lv 10/15/20.</small><label>Talent <select onchange="l72SetTalent('+i+',+this.value)" '+stDisabled(lv>=5&&!d.run&&!stCrewBusy(w,i))+'><option value="-1" '+(t<0?'selected':'')+'>None</option>'+L72_TALENTS[i].map((n,j)=>'<option value="'+j+'" '+(t===j?'selected':'')+'>'+n+' · '+L72_TRAITS[[[4,5],[1,0],[2,1],[3,0],[3,1],[5,4]][i][j]]+'</option>').join('')+'</select></label>'}
const l72EntryCost=(d,diff)=>d.started===0?0:1+diff;
function l72EntryGate(d,i,diff){if(diff===0||d.mastery[i][diff]>0)return '';let t=stStats(),rank=Math.max(...l72Training());if(diff===1&&(rank>=2||t.days>=8||sgBosses(d)>=3))return '';if(diff===2&&(rank>=4||t.days>=30||d.mastery.filter(m=>m[1]>0).length>=6))return '';return diff===1?'Heroic: training rank 2, 8 active days, or 3 boss trophies':'Mythic: training rank 4, 30 active days, or 6 Heroic clears'}
function l72Credit(amount,kind){
 let s=S.settlement,today=localDay(),prior=S.history.filter(h=>!h.martial&&(h.localDate||calendarKey(new Date(h.date)))===today&&h!==S.history.at(-1));
 // Old entries today count toward the cap. Pre-update balances/history are never debited.
 let sum=prior.reduce((n,h)=>n+(h.embarkXP??(h.cardio?0:Math.max(0,Math.round(h.xp.reduce((a,b)=>a+b,0))))),0);
 let n=Math.max(0,Math.min(400-sum,Math.round(amount)));
 if(!stInt(n)||!stInt(s.xp+n)||!stInt(s.eligibleXP+n))n=0;
 s.xp+=n;s.eligibleXP+=n;let h=S.history.at(-1);if(h){h.embarkXP=n;h.embarkSource=kind}return n
}
function l72PRPrior(name){let p=0;for(let h of S.history)if((h.localDate||calendarKey(new Date(h.date)))===localDay())for(let r of h.prs||[])if(r.name===name)p=Math.max(p,r.potential??({'Reduced assistance':75,'Reps':50,'Estimated strength':60}[r.type]||0));return p}
// V8.1: earned cardio XP converts at 1:1, subject to the shared daily credit cap.
function l72CardioCredit(){let h=S.history.at(-1);return l72Credit(h.cardio.xp,'conditioning')}
// Top up only previously recorded conditioning credits, once, without clawing back
// credits already awarded. Preserve the historical 400/day shared cap and all token spending.
function f81TopUpCardio(v){
 const s=v.settlement,days=new Map();
 if(!s||s.version!==2||!stInt(s.xp)||!stInt(s.eligibleXP))return;
 for(const h of v.history){
  if(!h||h.martial||!stInt(h.date))continue;
  const day=h.localDate||calendarKey(new Date(h.date));
  if(!/^\d{4}-\d{2}-\d{2}$/.test(day))continue;
  if(!days.has(day))days.set(day,{used:0,cardio:[]});
  const d=days.get(day);
  let prior=h.embarkXP??(h.cardio?0:Math.max(0,Math.round((h.xp||[]).reduce((a,b)=>a+b,0))));
  if(!stInt(prior))continue;
  d.used+=prior;
  if(h.day==='Cardio'&&h.embarkSource==='conditioning'&&stInt(h.embarkXP,0,400)&&stInt(h.cardio?.xp,0,60)&&stInt(h.cardio?.minutes,1,600)&&h.cardio.xp<=h.cardio.minutes&&h.embarkXP<h.cardio.xp)d.cardio.push(h);
 }
 for(const d of days.values()){
  // Old cardio-only records with no recorded credit are intentionally not backfilled.
  for(const h of d.cardio.sort((a,b)=>a.date-b.date)){
   const delta=Math.min(h.cardio.xp-h.embarkXP,Math.max(0,400-d.used));
   if(delta<=0||!stInt(s.xp+delta)||!stInt(s.eligibleXP+delta))continue;
   h.embarkXP+=delta;s.xp+=delta;s.eligibleXP+=delta;d.used+=delta;
  }
 }
}

function l72VoyageBonus(s,v){const h=s.homes[v.home-1],theme=LOCATIONS[h.loc]?.theme??0,reg=L72_REGION[theme],w=s.legacy;let seals=1+Math.floor(v.route/2)+(theme===4&&v.route>=3?1:0);w.seals+=seals;w.stock[theme]+=1+Math.floor(v.route/3);stAdd(s,reg[3]);if(theme===5)w.provisions+=2;return seals}
function l72TradeStock(theme){if(!stInt(theme,0,7))return;stChange(s=>{if(s.legacy.stock[theme]<2)return;s.legacy.stock[theme]-=2;s.legacy.seals++;return 'Traded two '+L72_REGION[theme][1]+' for one voyage seal'})}
function l72BuySeal(){stChange(s=>{if(stHome(s).loc===null||!stAfford(s,{silver:140,iron:2}))return;stSpend(s,{silver:140,iron:2});s.legacy.seals++;return 'Purchased a voyage seal from the merchant'})}
function l72Market(w){return '<section><h3>Regional exchange</h3><p>Voyage seals unlock high-rarity recipes. Every claimed voyage earns seals and regional goods. Trade two regional goods for a seal, or purchase one as an alternative to sea travels.</p><div class="row"><b>'+w.legacy.seals+' voyage seals</b><b>'+w.legacy.provisions+' provisions</b></div>'+L72_REGION.map((r,i)=>'<div class="row between"><span>'+r[1]+' · '+w.legacy.stock[i]+'</span><button onclick="l72TradeStock('+i+')" '+stDisabled(w.legacy.stock[i]>=2)+'>Trade 2</button></div>').join('')+'<button onclick="l72BuySeal()" '+stDisabled(stAfford(w,{silver:140,iron:2})) +'>Purchase seal · 140 Silver + 2 Iron</button></section>'}
function l72Regional(h){return h.loc===null?'':L72_REGION[LOCATIONS[h.loc].theme][2]}
function l72FoundOK(s){let n=s.homes.length,t=stStats();return t.days>=n*5||stDisc()>=n*2||sgBosses(S.saga)>=Math.min(6,n+1)}
function l72CosmeticText(i){return i<9?'':'Requires '+Math.min(6,Math.ceil((i-8)/2))+' boss trophies, Discipline Lv '+(Math.ceil(i/2)+2)+', or '+(i*2)+' returned voyages'}
function l72CosmeticOK(s,i){if(i<9)return true;return sgBosses(S.saga)>=Math.min(6,Math.ceil((i-8)/2))||stDisc()>=Math.ceil(i/2)+2||s.completed>=i*2}
function l72CraftSeals(r){return r>=5?3:r>=4?1:0}
function l72Blueprint(d,slot,r){return r<5||d.mastery[L72_SLOT_BOSS[slot]][1]>0||d.mastery[L72_SLOT_BOSS[slot]][2]>0}
function l72CraftReq(d,w,slot,r){return l72Blueprint(d,slot,r)&&w.legacy.seals>=l72CraftSeals(r)}
function l72CraftText(d,w,slot,r){return r<4?'':'<small class="'+(l72CraftReq(d,w,slot,r)?'good':'warn')+'">Voyage seals '+w.legacy.seals+'/'+l72CraftSeals(r)+(r===5?' · Blueprint: Heroic '+SG_SITES[L72_SLOT_BOSS[slot]].boss+(l72Blueprint(d,slot,r)?' ✓':' (not yet earned)'):'')+'</small>'}
let l72Provision=false;
function l72RunData(d,crew){let chosen=l72Selected(d),tiers=l72Ranks(),weapon=d.equipped[0];return {fx:l72Effects(d,crew),blessings:chosen,guard:0,surge:false,phase:false,hidden:false,heals:0,cacheRoom:-1,invocation:weapon>=0&&SG_ITEMS[weapon].rarity===5||chosen.some(i=>tiers[i]>=3)||a74Tier(d,12)>=5,invoked:false}}
function l72EventCost(r){return Math.max(8,Math.ceil(r.stats.maxHP*[.12,.19,.15][r.event]*(1+r.difficulty*.25)))}
function l72EnemyIntent(e,site){let base=SG_BOSS_PATTERNS[site]||['Strike','Heavy attack','Guard'];if(e.boss&&e.hp<=e.max/2)base=site%3===0?['Heavy attack','Piercing attack','Guard','Strike']:site%3===1?['Piercing attack','Strike','Heavy attack','Guard']:['Heavy attack','Guard','Piercing attack','Strike'];return base[(e.turn+e.pattern)%base.length]}
function l72GuardHint(r){return 'Guard reduces damage, but repeated guards weaken protection. Piercing attacks partially bypass defense; use a skill to end dangerous fights.'}
function l72PuzzleText(r){let a=r.puzzle,seq,desc;if(r.difficulty===0){seq=[(a+4)%6,(a+2)%6,a,(a+4)%6,(a+2)%6];desc='Repeat the three-rune pattern.'}
 else if(r.difficulty===1){seq=[(a+1)%6,(a+2)%6,(a+3)%6,(a+4)%6,(a+5)%6];desc='Advance one step in the six-rune wheel shown beneath.'}
 else{seq=[(a+5)%6,(a+4)%6,(a+3)%6,(a+2)%6,(a+1)%6];desc='Trace the six-rune wheel in reverse.'}return '<p>'+desc+' <b class="sg-rune">'+seq.map(i=>SG_WORDS[i]).join(' ')+' ?</b><small>'+seq.map(i=>SG_WORD_NAMES[i]).join(' · ')+' · ?</small></p><small>Rune wheel: '+SG_WORD_NAMES.join(' → ')+'</small>'}
function l72Prestige(){sgChange((w,d)=>{if(d.run||!d.mastery.slice(0,SG_ORIGINAL_SITES).every(m=>m[2]>0)||d.legacy.prestige>=5||w.legacy.seals<10)return;w.legacy.seals-=10;d.legacy.prestige++;return 'Earned a Legacy oath rank; your gear, map and training progress remain intact'})}
function l72PrestigeHTML(w,d){return '<section><h3>Legacy oath · '+d.legacy.prestige+'/5</h3><p>Complete the original 12 Mythic regions and spend 10 voyage seals per honorary oath. No resets or combat power inflation.</p>'+sgBtn('Swear next oath','l72Prestige()',!d.run&&d.mastery.slice(0,SG_ORIGINAL_SITES).every(m=>m[2]>0)&&w.legacy.seals>=10&&d.legacy.prestige<5,true)+'</section>'}
// Revised encounter engine, active only for expeditions launched in V7.2.
function l72Opts(r){
 if(r.room===SG_SITES[r.site].rooms-1){r.options=['enemy'];return}
 if(r.room===0){r.options=['enemy',sgPick(r,['chest','puzzle','event'])];return}
 if((r.site>=6||r.difficulty>0)&&r.room===1||r.difficulty===2&&r.room===3||r.site>=12&&r.room===4){r.options=['enemy'];return}
 let a=sgPick(r,SG_TYPES),b=sgPick(r,SG_TYPES.filter(x=>x!==a));r.options=[a,b];
 if(r.stats.watch>0&&r.room>1&&!r.legacy.hidden&&sgRand(r)<.18+.06*r.stats.watch){r.options[1]=a==='event'?'chest':'event';r.legacy.hidden=true;r.legacy.cacheRoom=r.room;sgNote(r,'Watchtower scouting reveals a hidden cache in this chamber.')}
}
function l72Enemy(r){
 let site=r.site,i=site<12?site:12+(site-12)*.18,last=r.room===SG_SITES[site].rooms-1,boss=last&&!!SG_SITES[site].boss,df=r.difficulty;
 let max=Math.round((26+i*(df===0?9:10)+(last?8:0)+(boss?(df===0?20+i*3:22+i*4):0))*[1,1.34,1.70][df]);
 let atk=Math.round(df===0?7+i*2.08+(boss?4+Math.floor(i/3):0):(7+i*2.45+(boss?5+Math.floor(i/3)*2:0))*[1,1.25,1.50][df]);
 if(r.arsenal){max=Math.round(max*(1+(df===0?(i>=8?.02:0):df===1?.035:.06)));atk=Math.round(atk*(df===0?1:df===1?1.02:1.04));r.arsenal.ready=false;}
 r.legacy.guard=0;r.legacy.surge=false;r.legacy.phase=false;
 return {boss,kind:last?1:0,hp:max,max,atk,turn:0,pattern:sgRoll(r,0,2),rules:2}
}
function l72Rarity(r,bonus=0){
 let n=sgRand(r)*100,depth=(r.site<12?r.site:12+(r.site-12)*.18)+r.difficulty*3,boost=Math.min(8,r.stats.luck*.12+bonus*.20);
 let probs=[.05+.025*depth,.5+.16*depth+.10*boost,3+.42*depth+.22*boost,10+.7*depth+.35*boost,24+depth*.25];
 let rare=0;for(let j=0;j<5;j++){if(n<probs[j]){rare=5-j;break}n-=probs[j]}
 const cap=r.difficulty===0?(r.site<5?2:r.site<10?3:r.depth82?3:4):r.difficulty===1?4:5;
 return Math.min(rare,cap)
}
function l72Val(r,n,rarity){let k=r821DungeonVal(r,Math.min(3,rarity));r.loot[k]+=Math.max(1,Math.ceil(n/2));if(sgRand(r)<.40)r.loot[sgPick(r,['timber','stone','iron'])]+=1+Math.floor(r.site/6)}
function l72End(w,d,mode){
 const r=d.run,site=SG_SITES[r.site],first=d.sites[r.site]===0,firstDiff=d.mastery[r.site][r.difficulty]===0;
 if(mode==='defeat'){d.defeated++;sgLog(d,'Defeated in '+site.name+'; unbanked loot lost.');d.run=null;return 'Your party escaped safely. Unbanked loot was lost; your existing assets and training remain intact.'}
 if(mode==='clear'){
  d.cleared++;d.sites[r.site]++;d.mastery[r.site][r.difficulty]++;
  r.loot.silver+=Math.round((6+r.site*1.3+r.stats.treasury)*(1+r.difficulty*(r.depth82?.75:.45))*(firstDiff?1:.7));
  if(site.boss){
   if(firstDiff){let rar=Math.min(r.site>=12&&r.difficulty<2?4:5,1+Math.floor(r.site/4)+r.difficulty),slot=L72_SLOT_BOSS.indexOf(r.site);let id=(slot>=0?slot:sgRoll(r,0,r.site>=12?SG_SLOTS.length-1:6))*6+rar;r.gear[id]++;sgNote(r,'Signature trophy reward: '+SG_ITEMS[id].name)}
   else if(sgRand(r)<.35)sgDrop(r,2,0);
   if(first){r.loot.relic++;sgLog(d,'First trophy: '+site.boss)}
   if(r.difficulty>=1&&firstDiff)sgLog(d,(r.site<12?'Heroic blueprint unlocked: ':'Higher-tier trophy earned: ')+site.boss);
  }
 }else d.retreated++;
 let complete=r.contract>=0&&SG_CONTRACTS[r.contract].ok(r,mode);
 if(complete){for(let [k,n] of Object.entries(SG_CONTRACTS[r.contract].reward))r.loot[k]+=n;d.contracts++;sgLog(d,'Contract completed: '+SG_CONTRACTS[r.contract].name)}
 if(!d.visitor&&(d.cleared+d.retreated)%3===0){d.visitor={kind:sgRoll(r,0,2),item:a74DropSlot(r)*6+Math.min(3,sgRarity(r,0))};sgLog(d,'A visitor has arrived at the trading post.')}
 r82DungeonReturn(w,d,r,mode);let count=0;for(let i=0;i<r.gear.length;i++)if(r.gear[i]){d.gear[i]+=r.gear[i];count+=r.gear[i];d.bestRarity=Math.max(d.bestRarity,SG_ITEMS[i].rarity)}d.found+=count;
 stAdd(w,r.loot);for(let i of r.crew)d.crewXP[i]+=r.room*12+(mode==='clear'?30:0)+r.kills*5;
 let title=mode==='clear'?'Cleared':'Retreated from';sgLog(d,title+' '+site.name+' · '+count+' equipment · '+Object.entries(r.loot).filter(([,n])=>n).map(([k,n])=>n+' '+RES[k]).join(', '));d.run=null;
 return title+' '+site.name+'. Recovered '+count+' equipment and carried loot.'+(complete?' Contract fulfilled!':'')
}
function l72Fight(action,rev){
 sgChange((w,d)=>{let r=d.run,e=r?.enemy;if(!r?.legacy||!e||r.mode!=='enemy'||r.rev!==rev||!['strike','guard','skill','heal','invocation'].includes(action)||action==='invocation'&&(!r.legacy.invocation||r.legacy.invoked||r.energy<3)||action==='skill'&&r.energy<3||action==='heal'&&(!r.potions||r.hp===r.stats.maxHP))return;
 const z=r.legacy,fx=z.fx,intent=sgIntent(e,r.site),phase=e.boss&&e.hp<=e.max/2,a=r.arsenal,counter=a?.ready?a.counter:0;if(a)a.ready=false;
 r.rev++;let damage=0;
 if(action==='strike'){damage=Math.max(1,r.stats.atk+sgRoll(r,-2,3)+counter);if(counter)sgNote(r,'Bracer counterattack adds '+counter+' damage.');r.energy=Math.min(5,r.energy+1)}
 if(action==='skill'){damage=r.stats.atk+r.stats.skill+sgRoll(r,2,6)+fx[4]*2;if(!z.surge&&fx[3]){damage+=fx[3]*5;z.surge=true;sgNote(r,'Equipment surge empowers your first skill.')}r.energy-=3}
 if(action==='invocation'){z.invoked=true;r.energy-=3;damage=Math.ceil((r.stats.atk+r.stats.skill)*1.40)+8;sgNote(r,'Oathstrike — your Legacy invocation erupts!')}
 if(action==='guard'){z.guard++;let gain=intent==='Heavy attack'?2+Math.min(1,fx[2]):1;r.energy=Math.min(5,r.energy+gain);sgNote(r,'Brace · +'+gain+' energy'+(z.guard>1?' · repeated guard weakened':''))}
 else z.guard=0;
 if(action==='heal'){z.heals++;r.potions--;let heal=Math.min(r.stats.maxHP-r.hp,Math.ceil(r.stats.maxHP*(.30+.03*fx[5]+(a?.heal||0)/100)));r.hp+=heal;sgNote(r,'Draught restores '+heal+' health.')}
 if(intent==='Guard'&&action==='strike')damage=Math.max(1,Math.floor(damage*Math.min(a?.pierce ? .92 : .86,.40+.14*fx[0]+(a?.pierce||0)/100)));
 if(intent==='Guard'&&['skill','invocation'].includes(action))damage=Math.max(1,Math.floor(damage*.85));
 if(damage&&e.boss&&r.site===3&&action==='strike')damage=Math.max(1,Math.floor(damage*.85));
 if(damage&&e.boss&&r.site===5&&action==='skill'&&!phase)damage=Math.max(1,Math.floor(damage*.85));
 damage=r82BossDamage(r,action,intent,damage);
 if(damage){e.hp-=damage;sgNote(r,'You deal '+damage+' damage.')}
 if(e.hp<=0){r.kills++;d.kills++;sgVal(r,e.boss?3:1,Math.min(3,Math.floor(r.site/4)));if(!e.boss&&sgRand(r)<.34)sgDrop(r,0,0);sgNote(r,'Enemy defeated.');sgAdvance(r,d);return 'Victory in the chamber.'}
 if(intent!=='Guard'){
  const raw=Math.max(1,Math.round(e.atk*(intent==='Heavy attack'?1.58:intent==='Piercing attack'?1.13:1)*(phase?(r.difficulty===0?1.07:1.12):1))+sgRoll(r,-1,2)),
   def=r.stats.def*(intent==='Piercing attack'?.55:1),mit=Math.min(r.difficulty===0?.65:.62,def/(def+(r.difficulty===0?15:18))),floor=Math.max(1,Math.ceil(raw*.20)),
   pre=Math.max(floor,Math.round(raw*(1-mit))-Math.min(3,fx[1]));
  let harm=action==='guard'?Math.max(1,Math.ceil(pre*((intent==='Piercing attack'?.72:z.guard>1?.72:r.difficulty===0?.42:.46)-(a?.guard||0)/100))):pre;
  if(a){if(a.ward&&['Heavy attack','Piercing attack'].includes(intent))harm=Math.max(1,Math.round(harm*(1-a.ward/100)));if(action==='guard'&&a.counter)a.ready=true;}
  if(r.depth82&&r.difficulty>0&&e.boss&&intent==='Heavy attack'&&action!=='guard')harm+=Math.ceil(harm*(r.difficulty===2?.16:.08));
  harm=r82BossHarm(r,action,intent,harm);r.hp-=harm;sgNote(r,(e.boss&&intent==='Heavy attack'?SG_BOSS_MOVE[r.site]:intent)+' deals '+harm+' damage.');
  if(e.boss&&intent==='Heavy attack'&&[1,5,11].includes(r.site)&&action!=='guard'){r.energy=Math.max(0,r.energy-1);sgNote(r,'The boss drains 1 energy.')}
 }else {r82GuardRecoil(r,action,intent);sgNote(r,'The enemy raises its guard.');}
 e.turn++;
 if(r.hp<=0)return sgEnd(w,d,'defeat');
 if(e.boss&&!z.phase&&e.hp<=e.max/2){z.phase=true;sgNote(r,'Second phase: the boss changes tactics. Watch the new intent!')}
 return 'Your turn.'
 });
}
