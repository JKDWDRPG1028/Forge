/* V7.7 — Voyage & construction economy. All currency and lore are fictional, local and offline. */
const H76_HOUR=3600000;
const H76_INN=[
 {name:'Wayfarer’s Inn',hall:2,cost:{silver:95,timber:8,stone:3},wait:[10,18]},
 {name:'Raven Mead Hall',hall:3,cost:{silver:230,timber:23,stone:12,iron:4},wait:[7,12]},
 {name:'Hall of a Thousand Tales',hall:5,cost:{silver:480,timber:52,stone:29,iron:13,relic:1},wait:[4,8]}
];
const H76_FARM=[
 {name:'Hearth Garden',hall:2,cost:{silver:70,timber:6,stone:2}},
 {name:'Stead of Golden Grain',hall:3,cost:{silver:175,timber:19,stone:8,iron:3}},
 {name:'Jarl’s Harvest Estate',hall:5,cost:{silver:380,timber:40,stone:23,iron:10}}
];
// Stable crop IDs match atlas order. Duration is fictional game time, not real agronomy.
const H76_CROPS=[
 {name:'Barley',tier:1,hours:4,yield:5,seed:2,food:2},
 {name:'Rye',tier:2,hours:8,yield:7,seed:4,food:2},
 {name:'Oats',tier:2,hours:12,yield:8,seed:5,food:3},
 {name:'Peas',tier:1,hours:6,yield:5,seed:3,food:2},
 {name:'Turnips',tier:1,hours:2,yield:4,seed:2,food:1},
 {name:'Cabbage',tier:2,hours:10,yield:6,seed:4,food:3},
 {name:'Carrots',tier:3,hours:16,yield:9,seed:6,food:3},
 {name:'Apples',tier:3,hours:24,yield:12,seed:8,food:3}
];
const H76_BONEMEAL_COST=4;
const h76GrowMs=(crop,fertilized=false)=>Math.round(H76_CROPS[crop].hours*H76_HOUR*(fertilized?.8:1));
const H76_EXT=[0,.25,.5,1];
// Reward revision is snapshotted at departure. Unversioned V7.6 voyages use the original formula.
const H77_REWARD_VERSION=3,H77_CARGO_PCT=[0,35,75,150],H77_MATERIAL_PP=[0,5,10,15];
const h77MaterialChance=(route,ext=0)=>Math.min(95,REALMS[route].materials+H77_MATERIAL_PP[ext]);
const H76_ARCHIVE=['Unwritten Saga','Hearth Chronicle','Raven Archive','Hall of Sagas'];
const h76Fresh=()=>({version:1,homes:[],stories:[],stock:H76_CROPS.map(()=>0),harvested:H76_CROPS.map(()=>0),rations:0,spent:0,extended:0});
const h76Home=(s,id)=>s.heritage.homes.find(v=>v.id===id)||{id,inn:0,farm:0,guest:null,plots:[]};
function h76EnsureHome(s,id){let home=s.heritage.homes.find(v=>v.id===id);if(!home){home=h76Home(s,id);s.heritage.homes.push(home)}return home}
const h76Discount=s=>s.heritage.stories.length>=75?20:s.heritage.stories.length>=45?15:s.heritage.stories.length>=15?10:0;
const h76ArchiveTier=s=>s.heritage.stories.length>=60?3:s.heritage.stories.length>=30?2:s.heritage.stories.length?1:0;
const h76Extra=(route,tier,ext,version=H77_REWARD_VERSION)=>version===3?r82Extra(route,tier,ext):version===1?Math.floor(stLootQty(route,tier)*H76_EXT[ext]):Math.floor(stLootQty(route,tier)*H77_CARGO_PCT[ext]/100);
function h76FoodCost(route,tier,ext,discount=0,version=H77_REWARD_VERSION){if(!ext)return 0;return Math.max(1,Math.ceil((2+REALMS[route].hours*(version===3&&route>=5?1.85:1.3)*H76_EXT[ext]+h76Extra(route,tier,ext,version))*(100-discount)/100))}
function h76Duration(route,crew,ext=0){return Math.round(stDuration(route,crew)*(1+H76_EXT[ext]))}
function h76ValidProvision(v){
 let p=v.provision,old=stKeys(p,['ext','food','discount','extra']),current=stKeys(p,['ext','food','discount','extra','rewardVersion'])&&[2,3].includes(p.rewardVersion);
 if(v.legacy!==null||(!old&&!current)||!stInt(p.ext,1,3)||![0,10,15,20].includes(p.discount))return false;
 let version=old?1:p.rewardVersion;
 return p.extra===h76Extra(v.route,v.tier,p.ext,version)&&p.extra>0&&p.food===h76FoodCost(v.route,v.tier,p.ext,p.discount,version);
}
function h76Validate(s){
 let x=s.heritage;if(x===undefined)return !s.voyages.some(v=>v.provision!==undefined);
 const arr=(a,len)=>Array.isArray(a)&&a.length===len&&a.every(n=>stInt(n));
 if(!stKeys(x,Object.keys(h76Fresh()))||x.version!==1||!Array.isArray(x.homes)||!Array.isArray(x.stories)||new Set(x.stories).size!==x.stories.length||!x.stories.every(i=>stInt(i,0,H76_STORIES.length-1))||!arr(x.stock,H76_CROPS.length)||!arr(x.harvested,H76_CROPS.length)||!stInt(x.rations)||!stInt(x.spent)||!stInt(x.extended,0,s.launched)||x.stock.some((n,i)=>n>x.harvested[i]))return false;
 let packed=x.harvested.reduce((n,v,i)=>n+(v-x.stock[i]-(s.living?.deliveries?.[i]||0))*H76_CROPS[i].food,0);
 if(!stInt(packed)||x.rations+x.spent!==packed)return false;
 let ids=new Set(),reserved=new Set(x.stories);
 for(let b of x.homes){
  if(!stKeys(b,['id','inn','farm','guest','plots'])||!stInt(b.id,1,s.homes.length)||ids.has(b.id)||s.homes[b.id-1].loc===null||!stInt(b.inn,0,3)||!stInt(b.farm,0,3)||!b.inn&&!b.farm||(b.inn&&H76_INN[b.inn-1].hall>s.homes[b.id-1].hall)||(b.farm&&H76_FARM[b.farm-1].hall>s.homes[b.id-1].hall)||!Array.isArray(b.plots)||b.plots.length!==(b.farm?b.farm+1:0))return false;
  ids.add(b.id);
  if(b.guest!==null){let g=b.guest;if(!b.inn||!stKeys(g,['story','start','arrives','tier','first'])||!stInt(g.story,0,H76_STORIES.length-1)||reserved.has(g.story)||!stInt(g.tier,1,b.inn)||H76_STORIES[g.story].tier>g.tier||!stInt(g.start,1)||!stInt(g.arrives,g.start+1)||typeof g.first!=='boolean'||g.arrives-g.start<(g.first?1:H76_INN[g.tier-1].wait[0])*H76_HOUR||g.arrives-g.start>(g.first?2:H76_INN[g.tier-1].wait[1])*H76_HOUR)return false;reserved.add(g.story)}
  for(let p of b.plots){if(p===null)continue;if(!stKeys(p,['crop','start','ready','qty','tier','fertilized',...(p.yieldBoost===undefined?[]:['yieldBoost'])])||!stInt(p.crop,0,H76_CROPS.length-1)||!stInt(p.tier,1,b.farm)||H76_CROPS[p.crop].tier>p.tier||!stInt(p.start,1)||!stInt(p.ready,p.start+1)||typeof p.fertilized!=='boolean'||p.ready!==p.start+h76GrowMs(p.crop,p.fertilized)||p.yieldBoost!==undefined&&(p.yieldBoost!==true||p.fertilized)||p.qty!==r82CropQty(p.crop,p.tier,!!p.yieldBoost))return false}
 }
 let active=s.voyages.filter(v=>v.provision!==undefined);
 return active.length<=x.extended&&active.reduce((n,v)=>n+v.provision.food,0)<=x.spent;
}
function h76Schedule(s,b,now,first=false){
 if(!b.inn||b.guest)return;
 let used=new Set([...s.heritage.stories,...s.heritage.homes.filter(h=>h.guest).map(h=>h.guest.story)]),pool=H76_STORIES.filter(t=>t.tier<=b.inn&&!used.has(t.id));if(!pool.length)return;
 let story=pool[Math.min(pool.length-1,Math.floor(Math.random()*pool.length))],range=first?[1,2]:H76_INN[b.inn-1].wait,delay=Math.floor((range[0]+Math.random()*(range[1]-range[0]))*H76_HOUR);
 b.guest={story:story.id,start:now,arrives:now+delay,tier:b.inn,first};
}
let h76LastStory=-1,h76ExtPick=0;
function h76Upgrade(kind){
 if(!['inn','farm'].includes(kind))return;
 stChange(s=>{let h=stHome(s),old=h76Home(s,h.id),n=(kind==='inn'?H76_INN:H76_FARM)[old[kind]];
 if(h.loc===null||!n||h.hall<n.hall||!stAfford(s,n.cost))return;
 stSpend(s,n.cost);let b=h76EnsureHome(s,h.id);b[kind]++;
 if(kind==='inn')h76Schedule(s,b,Date.now(),b.inn===1);
 else while(b.plots.length<b.farm+1)b.plots.push(null);
 stLog(s,'Constructed '+n.name+' at '+stName(h));return n.name+' unlocked';
 })
}
function h76Hear(){
 let heard=-1;let ok=stChange(s=>{let h=stHome(s),b=h76Home(s,h.id),g=b.guest;if(!b.inn||!g||Date.now()<g.arrives||s.heritage.stories.includes(g.story))return;
 heard=g.story;s.heritage.stories.push(heard);b.guest=null;h76Schedule(s,b,Date.now());
 stLog(s,'Recorded tale: '+H76_STORIES[heard].title);return 'New tale recorded in the Saga Archive.'});
 if(ok){h76LastStory=heard;render()}
}
function h76Plant(slot,crop=Number($('h76Crop-'+slot)?.value),fertilized=Number($('h76Fertilize-'+slot)?.value||0)){
 let mode=typeof fertilized==='boolean'?Number(fertilized):fertilized;
 if(!stInt(slot,0,3)||!stInt(crop,0,H76_CROPS.length-1)||!stInt(mode,0,2))return;
 stChange(s=>{let h=stHome(s),b=h76Home(s,h.id),c=H76_CROPS[crop];if(!r82Plot(s,b,slot,crop,mode,Date.now()))return;
 stLog(s,'Planted '+c.name+' at '+stName(h));return c.name+' planted';
 })
}
function h76Harvest(slot){
 if(!stInt(slot,0,3))return;
 stChange(s=>{let h=stHome(s),b=h76Home(s,h.id),p=b.plots[slot];if(!b.farm||!p||Date.now()<p.ready)return;
 let x=s.heritage;if(!stInt(x.stock[p.crop]+p.qty)||!stInt(x.harvested[p.crop]+p.qty))return;
 x.stock[p.crop]+=p.qty;x.harvested[p.crop]+=p.qty;b.plots[slot]=null;let msg='Harvested '+p.qty+' '+H76_CROPS[p.crop].name;stLog(s,msg);return msg;
 })
}
function h76Pack(crop,all=false){
 if(!stInt(crop,0,H76_CROPS.length-1)||typeof all!=='boolean')return;
 stChange(s=>{let x=s.heritage,c=H76_CROPS[crop],n=all?x.stock[crop]:1,gain=n*c.food;if(!stInt(n,1,x.stock[crop])||!stInt(x.rations+gain))return;
 x.stock[crop]-=n;x.rations+=gain;return 'Prepared '+gain+' sea rations from '+n+' '+c.name;
 })
}
function h76SetExt(n){if(!stInt(n,0,3))return;h76ExtPick=n;render()}
function h76Art(kind,id,label,cls=''){
 let cols=kind==='building'?3:4,rows=3,x=id%cols/(cols-1)*100,y=Math.floor(id/cols)/(rows-1)*100;
 return '<div role="img" aria-label="'+esc(label)+'" class="h76-sprite h76-'+kind+' '+cls+'" style="background-position:'+x+'% '+y+'%"></div>';
}
function h76UpgradeHTML(s,h,b,kind){
 let opts=kind==='inn'?H76_INN:H76_FARM,lv=b[kind],n=opts[lv],name=lv?opts[lv-1].name:opts[0].name,offset=kind==='inn'?0:3;
 return '<section class="h76-building"><div class="row between"><h3>'+name+'</h3><span class="st-pill">'+(lv?'Tier '+lv+'/3':'Not built')+'</span></div>'+h76Art('building',offset+Math.max(0,lv-1),name,lv?'':'h76-locked')+(n?'<div class="st-build"><b>'+(lv?'Upgrade to ':'Construct ')+n.name+'</b>'+stCostHTML(s,n.cost)+'<small>Requires settlement Hall '+n.hall+(h.hall<n.hall?' · Not yet unlocked':'')+'</small><button class="primary" onclick="h76Upgrade(\''+kind+'\')" '+stDisabled(h.hall>=n.hall&&stAfford(s,n.cost))+'>'+(lv?'Upgrade':'Construct')+'</button></div>':'<small class="good">Maximum tier</small>')+'</section>'
}
function h76ArchiveHTML(s){
 let x=s.heritage,n=x.stories.length,tier=h76ArchiveTier(s),known=new Set(x.stories),next=[15,45,75].find(v=>v>n);
 return '<section class="h76-building"><div class="row between"><h3>Saga Archive</h3><span class="st-pill">'+n+'/'+H76_STORIES.length+' tales</span></div>'+h76Art('building',6+Math.max(0,tier-1),H76_ARCHIVE[tier],tier?'':'h76-locked')+'<h3>'+H76_ARCHIVE[tier]+'</h3><div class="bar"><i style="width:'+100*n/H76_STORIES.length+'%"></i></div><p>Sea ration savings: '+h76Discount(s)+'%'+(next?' · Next milestone: '+next+' tales':' · Maximum savings')+'</p><small>'+ (n===90?'Keeper of the Sagas · all 90 tales recorded. Recurring travelers continue. ':'') +'Archive art grows at 1, 30 and 60 recorded tales; ration discounts grow at 15, 45 and 75. These original stories are fictional Norse-inspired lore, not historical accounts.</small>'+H76_LORE.map((c,g)=>'<details><summary>'+esc(c.name)+' · '+H76_STORIES.filter(t=>t.group===g&&known.has(t.id)).length+'/15</summary>'+H76_STORIES.filter(t=>t.group===g&&known.has(t.id)).map(t=>'<details><summary>'+esc(t.title)+'</summary><p>'+esc(t.tale)+'</p><small>'+esc(t.who)+'</small></details>').join('')+'<small>'+(15-H76_STORIES.filter(t=>t.group===g&&known.has(t.id)).length)+' tales yet to discover</small></details>').join('')+'</section>'
}
function h76InnHTML(s,h,now){
 let b=h76Home(s,h.id),g=b.guest,t=g&&H76_STORIES[g.story],last=s.heritage.stories.includes(h76LastStory)?H76_STORIES[h76LastStory]:null;
 return h76UpgradeHTML(s,h,b,'inn')+(b.inn?'<section><h3>Travelers at the hearth</h3>'+(g?'<div class="row h76-guest">'+h76Art('item',8+t.guest,t.who)+'<div><b>'+esc(t.who)+'</b><p class="muted">'+esc(H76_LORE[t.group].name)+'</p><p id="h76GuestClock" class="good">'+(now>=g.arrives?'Visitor waiting':'Arrives in '+clock(g.arrives-now))+'</p></div></div><button id="h76Hear" class="primary" onclick="h76Hear()" '+stDisabled(now>=g.arrives)+'>Hear tale</button>':'<p>'+(s.heritage.stories.length===90?'All 90 original tales are collected. Returning visitors continue below.':'No undiscovered tales remain at this inn tier. Upgrade the inn or visit another inn with pending travelers.')+'</p>')+'<small>Travelers arrive on their own schedule and wait until heard. Every tale is unique across your settlements. Higher inn tiers attract new stories and more frequent guests.</small></section>':'<section><p>Build the inn to welcome travelers and unlock the story collection.</p></section>')+(last?'<section><h3>Latest recorded tale · '+esc(last.title)+'</h3><p>'+esc(last.tale)+'</p><small>'+esc(last.who)+'</small></section>':'')+r82VisitorHTML(s,h,now)+h76ArchiveHTML(s)
}
function h76FarmHTML(s,h,now){
 let b=h76Home(s,h.id),x=s.heritage;
 return h76UpgradeHTML(s,h,b,'farm')+r82BulkHTML(s,h,now)+(b.farm?'<section><div class="row between"><h3>Fields</h3><span class="st-pill">'+b.plots.filter(p=>!!p).length+'/'+b.plots.length+' planted</span></div>'+b.plots.map((p,i)=>p?'<div class="st-build"><div class="row h76-crop-row">'+h76Art('item',p.crop,H76_CROPS[p.crop].name)+'<div><b>Plot '+(i+1)+' · '+H76_CROPS[p.crop].name+'</b><p id="h76PlotClock-'+i+'">'+(now>=p.ready?'Ready to harvest':clock(p.ready-now))+'</p><small>Yield: '+p.qty+(p.fertilized?' · Growth bone meal':p.yieldBoost?' · Yield bone meal':'')+'</small></div></div><div class="bar"><i id="h76PlotBar-'+i+'" style="width:'+Math.max(0,Math.min(100,100*(now-p.start)/(p.ready-p.start)))+'%"></i></div><button id="h76Harvest-'+i+'" class="primary" onclick="h76Harvest('+i+')" '+stDisabled(now>=p.ready)+'>Harvest</button></div>':'<div class="st-build"><b>Plot '+(i+1)+' · Empty</b><label>Seed <select id="h76Crop-'+i+'">'+H76_CROPS.map((c,j)=>'<option value="'+j+'" '+(c.tier>b.farm||s.inv.silver<c.seed?'disabled':'')+'>'+c.name+' · '+c.hours+'h · '+(c.yield+b.farm-1)+' yield · '+c.seed+' Silver'+(c.tier>b.farm?' · requires Farm '+c.tier:'')+'</option>').join('')+'</select></label><label>Bone meal <select id="h76Fertilize-'+i+'"><option value="0">None</option><option value="1" '+(s.inv.silver<H76_BONEMEAL_COST+2?'disabled':'')+'>+4 Silver · 20% faster growth</option><option value="2" '+(s.inv.silver<H76_BONEMEAL_COST+2?'disabled':'')+'>+4 Silver · +50% base harvest</option></select></label><button onclick="h76Plant('+i+')" '+stDisabled(H76_CROPS.some(c=>c.tier<=b.farm&&s.inv.silver>=c.seed))+'>Plant selected crop</button></div>').join('')+'<small>Grow independently while offline. Crops never spoil and are harvested once. Upgrade to unlock more crops and plots; existing plantings retain their original yield.</small></section>':'<section><p>Construct a farm to plant and harvest crops.</p></section>')+'<section><h3>Pantry & sea rations</h3><div class="row between"><b>'+x.rations+' sea rations</b><button onclick="stSelectView(\'harbor\')">Plan voyage</button></div><p>Shared across settlements. Prepare harvested crops into preserved voyage food; dungeon provisions remain separate.</p><div class="h76-pantry">'+H76_CROPS.map((c,i)=>'<div class="panel">'+h76Art('item',i,c.name)+'<b>'+c.name+' · '+x.stock[i]+'</b><small>'+c.food+' ration(s)/crop · '+x.harvested[i]+' harvested lifetime</small><div class="row"><button onclick="h76Pack('+i+')" '+stDisabled(x.stock[i]>0)+'>Pack 1</button><button onclick="h76Pack('+i+',true)" '+stDisabled(x.stock[i]>0)+'>Pack all</button></div></div>').join('')+'</div><small>'+x.spent+' rations spent · '+x.extended+' extended voyages launched</small></section>'
}
function h76VoyagePicker(s,route,tier){
 let d=h76Discount(s),x=s.heritage;
 return '<label>Extended voyage <select onchange="h76SetExt(+this.value)"><option value="0" '+(h76ExtPick===0?'selected':'')+'>Standard · no rations</option>'+[1,2,3].map(e=>{let n=h76Extra(route,tier,e);return '<option value="'+e+'" '+(e===h76ExtPick?'selected':'')+' '+(!n?'disabled':'')+'>+'+100*H76_EXT[e]+'% time · '+(n?'+'+n+' valuables · '+h76FoodCost(route,tier,e,d)+' rations · '+h77MaterialChance(route,e)+'% materials':'no extra cargo at this route')+'</option>'}).join('')+'</select></label><small>'+x.rations+' rations available'+(d?' · '+d+'% archive savings':'')+'. Extensions grant up to +30%, +60% or +110% valuables (rounded down), plus 5, 10 or 15 percentage points to material discovery chance. Every item rolls independently; longer voyages still favor more loot per token. Rations are spent at departure.</small><button onclick="stSelectView(\'farm\')">Visit farm / pantry</button>'
}
function h76District(s,h){
 let b=h76Home(s,h.id),t=h76ArchiveTier(s);
 return '<section><h3>Settlement districts</h3><div class="h76-district">'+[['inn',Math.max(0,b.inn-1),b.inn?H76_INN[b.inn-1].name:'Mead hall',b.inn],['farm',3+Math.max(0,b.farm-1),b.farm?H76_FARM[b.farm-1].name:'Farm',b.farm],['inn',6+Math.max(0,t-1),'Saga Archive',t]].map(([view,id,name,lv])=>'<button onclick="stSelectView(\''+view+'\')">'+h76Art('building',id,name,lv?'':'h76-locked')+'<b>'+name+'</b><small>'+(lv?'Tier '+lv:'Not unlocked')+'</small></button>').join('')+'</div></section>'
}
function h76Tick(s,h,now){
 if(stView==='inn'){let g=h76Home(s,h.id).guest,el=$('h76GuestClock'),btn=$('h76Hear');if(g&&el)el.textContent=now>=g.arrives?'Visitor waiting':'Arrives in '+clock(g.arrives-now);if(btn)btn.disabled=storageBlocked||!g||now<g.arrives}
 if(stView==='farm')h76Home(s,h.id).plots.forEach((p,i)=>{if(!p)return;let el=$('h76PlotClock-'+i),bar=$('h76PlotBar-'+i),btn=$('h76Harvest-'+i);if(el)el.textContent=now>=p.ready?'Ready to harvest':clock(p.ready-now);if(bar)bar.style.width=Math.max(0,Math.min(100,100*(now-p.start)/(p.ready-p.start)))+'%';if(btn)btn.disabled=storageBlocked||now<p.ready});
}
