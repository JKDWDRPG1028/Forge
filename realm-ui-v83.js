/* FORGE V8.3: navigation/presentation only. All game transactions use the existing handlers. */
const F83_GROUPS=[
 {id:'home',name:'Home',pages:[['overview','Overview']]},
 {id:'adventure',name:'Adventure',pages:[['saga:map','Dungeons'],['saga:gear','Equipment'],['saga:crew','Companions']]},
 {id:'harbor',name:'Harbor',pages:[['harbor','Voyages'],['fleet','Fleet'],['fishing','Fishing']]},
 {id:'village',name:'Village',pages:[['saga:build','Buildings'],['farm','Farm'],['inn','Mead hall'],['map','World map']]},
 {id:'trade',name:'Trade',pages:[['market','Market'],['vanity','Gallery']]},
 {id:'records',name:'Records',pages:[['saga:quests','Quests'],['saga:journal','Saga'],['worldlog','World journal']]}
];
stView='overview';
const f83Key=()=>stView==='saga'?'saga:'+sgView:stView;
const f83Group=()=>F83_GROUPS.find(g=>g.pages.some(([k])=>k===f83Key()))||F83_GROUPS[0];
function f83Top(){document.getElementById('f83Top')?.scrollIntoView?.({block:'start',behavior:'instant'})}
function f83Go(key){
 if(!F83_GROUPS.some(g=>g.pages.some(([k])=>k===key)))return;
 if(stHome(S.settlement).loc===null&&key!=='map')key='map';
 let [view,sub]=key.split(':');if(view!=='map')stMapScroll=0;
 stView=view;if(sub)sgView=sub;settlementMessage='';sgMessage='';render();f83Top();
}
// Preserve the existing public navigation entry points used by all older screens and buttons.
stSelectView=function(v){if(v==='crew')return f83Go('saga:crew');return f83Go(v==='saga'?'saga:map':v)};
sgSelectView=function(v){return f83Go('saga:'+v)};
stSelectHome=function(id){
 if(!stInt(id,1,S.settlement.homes.length))return;
 stShipPick=1;stCrewPick=[];h76ExtPick=0;h76LastStory=-1;
 if(stView==='map')stView='overview';
 if(S.settlement.selected===id){render();return}
 stChange(s=>{s.selected=id;return 'Viewing '+stName(stHome(s))});
};
function f83OpenHome(id,key){stSelectHome(id);if(S.settlement.selected===id)f83Go(key)}
function f83Gear(slot){sgSlot=slot;f83Go('saga:gear')}
function f83Dungeon(i,diff){sgSite=i;sgDifficulty=diff;sgParty=[];sgContractPick=-1;f83Go('saga:map')}
function f83Charter(){r82OpenPanels.add('board');f83Go('saga:quests')}
function f83Quest(){for(let g=0;g<4;g++){let bounds=[[0,17],[17,25],[25,35],[35,SG_QUESTS.length]][g];if(SG_QUESTS.slice(bounds[0],bounds[1]).some((_,j)=>{let i=bounds[0]+j,q=sgQuestSpec(S.saga,i);return !S.saga.quests.includes(i)&&sgQuestValue(S.saga,q[2],S.settlement)>=q[3]}))sgQuestOpen.add(g)}f83Go('saga:quests')}
function f83Btn(label,action,primary=false){return '<button class="'+(primary?'primary':'')+'" onclick="'+action+'">'+esc(label)+'</button>'}
function f83Tasks(s,d,h,now){
 const tasks=[],offer=(title,desc,action,label)=>tasks.push({title,desc,action,label});
 if(d.run)offer('Resume your adventure',SG_SITES[d.run.site].name+' · chamber '+(d.run.room+1)+'/'+SG_SITES[d.run.site].rooms,"f83Go('saga:map')",'Resume');
 for(let v of s.voyages.filter(v=>v.end<=now).sort((a,b)=>a.end-b.end))offer('Voyage returned',REALMS[v.route].name+' · '+stName(s.homes[v.home-1]),'claimExpedition('+v.id+')','Claim loot');
 for(let home of s.homes.filter(x=>x.loc!==null)){
  let b=h76Home(s,home.id),ready=b.plots.filter(p=>p&&p.ready<=now).length;
  if(home.fishing&&home.fishing.end<=now)offer('Fishing catch ready',stName(home),"f83OpenHome("+home.id+",'fishing')",'Collect');
  if(ready)offer(ready+' crop plot'+(ready===1?'':'s')+' ready',stName(home),"f83OpenHome("+home.id+",'farm')",'Harvest');
  if(b.guest&&b.guest.arrives<=now)offer('New tale awaits',stName(home),"f83OpenHome("+home.id+",'inn')",'Hear tale');
 }
 let q=SG_QUESTS.reduce((n,_,i)=>{let q=sgQuestSpec(d,i);return n+(!d.quests.includes(i)&&sgQuestValue(d,q[2],s)>=q[3]?1:0)},0);
 if(q)offer(q+' quest reward'+(q===1?'':'s')+' ready','Lifetime milestones','f83Quest()','View rewards');
 let b=r82Get(s).board;if(b.active&&R82_ORDERS[b.active.kind].value(s,d)-b.active.base>=R82_ORDERS[b.active.kind].qty)offer('Charter completed',R82_ORDERS[b.active.kind].name,"f83Charter()",'Claim charter');
 if(d.visitor)offer('Adventure visitor waiting','Review the offer when convenient',"f83Go('market')",'Visit market');
 for(let home of s.homes.filter(x=>x.loc!==null))if(h76Home(s,home.id).inn&&now>=r82District(s,home.id).next)offer('Traveler at the mead hall',stName(home),"f83OpenHome("+home.id+",'inn')",'Meet traveler');
 return tasks;
}
function f83Suggestion(s,d,h,now){
 let own=h76Home(s,h.id),tokens=sgAvailable(s,d),hall=TIERS[h.hall],ship=h.ships.find(v=>!stBusy(s,h,v.id)),silver=s.inv.silver;
 const next=(title,desc,action,label)=>({title,desc,action,label});
 if(!d.started)return next('Begin your first dungeon','Your first adventure is free; no token is needed.',"f83Dungeon(0,0)",'Explore');
 if(h.hall<2&&hall&&stAfford(s,hall.cost))return next('Upgrade the longhouse','Hall tier 2 opens more village activities.',"f83Go('saga:build')",'Buildings');
 if(h.hall>=2&&!own.farm&&stAfford(s,H76_FARM[0].cost)&&h.hall>=H76_FARM[0].hall)return next('Construct the farm','Grow food to extend future voyages.',"f83Go('farm')",'Visit farm');
 if(h.hall>=2&&!own.inn&&stAfford(s,H76_INN[0].cost)&&h.hall>=H76_INN[0].hall)return next('Build the mead hall','Welcome travelers and collect saga tales.',"f83Go('inn')",'Mead hall');
 if(!d.run){for(let sl=0;sl<d.equipped.length;sl++){let id=d.equipped[sl];for(let grade=5;grade>(id<0?-1:id%6);grade--){let k=sl*6+grade;if(d.gear[k]>0&&sgFreeGear(d,k)>0&&!a74Gate(d,sl,grade))return next('Upgrade your '+SG_SLOTS[sl],SG_ITEMS[k].name+' is owned and eligible to equip.','f83Gear('+sl+')','Equipment')}}}
 if(ship){let n=SHIPS[ship.tier];if(n&&r82Gate(n.d)){if(n.dock<=h.dock&&stAfford(s,n.cost))return next('Upgrade your vessel',n.name+' is unlocked and affordable.',"f83Go('fleet')",'Fleet');let dock=DOCKS[h.dock+1];if(n.dock>h.dock&&dock&&(dock.hall||1)<=h.hall&&stAfford(s,dock.cost))return next('Upgrade the dock','Unlock the next vessel tier.',"f83Go('saga:build')",'Buildings')}}
 if(tokens>0&&ship&&stActive(s,h).length<h.slots)return next('Plan your next voyage','A vessel and an embarkment token are available.',"f83Go('harbor')",'Plan voyage');
 if(tokens>0&&!d.run){for(let diff=0;diff<3;diff++){let i=SG_SITES.findIndex((_,j)=>sgKnown(d,j)&&sgDiffOK(d,j,diff)&&!d.mastery[j][diff]&&!l72EntryGate(d,j,diff)&&tokens>=l72EntryCost(d,diff));if(i>=0)return next('Explore '+SG_SITES[i].name,SG_DIFFICULTIES[diff]+' · '+l72EntryCost(d,diff)+' token(s) · an uncompleted challenge', 'f83Dungeon('+i+','+diff+')','Explore')}}
 if(own.farm&&own.plots.some(p=>!p)&&H76_CROPS.some(c=>c.tier<=own.farm&&c.seed<=silver))return next('Plant the empty fields','Crops grow offline and do not spoil.',"f83Go('farm')",'Farm');
 if(h.dock&&!h.fishing&&now>=h.nextFish)return next('Send the fishing crew','Free trip; no embarkment token required.',"f83Go('fishing')",'Fishing');
 if(R821_ALL_VALUABLES.some(k=>s.inv[k]>0))return next('Trade your valuables','Convert recovered items into silver for upgrades.',"f83Go('market')",'Market');
 if(hall&&stAfford(s,hall.cost))return next('Develop your settlement','The next longhouse upgrade is affordable.',"f83Go('saga:build')",'Buildings');
 if(!bActive(s)&&now>=r82Get(s).board.next)return next('Choose a realm charter','Optional objectives have no deadline.',"f83Go('saga:quests')",'Quests');
 return next(tokens?'Review your next goal':'Your realm is at rest',tokens?'Browse existing quests and upgrades at your own pace.':'Earn future tokens through your usual training. There is no need to skip recovery or train extra for the game.',"f83Go('saga:quests')",'View quests');
}
function bActive(s){return !!r82Get(s).board.active}
function f83TaskRow(t,primary=false){return '<div class="f83-task"><div><b>'+esc(t.title)+'</b><small>'+esc(t.desc)+'</small></div>'+f83Btn(t.label,t.action,primary)+'</div>'}
function f83TaskHTML(s,d,h,now){
 let a=f83Tasks(s,d,h,now),next=a[0]||f83Suggestion(s,d,h,now);
 return '<section class="f83-next"><div class="f83-kicker">'+(a.length?'Ready now · '+a.length+' action'+(a.length===1?'':'s'):'Suggested next step')+'</div>'+f83TaskRow(next,true)+(a.length>1?f83Disclosure('f83MoreTasks','Other ready actions · '+(a.length-1),' <div class="f83-tasklist">'+a.slice(1).map(t=>f83TaskRow(t)).join('')+'</div>'):'')+'</section>';
}
function f83Overview(s,d,h,now){
 let b=h76Home(s,h.id),fleet=s.voyages.length,ready=s.voyages.filter(v=>v.end<=now).length;
 return '<div id="f83Tasks">'+f83TaskHTML(s,d,h,now)+'</div><section class="f83-hero"><div class="f83-hero-title"><div><small>'+LOCATIONS[h.loc].region+'</small><h3>'+esc(stName(h))+'</h3></div><span>Hall '+h.hall+'/6</span></div><canvas id="stVillage" width="256" height="128" role="img" aria-label="Your settlement"></canvas><div class="f83-hero-meta"><span>'+TIERS[h.hall-1].name+'</span><span>'+DOCKS[h.dock].name+'</span></div></section><section class="f83-status"><h3>Your realm</h3><div class="f83-links">'+[
 ['harbor','Harbor',ready?ready+' ready · '+fleet+' total voyages':fleet+' voyages away'],
 ['saga:map','Adventure',d.run?'Adventure in progress':sgBosses(d)+'/'+SG_TOTAL_BOSSES+' boss trophies'],
 ['saga:build','Village',s.homes.length+'/'+LOCATIONS.length+' settlements'],
 ['farm','Farm',b.farm?'Tier '+b.farm+' · '+s.heritage.rations+' rations':'Not yet built'],
 ['inn','Mead hall',b.inn?s.heritage.stories.length+'/90 tales':'Not yet built'],
 ['saga:quests','Quests',d.quests.length+'/'+SG_QUESTS.length+' claimed']
 ].map(([key,name,status])=>'<button onclick="f83Go(\''+key+'\')"><b>'+name+'</b><small>'+status+'</small><span aria-hidden="true">›</span></button>').join('')+'</div></section>';
}
function f83Fishing(s,h,now){
 let f=h.fishing;return '<section><h3>Fishing at '+esc(stName(h))+'</h3>'+(!h.dock?'<p>Build a Fishing Jetty to unlock fishing.</p>'+f83Btn('View buildings',"f83Go('saga:build')",true):'<p>One hour per trip · 24-hour launch cooldown. No token required.</p><p id="stFishClock" class="big">'+(f?(now>=f.end?'Catch ready':clock(f.end-now)):now>=h.nextFish?'Crew ready':clock(h.nextFish-now)+' until ready')+'</p>'+(f?'<button id="stFishClaim" class="primary" onclick="claimFishing()" '+stDisabled(now>=f.end)+'>Claim catch</button>':'<button id="stFishStart" class="primary" onclick="startFishing()" '+stDisabled(now>=h.nextFish)+'>Send crew</button>')+'<small>Up to 4 sellable fish; extra catch becomes dungeon provisions.</small>')+'<p>'+h.fishTrips+' completed trips</p></section>'
}
function f83WorldLog(s){return '<section><h3>World journal</h3><small>Last 80 settlement events</small>'+s.log.map(e=>'<div class="st-log"><small>'+new Date(e.at).toLocaleString()+'</small><br>'+esc(e.message)+'</div>').join('')+'</section>'}
function f83Wallet(s,now){
 let marks=stProjected(s,now),rate=s.homes.filter(x=>x.loc!==null).reduce((n,x)=>n+stRate(x),0),a=stLatestActivity(s,now),live=rate>0&&a>0&&now<a+ST_GRACE;
 return '<div class="f83-wallet"><div class="f83-walletstats"><div><b>'+sgAvailable(s)+'</b><small>Tokens</small></div><div><b>'+s.inv.silver+'</b><small>Silver</small></div><div><b id="stHearth">'+marks+'</b><small>Hearthmarks</small></div></div><div class="f83-xp"><div class="bar"><i style="width:'+s.xp%100+'%"></i></div><small>'+s.xp%100+'/100 XP</small></div><details><summary>Income & supplies</summary><p id="stIncomeStatus" class="'+(live?'good':'muted')+'">'+(live?rate+' Hearthmarks/day · earning':rate?'Hearthmarks paused · log a workout to resume':'Place your first settlement to earn Hearthmarks')+'</p><p>'+s.legacy.seals+' voyage seals · '+s.legacy.provisions+' dungeon provisions · '+s.heritage.rations+' sea rations</p><small>Offline Hearthmarks accrue for up to 96 hours after a completed workout. Earned marks never expire; needed rest never removes them. Readiness entries alone do not resume income. Marks buy cosmetics only.</small></details></div>';
}
function f83Nav(s,h){
 let group=f83Group(),key=f83Key();return '<nav class="f83-nav" aria-label="Game sections">'+F83_GROUPS.map(g=>'<button '+(g.id===group.id?'class="active" aria-current="page"':'')+' onclick="f83Go(\''+g.pages[0][0]+'\')">'+g.name+'</button>').join('')+'</nav>'+(group.pages.length>1?'<div class="f83-subnav" role="navigation" aria-label="'+group.name+' pages">'+group.pages.map(([k,n])=>'<button '+(k===key?'class="active" aria-current="page"':'')+' onclick="f83Go(\''+k+'\')">'+n+'</button>').join('')+'</div>':'')
}
function f83GlobalNav(){
 let nav=document.getElementById('nav');if(!nav)return;
 nav.innerHTML='<div class="f83-appnav"><button onclick="go(\'Train\')">‹ Train</button><button onclick="f83Go(\'overview\')">Game home</button><select aria-label="App sections" onchange="if(this.value!==\'Settlement\')go(this.value)">'+['Gladiator','Train','Progress','Calendar','Recovery','Codex','Settlement','Extra','Data'].map(k=>'<option value="'+k+'" '+(k==='Settlement'?'selected':'')+'>'+(k==='Gladiator'?(isValkyrie()?'Valkyrie':'Einherjar'):k==='Settlement'?'Game · menu':k)+'</option>').join('')+'</select></div>';
}
sgHTML=function(){
 let w=S.settlement,d=S.saga;
 let content={map:sgMapHTML,gear:sgGearHTML,crew:sgCrewHTML,build:sgBuildHTML,quests:sgQuestHTML,journal:sgJournalHTML}[sgView](w,d);
 if(sgView==='build'){let h=stHome(w);content=f83Disclosure('f83BuildCore','Longhouse, docks & capacity',stBuildHTML(w,h,'hall')+stBuildHTML(w,h,'dock')+stBuildHTML(w,h,'slots'),true)+f83Disclosure('f83BuildAdventure','Adventure buildings · '+sgHouse(d,h.id).filter(x=>x>0).length+'/7 built',content)+f83Disclosure('f83BuildTrade','Regional trade projects · '+r82District(w,h.id).level+'/3',r82ProjectsHTML(w,h))}
 return '<div class="sg-page">'+(sgMessage?'<p class="st-notice" role="status">'+esc(sgMessage)+'</p>':'')+(d.run&&sgView!=='map'?'<p class="sg-resume">'+sgBtn('Resume active adventure',"f83Go('saga:map')",true,true)+'</p>':'')+content+(sgView==='map'?'<details><summary>Adventure rules</summary><p>First adventure free. Normal costs 1 token, Heroic 2, Mythic 3. Fitness XP is never spent. Choices save immediately; there are no real-time deadlines. Defeat discards only unbanked loot; safe retreat preserves carried loot. Training and recovery are unaffected.</p></details>':'')+'</div>';
};
settlementHTML=function(){
 let s=S.settlement,d=S.saga,h=stHome(s),now=Date.now();f83GlobalNav();
 if(h.loc===null)stView='map';
 if(!h.ships.some(v=>v.id===stShipPick))stShipPick=1;
 let pages={overview:()=>f83Overview(s,d,h,now),map:()=>stMapHTML(s),harbor:()=>stHarborHTML(s,h,now),fleet:()=>stFleetHTML(s,h),fishing:()=>f83Fishing(s,h,now),saga:()=>sgHTML(),market:()=>stMarketHTML(s),vanity:()=>stVanityHTML(s,h,stProjected(s,now)),farm:()=>f83Farm(s,h,now),inn:()=>f83Inn(s,h,now),worldlog:()=>f83WorldLog(s)};
 if(!pages[stView])stView='overview';
 return '<div class="st-page f83-page" id="f83Top"><div class="f83-heading"><h2>The Norse Sagas</h2><small>v8.3</small></div>'+f83Wallet(s,now)+(h.loc!==null?'<label class="f83-home-select"><small>Current settlement</small><select onchange="stSelectHome(+this.value)">'+s.homes.map(v=>'<option value="'+v.id+'" '+(s.selected===v.id?'selected':'')+'>'+esc(stName(v))+' · Hall '+v.hall+'</option>').join('')+'</select></label>'+f83Nav(s,h):'<section class="f83-next"><h3>Choose your first settlement</h3><p>Select a location on the world map. Your initial settlement is free.</p></section>')+(settlementMessage?'<p class="st-notice" role="status">'+esc(settlementMessage)+'</p>':'')+(storageBlocked?'<p class="danger">Storage blocked — export and restore before playing.</p>':'')+'<div class="f83-content">'+pages[stView]()+'</div></div>';
};
const f83OldTick=tickSettlement;
let f83LastTaskHTML='',f83LastTaskTick=0;
tickSettlement=function(){
 f83OldTick();if(tab!=='Settlement'||stView!=='overview')return;let el=document.getElementById('f83Tasks');if(!el)return;
 let now=Date.now();if(now>=f83LastTaskTick&&now-f83LastTaskTick<5000)return;f83LastTaskTick=now;let s=S.settlement,h=stHome(s),html=f83TaskHTML(s,S.saga,h,now);
 if(el.innerHTML!==html&&f83LastTaskHTML!==html){el.innerHTML=html}f83LastTaskHTML=html;
};

function f83Disclosure(id,title,content,open=false){let prior=document.getElementById(id);return '<details id="'+id+'" '+((prior?prior.open:open)?'open':'')+'><summary>'+title+'</summary>'+content+'</details>'}
function f83Farm(s,h,now){
 let b=h76Home(s,h.id),html=h76FarmHTML(s,h,now);if(!b.farm)return html;
 let up=h76UpgradeHTML(s,h,b,'farm');html=html.replace(up,'');
 return html+f83Disclosure('f83FarmUpgrade','Farm upgrades · tier '+b.farm+'/3',up);
}
function f83Inn(s,h,now){
 let b=h76Home(s,h.id),html=h76InnHTML(s,h,now),up=h76UpgradeHTML(s,h,b,'inn'),archive=h76ArchiveHTML(s);
 html=html.replace(archive,f83Disclosure('f83Archive','Saga archive · '+s.heritage.stories.length+'/90 tales',archive));
 if(!b.inn)return html;
 return html.replace(up,'')+f83Disclosure('f83InnUpgrade','Mead hall upgrades · tier '+b.inn+'/3',up);
}
