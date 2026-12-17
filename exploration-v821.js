/* FORGE V6.2 — Age of Exploration. Independent local world and economy. */
const SETTLEMENT_XP=100, ST_DAY=86400000, ST_GRACE=4*ST_DAY;
const LEGACY_RES={silver:"Silver",timber:"Timber",stone:"Stone",iron:"Iron",relic:"Ancient relic",fish:"Fish"};
const LEGACY_SHIPS=[{dock:0},{dock:1},{dock:2},{dock:3}];
const LEGACY_REALMS=[{hours:.5,silver:7},{hours:2,silver:11},{hours:4,silver:17},{hours:8,silver:25}];
const TIERS=[
 {name:"Wanderer's Shelter",cost:{}},
 {name:"Settler's Home",cost:{silver:12,timber:2,stone:1}},
 {name:"Warrior's Longhouse",cost:{silver:20,timber:5,stone:4,iron:2}},
 {name:"Jarl's Hall",cost:{silver:35,timber:9,stone:8,iron:5}},
 {name:"Hall of Kings",cost:{silver:55,timber:16,stone:14,iron:9,relic:1}},
 {name:"Hall of Gods",cost:{silver:80,timber:28,stone:24,iron:16,relic:2}}
];
const DOCKS=[{name:'Undeveloped shore',cost:{}},{name:'Fishing Jetty',hall:2,cost:{silver:12,timber:3}},{name:'Harbor',hall:3,cost:{silver:25,timber:7,stone:4}},{name:'Great Ship Dock',hall:4,cost:{silver:40,timber:11,stone:8,iron:3}}];
const legacyFresh=()=>({version:1,xp:0,launched:0,completed:0,inv:{silver:0,timber:0,stone:0,iron:0,relic:0,fish:0},hall:1,dock:0,ship:0,active:null,fishing:null,nextFish:0,fishTrips:0,log:[]});
const stInt=(x,min=0,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(x)&&x>=min&&x<=max;
const stObj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const stKeys=(o,keys)=>stObj(o)&&Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k));
function legacyLootValid(realm,r,y){
 if(!stObj(y)||!Object.keys(y).every(k=>Object.hasOwn(LEGACY_RES,k)&&stInt(y[k],1,100)))return false;
 const base=LEGACY_REALMS[realm].silver;
 const a=[{silver:base},{silver:base+3},{silver:base+5,timber:2},{silver:base+5,stone:2},{silver:base+8,iron:2,stone:1},{silver:base+12,relic:1,iron:2},{silver:base+20,relic:2,iron:3}];
 return (r===0?[a[0]]:r===1?[a[1]]:r===2?[a[2],a[3]]:r===3?[a[4]]:r===4?[a[5]]:[a[6]]).some(v=>stKeys(y,Object.keys(v))&&Object.entries(v).every(([k,n])=>y[k]===n));
}
function validateLegacySettlement(s){
 if(!stKeys(s,Object.keys(legacyFresh()))||s.version!==1||!['xp','launched','completed','nextFish','fishTrips'].every(k=>stInt(s[k]))||Math.floor(s.xp/250)-s.launched<0||
 !stKeys(s.inv,Object.keys(LEGACY_RES))||!Object.values(s.inv).every(n=>stInt(n))||!stInt(s.hall,1,TIERS.length)||!stInt(s.dock,0,DOCKS.length-1)||!stInt(s.ship,0,LEGACY_SHIPS.length-1)||
 (DOCKS[s.dock].hall||1)>s.hall||(LEGACY_SHIPS[s.ship].dock||0)>s.dock||s.launched!==s.completed+(s.active?1:0))throw Error('Invalid settlement data');
 const a=s.active;
 if(a!==null&&(!stKeys(a,['id','realm','start','end','rarity','loot','character'])||a.id!==s.launched||!stInt(a.realm,0,LEGACY_REALMS.length-1)||!stInt(a.start,1)||a.end!==a.start+LEGACY_REALMS[a.realm].hours*3600000||!stInt(a.rarity,0,5)||!['spartan','valkyrie'].includes(a.character)||!legacyLootValid(a.realm,a.rarity,a.loot)))throw Error('Invalid expedition');
 const f=s.fishing;
 if(f!==null&&(!stKeys(f,['start','end','count','dock','ship'])||!stInt(f.start,1)||f.end!==f.start+3600000||s.nextFish!==f.start+4*3600000||!stInt(f.dock,1,s.dock)||!stInt(f.ship,0,s.ship)||!stInt(f.count,1+f.dock+f.ship,3+f.dock+f.ship)))throw Error('Invalid fishing trip');
 if(!Array.isArray(s.log)||s.log.length>40||!s.log.every(e=>stKeys(e,['at','message'])&&stInt(e.at,1)&&typeof e.message==='string'&&e.message.length<=250))throw Error('Invalid settlement journal');
 return true;
}

function stArtist(canvas){
 const c=canvas?.getContext('2d');if(!c)return null;
 c.imageSmoothingEnabled=false;
 return {r:(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)},p:(pts,color)=>{c.fillStyle=color;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()},c};
}
function stTree(a,x,y,size=1){const {r,p}=a;r(x-2*size,y-6*size,4*size,8*size,'#634431');for(let j=0;j<3;j++)p([[x,y-(32-j*7)*size],[x-(10+j*2)*size,y-(17-j*7)*size],[x+(10+j*2)*size,y-(17-j*7)*size]],['#244844','#294e42','#38634b'][j])}
function stHero(a,x,y,female,step=0){
 const {r}=a;r(x-4,y+1,10,2,'#18252b');r(x,y-17,6,2,'#9b9c91');r(x-1,y-15,8,4,'#6b7371');r(x+1,y-13,5,4,'#d6a47b');r(x+5,y-12,1,1,'#272c2b');r(x-1,y-11,2,5,female?'#d6b268':'#725038');r(x-2,y-9,9,6,female?'#7c566d':'#8d4936');r(x,y-9,5,5,'#a0a59a');r(x-1,y-4,8,2,'#675746');r(x,y-2,2,3+step,'#242a30');r(x+4,y-2,2,4-step,'#242a30');r(x-3,y-8,3,5,'#b08a52');r(x-4,y-7,5,4,'#875338');r(x-2,y-6,1,2,'#d0bc83');r(x+7,y-12,1,10,'#b7bdba');r(x+6,y-4,3,1,'#c9a35b')}
function stHall(a,x,y,l){
 const {r,p}=a,w=43+l*13,h=14+l*4,roof=14+l*3;
 r(x-4,y-3,w+8,4,'#7e7666');r(x,y-h,w,h,'#915a39');for(let yy=y-h+3;yy<y;yy+=4)r(x,yy,w,1,'#593a2b');r(x+2,y-h,3,h,'#4e3326');r(x+w-5,y-h,3,h,'#4e3326');
 const ridge=l===1?w/2:Math.max(13,Math.floor(w*.16));p([[x-7,y-h+1],[x+ridge,y-h-roof],[x+w-ridge,y-h-roof],[x+w+7,y-h+1]],'#322b28');p([[x-3,y-h-1],[x+ridge+1,y-h-roof+3],[x+w-ridge-1,y-h-roof+3],[x+w+3,y-h-1]],'#744a34');for(let k=4;k<roof-2;k+=4){let left=x+ridge-(ridge+3)*k/roof,right=x+w-ridge+(ridge+3)*k/roof;r(left,y-h-roof+k,right-left,1,'#b07a4b');for(let xx=Math.ceil(left+2);xx<right-2;xx+=10)r(xx+(k%8),y-h-roof+k+1,1,2,'#4d352a')}r(x+ridge,y-h-roof,w-ridge*2,2,'#bb8d57');if(l>=2){for(let off of [ridge,w-ridge-1]){r(x+off-1,y-h-roof-4,3,6,'#ad8351');r(x+off-3,y-h-roof-6,5,3,'#c5a36b');r(x+off-2,y-h-roof-5,1,1,'#332920')}}
 r(x+w/2-5,y-12,10,12,'#412a23');r(x+w/2-4,y-11,8,11,'#68432c');r(x+w/2+2,y-6,1,2,'#e6bc67');
 for(let j=9;j<w-7;j+=19){if(Math.abs(j-w/2)<10)continue;r(x+j,y-h+5,7,6,'#3c3027');r(x+j+1,y-h+6,5,4,'#f6b75d');r(x+j+3,y-h+5,1,6,'#6c4b34')}
 if(l>=3){r(x-7,y-15,9,15,'#6b4937');r(x+w-2,y-15,9,15,'#6b4937');p([[x-11,y-15],[x-2,y-25],[x+6,y-15]],'#3a3837');p([[x+w-6,y-15],[x+w+2,y-25],[x+w+11,y-15]],'#3a3837')}
 if(l>=4){r(x+w/2-1,y-h-roof-8,2,9,'#c9ad71');r(x+w/2+1,y-h-roof-8,11,5,l===6?'#ecc16b':'#b85d3c')}
 if(l===6){r(x+1,y-h,2,h,'#dcb96f');r(x+w-3,y-h,2,h,'#dcb96f')}
}
const RES={...LEGACY_RES,curio:'Iron curio',amber:'Amber bead',brooch:'Runic brooch',chalice:'Silver chalice',idol:'Golden idol',heirloom:'Saga heirloom'};
const VALUABLES=['curio','amber','brooch','chalice','idol','heirloom'];
const SELL={timber:2,stone:2,iron:5,relic:40,fish:2,curio:5,amber:9,brooch:17,chalice:32,idol:65,heirloom:150};
// V8.2.1: variants share the existing six rarity buckets and exact prices.
const R821_VARIANTS=[
 [['carvedBone','Carved bone'],['bronzeClasp','Bronze clasp'],['ancientCoin','Ancient coin'],['ironArrowhead','Iron arrowhead']],
 [['silverRing','Silver ring'],['carvedHorn','Carved horn'],['walrusIvory','Walrus ivory'],['bronzeTorc','Bronze torc']],
 [['runicPendant','Runic pendant'],['ravenFigurine','Raven figurine'],['engravedArmRing','Engraved arm ring'],['amberNecklace','Amber necklace']],
 [['jarlHorn','Jarl’s drinking horn'],['runestoneTablet','Runestone tablet'],['silverStatuette','Silver statuette'],['ancientSeax','Ancient seax']],
 [['fallenCrown','Crown of the fallen jarl'],['goldenRaven','Golden raven'],['odinsMedallion','Odin’s medallion']],
 [['yggdrasilFragment','Fragment of Yggdrasil']]
];
const R821_ORIGINAL_KEYS=Object.keys(RES);
const R821_NEW_KEYS=R821_VARIANTS.flat().map(([k])=>k);
const R821_POOLS=R821_VARIANTS.map((items,i)=>[VALUABLES[i],...items.map(([k,n])=>{RES[k]=n;SELL[k]=SELL[VALUABLES[i]];return k})]);
const R821_ALL_VALUABLES=R821_POOLS.flat();
const r821Rarity=k=>R821_POOLS.findIndex(pool=>pool.includes(k));
const r821Icon=k=>r821Rarity(k)>=0?VALUABLES[r821Rarity(k)]:k;
const r821Visible=(s,k)=>!R821_NEW_KEYS.includes(k)||s.inv[k]>0;
const r821ValidInventoryKeys=o=>stKeys(o,Object.keys(RES))||stKeys(o,R821_ORIGINAL_KEYS);
function r821DungeonVal(r,grade){
 // Existing runs retain their original loot format, and no extra game RNG draws are made.
 if(!Object.hasOwn(r.loot,R821_NEW_KEYS[0]))return VALUABLES[grade];
 const pool=R821_POOLS[grade];
 let n=(r.rng^Math.imul(r.rev+1,0x9e3779b9)^Math.imul(r.room+1,0x85ebca6b))>>>0;
 n=Math.imul(n^(n>>>16),0x7feb352d);n=Math.imul(n^(n>>>15),0x846ca68b);n=(n^(n>>>16))>>>0;
 return pool[Math.floor(n/4294967296*pool.length)];
}
const EXCHANGE={timber:5,stone:5,iron:12,relic:100};
const RARITIES=['Common','Uncommon','Rare','Epic','Legendary','Mythic'];
// Costs are incremental upgrades, not real money. Discipline eligibility is not consumed.
const SHIPS=[
 {name:'Fishing Skiff',d:1,dock:0,cost:{}},
 {name:'Faering',d:3,dock:1,cost:{silver:55,timber:5,iron:1}},
 {name:'Coastal Knarr',d:5,dock:2,cost:{silver:100,timber:12,iron:4}},
 {name:'Snekkja',d:8,dock:2,cost:{silver:170,timber:17,iron:7}},
 {name:'Skeid',d:12,dock:3,cost:{silver:280,timber:29,iron:13}},
 {name:'Drakkar',d:16,dock:3,cost:{silver:450,timber:45,iron:22,relic:1}},
 {name:"Jarl's Flagship",d:22,dock:3,cost:{silver:750,timber:72,iron:40,relic:2}}
];
const REALMS=[
 {name:'Forgotten Forest',hours:.5,tier:1,odds:[5500,2500,1400,500,90,10],materials:20,qty:1},
 {name:'Wreck of the Wanderer',hours:1,tier:1,odds:[4700,3000,1700,500,90,10],materials:25,qty:2},
 {name:'Draugr Crypt',hours:2,tier:2,odds:[3500,3200,2300,850,140,10],materials:33,qty:3},
 {name:'Frost Caverns',hours:4,tier:3,odds:[2500,3000,3000,1250,230,20],materials:45,qty:4},
 {name:'Ruins of Asgard',hours:8,tier:4,odds:[1650,2500,3500,1850,460,40],materials:55,qty:6},
 {name:'Isles of the Storm',hours:12,tier:5,odds:[1000,2000,3550,2700,650,100],materials:65,qty:8},
 {name:'The Far Northern Sea',hours:24,tier:6,odds:[500,1200,2900,3850,1350,200],materials:80,qty:12},
 {name:'The Shattered Crown',hours:36,tier:7,odds:[400,1100,2800,3900,1500,300],materials:85,qty:14}
];
const LOCATIONS=[
 {name:'Ravenwood',region:'Woodland',x:65,y:86,theme:0},{name:'Pinewatch',region:'Woodland',x:118,y:126,theme:0},
 {name:'Ironfjord',region:'Coastal cliffs',x:160,y:65,theme:1},{name:'Greyhaven',region:'Coastal cliffs',x:202,y:101,theme:1},
 {name:'Wolfhaven',region:'Mountain valley',x:284,y:77,theme:2},{name:'Stonegate',region:'Mountain valley',x:262,y:125,theme:2},
 {name:'Frostheim',region:'Frozen north',x:365,y:47,theme:3},{name:'Winterwatch',region:'Frozen north',x:420,y:77,theme:3},
 {name:'Storm Coast',region:'Storm islands',x:387,y:147,theme:4},{name:'Saltwind',region:'Storm islands',x:449,y:181,theme:4},
 {name:'Goldenreach',region:'Fertile plains',x:83,y:213,theme:5},{name:'Sunshore',region:'Fertile plains',x:146,y:244,theme:5},
 {name:'Emberfall',region:'Volcanic land',x:238,y:222,theme:6},{name:'Ashharbor',region:'Volcanic land',x:292,y:263,theme:6},
 {name:'Valgard',region:'Ancient ruins',x:348,y:239,theme:7},{name:'Runeholm',region:'Ancient ruins',x:408,y:264,theme:7}
];
const ST_SLOTS=[null,{d:4,hall:2,dock:1,cost:{silver:80,timber:5,iron:1}},{d:9,hall:3,dock:2,cost:{silver:220,timber:15,iron:6}}];
const TROOPS=[
 {name:'Scout',title:'2 distinct rewarded exercise PRs or 6 active days',cost:35,cut:2},
 {name:'Shieldbearer',title:'3 upper-body PRs, 5 distinct PRs or 12 active days',cost:65,cut:3},
 {name:'Pathfinder',title:'120 logged cardio minutes, 6 distinct PRs or 15 active days',cost:90,cut:4},
 {name:'Huscarl',title:'3 lower-body PRs, 7 distinct PRs or 20 active days',cost:130,cut:5},
 {name:'Berserker',title:'8 distinct PRs and 15 active days, or 30 active days',cost:200,cut:7},
 {name:'Elite Einherjar',title:'12 distinct PRs and 40 active days, or 60 active days',cost:350,cut:10}
];
const ST_COLORS=['#b6a17a','#9d4e40','#607d91','#577a55','#9671a1','#d7a34a','#c8bc9d','#303b45','#9b5b35','#668d97','#b35f7b','#507e6c','#d7cf9a','#b69b55','#343039','#b46841','#6b558c','#2e626b','#b9d6d6','#9a4235','#e9c76a'];
const SHIELD_NAMES=['Unadorned Oak','Red Hearth','Blue Coast','Pine Green','Purple Clan','Golden Sun','Ivory Moon','Raven Black','Bronze Knot','Fjord Wave','Rose Thorn','Serpent Scale','White Wolf','Bear Claw','Night Raven','Flame Rune','Valkyrie Wing','World Tree','Frost Rune','Dragon Eye','Asgard Sun'];
const SAIL_NAMES=['Plain Linen','Crimson Hearth','Ocean Blue','Forest Green','Amethyst Clan','Sunlit Gold','Ivory Stripe','Black Raven','Bronze Knot','Sea Wave','Rose Banner','Serpent Coil','White Wolf','Bear Banner','Night Sky','Ember Rune','Valkyrie Wings','Yggdrasil','Winter Star','Dragon Banner','Hall of Gods'];
const ST_PRICE=i=>i===0?0:[45,100,200,350,600][Math.floor((i-1)/4)];
const ST_SHIP=(id,tier=1)=>({id,tier,shield:0,sail:0,wood:0});
const ST_HOME=(id,loc=null,at=0)=>({id,loc,placedAt:at,banner:0,grounds:0,hall:1,dock:0,slots:1,ships:[ST_SHIP(1)],fishing:null,nextFish:0,fishTrips:0,carry:0});
const settlementFresh=(now=Date.now())=>({version:2,xp:0,eligibleXP:0,launched:0,completed:0,inv:Object.fromEntries(Object.keys(RES).map(k=>[k,0])),hearth:0,incomeCursor:now,graceStart:0,homes:[ST_HOME(1)],selected:1,voyages:[],troops:[],unlocked:{shield:[0],sail:[0],wood:[0],banner:[0],grounds:[0]},log:[],legacy:L72_W(),heritage:h76Fresh()});
const settlementTokens=s=>Math.floor(s.xp/SETTLEMENT_XP)-s.launched;
const stHome=s=>s.homes.find(h=>h.id===s.selected);
const stName=h=>h.loc===null?'Unplaced settlement':LOCATIONS[h.loc].name;
const stRate=h=>6+4*h.hall; // Marks per day, never affects silver.
const stDisc=()=>level(disciplineTotal());
const stLog=(s,message,at=Date.now())=>{s.log.unshift({at,message:message.length>250?message.slice(0,249)+'…':message});s.log=s.log.slice(0,80)};
const stAfford=(s,c)=>Object.entries(c).every(([k,n])=>s.inv[k]>=n);
const stSpend=(s,c)=>{for(const [k,n] of Object.entries(c))s.inv[k]-=n};
const stAdd=(s,c)=>{for(const [k,n] of Object.entries(c))s.inv[k]+=n};
const stText=c=>Object.entries(c).map(([k,n])=>n+' '+RES[k]).join(' · ');
const stBusy=(s,h,id)=>s.voyages.some(v=>v.home===h.id&&v.ship===id);
const stActive=(s,h)=>s.voyages.filter(v=>v.home===h.id);
const stCrewBusy=(s,i)=>s.voyages.some(v=>v.crew.includes(i))||!!S.saga?.run?.crew.includes(i);
function migrateSettlement(old,now=Date.now()){
 if(old===undefined)return settlementFresh(now);
 if(old.version===2){validateSettlement(old);old.legacy??=L72_W();old.heritage??=h76Fresh();for(const k of R821_NEW_KEYS)old.inv[k]??=0;return v73MigrateWorld(old)}
 validateLegacySettlement(old);
 const s=settlementFresh(now),h=s.homes[0],mapped=[1,1,3,6][old.ship];
 // Retain banked old-rate tokens and old unused XP; previously spent XP never earns twice.
 s.xp=Math.floor(old.xp/250)*100+old.xp%250;s.eligibleXP=old.xp;s.launched=old.launched;s.completed=old.completed;
 Object.assign(s.inv,old.inv);h.hall=old.hall;h.dock=old.dock;h.ships[0].tier=mapped;h.nextFish=old.nextFish;h.fishTrips=old.fishTrips;
 if(old.fishing)h.fishing={start:old.fishing.start,end:old.fishing.end,count:old.fishing.count};
 if(old.active){const a=old.active;s.voyages.push({id:a.id,home:1,ship:1,tier:mapped,route:[0,2,3,4][a.realm],start:a.start,end:a.end,rarity:a.rarity,loot:a.loot,character:a.character,crew:[],legacy:a.realm})}
 s.log=old.log.slice();stLog(s,'V6.2 migration: choose a free location for your existing settlement.',now);
 validateSettlement(s);return s;
}
function settlementCredit(xp){
 const n=Math.max(0,Math.round(xp.reduce((a,b)=>a+b,0))),s=S.settlement;
 if(stInt(n)&&stInt(s.xp+n)&&stInt(s.eligibleXP+n)){s.xp+=n;s.eligibleXP+=n}
}
function stDuration(route,crew){return Math.round(REALMS[route].hours*3600000*(100-Math.min(20,crew.reduce((n,k)=>n+TROOPS[k].cut,0)))/100)}
function stLootQty(route,tier){return REALMS[route].qty+Math.floor((tier-1)/2)}
function settlementRoll(route,tier,random=Math.random,ext=0){
 const r=REALMS[route];let value=random()*10000,rarity=0;
 while(rarity<5&&value>=r.odds[rarity])value-=r.odds[rarity++];
 const loot={[VALUABLES[rarity]]:stLootQty(route,tier)};
 if(random()*100<h77MaterialChance(route,ext)){let n=1+Math.floor(route/2)+Math.floor(rarity/2);loot[random()<.5?'timber':'stone']=n;if(rarity>=2)loot.iron=1+Math.floor(route/3)+Math.floor(rarity/3);if(rarity>=4)loot.relic=rarity===5?2:1}
 return {rarity,loot}
}
function stValidLoot(v){
 if(!stObj(v.loot)||!Object.entries(v.loot).every(([k,n])=>Object.hasOwn(RES,k)&&stInt(n,1,100)))return false;
 if(v.provision!==undefined&&!h76ValidProvision(v))return false;
 if(v.cargo82!==undefined)return r82ValidCargo(v);if(v.provision?.rewardVersion===3||v.route>=7)return false;
 if(v.legacy!==null)return stInt(v.legacy,0,3)&&v.route===[0,2,3,4][v.legacy]&&v.end===v.start+LEGACY_REALMS[v.legacy].hours*3600000&&legacyLootValid(v.legacy,v.rarity,v.loot);
 if(v.tier<REALMS[v.route].tier||v.end!==v.start+h76Duration(v.route,v.crew,v.provision?.ext||0))return false;
 const qty=stLootQty(v.route,v.tier)+(v.provision?.extra||0),base={[VALUABLES[v.rarity]]:qty},n=1+Math.floor(v.route/2)+Math.floor(v.rarity/2);
 const mats={...(v.rarity>=2?{iron:1+Math.floor(v.route/3)+Math.floor(v.rarity/3)}:{}),...(v.rarity>=4?{relic:v.rarity===5?2:1}:{})};
 return [base,{...base,timber:n,...mats},{...base,stone:n,...mats}].some(x=>stKeys(v.loot,Object.keys(x))&&Object.entries(x).every(([k,val])=>v.loot[k]===val))
}
function validateSettlement(s){
 if(s?.version===1)return validateLegacySettlement(s);
 if(!stKeys(s,[...Object.keys(settlementFresh()).filter(k=>!['legacy','heritage'].includes(k)||s[k]!==undefined),...(s.living===undefined?[]:['living'])])||s.legacy!==undefined&&(!stKeys(s.legacy,['seals','provisions','stock'])||!stInt(s.legacy.seals)||!stInt(s.legacy.provisions)||!Array.isArray(s.legacy.stock)||s.legacy.stock.length!==8||!s.legacy.stock.every(n=>stInt(n)))||s.version!==2||!['xp','eligibleXP','launched','completed','hearth','incomeCursor','graceStart'].every(k=>stInt(s[k]))||settlementTokens(s)<0||s.eligibleXP<s.xp||
 !r821ValidInventoryKeys(s.inv)||!Object.values(s.inv).every(n=>stInt(n))||!Array.isArray(s.homes)||!stInt(s.homes.length,1,LOCATIONS.length)||!stInt(s.selected,1,s.homes.length)||
 !v73ValidateUnlocks(s.unlocked)||
 !Array.isArray(s.troops)||new Set(s.troops).size!==s.troops.length||!s.troops.every(i=>stInt(i,0,TROOPS.length-1))||
 !Array.isArray(s.log)||s.log.length>80||!s.log.every(e=>stKeys(e,['at','message'])&&stInt(e.at,1)&&typeof e.message==='string'&&e.message.length<=250))throw Error('Invalid exploration data');
 const plots=new Set();
 for(let i=0;i<s.homes.length;i++){let h=s.homes[i];if(!stKeys(h,Object.keys(ST_HOME(1)).filter(k=>!['banner','grounds'].includes(k)||h[k]!==undefined))||!v73ValidHome(h,s)||h.id!==i+1||!stInt(h.hall,1,TIERS.length)||!stInt(h.dock,0,DOCKS.length-1)||(DOCKS[h.dock].hall||1)>h.hall||!stInt(h.slots,1,3)||h.slots>1&&(ST_SLOTS[h.slots-1].hall>h.hall||ST_SLOTS[h.slots-1].dock>h.dock)||!stInt(h.nextFish)||!stInt(h.fishTrips)||!stInt(h.carry,0,ST_DAY-1)||!Array.isArray(h.ships)||!stInt(h.ships.length,1,h.slots))throw Error('Invalid settlement');
 if(h.loc===null){if(i!==0||s.homes.length!==1||h.placedAt!==0||s.graceStart!==0)throw Error('Invalid unplaced settlement')}else{if(!stInt(h.loc,0,LOCATIONS.length-1)||plots.has(h.loc)||!stInt(h.placedAt,1)||!s.graceStart||h.placedAt<s.graceStart||h.placedAt>s.incomeCursor)throw Error('Invalid settlement location');plots.add(h.loc)}
 for(let k=0;k<h.ships.length;k++){const v=h.ships[k];if(!stKeys(v,['id','tier','shield','sail',...(v.wood===undefined?[]:['wood'])])||!v73ValidShip(v,s)||v.id!==k+1||!stInt(v.tier,1,SHIPS.length)||!s.unlocked.shield.includes(v.shield)||!s.unlocked.sail.includes(v.sail))throw Error('Invalid ship')}
 if(h.fishing!==null){let f=h.fishing;if(!stKeys(f,['start','end','count'])||!stInt(f.start,1)||f.end!==f.start+3600000||![f.start+4*3600000,f.start+24*3600000].includes(h.nextFish)||!h.dock||!stInt(f.count,2,14))throw Error('Invalid fishing')}
 }
 if(!Array.isArray(s.voyages)||s.launched!==s.completed+s.voyages.length||s.voyages.length>48)throw Error('Invalid expedition totals');
 const ids=new Set(),ships=new Set(),crew=new Set(),counts={};
 for(const v of s.voyages){
 const h=s.homes[v?.home-1],ship=h?.ships[v?.ship-1];
 if(!stKeys(v,['id','home','ship','tier','route','start','end','rarity','loot','character','crew','legacy',...(v.provision===undefined?[]:['provision']),...(v.cargo82===undefined?[]:['cargo82'])])||!stInt(v.id,1,s.launched)||ids.has(v.id)||!stInt(v.home,1,s.homes.length)||!h||!stInt(v.ship,1,h.ships.length)||!ship||v.tier!==ship.tier||!stInt(v.route,0,REALMS.length-1)||!stInt(v.start,1)||!stInt(v.end,v.start+1)||!stInt(v.rarity,0,5)||!['spartan','valkyrie'].includes(v.character)||!Array.isArray(v.crew)||new Set(v.crew).size!==v.crew.length||!v.crew.every(k=>s.troops.includes(k)&&!crew.has(k))||ships.has(v.home+':'+v.ship)||!stValidLoot(v)||v.cargo82&&v.cargo82.project>r82District(s,h.id).level||h.loc===null&&v.legacy===null)throw Error('Invalid voyage');
 ids.add(v.id);ships.add(v.home+':'+v.ship);v.crew.forEach(k=>crew.add(k));counts[v.home]=(counts[v.home]||0)+1;if(counts[v.home]>h.slots)throw Error('Too many voyages')
 }
 if(!h76Validate(s)||!r82Validate(s))throw Error('Invalid hearth and harvest data');
 return true
}
// Each finished workout opens a 96-hour window. A reasonable light workout counts too.
function stTrainingEvent(h){return !!h?.cardio||(h?.sets||[]).some(x=>!x.warm&&validResistance(x)&&Number.isInteger(x.r)&&x.r>0&&x.r<=300)}
function stTrainingTimes(s,owner,legacy=false){
 return [s.graceStart,...(owner.history||[]).filter(h=>legacy?(h.cardio||meaningful(h)):stTrainingEvent(h)).map(h=>h.date),...(legacy?[...(owner.recovery||[]).map(e=>e.date),...Object.values(owner.dailyReadiness||{}).map(r=>r.recordedAt)]:[])]
}
function stWindows(s,now,owner=S,legacy=false){
 const from=s.incomeCursor,events=stTrainingTimes(s,owner,legacy).filter(t=>stInt(t,1)&&t<=now&&t+ST_GRACE>from).sort((a,b)=>a-b);
 const intervals=[];for(let t of events){let a=Math.max(t,from),b=Math.min(t+ST_GRACE,now);if(b<=a)continue;let last=intervals.at(-1);if(last&&a<=last[1])last[1]=Math.max(last[1],b);else intervals.push([a,b])}return intervals
}
function stLatestActivity(s,now=Date.now()){
 return stTrainingTimes(s,S).reduce((t,d)=>stInt(d,1)&&d<=now?Math.max(t,d):t,0)
}
function stAccrue(s,now=Date.now(),owner=S,legacy=false){
 if(now<=s.incomeCursor)return;
 const windows=stWindows(s,now,owner,legacy);for(let h of s.homes){if(h.loc===null)continue;let ms=windows.reduce((n,[a,b])=>n+Math.max(0,b-Math.max(a,h.placedAt)),0);let total=h.carry+ms*stRate(h);if(!stInt(total))throw Error('Income overflow');let gain=Math.floor(total/ST_DAY);if(!stInt(s.hearth+gain))throw Error('Income overflow');s.hearth+=gain;h.carry=total%ST_DAY}
 s.incomeCursor=now
}
function stProjected(s,now=Date.now()){let copy=JSON.parse(JSON.stringify(s));stAccrue(copy,now);return copy.hearth}
function settlementSync(){if(storageBlocked)return;const old=S.settlement,s=JSON.parse(JSON.stringify(old));try{stAccrue(s);if(s.incomeCursor===old.incomeCursor)return;validateSettlement(s);S.settlement=s;save();if(lastRaw!==JSON.stringify(S))S.settlement=old}catch{S.settlement=old}}
function stStats(){
 let prs=new Set(),upper=new Set(),lower=new Set(),days=new Set(),cardio=0;
 for(const h of S.history){if(h.cardio){cardio+=h.cardio.minutes;days.add(h.localDate||calendarKey(new Date(h.date)))}else if(meaningful(h))days.add(h.localDate||calendarKey(new Date(h.date)));
 for(const p of h.prs||[]){if(typeof p.name!=='string')continue;prs.add(p.name);const ex=historicalExercise(h.sets?.find(x=>x.name===p.name)||p);const ids=ex?Object.keys(ex.weights).map(Number):[];let main=ids.sort((a,b)=>ex.weights[b]-ex.weights[a])[0];if(main===undefined)continue;if(groups.Legs.includes(main)&&!groups.Push.includes(main)&&!groups.Pull.includes(main))lower.add(p.name);else upper.add(p.name)}}
 return {prs:prs.size,upper:upper.size,lower:lower.size,days:days.size,cardio}
}
function stRecruitOK(i,t=stStats()){return [t.prs>=2||t.days>=6,t.upper>=3||t.prs>=5||t.days>=12,t.cardio>=120||t.prs>=6||t.days>=15,t.lower>=3||t.prs>=7||t.days>=20,t.prs>=8&&t.days>=15||t.days>=30,t.prs>=12&&t.days>=40||t.days>=60][i]}
let settlementMessage='',stView='saga',stPlot=0,stZoom=1,stShipPick=1,stRoutePick=0,stCrewPick=[],stCosmetic='shield',stCosmeticPick=0,stMapScroll=0,stMapTop=0;
function stChange(action){
 if(storageBlocked){alert('Storage is blocked. Export your data and reload before playing.');return false}
 const old=S.settlement,s=JSON.parse(JSON.stringify(old));let message;try{if(Date.now()<s.incomeCursor)throw Error('Device clock is earlier than the last world save');stAccrue(s);message=action(s);if(!message)return false;validateSettlement(s);sgValidate(S.saga,s)}catch(e){alert('Settlement action was not saved: '+e.message);return false}
 S.settlement=s;save();if(lastRaw!==JSON.stringify(S)){S.settlement=old;alert('Settlement action could not be saved.');return false}
 const expanded=['stMarket','stOdds','stJournal','stBuild','stFishing'].filter(id=>$(id)?.open);settlementMessage=message;render();for(const id of expanded)if($(id))$(id).open=true;return true
}
const stFoundCost=s=>180*s.homes.length;
const stMoveCost=h=>60+40*h.hall+20*h.dock+30*h.slots+h.ships.reduce((n,v)=>n+8*v.tier,0);
function stSite(i){if(!stInt(i,0,LOCATIONS.length-1))return;stPlot=i;stMapScroll=$('stMapScroll')?.scrollLeft||0;stMapTop=$('stMapScroll')?.scrollTop||0;render()}
function stSelectView(v){if(!['map','harbor','fleet','crew','market','vanity','saga','inn','farm'].includes(v))return;if(v!=='map')stMapScroll=0;stView=v;settlementMessage='';render()}
function stZoomMap(n){if(![1,1.5,2].includes(n))return;stZoom=n;stMapScroll=0;stMapTop=0;render()}
function stSelectHome(id){if(!stInt(id,1,S.settlement.homes.length))return;stShipPick=1;stCrewPick=[];h76ExtPick=0;h76LastStory=-1;stView=['saga','inn','farm'].includes(stView)?stView:'harbor';stChange(s=>{s.selected=id;return 'Viewing '+stName(stHome(s))})}
function stPlace(i,mode){
 if(!stInt(i,0,LOCATIONS.length-1)||!['initial','found','move'].includes(mode))return;
 if(mode!=='initial'&&!confirm(mode==='found'?'Found a new starter settlement?':'Relocate this settlement and keep its upgrades?'))return;
 let ok=stChange(s=>{let h=stHome(s),now=s.incomeCursor;if(s.homes.some(x=>x.loc===i))return;
 if(mode==='initial'){if(h.loc!==null)return;h.loc=i;h.placedAt=now;s.graceStart=now;s.incomeCursor=now}
 if(mode==='found'){if(h.loc===null||s.homes.length>=LOCATIONS.length||s.inv.silver<stFoundCost(s)||!l72FoundOK(s))return;let cost=stFoundCost(s);s.inv.silver-=cost;h=ST_HOME(s.homes.length+1,i,now);s.homes.push(h);s.selected=h.id}
 if(mode==='move'){if(h.loc===null||stActive(s,h).length||h.fishing||S.saga?.run?.home===h.id||s.inv.silver<stMoveCost(h))return;s.inv.silver-=stMoveCost(h);h.loc=i}
 const msg=(mode==='found'?'Founded ':mode==='move'?'Relocated to ':'Established ')+stName(h);stLog(s,msg);return msg});if(ok){stView='saga';sgView='map';stShipPick=1;stCrewPick=[];render()}
}
function upgradeSettlement(kind){
 if(!['hall','dock','slots'].includes(kind))return;
 stChange(s=>{let h=stHome(s);if(h.loc===null)return;let n=kind==='hall'?TIERS[h.hall]:kind==='dock'?DOCKS[h.dock+1]:ST_SLOTS[h.slots];if(!n||(n.hall||1)>h.hall||(n.dock||0)>h.dock||!r82Gate(n.d)||!stAfford(s,n.cost))return;stSpend(s,n.cost);h[kind]++;let msg=stName(h)+': '+(n.name||h.slots+' simultaneous embarkments');stLog(s,msg);return msg})
}
function stBuyShip(){stChange(s=>{let h=stHome(s),cost={silver:45,timber:3};if(h.loc===null||h.ships.length>=h.slots||!stAfford(s,cost))return;stSpend(s,cost);h.ships.push(ST_SHIP(h.ships.length+1));stLog(s,'Added Fishing Skiff at '+stName(h));return 'New skiff purchased'})}
function stUpgradeShip(id){stChange(s=>{let h=stHome(s),v=h.ships[id-1],n=v&&SHIPS[v.tier];if(!v||h.loc===null||!n||stBusy(s,h,id)||!r82Gate(n.d)||n.dock>h.dock||!stAfford(s,n.cost))return;stSpend(s,n.cost);v.tier++;const msg='Upgraded ship '+id+' to '+n.name;stLog(s,msg);return msg})}
function stRecruit(i){if(!stInt(i,0,TROOPS.length-1))return;stChange(s=>{let t=TROOPS[i];if(s.troops.includes(i)||!stRecruitOK(i)||s.inv.silver<t.cost||stHome(s).loc===null)return;s.inv.silver-=t.cost;s.troops.push(i);stLog(s,'Recruited '+t.name);return t.name+' recruited permanently'})}
function stPickShip(id){if(!stHome(S.settlement).ships.some(x=>x.id===id))return;stShipPick=id;stCrewPick=[];stRoutePick=0;h76ExtPick=0;render()}
function stPickRoute(id){if(!stInt(id,0,REALMS.length-1))return;stRoutePick=id;h76ExtPick=0;render()}
function stToggleCrew(i,on){if(on&&!stCrewPick.includes(i))stCrewPick.push(i);if(!on)stCrewPick=stCrewPick.filter(x=>x!==i);render()}
function startExpedition(route=stRoutePick,id=stShipPick,crew=stCrewPick,ext=0){
 if(!stInt(route,0,REALMS.length-1)||!stInt(ext,0,3)||!Array.isArray(crew)||new Set(crew).size!==crew.length)return;
 const ok=stChange(s=>{const h=stHome(s),ship=h.ships[id-1];if(h.loc===null||!ship||stBusy(s,h,id)||stActive(s,h).length>=h.slots||sgAvailable(s)<1||ship.tier<REALMS[route].tier||!crew.every(k=>s.troops.includes(k)&&!stCrewBusy(s,k)))return;
 const now=Date.now(),discount=h76Discount(s),extra=h76Extra(route,ship.tier,ext),food=h76FoodCost(route,ship.tier,ext,discount);if(ext&&(!extra||s.heritage.rations<food))return;
 const {materialGrade,...roll}=r82Roll(route,ship.tier,Math.random,ext);let provision;
 if(ext){s.heritage.rations-=food;s.heritage.spent+=food;s.heritage.extended++;provision={ext,food,extra,discount,rewardVersion:H77_REWARD_VERSION}}
 s.launched++;s.voyages.push({id:s.launched,home:h.id,ship:id,tier:ship.tier,route,start:now,end:now+h76Duration(route,crew,ext),...roll,cargo82:{version:4,project:r82District(s,h.id).level,materialGrade},character:S.character==='valkyrie'?'valkyrie':'spartan',crew:[...crew],legacy:null,...(provision?{provision}:{})});
 const msg='Departed '+stName(h)+' for '+REALMS[route].name+(ext?' · Extended, +'+extra+' valuables':'');stLog(s,msg);return msg});if(ok){stCrewPick=[];h76ExtPick=0;render()}
}
function claimExpedition(id){stChange(s=>{const v=s.voyages.find(v=>v.id===id);if(!v||Date.now()<v.end||s.homes[v.home-1].loc===null)return;stAdd(s,v.loot);let seals=l72VoyageBonus(s,v);s.completed++;r82Return(s,v);s.voyages=s.voyages.filter(x=>x.id!==id);let msg=(v.cargo82?'Mixed haul · best '+RARITIES[v.rarity]:RARITIES[v.rarity])+' loot: '+stText(v.loot)+' · '+seals+' voyage seal(s) + regional goods';stLog(s,msg);return msg})}
function buySettlement(k,n=1){if(!Object.hasOwn(EXCHANGE,k)||![1,5].includes(n))return;stChange(s=>{let cost=EXCHANGE[k]*n;if(s.inv.silver<cost)return;s.inv.silver-=cost;s.inv[k]+=n;stLog(s,'Bought '+n+' '+RES[k]);return 'Materials purchased'})}
function stSell(k,n){if(!Object.hasOwn(SELL,k))return;stChange(s=>{let q=n==='all'?s.inv[k]:n;if(!stInt(q,1,s.inv[k]))return;let gain=q*SELL[k];if(!stInt(s.inv.silver+gain))return;s.inv[k]-=q;s.inv.silver+=gain;stLog(s,'Sold '+q+' '+RES[k]+' for '+gain+' Silver');return 'Received '+gain+' Silver'})}
function stSellValuables(){stChange(s=>{let n=R821_ALL_VALUABLES.reduce((a,k)=>a+s.inv[k]*SELL[k],0);if(!n||!stInt(s.inv.silver+n))return;for(let k of R821_ALL_VALUABLES)s.inv[k]=0;s.inv.silver+=n;stLog(s,'Sold valuables for '+n+' Silver');return 'Received '+n+' Silver'})}
function startFishing(){stChange(s=>{let h=stHome(s),now=Date.now();if(h.loc===null||!h.dock||h.fishing||now<h.nextFish)return;h.fishing={start:now,end:now+3600000,count:1+h.dock+Math.max(...h.ships.map(v=>v.tier))+Math.floor(Math.random()*3)};h.nextFish=now+24*3600000;stLog(s,'Fishing crew departed '+stName(h));return 'Fishing crew sent out'})}
function claimFishing(){stChange(s=>{let h=stHome(s),f=h.fishing;if(h.loc===null||!f||Date.now()<f.end)return;let old=h.nextFish===f.start+4*3600000,sold=old?f.count:Math.min(4,f.count),provisions=f.count-sold;s.inv.fish+=sold;s.legacy.provisions+=provisions;h.fishTrips++;h.fishing=null;stLog(s,'Returned with '+sold+' fish and '+provisions+' provisions');return 'Fishing haul: '+sold+' Fish · '+provisions+' provisions'})}
function stCosmeticType(k){if(!V73_CATS.includes(k))return;stCosmetic=k;stCosmeticPick=0;render()}
function stPreviewCosmetic(i){if(!stInt(i,0,V73_MAX[stCosmetic]))return;stCosmeticPick=i;render()}
function stBuyCosmetic(k,i){if(!V73_CATS.includes(k)||!stInt(i,1,V73_MAX[k]))return;stChange(s=>{let owned=v73Owned(s,k),cost=v73Price(k,i);if(stHome(s).loc===null||owned.includes(i)||s.hearth<cost||!v73CosmeticOK(s,k,i))return;s.hearth-=cost;s.unlocked[k]=[...owned,i];let n=v73Name(k,i);stLog(s,'Unlocked '+n+' · '+V73_LABELS[k]);return n+' unlocked'})}
function stEquip(k,i,id=stShipPick){if(!V73_CATS.includes(k)||!stInt(i,0,V73_MAX[k]))return;stChange(s=>{let h=stHome(s),home=v73HomeKind(k),v=home?h:h.ships[id-1];if(h.loc===null||!v||!v73Owned(s,k).includes(i)||(!home&&stBusy(s,h,id))||(v[k]??0)===i)return;v[k]=i;return 'Equipped '+v73Name(k,i)})}
// All map sites and ship visuals are original pixel graphics, not geographic maps.
const ST_REGIONS=[
 [90,103,65,51,'#466849','#6d8251'],[177,82,57,48,'#65766b','#899086'],
 [273,100,54,50,'#546e61','#869889'],[392,65,77,49,'#819a9f','#c1cecb'],
 [420,164,63,46,'#516b68','#6c8a87'],[112,228,75,47,'#73854a','#b2a969'],
 [263,243,63,47,'#745b50','#a76f4c'],[378,251,62,39,'#54655c','#827d69']
];
function stHash(x,y){let n=Math.imul(x+19,374761393)+Math.imul(y+31,668265263);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967296}
let stMapCanvas=null,stArtCanvases=new WeakSet(),stLastIncomeTick=0;
function stDrawMap(){
 const canvas=$('stWorld');if(!canvas||canvas===stMapCanvas)return;stMapCanvas=canvas;const a=stArtist(canvas);if(!a)return;const {r,p}=a;
 r(0,0,480,300,'#182e3a');
 for(let y=2;y<300;y+=3)for(let x=2;x<480;x+=3){
 let best=-10,idx=0;for(let i=0;i<ST_REGIONS.length;i++){let [cx,cy,rx,ry]=ST_REGIONS[i],d=1-((x-cx)/rx)**2-((y-cy)/ry)**2+.17*Math.sin(x/12+i)*Math.cos(y/11)+.09*Math.sin(x/5+y/13);if(d>best){best=d;idx=i}}
 let q=stHash(x,y);if(best>0){let c=best<.13?'#d0b58c':best<.22?'#8a8765':q>.75?ST_REGIONS[idx][5]:ST_REGIONS[idx][4];r(x,y,3,3,c)}else if(best>-.17)r(x,y,3,3,q>.6?'#598986':'#345c68');else if(q>.984)r(x,y,6,1,'#43626a')
 }
 for(let i=0;i<ST_REGIONS.length;i++){let [cx,cy,rx,ry]=ST_REGIONS[i];for(let k=0;k<24;k++){let x=Math.round(cx+(stHash(i,k)-.5)*rx*1.3),y=Math.round(cy+(stHash(k,i+4)-.5)*ry*1.25);
 if(LOCATIONS.some(l=>Math.hypot(l.x-x,l.y-y)<13))continue;
 if([1,2,3,6,7].includes(i)&&k%3===0){p([[x-6,y+5],[x,y-9],[x+7,y+5]],i===6?'#5b403c':'#465761');p([[x-3,y-1],[x,y-9],[x+4,y-1]],i===6?'#e68d52':'#d5d8c6')}else if(i!==3&&k%2===0){r(x,y+1,1,4,'#493f29');p([[x,y-5],[x-4,y+3],[x+4,y+3]],i===5?'#657342':'#293f3e')}else r(x,y,2,2,i===3?'#e1e5da':'#87916b')
 }}
 // Compass rose and a few ocean wave clusters.
 for(let [x,y] of [[35,162],[222,162],[323,175],[175,280],[440,115]]){r(x,y,12,1,'#7ca3a2');r(x+3,y+3,7,1,'#4a777e')}
 p([[26,18],[29,31],[42,34],[29,37],[26,50],[23,37],[10,34],[23,31]],'#cbb17f');p([[26,18],[29,31],[26,34]],'#f5d9a5');r(25,22,2,24,'#e2bc7b');r(17,33,18,2,'#e2bc7b');
 // Terrain is already rasterized; the HTML buttons above provide accessible site labels.
 if($('stMapScroll')){$('stMapScroll').scrollLeft=stMapScroll;$('stMapScroll').scrollTop=stMapTop}
}
function stMotif(a,x,y,size,id,base){
 const {r,p}=a,c=ST_COLORS[id],ink=id===7||id===14?'#e3c78a':'#302a28',light='#e6c782';r(x,y,size,size,base||c);
 if(id===0)return;
 if(id<=4){r(x+Math.floor(size*.43),y,Math.max(1,Math.floor(size*.15)),size,ink);if(id%2===0)r(x,y+Math.floor(size*.43),size,Math.max(1,Math.floor(size*.15)),ink)}
 else if(id<=8){p([[x+size/2,y+2],[x+size-2,y+size/2],[x+size/2,y+size-2],[x+2,y+size/2]],light);p([[x+size/2,y+4],[x+size-4,y+size/2],[x+size/2,y+size-4],[x+4,y+size/2]],ink)}
 else if(id<=12){for(let k=0;k<3;k++){let yy=y+Math.floor(size*(.2+k*.28));r(x+2,yy,size-4,1,ink);r(x+size/2,yy-2,2,4,light)}}
 else if(id<=16){p([[x+2,y+size*.6],[x+size*.45,y+size*.13],[x+size*.58,y+size*.45],[x+size-2,y+size*.23],[x+size*.73,y+size*.72],[x+size*.3,y+size*.85]],ink);r(x+Math.floor(size*.43),y+Math.floor(size*.35),2,2,light)}
 else {r(x+Math.floor(size*.45),y+2,2,size-4,ink);p([[x+size/2,y+2],[x+size-3,y+size*.4],[x+size/2,y+size*.7],[x+3,y+size*.4]],light);r(x+Math.floor(size*.4),y+Math.floor(size*.35),3,3,ink);if(id===20){r(x+1,y+1,size-2,1,light);r(x+1,y+size-2,size-2,1,light)}}
}
function stDrawShield(a,x,y,i,size=12){const {r,p}=a;p([[x+2,y],[x+size-2,y],[x+size,y+2],[x+size,y+size-2],[x+size-2,y+size],[x+2,y+size],[x,y+size-2],[x,y+2]],'#b09564');stMotif(a,x+2,y+2,size-4,i);r(x+Math.floor(size/2)-1,y+Math.floor(size/2)-1,3,3,'#ded1ae');r(x+Math.floor(size/2),y+Math.floor(size/2),1,1,'#766a54')}
function stDrawShipAsset(a,ship,x=12,y=65,maxW=230){
 const {r,p}=a,t=ship.tier,w=Math.round(maxW*(.46+t*.071)),left=x+Math.round((maxW-w)/2),high=17+t*3,mast=left+Math.floor(w/2);
 r(left+5,y+8,w-10,2,'#406271');r(left+18,y+11,w-36,1,'#67858a');
 p([[left,y-6],[left+w,y-6],[left+w-9,y+7],[left+w-23,y+10],[left+20,y+10],[left+8,y+5]],ship.wood?V73_WOOD[ship.wood][1]:'#62422e');r(left+5,y-5,w-10,3,ship.wood?V73_WOOD[ship.wood][1]:'#b68451');r(left+12,y+2,w-24,2,ship.wood?V73_WOOD[ship.wood][1]:'#9c6e46');r(left+20,y+7,w-40,1,'#402e26');
 r(mast-1,y-high-10,3,high+9,'#c09b63');r(mast-7-t*4,y-high-8,14+t*8,2,'#95744b');
 const sz=16+t*4,top=y-high-6;
 // Each unlocked sail is visibly depicted on the boat using its actual color and motif.
 stMotif(a,mast-Math.floor(sz/2),top,sz,ship.sail);r(mast-Math.floor(sz/2),top,sz,1,'#d0b57d');r(mast-Math.floor(sz/2),top+sz-1,sz,1,'#5d4e3c');
 if(t>=4){r(left+w-5,y-17,3,13,'#b78a4c');r(left+w-7,y-20,7,4,'#d2a65b');r(left+w-2,y-19,1,1,'#292120');r(left+2,y-11,2,7,'#b78a4c')}
 if(t>=6){r(left+w-4,y-24,2,6,'#efc66e');p([[left+w-7,y-22],[left+w-3,y-27],[left+w+1,y-21]],'#c49b53')}
 const size=10;for(let ox=left+18;ox<left+w-18;ox+=15)stDrawShield(a,ox,y-5,ship.shield,size)
}
function stRenderShip(canvas,v){const a=stArtist(canvas);if(!a)return;const {r}=a;r(0,0,256,90,'#263f4a');r(0,64,256,26,'#355867');for(let i=0;i<17;i++)r((i*19)%248,69+i%4*5,7,1,'#628b8c');stDrawShipAsset(a,v,13,69,230)}
function stDrawVoyage(s,v,now){
 const canvas=$('stVoyageArt-'+v.id),a=stArtist(canvas);if(!a||!canvas.offsetWidth)return;
 const h=s.homes[v.home-1],ship=h.ships.find(x=>x.id===v.ship);if(!ship)return;
 const done=now>=v.end,reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,phase=done||reduce?0:Math.floor(now/500)%16;
 const progress=Math.max(0,Math.min(1,(now-v.start)/(v.end-v.start))),{r,p}=a;
 r(0,0,256,90,'#344d59');r(0,55,256,35,'#355e6e');
 r(205,8,14,14,'#dfc38e');
 p([[0,56],[0,43],[20,32],[39,51],[52,57]],'#4b695e');
 p([[256,56],[256,37],[235,27],[215,44],[205,57]],'#526d67');
 for(let i=0;i<29;i++)r((i*19+256-phase*2)%256,60+(i*11)%29,6+i%5,1,i%3?'#73939a':'#4c7881');
 stDrawShipAsset(a,ship,8+Math.round(progress*30),67+(phase%4>1?1:0),208);
}
function stDrawCosmetic(canvas,kind,i){const a=stArtist(canvas);if(!a)return;a.r(0,0,32,32,'#25231f');if(kind==='shield')stDrawShield(a,4,4,i,24);else{a.r(3,4,26,2,'#92744b');stMotif(a,5,6,22,i);a.r(5,27,22,1,'#b7a07a')}}
function stDrawVillage(){
 const s=S.settlement,h=stHome(s),canvas=$('stVillage'),a=stArtist(canvas);if(!a)return;const {r,p}=a,theme=h.loc===null?0:LOCATIONS[h.loc].theme,L=h.hall,phase=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches?0:Math.floor(Date.now()/500)%8;
 let snow=theme===3,fire=theme===6;r(0,0,256,128,snow?'#597f92':fire?'#5a3a3e':'#394f5b');r(0,43,256,85,'#40534b');r(198,10,15,15,fire?'#ed9c72':'#e8c68a');
 p([[0,68],[0,49],[32,12],[68,53],[100,23],[145,59],[179,20],[228,65],[256,39],[256,80]],snow?'#9ab4bb':fire?'#8d5a50':'#61727a');
 p([[18,29],[32,12],[49,32],[34,27],[30,33]],snow?'#f0e5d0':fire?'#e9a274':'#b6c2bf');
 p([[0,75],[35,50],[78,71],[125,48],[165,72],[216,46],[256,66],[256,128],[0,128]],snow?'#658b8c':'#2f4845');
 r(219,49,7,37,fire?'#ad644b':'#567c86');for(let k=0;k<6;k++)r(219+(k%3),52+(k*6+phase*2)%34,2,4,fire?'#ffbe63':'#c7d9d0');
 r(0,88,256,40,snow?'#b2c1bb':fire?'#76614e':'#506146');r(0,108,256,20,snow?'#d4d8c9':'#6e7250');
 for(let x of [8,22,41,185,204,240])stTree(a,x,93,x%3===0?1.05:.85);
 r(174,97,82,31,'#355d65');for(let k=0;k<12;k++)r(181+(k*17+phase)%72,103+(k*7)%24,9,1,k%2?'#78a1a0':'#34535f');
 stHall(a,Math.max(20,101-(43+L*13)/2),104,L);if(h.dock){const len=14+h.dock*10;r(168,99,len,5,'#aa7950');for(let x=169;x<168+len;x+=6)r(x,99,1,12,'#745136')}
 if(h.dock||h.loc!==null){let v=h.ships[0];stDrawShipAsset(a,v,170,116,77)}
 stHero(a,20,110,isValkyrie(),0);r(30,107,8,2,'#583d2b');r(32,102+phase%2,4,5,'#f0a14d')
}
const stDisabled=ok=>ok&&!storageBlocked?'':'disabled';
const stCostHTML=(s,c)=>'<div class="st-cost">'+Object.entries(c).map(([k,n])=>'<span class="'+(s.inv[k]>=n?'good':'warn')+'">'+RES[k]+' '+s.inv[k]+'/'+n+'</span>').join('')+'</div>';
function stMapHTML(s){
 const h=stHome(s),l=LOCATIONS[stPlot],owner=s.homes.find(x=>x.loc===stPlot),f=stFoundCost(s),m=stMoveCost(h),allowed=h.loc!==null&&!stActive(s,h).length&&!h.fishing&&S.saga?.run?.home!==h.id;
 return `<section class="st-map-section"><div class="row between"><h3>World map</h3><div class="row st-zoom">${[1,1.5,2].map(z=>`<button class="${z===stZoom?'active':''}" onclick="stZoomMap(${z})">${z}×</button>`).join('')}</div></div>
 <small>Explore the map by scrolling. Select any of the 16 marked coastal sites. Gold = yours; pale = unclaimed.</small>
 <div id="stMapScroll" class="st-map-scroll" tabindex="0" aria-label="Scrollable world map"><div class="st-map-land" style="width:${Math.round(700*stZoom)}px"><canvas id="stWorld" width="480" height="300" role="img" aria-label="Hand-inked parchment map of eight regions, sixteen settlement sites"></canvas>${LOCATIONS.map((v,i)=>{let o=s.homes.find(x=>x.loc===i);return `<button class="st-map-pin ${o?'owned':''} ${stPlot===i?'picked':''}" style="left:${(typeof a79WorldPoint==='function'?a79WorldPoint(v,i):v).x/480*100}%;top:${(typeof a79WorldPoint==='function'?a79WorldPoint(v,i):v).y/300*100}%" onclick="stSite(${i})" aria-label="${v.name} ${o?'owned':'unclaimed'}" aria-pressed="${stPlot===i}">${i+1}</button>`}).join('')}</div></div>
 <label>Choose a site <select onchange="stSite(+this.value)">${LOCATIONS.map((v,i)=>`<option value="${i}" ${i===stPlot?'selected':''}>${i+1}. ${v.name}${s.homes.some(h=>h.loc===i)?' (owned)':''}</option>`).join('')}</select></label>
 <div class="st-build"><div class="row between"><h3>${l.name}</h3><span class="st-pill">${l.region}</span></div><p class="good">${L72_REGION[l.theme][2]} · ${L72_REGION[l.theme][1]} regional trade good</p>
 ${owner?`<p>Owned settlement · Hall ${owner.hall} · ${owner.slots} embarkment slots</p><button class="primary" onclick="stSelectHome(${owner.id})">Visit settlement</button>`:h.loc===null?`<p>Your first placement is free. Existing upgrades, loot and voyages are retained.</p><button class="primary" onclick="stPlace(${stPlot},'initial')" ${stDisabled(true)}>Establish settlement here</button>`:`<p>Found a starter settlement with one skiff for <b>${f} Silver</b>. Charter: ${s.homes.length*5} active days, Discipline Lv ${s.homes.length*2}, or ${Math.min(6,s.homes.length+1)} boss trophies.</p><button onclick="stPlace(${stPlot},'found')" ${stDisabled(s.inv.silver>=f&&l72FoundOK(s))}>Found new settlement</button><hr><p>Relocate ${stName(h)} for <b>${m} Silver</b>. Upgrades move with it.</p><button onclick="stPlace(${stPlot},'move')" ${stDisabled(allowed&&s.inv.silver>=m)}>Relocate selected settlement</button>${allowed?'':'<small>Return from all dungeon adventures, voyages and fishing trips before relocating.</small>'}`}</div></section>
 <section><h3>Your settlements · ${s.homes.filter(h=>h.loc!==null).length}/16</h3>${s.homes.map(v=>`<div class="st-build row between"><div><b>${stName(v)}</b><p class="muted">Hall ${v.hall} · ${stRate(v)} Hearthmarks/day · ${stActive(s,v).length}/${v.slots} active</p></div><button onclick="stSelectHome(${v.id})">Visit</button></div>`).join('')}</section>`;
}
function stBuildHTML(s,h,kind){let current=kind==='hall'?TIERS[h.hall-1].name:kind==='dock'?DOCKS[h.dock].name:h.slots+' simultaneous embarkments',n=kind==='hall'?TIERS[h.hall]:kind==='dock'?DOCKS[h.dock+1]:ST_SLOTS[h.slots];let req=n?[(n.hall||1)>h.hall?'Requires Hall '+n.hall:'',(n.dock||0)>h.dock?'Requires dock '+n.dock:'',!r82Gate(n.d)?'Requires '+r82GateText(n.d):''].filter(Boolean):[];
 return `<div class="st-build"><b>${current}</b>${n?`<p>Next: ${n.name||h.slots+1+' concurrent embarkments'}</p>${stCostHTML(s,n.cost)}${req.length?`<p class="warn">${req.join(' · ')}</p>`:''}<button class="primary" onclick="upgradeSettlement('${kind}')" ${stDisabled(!req.length&&stAfford(s,n.cost)&&h.loc!==null)}>Upgrade</button>`:'<p class="good">Fully upgraded</p>'}</div>`}
function stVoyageHTML(s,v,now){
 let done=now>=v.end;let h=s.homes[v.home-1];return `<div class="st-build st-voyage"><div class="row between"><b>${REALMS[v.route].name}</b><span class="st-pill">${stName(h)} · Ship ${v.ship}</span></div><canvas id="stVoyageArt-${v.id}" width="256" height="90" role="img" aria-label="Ship sailing toward its destination"></canvas><p id="stClock-${v.id}" class="big">${done?'Returned!':clock(v.end-now)}</p><div class="bar"><i id="stBar-${v.id}" style="width:${Math.max(0,Math.min(100,(now-v.start)/(v.end-v.start)*100))}%"></i></div><small>${v.crew.length?v.crew.map(i=>TROOPS[i].name).join(', '):'No hired troops'} · ${clock(v.end-v.start)} voyage${v.provision?' · Extended +'+Math.round(100*H76_EXT[v.provision.ext])+'% · '+v.provision.food+' rations · +'+v.provision.extra+' valuables':''}</small><button id="stClaim-${v.id}" class="primary" onclick="claimExpedition(${v.id})" ${stDisabled(done&&h.loc!==null)}>Claim loot</button></div>`
}
function stHarborHTML(s,h,now){
 if(h.loc===null)return '<section><h3>Establish your settlement first</h3><button class="primary" onclick="stSelectView(\'map\')">Open world map</button></section>';
 let active=stActive(s,h),ship=h.ships.find(v=>v.id===stShipPick)||h.ships[0],v=REALMS[stRoutePick],validCrew=stCrewPick.filter(i=>s.troops.includes(i)&&!stCrewBusy(s,i));
 if(h76ExtPick&&!h76Extra(stRoutePick,ship.tier,h76ExtPick))h76ExtPick=0;
 let rationOK=s.heritage.rations>=h76FoodCost(stRoutePick,ship.tier,h76ExtPick,h76Discount(s));
 let ready=sgAvailable(s)>0&&active.length<h.slots&&!stBusy(s,h,ship.id)&&ship.tier>=v.tier&&rationOK;
 return `<section class="st-scene-panel"><div class="row between"><div><small>${LOCATIONS[h.loc].region} · ${l72Regional(h)}</small><h3>${stName(h)}</h3></div><span class="st-pill">Hall ${h.hall}/6</span></div><canvas id="stVillage" width="256" height="128" role="img" aria-label="Your animated settlement and ship"></canvas><div class="row between"><small>${TIERS[h.hall-1].name}</small><small>${DOCKS[h.dock].name}</small></div></section>
 ${h76District(s,h)}
 ${r82ProjectsHTML(s,h)}
 <section><div class="row between"><h3>Embarkments</h3><span class="st-pill">${active.length}/${h.slots} occupied</span></div>${active.map(a=>stVoyageHTML(s,a,now)).join('')}
 <details open><summary>Plan voyage</summary><label>Vessel <select onchange="stPickShip(+this.value)">${h.ships.map(sh=>`<option value="${sh.id}" ${ship.id===sh.id?'selected':''}>${sh.id}. ${SHIPS[sh.tier-1].name}${stBusy(s,h,sh.id)?' · Away':''}</option>`).join('')}</select></label>
 <canvas id="stHarborShip" width="256" height="90" role="img" aria-label="Selected vessel, equipped sail and shields"></canvas>
 <label>Destination <select onchange="stPickRoute(+this.value)">${REALMS.map((r,i)=>`<option value="${i}" ${i===stRoutePick?'selected':''}>${r.hours===.5?'30 min':r.hours+'h'} · ${r.name}${ship.tier<r.tier?' · requires '+SHIPS[r.tier-1].name:''}</option>`).join('')}</select></label>
 <details id="stOdds"><summary>Loot probabilities · ${v.hours===.5?'30 min':v.hours+'h'}</summary>${v.odds.map((n,i)=>`<div class="row between"><span class="st-rarity-${i}">${RARITIES[i]}</span><span>${n/100}%</span></div>`).join('')}<p>${h77MaterialChance(stRoutePick,h76ExtPick)}% chance of crafting materials (base ${v.materials}%). Cargo: ${r82Qty(stRoutePick,ship.tier,h76ExtPick)} valuables. Each item rolls its own rarity. Materials roll their own independent quality. Estimated average resale: ~${r82Expected(stRoutePick,ship.tier,h76ExtPick)} Silver (materials extra). Destination specialty: ${RES[['timber','stone','iron','stone','stone','iron','timber','relic'][stRoutePick]]}. Troops shorten travel without reducing loot.</p></details>
 <details ${validCrew.length?'open':''}><summary>Assign troops (${validCrew.length})</summary>${s.troops.length?s.troops.map(i=>`<label><input type="checkbox" ${validCrew.includes(i)?'checked':''} ${stCrewBusy(s,i)?'disabled':''} onchange="stToggleCrew(${i},this.checked)"> ${TROOPS[i].name} · −${TROOPS[i].cut}% ${stCrewBusy(s,i)?'(away)':''}</label>`).join(''):'<p>No hired troops yet.</p>'}</details><div class="st-build">${h76VoyagePicker(s,stRoutePick,ship.tier)}<p><b>Travel time: ${clock(h76Duration(stRoutePick,validCrew,h76ExtPick))}</b> · 1 Embarkment token</p><p><b>${r82Qty(stRoutePick,ship.tier,h76ExtPick)} valuables</b> · ${h77MaterialChance(stRoutePick,h76ExtPick)}% materials chance</p></div>
 <button class="primary" onclick="startExpedition(${stRoutePick},${ship.id},${JSON.stringify(validCrew)},${h76ExtPick})" ${stDisabled(ready)}>Embark</button>${ship.tier<v.tier?'<p class="warn">Upgrade this vessel to reach this route.</p>':!rationOK?'<p class="warn">Not enough sea rations for this extension.</p>':ready?'':'<p class="muted">Requires a token, free vessel and open embarkment slot.</p>'}</details></section>
 <details id="stBuild"><summary>Construction & harbor capacity</summary>${stBuildHTML(s,h,'hall')}${stBuildHTML(s,h,'dock')}${stBuildHTML(s,h,'slots')}</details>
 <details id="stFishing"><summary>Fishing · ${h.fishTrips} completed trips</summary>${!h.dock?'<p>Build a Fishing Jetty to unlock fishing.</p>':`<p>One hour per trip, 24-hour launch cooldown. Up to 4 sellable fish; extra catch becomes dungeon provisions. No token needed.</p><p id="stFishClock">${h.fishing?(now>=h.fishing.end?'Catch ready':clock(h.fishing.end-now)):now>=h.nextFish?'Crew ready':clock(h.nextFish-now)+' until ready'}</p>${h.fishing?`<button id="stFishClaim" onclick="claimFishing()" ${stDisabled(now>=h.fishing.end)}>Claim catch</button>`:`<button id="stFishStart" onclick="startFishing()" ${stDisabled(now>=h.nextFish)}>Send crew</button>`}`}</details>`;
}
function stFleetHTML(s,h){return `<section><h3>Fleet at ${stName(h)}</h3><p>Discipline level ${stDisc()} · ${stStats().days} active training days · ${h.ships.length}/${h.slots} vessels. Higher tiers unlock longer routes and larger cargo; silver and materials pay for each upgrade.</p>${h.ships.map(v=>{let n=SHIPS[v.tier],busy=stBusy(s,h,v.id),req=n?[(!r82Gate(n.d)?r82GateText(n.d):''),(n.dock>h.dock?'Dock '+n.dock:''),busy?'Vessel away':''].filter(Boolean):[];return `<div class="st-build"><div class="row between"><b>Ship ${v.id} · ${SHIPS[v.tier-1].name}</b><span class="st-pill">Tier ${v.tier}/7</span></div><canvas id="stShip-${v.id}" width="256" height="90" role="img" aria-label="${SHIPS[v.tier-1].name}, ${SAIL_NAMES[v.sail]} sail and ${SHIELD_NAMES[v.shield]} shields"></canvas><small>${busy?'At sea':'In harbor'} · ${SAIL_NAMES[v.sail]} sail · ${SHIELD_NAMES[v.shield]} shields</small>${n?`<p>Upgrade to <b>${n.name}</b></p>${stCostHTML(s,n.cost)}${req.length?`<p class="warn">Requires ${req.join(' · ')}</p>`:''}<button onclick="stUpgradeShip(${v.id})" ${stDisabled(!req.length&&stAfford(s,n.cost)&&h.loc!==null)}>Upgrade vessel</button>`:'<p class="good">Maximum tier · exclusive Shattered Crown expedition unlocked</p>'}<button onclick="stShipPick=${v.id};stSelectView('vanity')" ${stDisabled(!busy&&h.loc!==null)}>Customize vessel</button></div>`}).join('')}
 <div class="st-build"><b>Additional starter skiff</b>${stCostHTML(s,{silver:45,timber:3})}<small>Unlock a new harbor capacity slot before purchasing another vessel.</small><button onclick="stBuyShip()" ${stDisabled(h.loc!==null&&h.ships.length<h.slots&&stAfford(s,{silver:45,timber:3}))}>Buy skiff</button></div></section>`;
}
function stCrewHTML(s){let t=stStats();return `<section><h3>Recruitment hall</h3><p>Requirements use your own personal records or meaningful active days, not fixed male/female lifting loads. Recruit once, then assign to one sea voyage or dungeon at a time. Total voyage reduction capped at 20%.</p><div class="grid"><div class="panel">Distinct PRs<br><b>${t.prs}</b></div><div class="panel">Upper / lower PRs<br><b>${t.upper} / ${t.lower}</b></div><div class="panel">Training days<br><b>${t.days}</b></div><div class="panel">Cardio minutes<br><b>${t.cardio}</b></div></div>${TROOPS.map((v,i)=>`<div class="st-build"><div class="row between"><b>${v.name}</b><span class="st-pill">−${v.cut}% time</span></div><p>${v.title}</p>${s.troops.includes(i)?`<p class="good">Recruited · ${stCrewBusy(s,i)?'On adventure':'Available'}</p>`:`<p class="${stRecruitOK(i,t)?'good':'muted'}">${stRecruitOK(i,t)?'Record requirement met':'Record requirement not yet met'} · ${v.cost} Silver</p><button onclick="stRecruit(${i})" ${stDisabled(stHome(s).loc!==null&&stRecruitOK(i,t)&&s.inv.silver>=v.cost)}>Recruit</button>`}</div>`).join('')}</section>`}
function stMarketHTML(s){return r82ProjectsHTML(s,stHome(s))+l72Market(s)+`<section><h3>Trading hall</h3><p>Embarkments return valuables and sometimes crafting materials. Sell valuables for silver; buy materials when loot is scarce.</p><div class="st-inventory">${Object.entries(RES).filter(([k])=>r821Visible(s,k)).map(([k,n])=>`<div class="st-resource"><span class="st-resource-icon st-${r821Icon(k)}" aria-hidden="true"></span><b>${s.inv[k]}</b><small>${n}</small></div>`).join('')}</div><div class="st-build"><b>Sell valuables</b><p>Current value: ${R821_ALL_VALUABLES.reduce((a,k)=>a+s.inv[k]*SELL[k],0)} Silver</p><button class="primary" onclick="stSellValuables()" ${stDisabled(R821_ALL_VALUABLES.some(k=>s.inv[k]>0))}>Sell all valuables</button></div><details open id="stMarket"><summary>Individual trades</summary>${Object.entries(SELL).filter(([k])=>r821Visible(s,k)).map(([k,v])=>`<div class="st-trade"><div class="row between"><span><b>${RES[k]}</b> · ${s.inv[k]} owned</span><small>${v} Silver/unit</small></div><div class="row"><button onclick="stSell('${k}',1)" ${stDisabled(s.inv[k]>0)}>Sell 1</button><button onclick="stSell('${k}','all')" ${stDisabled(s.inv[k]>0)}>Sell all</button>${EXCHANGE[k]?`<button onclick="buySettlement('${k}',1)" ${stDisabled(s.inv.silver>=EXCHANGE[k])}>Buy · ${EXCHANGE[k]}</button><button onclick="buySettlement('${k}',5)" ${stDisabled(s.inv.silver>=EXCHANGE[k]*5)}>Buy 5</button>`:''}</div></div>`).join('')}</details></section>`}
function stVanityHTML(s,h,marks){return v73MarketHTML(s,h,marks)}
function settlementHTML(){
 const s=S.settlement,h=stHome(s),now=Date.now(),marks=stProjected(s,now),rate=s.homes.filter(x=>x.loc!==null).reduce((n,x)=>n+stRate(x),0),activity=stLatestActivity(s,now),live=rate>0&&activity>0&&now<activity+ST_GRACE;
 // Restore/reset may replace the world; repair ephemeral selection without mutating saved progress.
 if(h.loc===null)stView='map';if(!h.ships.some(v=>v.id===stShipPick))stShipPick=1;
 return `<div class="st-page"><h2>The Norse Sagas</h2>${settlementMessage?`<p class="st-notice" role="status">${esc(settlementMessage)}</p>`:''}${storageBlocked?'<p class="danger">Storage blocked — export and restore before playing.</p>':''}<section class="st-wallet"><div class="st-wallet-grid"><div><small>Embarkment tokens</small><b>${sgAvailable(s)}</b></div><div><small>Silver</small><b>${s.inv.silver}</b></div><div><small>Hearthmarks</small><b id="stHearth">${marks}</b></div></div><div class="bar"><i style="width:${s.xp%100}%"></i></div><small>${s.xp%100}/100 eligible XP · ${s.completed} voyages returned · ${s.legacy.seals} voyage seals</small><p id="stIncomeStatus" class="${live?'good':'muted'}">${live?rate+' Hearthmarks/day · earning':rate?'Hearthmarks paused · log a workout to resume':'Place your first settlement to earn Hearthmarks'}</p><details><summary>Income & recovery</summary><p>Production is credited offline for up to 96 continuous hours after placing your first home or finishing a logged lifting or cardio workout. Readiness and recovery entries do not extend the clock. An inactive gap earns nothing; a new completed workout resumes future income only. Light workouts count, and taking needed rest never removes earned marks. Earned Hearthmarks never expire and cannot buy functional upgrades. New settlements do not reset the activity clock.</p></details></section>
 <label>Manage settlement <select onchange="stSelectHome(+this.value)">${s.homes.map(v=>`<option value="${v.id}" ${v.id===s.selected?'selected':''}>${stName(v)} · Hall ${v.hall}</option>`).join('')}</select></label>
 <div class="st-subnav">${[['saga',S.saga.run?'Adventure · Resume':'Adventure · Play'],['map','World map'],['harbor','Harbor'],['fleet','Fleet'],['crew','Troops'],['market','Market'],['vanity','Gallery'],['inn','Mead hall'],['farm','Farm']].map(([k,n])=>`<button class="${stView===k?'active':''} ${k==='saga'?'sg-toplevel':''}" onclick="stSelectView('${k}')" ${k!=='map'&&h.loc===null?'disabled':''}>${n}</button>`).join('')}</div>
 ${s.voyages.some(v=>v.home!==h.id||stView!=='harbor')?`<details><summary>${stView==='harbor'?'Other settlements':'All fleet departures'} (${s.voyages.filter(v=>v.home!==h.id||stView!=='harbor').length})</summary>${s.voyages.filter(v=>v.home!==h.id||stView!=='harbor').map(v=>stVoyageHTML(s,v,now)).join('')}</details>`:''}
 ${stView==='saga'?sgHTML():stView==='map'?stMapHTML(s):stView==='harbor'?stHarborHTML(s,h,now):stView==='fleet'?stFleetHTML(s,h):stView==='crew'?stCrewHTML(s):stView==='market'?stMarketHTML(s):stView==='inn'?h76InnHTML(s,h,now):stView==='farm'?h76FarmHTML(s,h,now):stVanityHTML(s,h,marks)}
 <details id="stJournal"><summary>World journal · last 80 events</summary>${s.log.map(e=>`<div class="st-log"><small>${new Date(e.at).toLocaleString()}</small><br>${esc(e.message)}</div>`).join('')||'<p>Your saga begins here.</p>'}</details><p class="muted">World and adventure progress are included in the Data vault backup. No account, online multiplayer, purchases or real-money rewards.</p></div>`;
}
function tickSettlement(){
 if(tab!=='Settlement')return;let s=S.settlement,h=stHome(s),now=Date.now();h76Tick(s,h,now);let bulk=$('r82HarvestAll');if(bulk)bulk.disabled=storageBlocked||!h76Home(s,h.id).plots.some(p=>p&&p.ready<=now);let guest=$('r82GuestTimer');if(guest){let n=r82District(s,h.id).next;guest.textContent=now>=n?'Visitor ready · Check arrivals':'Next visitor in '+clock(n-now)}
 for(let v of s.voyages){let el=$('stClock-'+v.id);if(el){let done=now>=v.end;el.textContent=done?'Returned!':clock(v.end-now);let bar=$('stBar-'+v.id);if(bar)bar.style.width=Math.max(0,Math.min(100,(now-v.start)/(v.end-v.start)*100))+'%';let claim=$('stClaim-'+v.id);if(claim)claim.disabled=!done||storageBlocked||s.homes[v.home-1].loc===null;stDrawVoyage(s,v,now)}}
 if($('stFishClock')){let f=h.fishing;$('stFishClock').textContent=f?(now>=f.end?'Catch ready':clock(f.end-now)):now>=h.nextFish?'Crew ready':clock(h.nextFish-now)+' until ready';if(f&&$('stFishClaim'))$('stFishClaim').disabled=storageBlocked||now<f.end;if($('stFishStart'))$('stFishStart').disabled=storageBlocked||now<h.nextFish}
 if(now-stLastIncomeTick>=30000||now<stLastIncomeTick){stLastIncomeTick=now;let el=$('stHearth');if(el)el.textContent=stProjected(s,now);let status=$('stIncomeStatus'),rate=s.homes.filter(x=>x.loc!==null).reduce((n,x)=>n+stRate(x),0),activity=stLatestActivity(s,now),live=rate>0&&activity>0&&now<activity+ST_GRACE;if(status){status.textContent=live?rate+' Hearthmarks/day · earning':rate?'Hearthmarks paused · log a workout to resume':'Place your first settlement to earn Hearthmarks';status.className=live?'good':'muted'}}
 stDrawMap();stDrawVillage();sgTick();
 function once(id,draw){let canvas=$(id);if(canvas&&!stArtCanvases.has(canvas)){stArtCanvases.add(canvas);draw(canvas)}}
 let ship=h.ships.find(v=>v.id===stShipPick)||h.ships[0];once('stHarborShip',c=>stRenderShip(c,ship));for(let v of h.ships)once('stShip-'+v.id,c=>stRenderShip(c,v));
 once('stVanityShip',c=>stRenderShip(c,{...ship,[stCosmetic]:stCosmeticPick}));for(let i=0;i<=V73_MAX[stCosmetic];i++)once('stDesign-'+i,c=>stDrawCosmetic(c,stCosmetic,i))
}
