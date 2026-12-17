/* FORGE V7.0 — The Norse Sagas. Original, deterministic local adventure game.
   All combat is fictional; fitness and adventure progression stay independent. */
const SG_DIFFICULTIES=['Normal','Heroic','Mythic'];
const SG_SLOTS=['Weapon','Shield','Helm','Armor','Boots','Ring','Amulet',...A74_SLOTS];
const SG_NAMES=[
 ['Iron Axe','Raven Hatchet','Wolf Fang','Draugr’s Bane','Thunderwake','Surtr’s Ember'],
 ['Oak Shield','Ironbound Oak','Wolfguard','Shield of the Nine','Stormwall','Aegis of Yggdrasil'],
 ['Leather Cap','Bronze Helm','Ravencrest','Runebound Helm','Crown of Frost','Helm of the Allfire'],
 ['Wool Tunic','Hardened Leather','Iron Hauberk','Runic Mail','Jarl’s Warplate','Worldroot Armor'],
 ['Hide Boots','Trail Boots','Fjord Walkers','Windstriders','Storm Treads','Bifrost Walkers'],
 ['Copper Band','Amber Ring','Silver Knot','Raven’s Eye','Ring of the North','Eternal Oath'],
 ['Carved Charm','Wolf Tooth','Sunstone','Moon Rune','Skald’s Star','Heart of the World Tree'],...A74_NAMES
];
const SG_ITEMS=SG_NAMES.flatMap((names,slot)=>names.map((name,rarity)=>({name,slot,rarity})));
const SG_TINT=['#b9b9ac','#8bc89a','#80bdef','#c4a2ea','#ffd180','#ff9176'];
const SG_SITES=[
 {name:'Whispering Barrow',theme:0,x:70,y:168,rooms:3,requires:[],foe:'Barrow Wight'},
 {name:'Raven King’s Tomb',theme:1,x:102,y:95,rooms:4,requires:[0],foe:'Raven Draugr',boss:'The Barrow King'},
 {name:'Sunken Abbey',theme:2,x:185,y:183,rooms:4,requires:[0],foe:'Drowned Guardian'},
 {name:'Ironroot Caverns',theme:1,x:189,y:79,rooms:4,requires:[1],foe:'Stone Wight',boss:'Ironroot Troll'},
 {name:'Witchwood Hollow',theme:0,x:267,y:188,rooms:4,requires:[2],foe:'Thorn Revenant'},
 {name:'Frostgate',theme:3,x:292,y:78,rooms:5,requires:[3,4],foe:'Ice Wraith',boss:'The Frost Giant'},
 {name:'Temple of Nine Winds',theme:4,x:347,y:137,rooms:5,requires:[5],foe:'Storm Sentinel'},
 {name:'Serpent’s Reef',theme:2,x:411,y:195,rooms:5,requires:[6],foe:'Reef Horror',boss:'The Deep Serpent'},
 {name:'Ashen Citadel',theme:5,x:330,y:224,rooms:5,requires:[6],foe:'Ember Revenant'},
 {name:'Heart of Muspel',theme:5,x:427,y:108,rooms:6,requires:[7,8],foe:'Flame Warden',boss:'Surtr’s Herald'},
 {name:'Yggdrasil’s Roots',theme:4,x:240,y:37,rooms:6,requires:[9],foe:'Root Guardian'},
 {name:'The Last Horizon',theme:3,x:405,y:38,rooms:7,requires:[10],foe:'Star Wraith',boss:'The Worldwyrm'},
 {name:'Rimewood March',theme:0,x:66,y:170,rooms:8,requires:[11],foe:'Rimewood Revenant'},
 {name:'Grave of the Runebreaker',theme:1,x:112,y:66,rooms:8,requires:[12],foe:'Runebound Wight',boss:'The Runebreaker'},
 {name:'Blackwater Fjord',theme:2,x:140,y:204,rooms:8,requires:[12],foe:'Blackwater Guardian'},
 {name:'Hollow Mountain',theme:1,x:190,y:53,rooms:9,requires:[13],foe:'Mountain Draugr',boss:'The Stone Tyrant'},
 {name:'Ironwood Thorn',theme:0,x:222,y:170,rooms:9,requires:[14],foe:'Ironwood Stalker'},
 {name:'Crown of Winter',theme:3,x:275,y:52,rooms:9,requires:[15,16],foe:'Winter Wraith',boss:'The Rime Queen'},
 {name:'Shattered Bifröst',theme:4,x:288,y:128,rooms:9,requires:[17],foe:'Bridge Sentinel'},
 {name:'Náströnd’s Watch',theme:2,x:352,y:207,rooms:10,requires:[18],foe:'Abyssal Guardian',boss:'The Abyss Leviathan'},
 {name:'Cinder Wastes',theme:5,x:402,y:142,rooms:10,requires:[18],foe:'Cinder Warden'},
 {name:'The Everflame Forge',theme:5,x:432,y:212,rooms:10,requires:[19,20],foe:'Scorched Sentinel',boss:'The Cinder Colossus'},
 {name:'Well of the Norns',theme:4,x:410,y:68,rooms:11,requires:[21],foe:'Fatebound Guardian'},
 {name:'Twilight of Realms',theme:3,x:342,y:30,rooms:12,requires:[22],foe:'Twilight Wraith',boss:'The Twilight Wyrm'}
];
const SG_ORIGINAL_SITES=12, SG_TOTAL_BOSSES=SG_SITES.filter(v=>v.boss).length;
const sgPageSites=()=>Array.from({length:SG_ORIGINAL_SITES},(_,i)=>i+(sgSite>=SG_ORIGINAL_SITES?SG_ORIGINAL_SITES:0));
const SG_ROLES=[
 {name:'Svala',role:'Scout',desc:'Finds extra valuables and improves loot',stat:'luck'},
 {name:'Astrid',role:'Shieldmaiden',desc:'Reduces damage taken',stat:'def'},
 {name:'Eirik',role:'Navigator',desc:'Increases maximum health and reduces sea voyage time',stat:'hp'},
 {name:'Haldor',role:'Huscarl',desc:'Increases strike damage',stat:'atk'},
 {name:'Runa',role:'Berserker',desc:'Increases special attack power',stat:'power'},
 {name:'Yrsa',role:'Runecaster',desc:'Adds a healing potion and increases skill power',stat:'heal'}
];
const SG_BUILDINGS=[
 {name:'Blacksmith',icon:'smith',desc:'Craft rarer equipment at each tier',cost:{silver:25,timber:3,iron:1}},
 {name:'Barracks',icon:'barracks',desc:'Hire a second dungeon companion at tier 2; increases party defense',cost:{silver:30,timber:4,stone:2}},
 {name:'Tavern',icon:'tavern',desc:'One extra healing draught per tier',cost:{silver:20,timber:3}},
 {name:'Trading post',icon:'trade',desc:'Improves equipment sale prices by 10% per tier',cost:{silver:25,timber:3,stone:1}},
 {name:'Watchtower',icon:'tower',desc:'Improves loot luck and reveals room details',cost:{silver:25,timber:3,stone:2}},
 {name:'Rune shrine',icon:'shrine',desc:'Strengthens special attacks and starting energy',cost:{silver:40,stone:4,iron:1}},
 {name:'Treasury',icon:'treasury',desc:'Earn extra silver for each fully cleared adventure',cost:{silver:35,stone:4,iron:1}}
];
const SG_OLD_QUESTS=[
 ['First Steps','Complete your first dungeon','cleared',1,{silver:20,timber:2}],
 ['Runic Scholar','Solve 3 rune puzzles','puzzles',3,{silver:35,stone:3}],
 ['Treasure Seeker','Bring home 6 pieces of equipment','found',6,{silver:35,iron:2}],
 ['A Hunter’s Tale','Defeat 15 enemies','kills',15,{silver:45,timber:4}],
 ['The Oathsworn','Clear 5 dungeons','cleared',5,{silver:60,iron:2}],
 ['Master Smith','Craft 3 pieces of equipment','crafted',3,{silver:50,iron:3}],
 ['Saga of the North','Defeat 2 distinct bosses and return safely','bosses',2,{silver:100,relic:1}],
 ['Beyond the Fjord','Discover 8 distinct dungeon sites','discovered',8,{silver:100,stone:6}],
 ['The Long Road','Explore 50 chambers','rooms',50,{silver:120,timber:8}],
 ['The Treasure Hall','Bring home a legendary or mythic item','legendary',1,{silver:120,relic:1}],
 ['King of the Sagas','Defeat all six bosses and return safely','bosses',6,{silver:250,relic:2}],
 ['The Eternal Voyage','Clear 50 dungeons','cleared',50,{silver:300,iron:10}],
 ['Hero of the North','Clear 12 distinct Heroic dungeons','heroic',12,{silver:350,relic:2}],
 ['Mythic Saga','Clear 12 distinct Mythic dungeons','mythic',12,{silver:500,relic:3}],['Sea Oath','Return from 15 voyages','voyages',15,{silver:60,iron:3}],['Steady Oath','Record 30 activity days','activeDays',30,{silver:45,timber:3}],['Settler’s Charter','Own 4 settlements','homes',4,{silver:100,stone:6}]
];
// Existing IDs are stable; only their unearned requirements change.
const SG_QUESTS=[
 SG_OLD_QUESTS[0],
 ['Runic Scholar','Solve 12 rune puzzles','puzzles',12,{silver:65,stone:6}],
 ['Treasure Seeker','Bring home 20 pieces of equipment','found',20,{silver:70,iron:4}],
 ['A Hunter’s Tale','Defeat 50 enemies','kills',50,{silver:85,timber:8}],
 ['The Oathsworn','Clear 15 dungeons','cleared',15,{silver:110,iron:4}],
 ['Master Smith','Craft 10 pieces of equipment','crafted',10,{silver:90,iron:6}],
 ['Saga of the North','Defeat 4 distinct bosses and return safely','bosses',4,{silver:160,relic:1}],
 ['Beyond the Fjord','Discover 16 distinct dungeon sites','discovered',16,{silver:175,stone:10}],
 ['The Long Road','Explore 175 chambers','rooms',175,{silver:220,timber:15}],
 ['The Treasure Hall','Bring home a Mythic item','mythicItem',1,{silver:200,relic:2}],
 ['King of the Sagas','Defeat all 12 bosses and return safely','bosses',12,{silver:450,relic:3}],
 ['The Eternal Voyage','Clear 125 dungeons','cleared',125,{silver:500,iron:16}],
 ['Hero of the North','Clear 18 distinct Heroic dungeons','heroic',18,{silver:500,relic:3}],
 ['Mythic Saga','Clear all 24 Mythic dungeons','mythic',24,{silver:900,relic:5}],
 ['Sea Oath','Return from 40 voyages','voyages',40,{silver:110,iron:6}],
 SG_OLD_QUESTS[15],
 ['Settler’s Charter','Own 6 settlements','homes',6,{silver:180,stone:12}],
 ['Beyond the Horizon','Conquer The Last Horizon','lastHorizon',1,{silver:100,iron:5}],
 ['Outer Realms Explorer','Clear 4 distinct Outer Realms sites','outerClear',4,{silver:150,timber:10}],
 ['Outer Realms Conqueror','Clear all 12 Outer Realms sites','outerClear',12,{silver:400,relic:2}],
 ['Twilight of the Gods','Defeat all 6 Outer Realms bosses','outerBosses',6,{silver:450,relic:3}],
 ['Heroic Pantheon','Defeat all 12 bosses on Heroic','heroicBosses',12,{silver:550,relic:3}],
 ['Mythic Pantheon','Defeat all 12 bosses on Mythic','mythicBosses',12,{silver:850,relic:5}],
 ['Far North Champion','Clear all 12 Outer Realms sites on Heroic','outerHeroic',12,{silver:500,iron:15}],
 ['Twilight Conqueror','Clear all 12 Outer Realms sites on Mythic','outerMythic',12,{silver:800,relic:4}],
 ['Keeper of Runes','Solve 75 rune puzzles','puzzles',75,{silver:250,stone:20}],
 ['The Hoard of Kings','Recover 150 pieces of equipment','found',150,{silver:270,iron:15}],
 ['Journey Without End','Explore 500 chambers','rooms',500,{silver:400,timber:24}],
 ['The Undaunted','Defeat 300 enemies','kills',300,{silver:420,iron:20}],
 ['Oathkeeper','Fulfill 50 adventure contracts','contracts',50,{silver:350,relic:2}],
 ['The Immortal Saga','Clear 250 dungeons','cleared',250,{silver:850,relic:5}],
 ['Lord of the Seas','Return from 150 voyages','voyages',150,{silver:450,timber:30}],
 ['Realm Builder','Own 10 settlements','homes',10,{silver:450,stone:30}],
 ['Forgemaster','Craft 50 pieces of equipment','crafted',50,{silver:350,iron:25}],
 ['The Thousand Chambers','Explore 1,000 chambers','rooms',1000,{silver:900,relic:5}],
 ['Keeper of the Sagas','Record all 90 unique mead hall tales','archive',90,{iron:10,relic:2}],
 ['The Golden Harvest','Harvest 250 crops','harvest',250,{timber:15,stone:10}],
 ['Hearth Steward','Fulfill 20 crop requests','orders',20,{stone:20,iron:10}],
 ['The Hidden Ways','Return safely with 20 secret caches','secrets',20,{iron:15,relic:2}],
 ['Realm Architect','Complete 6 regional project stages','projects',6,{stone:30,iron:20}],
 ['Crown of the Sea','Return from 5 Shattered Crown voyages','flagshipReturns',5,{relic:3,iron:20}],
 ['A Smith’s Oath','Forge 4 equipment attunements','reforges',4,{iron:15,relic:2}]
];
const SG_TYPES=['enemy','chest','shrine','puzzle','event'];
const SG_CONTRACTS=[
 {name:'Wayfarer’s Promise',goal:'Clear the dungeon and return',reward:{silver:9,timber:1},ok:(r,mode)=>mode==='clear'},
 {name:'Hunter’s Wager',goal:'Defeat 2 foes and return safely',reward:{silver:10,iron:1},ok:r=>r.kills>=2},
 {name:'Runes for the Skald',goal:'Solve a rune puzzle and return safely',reward:{silver:13,stone:1},ok:r=>r.puzzles>=1},
 {name:'Curio Collector',goal:'Return safely with 2 pieces of equipment',reward:{silver:12,timber:1},ok:r=>r.gear.reduce((n,x)=>n+x,0)>=2},
 {name:'A Story to Tell',goal:'Resolve a chance encounter and return safely',reward:{silver:10,stone:2},ok:r=>r.events>=1},
 {name:'Deep Delver',goal:'Return safely after clearing 3 chambers',reward:{silver:14,iron:1},ok:r=>r.room>=3},
 {name:'Heroic Restraint',goal:'Clear Heroic without consuming a healing draught',reward:{silver:24,iron:2},ok:(r,mode)=>mode==='clear'&&r.difficulty===1&&r.legacy?.heals===0},
 {name:'Mythic Resolve',goal:'Clear Mythic with at least 3 victories and 25% HP',reward:{silver:40,relic:1},ok:(r,mode)=>mode==='clear'&&r.difficulty===2&&r.kills>=3&&r.hp>=r.stats.maxHP*.25}
];
const sgOffers=(n,diff=0)=>[n%6,(n+1)%6,...(diff>0?[diff===1?6:7]:[(n+2)%6])];
const SG_BOSS_PATTERNS={1:['Strike','Heavy attack','Strike','Guard'],3:['Heavy attack','Guard','Heavy attack','Strike'],5:['Guard','Heavy attack','Strike','Heavy attack'],7:['Strike','Strike','Heavy attack','Guard'],9:['Heavy attack','Strike','Heavy attack','Guard'],11:['Strike','Heavy attack','Guard','Heavy attack','Strike'],
13:['Guard','Heavy attack','Strike','Heavy attack'],15:['Heavy attack','Heavy attack','Guard','Strike'],17:['Strike','Guard','Heavy attack','Heavy attack'],19:['Heavy attack','Strike','Guard','Heavy attack'],21:['Strike','Heavy attack','Heavy attack','Guard','Strike'],23:['Heavy attack','Guard','Strike','Heavy attack','Strike']};
const SG_BOSS_MOVE={1:'Raven curse',3:'Ironroot slam',5:'Frost surge',7:'Tidal crush',9:'Ember wave',11:'Worldwyrm roar',13:'Runebreaker curse',15:'Mountain shatter',17:'Winter’s wrath',19:'Abyssal surge',21:'Molten hammer',23:'Twilight storm'};

const SG_WORDS=['ᚠ','ᚢ','ᚦ','ᚨ','ᚱ','ᚲ'];
const SG_WORD_NAMES=['Fehu','Uruz','Thurisaz','Ansuz','Raidho','Kenaz'];
const sgBlankGear=()=>SG_ITEMS.map(()=>0);
const sgBlankLoot=()=>Object.fromEntries(Object.keys(RES).map(k=>[k,0]));
const sgFresh=()=>({version:1,started:0,spent:0,cleared:0,retreated:0,defeated:0,rooms:0,kills:0,puzzles:0,found:0,crafted:0,events:0,contracts:0,visits:0,visitor:null,bestRarity:-1,gear:sgBlankGear(),equipped:SG_SLOTS.map(()=>-1),crewXP:SG_ROLES.map(()=>0),crewGear:SG_ROLES.map(()=>-1),houses:[],sites:SG_SITES.map(()=>0),mastery:SG_SITES.map(()=>[0,0,0]),quests:[],questLegacy:[],run:null,log:[],legacy:L72_D()});
const sgAvailable=(s,d)=>settlementTokens(s)-(d===undefined?(S.saga?.spent||0):d.spent);
const sgKnown=(d,i)=>!!SG_SITES[i]&&SG_SITES[i].requires.every(k=>d.sites[k]>0);
const sgDiffOK=(d,i,diff)=>!!d.mastery[i]&&stInt(diff,0,2)&&(diff===0||d.mastery[i][diff-1]>0);
const sgBosses=d=>SG_SITES.filter((v,i)=>v.boss&&d.sites[i]>0).length;
const sgDiscovered=d=>SG_SITES.filter((_,i)=>sgKnown(d,i)).length;
const sgHouse=(d,id)=>d.houses.find(h=>h.id===id)?.levels||SG_BUILDINGS.map(()=>0);
const sgCompLevel=x=>1+Math.min(19,Math.floor(Math.sqrt(x/40)));
const sgItemStats=id=>{let i=SG_ITEMS[id];if(!i)return {atk:0,def:0,hp:0,power:0,luck:0};let n=i.rarity+1;if(i.slot>=7)return a74ItemStats(i.slot,i.rarity);return [
 {atk:3*n},{def:2*n},{def:n,hp:3*n},{def:n,hp:6*n},{hp:4*n,def:Math.ceil(n/2)},{atk:n,power:n},{power:2*n,luck:2*n}
 ][i.slot]};
const sgCost=(i,r)=>({silver:14*(r+1)**2,timber:r+1,iron:(r+1)*2,...(r>=4?{relic:r-3}:{})});
const sgBuildCost=(i,l)=>Object.fromEntries(Object.entries(SG_BUILDINGS[i].cost).map(([k,n])=>[k,Math.ceil(n*(l+1)**2*(k==="silver"?1:([1,1.25,1.5][l]??1)))]));
const sgGearAllocated=(d,id)=>d.equipped.filter(x=>x===id).length+d.crewGear.filter(x=>x===id).length;
const sgFreeGear=(d,id)=>d.gear[id]-sgGearAllocated(d,id);
function sgStats(d,h,crew,training=true){
 let b=sgHouse(d,h.id),v={atk:12,def:b[1],maxHP:74,skill:5+b[5]*3,luck:b[4]*3,potions:2+b[2],energy:Math.min(5,2+b[5]),treasury:2*b[6],watch:b[4]};
 for(const id of d.equipped){let z=sgItemStats(id);v.atk+=z.atk||0;v.def+=z.def||0;v.maxHP+=z.hp||0;v.skill+=z.power||0;v.luck+=z.luck||0;v.potions=Math.min(12,v.potions+(z.potions||0));v.watch=Math.min(3,v.watch+(z.watch||0))}
 for(const i of crew){let lv=sgCompLevel(d.crewXP[i]),n=2+Math.floor(lv/2);
 if(i===0)v.luck+=n*2;if(i===1)v.def+=n;if(i===2)v.maxHP+=n*5;if(i===3)v.atk+=n;if(i===4)v.skill+=n*2;if(i===5){v.potions++;v.skill+=n}
 const gear=sgItemStats(d.crewGear[i]);v.atk+=Math.floor((gear.atk||0)/2)}
 return training?r82Stats(l72Stats(v,d,h,crew),d):v
}
function sgRand(r){let n=r.rng>>>0;n^=n<<13;n^=n>>>17;n^=n<<5;r.rng=n>>>0;return r.rng/4294967296}
const sgPick=(r,a)=>a[Math.floor(sgRand(r)*a.length)];
const sgRoll=(r,min,max)=>min+Math.floor(sgRand(r)*(max-min+1));
const sgLog=(d,message)=>{d.log.unshift({at:Date.now(),message:message.slice(0,250)});d.log=d.log.slice(0,100)};
const sgNote=(r,message)=>{r.log.unshift(message);r.log=r.log.slice(0,8)};
const sgRunFresh=(id,home,site,crew,stats,seed)=>({id,home,site,crew:[...crew],stats,difficulty:0,contract:-1,rev:0,room:0,hp:stats.maxHP,energy:stats.energy,potions:stats.potions,rng:seed,mode:'choice',options:[],enemy:null,puzzle:null,event:null,gear:sgBlankGear(),arsenal:A74_EMPTY(),loot:sgBlankLoot(),kills:0,puzzles:0,events:0,log:[]});
function sgOpts(r){
 if(r.depth82)return r82Opts(r);if(r.legacy)return l72Opts(r);
 if(r.room===SG_SITES[r.site].rooms-1){r.options=['enemy'];return}
 if(r.room===0){r.options=['enemy',sgPick(r,['chest','puzzle','event'])];return}
 let a=sgPick(r,SG_TYPES),b=sgPick(r,SG_TYPES.filter(x=>x!==a));r.options=[a,b]
}
function sgRarity(r,bonus=0){
 if(r.legacy)return l72Rarity(r,bonus);
 let n=sgRand(r)*100,depth=r.site+r.difficulty*4,boost=Math.min(10,r.stats.luck*.15+bonus*.25);
 const mythic=.15+.06*depth+.015*boost,legendary=1+.32*depth+.15*boost,epic=5+.7*depth+.3*boost,rare=13+depth*.9+boost*.5,uncommon=27+depth*.15;
 for(const [rarity,odds] of [[5,mythic],[4,legendary],[3,epic],[2,rare],[1,uncommon]]){if(n<odds)return rarity;n-=odds}return 0
}
function sgDrop(r,bonus=0,min=0){
 let rarity=Math.max(min,sgRarity(r,bonus)),id=a74DropSlot(r)*6+rarity;
 if(r.depth82&&r.site>=4&&r.difficulty===0&&sgRand(r)<.28){r.loot.iron++;sgNote(r,'Recovered an iron crafting component instead of equipment.');return -1}
 r.gear[id]++;sgNote(r,'Found '+SG_ITEMS[id].name+' ('+RARITIES[rarity]+')');return id
}
function sgVal(r,n=1,rarity=0){
 if(r.legacy)return l72Val(r,n,rarity);
 let k=r821DungeonVal(r,Math.min(5,rarity));r.loot[k]+=n;
 if(sgRand(r)<.48)r.loot[sgPick(r,['timber','stone','iron'])]+=1+Math.floor(r.site/5);
}
function sgEnemy(r){
 if(r.legacy)return l72Enemy(r);
 let i=r.site,last=r.room===SG_SITES[i].rooms-1,boss=last&&!!SG_SITES[i].boss;
 let max=Math.round((26+i*9+(last?8:0)+(boss?18+i*3:0))*[1,1.35,1.75][r.difficulty]),atk=Math.round((7+i*2+(boss?4:0))*[1,1.25,1.52][r.difficulty]);
 return {boss,kind:last?1:0,hp:max,max,atk,turn:0,pattern:sgRoll(r,0,2)}
}
const sgIntent=(e,site=0)=>{if(e.rules===2)return l72EnemyIntent(e,site);let a=e.boss&&SG_BOSS_PATTERNS[site]||['Strike','Heavy attack','Guard'];return a[(e.turn+e.pattern)%a.length]};
function sgAdvance(r,d){
 r.room++;d.rooms++;r.enemy=null;r.puzzle=null;r.event=null;
 if(r.room>=SG_SITES[r.site].rooms){r.mode='exit';r.options=[];sgNote(r,'The final chamber is clear. Return to your settlement to secure the haul.')}
 else{r.mode='choice';sgOpts(r)}
}
function sgValidate(d,s){
 if(!stKeys(d,Object.keys(sgFresh()).filter(k=>!['legacy','questLegacy'].includes(k)||d[k]!==undefined))||d.legacy!==undefined&&(!stKeys(d.legacy,['extra','blessings','talents','prestige'])||!stInt(d.legacy.extra,0,Math.max(0,d.started-1)*2)||d.legacy.blessings!==null&&(!Array.isArray(d.legacy.blessings)||d.legacy.blessings.length>2||new Set(d.legacy.blessings).size!==d.legacy.blessings.length||!d.legacy.blessings.every(i=>stInt(i,0,5)))||!Array.isArray(d.legacy.talents)||d.legacy.talents.length!==6||!d.legacy.talents.every(i=>stInt(i,-1,1))||!stInt(d.legacy.prestige,0,5))||d.version!==1||!['started','spent','cleared','retreated','defeated','rooms','kills','puzzles','found','crafted','events','contracts','visits'].every(k=>stInt(d[k]))||d.spent!==Math.max(0,d.started-1)+(d.legacy?.extra||0)||d.started!==d.cleared+d.retreated+d.defeated+(d.run?1:0)||!stInt(d.bestRarity,-1,5)||s.version!==2||sgAvailable(s,d)<0)throw Error('Invalid saga totals');
 const arr=(a,n,p)=>Array.isArray(a)&&a.length===n&&a.every(p);
 if(![A74_OLD_ITEMS,SG_ITEMS.length].includes(d.gear?.length)||!arr(d.gear,d.gear.length,n=>stInt(n))||!arr(d.equipped,d.gear.length/6,(id,i)=>id===-1||stInt(id,0,d.gear.length-1)&&SG_ITEMS[id].slot===i)||!arr(d.crewXP,6,n=>stInt(n))||!arr(d.crewGear,6,(id,i)=>id===-1||stInt(id,0,5)&&s.troops.includes(i))||d.gear.some((n,i)=>sgGearAllocated(d,i)>n)||![SG_ORIGINAL_SITES,SG_SITES.length].includes(d.sites?.length)||!arr(d.sites,d.sites.length,n=>stInt(n))||d.sites.reduce((a,b)=>a+b,0)!==d.cleared||!arr(d.mastery,d.sites.length,(m,i)=>arr(m,3,n=>stInt(n))&&m.reduce((a,b)=>a+b,0)===d.sites[i]&&(!m[1]||m[0]>0)&&(!m[2]||m[1]>0))||d.sites.some((n,i)=>n&&!sgKnown(d,i))||!Array.isArray(d.quests)||new Set(d.quests).size!==d.quests.length||!d.quests.every(x=>stInt(x,0,(d.sites.length===SG_ORIGINAL_SITES?SG_OLD_QUESTS:SG_QUESTS).length-1))||d.questLegacy!==undefined&&(!Array.isArray(d.questLegacy)||new Set(d.questLegacy).size!==d.questLegacy.length||!d.questLegacy.every(i=>stInt(i,0,SG_OLD_QUESTS.length-1))))throw Error('Invalid saga collections');
 if(d.visitor!==null&&(!stKeys(d.visitor,['kind','item'])||!stInt(d.visitor.kind,0,2)||!stInt(d.visitor.item,0,d.gear.length-1)))throw Error('Invalid world visitor');
 if(!Array.isArray(d.houses)||new Set(d.houses.map(h=>h.id)).size!==d.houses.length||!d.houses.every(h=>stKeys(h,['id','levels'])&&stInt(h.id,1,s.homes.length)&&s.homes[h.id-1].loc!==null&&arr(h.levels,SG_BUILDINGS.length,n=>stInt(n,0,3))))throw Error('Invalid saga buildings');
 if(!Array.isArray(d.log)||d.log.length>100||!d.log.every(e=>stKeys(e,['at','message'])&&stInt(e.at,1)&&typeof e.message==='string'&&e.message.length<=250))throw Error('Invalid saga journal');
 let r=d.run;if(r===null)return true;if(!stObj(r))throw Error("Invalid dungeon run");
 let home=s.homes[r.home-1],site=SG_SITES[r.site];
 if(!stKeys(r,[...Object.keys(sgRunFresh(0,0,0,[],{},1)).filter(k=>k!=='arsenal'||r.arsenal!==undefined),...(r.legacy===undefined?[]:['legacy']),...(r.depth82===undefined?[]:['depth82'])])||r.legacy!==undefined&&(!stKeys(r.legacy,['fx','blessings','guard','surge','phase','hidden','heals','cacheRoom','invocation','invoked'])||!Array.isArray(r.legacy.fx)||r.legacy.fx.length!==6||!r.legacy.fx.every(n=>stInt(n,0,3))||!Array.isArray(r.legacy.blessings)||r.legacy.blessings.length>2||new Set(r.legacy.blessings).size!==r.legacy.blessings.length||!r.legacy.blessings.every(i=>stInt(i,0,5))||!stInt(r.legacy.guard,0,10000)||!stInt(r.legacy.heals,0,10000)||!stInt(r.legacy.cacheRoom,-1,site.rooms-1)||!['surge','phase','hidden','invocation','invoked'].every(k=>typeof r.legacy[k]==='boolean'))||r.id!==d.started||(r.contract!==-1&&!sgOffers(r.id-1,r.legacy?r.difficulty:0).includes(r.contract))||!home||home.loc===null||!site||!sgKnown(d,r.site)||!sgDiffOK(d,r.site,r.difficulty)||!stInt(r.rev,0,10000)||!stInt(r.room,0,site.rooms)||!stInt(r.rng,1,4294967295)||!['choice','enemy','puzzle','event','exit'].includes(r.mode)||(r.room===site.rooms)!==(r.mode==='exit')||!Array.isArray(r.crew)||new Set(r.crew).size!==r.crew.length||r.crew.length>2||!r.crew.every(i=>s.troops.includes(i)&&!s.voyages.some(v=>v.crew.includes(i)))||!stKeys(r.stats,['atk','def','maxHP','skill','luck','potions','energy','treasury','watch'])||!Object.values(r.stats).every(n=>stInt(n,0,500))||r.stats.maxHP<1||!stInt(r.hp,1,r.stats.maxHP)||!stInt(r.energy,0,5)||!stInt(r.potions,0,12)||!(r.arsenal===undefined?arr(r.gear,A74_OLD_ITEMS,n=>stInt(n,0,100)):r.legacy!==undefined&&d.gear.length===SG_ITEMS.length&&a74ValidSnapshot(r.arsenal)&&arr(r.gear,SG_ITEMS.length,n=>stInt(n,0,100)))||!r821ValidInventoryKeys(r.loot)||!Object.values(r.loot).every(n=>stInt(n,0,1000))||!['kills','puzzles','events'].every(k=>stInt(r[k],0,site.rooms))||!Array.isArray(r.log)||r.log.length>8||!r.log.every(m=>typeof m==='string'&&m.length<=250))throw Error('Invalid dungeon run');
 if(!r82ValidRun(r))throw Error('Invalid living realm run');
 if(!Array.isArray(r.options)||r.options.length>2||new Set(r.options).size!==r.options.length||!r.options.every(t=>SG_TYPES.includes(t)||r.depth82&&R82_EVENT_TYPES.includes(t))||(r.mode==='choice'&&!r.options.length)||(r.mode!=='choice'&&r.options.length))throw Error('Invalid room choices');
 let e=r.enemy;if((r.mode==='enemy')!==!!e||e&&(!stKeys(e,['boss','kind','hp','max','atk','turn','pattern',...(r.legacy?['rules']:[])])||r.legacy&&e.rules!==2||typeof e.boss!=='boolean'||!stInt(e.kind,0,1)||!stInt(e.max,1,r.site>=SG_ORIGINAL_SITES?600:450)||!stInt(e.hp,1,e.max)||!stInt(e.atk,1,r.site>=SG_ORIGINAL_SITES?120:100)||!stInt(e.turn,0,10000)||!stInt(e.pattern,0,2)))throw Error('Invalid enemy state');
 if((r.mode==='puzzle')!==(r.puzzle!==null)||r.puzzle!==null&&!stInt(r.puzzle,0,5)||(r.mode==='event')!==(r.event!==null)||r.event!==null&&!stInt(r.event,0,r.depth82?6:2))throw Error('Invalid encounter');
 return true
}
function sgMigrate(d,s){if(d===undefined)return sgFresh();sgValidate(d,s);d.legacy??=L72_D();
 if(d.sites.length===SG_ORIGINAL_SITES){
  d.questLegacy=SG_OLD_QUESTS.map((q,i)=>d.quests.includes(i)||(q[2]!=='activeDays'&&sgQuestValue(d,q[2],s)>=q[3])?i:-1).filter(i=>i>=0);
  d.sites.push(...Array(SG_SITES.length-SG_ORIGINAL_SITES).fill(0));d.mastery.push(...Array.from({length:SG_SITES.length-SG_ORIGINAL_SITES},()=>[0,0,0]));
 }
 d.questLegacy??=[];if(d.gear.length===A74_OLD_ITEMS){d.gear.push(...Array(SG_ITEMS.length-A74_OLD_ITEMS).fill(0));d.equipped.push(...Array(SG_SLOTS.length-A74_OLD_SLOTS).fill(-1))}return d}
let sgView='map',sgSite=0,sgDifficulty=0,sgParty=[],sgSlot=0,sgCrewPick=0,sgCraftRarity=0,sgContractPick=-1,sgMessage='';
function sgChange(action){
 if(storageBlocked){alert('Storage is blocked. Export your backup and reload.');return false}
 const oldW=S.settlement,oldD=S.saga,w=JSON.parse(JSON.stringify(oldW)),d=JSON.parse(JSON.stringify(oldD));let msg;
 try{if(Date.now()<w.incomeCursor)throw Error('Device clock is earlier than the last world save');stAccrue(w);msg=action(w,d);if(!msg)return false;validateSettlement(w);sgValidate(d,w)}
 catch(e){alert('Adventure action was not saved: '+e.message);return false}
 S.settlement=w;S.saga=d;save();
 if(lastRaw!==JSON.stringify(S)){S.settlement=oldW;S.saga=oldD;alert('Adventure action could not be saved.');return false}
 sgMessage=msg;render();return true
}
function sgSelectView(v){if(!['map','gear','crew','build','quests','journal'].includes(v))return;sgView=v;sgMessage='';render()}
function sgSetChapter(n){if(!stInt(n,0,1))return;let i=n*SG_ORIGINAL_SITES;if(sgKnown(S.saga,i))sgSelectSite(i)}
function sgSelectSite(i){if(!stInt(i,0,SG_SITES.length-1)||!sgKnown(S.saga,i))return;sgSite=i;sgDifficulty=0;render()}
function sgToggleComp(i,on){let h=stHome(S.settlement);if(!S.settlement.troops.includes(i)||stCrewBusy(S.settlement,i))return;if(on&&sgParty.length<(sgHouse(S.saga,h.id)[1]>=2?2:1)&&!sgParty.includes(i))sgParty.push(i);if(!on)sgParty=sgParty.filter(x=>x!==i);render()}
function sgStart(site=sgSite,difficulty=0){
 let ok=sgChange((w,d)=>{let h=stHome(w),free=d.started===0,cost=l72EntryCost(d,difficulty),crew=sgParty.filter(i=>w.troops.includes(i)&&!stCrewBusy(w,i)).slice(0,sgHouse(d,h.id)[1]>=2?2:1);
 if(d.run||h.loc===null||!SG_SITES[site]||!sgKnown(d,site)||!sgDiffOK(d,site,difficulty)||l72EntryGate(d,site,difficulty)||sgAvailable(w,d)<cost)return;
 let stats=sgStats(d,h,crew),contract=sgOffers(d.started,difficulty).includes(sgContractPick)?sgContractPick:-1;d.started++;if(!free){d.spent+=cost;d.legacy.extra+=cost-1}if(l72Provision&&w.legacy.provisions>0){w.legacy.provisions--;stats.potions=Math.min(12,stats.potions+1)}
 const seed=1+Math.floor(Math.random()*4294967295);let r=d.run=sgRunFresh(d.started,h.id,site,crew,stats,seed);r.contract=contract;r.difficulty=difficulty;r.legacy=l72RunData(d,crew);r.arsenal=a74RunData(d);r82StartRun(r,w);sgOpts(r);sgNote(r,'You enter '+SG_SITES[site].name+'.');sgLog(d,'Entered '+SG_SITES[site].name);return 'Expedition ready. Choose your path.'});
 if(ok){sgView='map';sgParty=[];sgContractPick=-1;l72Provision=false;render()}
}
function sgEnd(w,d,mode){
 let r=d.run;if(!r)return;if(r.legacy)return l72End(w,d,mode);let site=SG_SITES[r.site],title=mode==='clear'?'Cleared':mode==='retreat'?'Retreated from':'Defeated in';
 if(mode==='defeat'){d.defeated++;sgLog(d,title+' '+site.name+'; unbanked loot lost.');d.run=null;return 'Your party escaped to safety. Unbanked loot was lost; equipment and settlements are intact.'}
 if(mode==='clear'){
 d.cleared++;d.sites[r.site]++;d.mastery[r.site][r.difficulty]++;r.loot.silver+=Math.round((8+2*r.site+r.stats.treasury)*(1+r.difficulty*.6));
 if(site.boss){sgDrop(r,5,Math.min(5,Math.floor(r.site/3)+r.difficulty));if(d.sites[r.site]===1){r.loot.relic++;sgLog(d,'First trophy: '+site.boss)}}
 }else d.retreated++;
 let completedContract=r.contract>=0&&SG_CONTRACTS[r.contract].ok(r,mode);if(completedContract){for(let [k,n] of Object.entries(SG_CONTRACTS[r.contract].reward))r.loot[k]+=n;d.contracts++;sgLog(d,'Contract completed: '+SG_CONTRACTS[r.contract].name)}
 if(!d.visitor&&(d.cleared+d.retreated)%2===0){d.visitor={kind:sgRoll(r,0,2),item:a74DropSlot(r)*6+sgRarity(r,0)};sgLog(d,'A visitor has arrived at the trading post.')}
 let count=0;for(let i=0;i<r.gear.length;i++){let n=r.gear[i];if(n){d.gear[i]+=n;count+=n;d.bestRarity=Math.max(d.bestRarity,SG_ITEMS[i].rarity)}}d.found+=count;
 stAdd(w,r.loot);for(let i of r.crew)d.crewXP[i]+=r.room*12+(mode==='clear'?30:0)+r.kills*5;
 sgLog(d,title+' '+site.name+' · '+count+' equipment · '+Object.entries(r.loot).filter(([,n])=>n).map(([k,n])=>n+' '+RES[k]).join(', '));
 d.run=null;return title+' '+site.name+'. Recovered '+count+' equipment and all carried loot.'+(completedContract?' Contract fulfilled!':'')
}
function sgChoose(type,rev){sgChange((w,d)=>{let r=d.run;if(!r||r.rev!==rev||r.mode!=='choice'||!r.options.includes(type))return;r.rev++;r.options=[];
 if(type==='enemy'){r.enemy=sgEnemy(r);r.mode='enemy';sgNote(r,'An enemy bars the path. Read its next move.')}
 if(type==='chest'){sgDrop(r,2);sgVal(r,2,Math.min(4,Math.floor(r.site/3)));sgAdvance(r,d)}
 if(type==='shrine'){r.hp=Math.min(r.stats.maxHP,r.hp+Math.ceil(r.stats.maxHP*(r.depth82&&r.difficulty>0?.15:r.legacy?.18:.27)));r.energy=Math.min(5,r.energy+2);sgNote(r,'A quiet shrine restores health and energy.');sgAdvance(r,d)}
 if(type==='puzzle'){r.mode='puzzle';r.puzzle=sgRoll(r,0,5);sgNote(r,'A rune lock guards a small treasure.')}
 if(type==='event'){r.mode='event';r.event=sgRoll(r,0,2);sgNote(r,'Something unexpected lies ahead.')}
 if(r.depth82&&R82_EVENT_TYPES.includes(type)){r.mode='event';r.event=3+R82_EVENT_TYPES.indexOf(type);sgNote(r,'An unusual passage opens in '+R82_THEMES[SG_SITES[r.site].theme]+'.')}
 return 'Chamber entered.'})}
function sgFight(action,rev){if(S.saga.run?.legacy)return l72Fight(action,rev);sgChange((w,d)=>{let r=d.run,e=r?.enemy;if(!e||r.mode!=='enemy'||r.rev!==rev||!['strike','guard','skill','heal'].includes(action)||action==='skill'&&r.energy<3||action==='heal'&&(!r.potions||r.hp===r.stats.maxHP))return;
 r.rev++;let intent=sgIntent(e,r.site),damage=0;
 if(action==='strike'){damage=Math.max(1,r.stats.atk+sgRoll(r,-2,3));r.energy=Math.min(5,r.energy+1)}
 if(action==='skill'){damage=r.stats.atk+r.stats.skill+sgRoll(r,2,6);r.energy-=3}
 if(action==='guard'){r.energy=Math.min(5,r.energy+2);sgNote(r,'You brace and recover 2 energy.')}
 if(action==='heal'){r.potions--;let heal=Math.min(r.stats.maxHP-r.hp,Math.ceil(r.stats.maxHP*.36));r.hp+=heal;sgNote(r,'Healing draught restores '+heal+' health.')}
 if(intent==='Guard'&&action==='strike')damage=Math.max(1,Math.floor(damage*.45));
 if(intent==='Guard'&&action==='skill')damage=Math.max(1,Math.floor(damage*.84));
 if(damage){e.hp-=damage;sgNote(r,'You deal '+damage+' damage.')}
 if(e.hp<=0){r.kills++;d.kills++;sgVal(r,e.boss?4:1,Math.min(4,Math.floor(r.site/3)));if(e.boss||sgRand(r)<.52)sgDrop(r,e.boss?7:0,e.boss?Math.min(5,Math.floor(r.site/3)+r.difficulty):0);sgNote(r,'Enemy defeated.');sgAdvance(r,d);return 'Victory in the chamber.'}
 if(intent!=='Guard'){let harm=Math.max(1,Math.round(e.atk*(intent==='Heavy attack'?(e.boss&&[3,7,9].includes(r.site)?2:1.7):1))+sgRoll(r,-1,2)-r.stats.def);if(action==='guard')harm=Math.max(1,Math.ceil(harm*.22));r.hp-=harm;sgNote(r,(e.boss&&intent==='Heavy attack'?SG_BOSS_MOVE[r.site]:intent)+' deals '+harm+' damage to your party.');if(e.boss&&intent==='Heavy attack'&&[1,5,11].includes(r.site)&&action!=='guard'){r.energy=Math.max(0,r.energy-1);sgNote(r,'The boss drains 1 energy.')}}else sgNote(r,'The enemy raises its guard.');
 e.turn++;if(r.hp<=0)return sgEnd(w,d,'defeat');return 'Your turn.'})}
function sgPuzzle(answer,rev){sgChange((w,d)=>{let r=d.run;if(!r||r.rev!==rev||r.mode!=='puzzle'||!stInt(answer,0,5))return;r.rev++;if(answer===r.puzzle){r.puzzles++;d.puzzles++;sgVal(r,2,1);sgDrop(r,2);sgNote(r,'Correct rune! The lock opens.')}else{r.hp=Math.max(1,r.hp-(r.legacy?Math.max(8,Math.ceil(r.stats.maxHP*.10)):8));sgNote(r,'The lock snaps shut; you lose health and move on.')}sgAdvance(r,d);return 'Rune chamber resolved.'})}
const SG_EVENTS=[
 {title:'The stranded trader',text:'A trader offers supplies in exchange for helping recover a lost chest.',safe:'Help the trader · restore 20 health',risk:'Search the wreck · treasure, 8 health cost'},
 {title:'A lantern in the dark',text:'A pale lantern illuminates a side chamber. The floor is unstable.',safe:'Follow the lit path · restore 20 health',risk:'Investigate the dark room · treasure, 8 health cost'},
 {title:'The forgotten cache',text:'A half-buried cache lies under falling stones beside a sheltered camp.',safe:'Rest at the camp · restore 20 health',risk:'Recover the cache · treasure, 8 health cost'}
];
function sgEvent(choice,rev){if(S.saga.run?.depth82&&S.saga.run.event>=3)return r82EventAction(choice,rev);sgChange((w,d)=>{let r=d.run;if(!r||r.rev!==rev||r.mode!=='event'||!['safe','risk'].includes(choice)||choice==='risk'&&r.hp<=(r.legacy?l72EventCost(r):8))return;r.rev++;d.events++;r.events++;
 if(choice==='safe'){r.hp=Math.min(r.stats.maxHP,r.hp+(r.legacy?Math.ceil(r.stats.maxHP*.15):20));if(!r.legacy||r.event===0)r.potions=Math.min(12,r.potions+1);sgNote(r,'A kind encounter provides healing and a draught.')}
 else{r.hp-=r.legacy?l72EventCost(r):8;sgVal(r,3,Math.min(4,1+Math.floor(r.site/4)));if(!r.legacy||r.event===2||r.legacy.cacheRoom===r.room||sgRand(r)<.70)sgDrop(r,5);sgNote(r,'You recovered an unexpected cache.')}
 sgAdvance(r,d);return 'Event resolved.'})}
function sgReturn(rev,clear){if(!clear&&!confirm('Retreat now and keep the loot already collected?'))return;sgChange((w,d)=>{let r=d.run;if(!r||r.rev!==rev||clear!==(r.mode==='exit'))return;return sgEnd(w,d,clear?'clear':'retreat')})}
function sgEquip(id,slot,crew=-1){sgChange((w,d)=>{if(d.run||!stInt(slot,0,SG_SLOTS.length-1)||id!==-1&&(!stInt(id,0,SG_ITEMS.length-1)||SG_ITEMS[id].slot!==slot||sgFreeGear(d,id)<1))return;
 if(crew>=0){if(slot!==0||!w.troops.includes(crew)||stCrewBusy(w,crew)||d.crewGear[crew]===id)return;d.crewGear[crew]=id}
 else{if(d.equipped[slot]===id||id!==-1&&a74Gate(d,slot,SG_ITEMS[id].rarity))return;d.equipped[slot]=id}
 return id===-1?'Equipment removed':SG_ITEMS[id].name+' equipped'})}
function sgSellGear(id){sgChange((w,d)=>{if(d.run||!stInt(id,0,SG_ITEMS.length-1)||sgFreeGear(d,id)<1)return;let price=sgSale(w,d,id);d.gear[id]--;w.inv.silver+=price;return 'Sold '+SG_ITEMS[id].name+' for '+price+' Silver'})}
const sgSale=(w,d,id)=>Math.floor((3+(SG_ITEMS[id].rarity+1)**2*1.5)*(1+sgHouse(d,w.selected)[3]*.1));
function sgCraft(slot,r){sgChange((w,d)=>{if(d.run||!stInt(slot,0,SG_SLOTS.length-1)||!stInt(r,0,5)||stHome(w).loc===null||!sgCraftOK(d,w,r)||!l72CraftReq(d,w,slot,r)||a74Gate(d,slot,r))return;let cost=sgCost(slot,r);if(!stAfford(w,cost))return;stSpend(w,cost);w.legacy.seals-=l72CraftSeals(r);let id=slot*6+r;d.gear[id]++;d.crafted++;sgLog(d,'Crafted '+SG_ITEMS[id].name);return SG_ITEMS[id].name+' crafted'})}
function sgCraftOK(d,w,r){let b=sgHouse(d,w.selected)[0];return b&&r<=2*b-1&&(r<5||sgBosses(d)>=4)}
function sgUpgrade(i){sgChange((w,d)=>{if(!stInt(i,0,SG_BUILDINGS.length-1))return;let h=stHome(w);if(h.loc===null||d.run?.home===h.id)return;let l=sgHouse(d,h.id)[i];if(l>=3||h.hall<l+1)return;let c=sgBuildCost(i,l);if(!stAfford(w,c))return;stSpend(w,c);let b=d.houses.find(x=>x.id===h.id);if(!b){b={id:h.id,levels:SG_BUILDINGS.map(()=>0)};d.houses.push(b)}b.levels[i]++;sgLog(d,stName(h)+': '+SG_BUILDINGS[i].name+' tier '+(l+1));return 'Constructed '+SG_BUILDINGS[i].name+' tier '+(l+1)})}
function sgQuestValue(d,key,w=S.settlement){
 const bossTier=t=>SG_SITES.filter((v,i)=>v.boss&&d.mastery[i]?.[t]>0).length;
 switch(key){
 case 'archive':return w.heritage.stories.length;case 'harvest':return w.heritage.harvested.reduce((a,b)=>a+b,0);case 'reforges':return r82Get(w).reforges.reduce((a,b)=>a+b,0);case 'orders':case 'secrets':case 'projects':case 'flagshipReturns':return r82Get(w)[key];
 case 'voyages':return w.completed;case 'activeDays':return stStats().days;case 'homes':return w.homes.filter(h=>h.loc!==null).length;
 case 'bosses':return sgBosses(d);case 'discovered':return sgDiscovered(d);case 'legendary':return +(d.bestRarity>=4);case 'mythicItem':return +(d.bestRarity>=5);
 case 'heroic':return d.mastery.filter(m=>m[1]>0).length;case 'mythic':return d.mastery.filter(m=>m[2]>0).length;
 case 'lastHorizon':return +(d.sites[11]>0);case 'outerClear':return d.sites.slice(12).filter(n=>n>0).length;
 case 'outerBosses':return SG_SITES.filter((v,i)=>i>=12&&v.boss&&d.sites[i]>0).length;
 case 'heroicBosses':return bossTier(1);case 'mythicBosses':return bossTier(2);
 case 'outerHeroic':return d.mastery.slice(12).filter(m=>m[1]>0).length;case 'outerMythic':return d.mastery.slice(12).filter(m=>m[2]>0).length;
 default:return d[key]??0}
}
const sgQuestSpec=(d,i)=>d.questLegacy?.includes(i)?SG_OLD_QUESTS[i]:SG_QUESTS[i];
let sgQuestOpen=new Set();
function sgQuestToggle(i,open){if(open)sgQuestOpen.add(i);else sgQuestOpen.delete(i)}
function sgClaimQuest(i){sgChange((w,d)=>{if(!stInt(i,0,SG_QUESTS.length-1)||d.quests.includes(i))return;let q=sgQuestSpec(d,i);if(sgQuestValue(d,q[2],w)<q[3])return;d.quests.push(i);stAdd(w,q[4]);sgLog(d,'Quest completed: '+q[0]);return q[0]+' · '+stText(q[4])})}
function sgVisit(action){
 sgChange((w,d)=>{let v=d.visitor;if(!v||!['accept','decline'].includes(action)||stHome(w).loc===null)return;
 if(action==='accept'){
  if(v.kind===0){let price=8+5*(SG_ITEMS[v.item].rarity+1)**2;if(w.inv.silver<price)return;w.inv.silver-=price;d.gear[v.item]++}
  else if(v.kind===1){if(w.inv.timber<3)return;w.inv.timber-=3;w.inv.iron+=2}
  else w.inv.silver+=8;
 }
 d.visits++;d.visitor=null;sgLog(d,action==='accept'?'Accepted a traveling visitor’s offer':'A traveling visitor departed');return action==='accept'?'Trade or gift received.':'Visitor dismissed.'
 })
}
function sgVisitorHTML(w,d){
 let v=d.visitor;if(!v)return '';
 let price=8+5*(SG_ITEMS[v.item].rarity+1)**2,offer=v.kind===0?['Traveling merchant','A traveler offers '+SG_ITEMS[v.item].name+' for '+price+' Silver.',w.inv.silver>=price]:v.kind===1?['Wandering smith','Trade 3 Timber for 2 Iron.',w.inv.timber>=3]:['Visiting skald','A storyteller gifts 8 Silver in honor of your journeys.',true];
 return '<section class="sg-visitor"><h3>'+offer[0]+'</h3><p>'+offer[1]+'</p><small>The visitor stays until you decide.</small><div class="row">'+sgBtn('Accept offer',"sgVisit('accept')",offer[2],true)+sgBtn('Dismiss',"sgVisit('decline')")+'</div></section>'
}
function sgContractHTML(d){
 let offers=sgOffers(d.started,sgDifficulty);if(!offers.includes(sgContractPick))sgContractPick=-1;
 return '<details><summary>Optional expedition contract'+(sgContractPick>=0?' · '+SG_CONTRACTS[sgContractPick].name:'')+'</summary><p>Choose an additional objective before departure. Complete it and return safely for a bonus haul. Offers rotate after each entry.</p>'+[-1,...offers].map(i=>'<label><input type="radio" name="sagaContract" '+(sgContractPick===i?'checked':'')+' onchange="sgContractPick='+i+';render()"> '+(i<0?'No contract':'<b>'+SG_CONTRACTS[i].name+'</b><br><small>'+SG_CONTRACTS[i].goal+' · '+stText(SG_CONTRACTS[i].reward)+'</small>')+'</label>').join('')+'</details>'
}
const sgBtn=(label,call,enabled=true,primary=false)=>'<button '+(primary?'class="primary" ':'')+'onclick="'+call+'" '+stDisabled(enabled)+'>'+label+'</button>';
const sgBar=(now,max,kind)=>'<div class="sg-meter '+kind+'"><i style="width:'+Math.max(0,Math.min(100,100*now/max))+'%"></i></div>';
const sgItemLabel=id=>id<0?'None':SG_ITEMS[id].name;
const sgStatsHTML=v=>'<div class="sg-stats"><span>Health <b>'+v.maxHP+'</b></span><span>Strike <b>'+v.atk+'</b></span><span>Defense <b>'+v.def+'</b></span><span>Skill <b>'+v.skill+'</b></span><span>Draughts <b>'+v.potions+'</b></span></div>';
const sgColor=id=>SG_TINT[SG_ITEMS[id].rarity];
const sgItemBonus=id=>[...Object.entries(sgItemStats(id)).filter(([k,n])=>n&&k!=='watch'&&k!=='potions').map(([k,n])=>'+'+n+' '+({atk:'strike',def:'defense',hp:'health',power:'skill',luck:'luck'}[k])),l72Trait(id)>=0?L72_TRAITS[l72Trait(id)]+': '+L72_TRAIT_DESC[l72Trait(id)]:'',a74EffectText(id)].filter(Boolean).join(' · ');
const sgRoomNames={enemy:'Shadowed corridor',chest:'Gilded chamber',shrine:'Quiet sanctuary',puzzle:'Runic threshold',event:'Unknown passage',...R82_EVENT_NAMES};
const sgRoomHints={enemy:'An enemy blocks the way.',chest:'A treasure chamber awaits.',shrine:'Restore health and energy.',puzzle:'Solve a rune lock for equipment.',event:'Choose between safety and extra treasure.',...R82_EVENT_HINTS};
function sgRunHTML(w,d){
 let r=d.run,site=SG_SITES[r.site],e=r.enemy,rev=r.rev;
 const held=r.gear.reduce((n,x)=>n+x,0),items=r.gear.map((n,i)=>n?'<span style="color:'+sgColor(i)+'">'+SG_ITEMS[i].name+' ×'+n+'</span>':'').filter(Boolean);
 let action='';
 if(r.mode==='choice')action='<h3>Choose your path</h3><div class="sg-choice">'+r.options.map((type,i)=>'<button onclick="sgChoose(\''+type+'\','+rev+')" '+stDisabled(true)+'><b>'+(r.room===site.rooms-1?(site.boss?'Boss chamber':'Final guardian'):sgRoomNames[type])+'</b><small>'+sgRoomHints[type]+(r.stats.watch?' · '+(type==='enemy'?'Combat':type==='chest'?(r.depth82?'Equipment or crafting component':'Guaranteed equipment'):type==='shrine'?'Recovery':type==='puzzle'?'Rune matching':'Optional risk'):'')+'</small></button>').join('')+'</div>';
 if(e){let name=e.boss?site.boss:e.kind?'Guardian of '+site.name:site.foe;action='<div class="sg-enemy"><div class="row between"><b>'+name+'</b><span>'+e.hp+'/'+e.max+' HP'+(r.legacy&&e.boss?' · Phase '+(e.hp>e.max/2?1:2)+'/2':'')+'</span></div>'+sgBar(e.hp,e.max,'enemy')+'<p><b>Enemy intent:</b> <span class="'+(['Heavy attack','Piercing attack'].includes(sgIntent(e,r.site))?'warn':'muted')+'">'+(e.boss&&sgIntent(e,r.site)==='Heavy attack'?SG_BOSS_MOVE[r.site]+' (heavy)':sgIntent(e,r.site))+'</span></p><small>'+(r.legacy?l72GuardHint(r)+r82BossHint(r):sgIntent(e,r.site)==='Heavy attack'?'Guard to greatly reduce this hit.':sgIntent(e,r.site)==='Guard'?'A skill pierces guard more effectively; or recover energy.':'Strike, guard or use a skill.')+'</small></div><div class="sg-action">'+sgBtn('Strike · +1 energy',"sgFight('strike',"+rev+')',true,true)+sgBtn(r.legacy?'Guard · +1–3 energy':'Guard · +2 energy',"sgFight('guard',"+rev+')')+sgBtn('Runic skill · 3 energy',"sgFight('skill',"+rev+')',r.energy>=3)+sgBtn('Heal · '+r.potions+' draughts',"sgFight('heal',"+rev+')',r.potions>0&&r.hp<r.stats.maxHP)+(r.legacy?.invocation?sgBtn(r.legacy.invoked?'Oathstrike · used':'Oathstrike · once per run',"sgFight('invocation',"+rev+')',!r.legacy.invoked&&r.energy>=3,true):'')+'</div>'}
 if(r.mode==='puzzle')action='<h3>The rune lock</h3>'+(r.depth82?r82PuzzleText(r):r.legacy?l72PuzzleText(r):'<p>The three-rune pattern repeats. Which rune completes the sequence? <b class="sg-rune">'+[SG_WORDS[(r.puzzle+4)%6],SG_WORDS[(r.puzzle+2)%6],SG_WORDS[r.puzzle],SG_WORDS[(r.puzzle+4)%6],SG_WORDS[(r.puzzle+2)%6],'?'].join(' ')+'</b></p>')+'<div class="sg-runes">'+SG_WORDS.map((v,i)=>sgBtn(v+' '+SG_WORD_NAMES[i],'sgPuzzle('+i+','+rev+')')).join('')+'</div><small>An incorrect choice costs '+(r.legacy?Math.max(8,Math.ceil(r.stats.maxHP*.10)):8)+' health; it will not defeat you.</small>';
 if(r.mode==='event'&&r.depth82&&r.event>=3)action=r82EventHTML(r);else if(r.mode==='event'){let ev=SG_EVENTS[r.event];action='<h3>'+ev.title+'</h3><p>'+ev.text+'</p><div class="sg-choice">'+sgBtn(r.legacy?'Safe · restore '+Math.ceil(r.stats.maxHP*.15)+' HP'+(r.event===0?' + draught':''):ev.safe,"sgEvent('safe',"+rev+')')+sgBtn(r.legacy?'Risk · '+(r.legacy.cacheRoom===r.room?'hidden cache (guaranteed equipment)':'loot opportunity')+' · '+l72EventCost(r)+' HP':ev.risk,"sgEvent('risk',"+rev+')',r.hp>(r.legacy?l72EventCost(r):8),true)+'</div>'}
 if(r.mode==='exit')action='<h3 class="good">Dungeon cleared!</h3><p>Return to secure your loot, companion XP and '+(site.boss?'boss trophy.':'map progress.')+'</p>'+sgBtn('Return victorious','sgReturn('+rev+',true)',true,true);
 return '<section class="sg-run"><div class="row between"><div><small>Expedition '+r.id+' · '+SG_DIFFICULTIES[r.difficulty]+' · '+stName(w.homes[r.home-1])+'</small><h3>'+site.name+'</h3></div><span class="st-pill">'+r.room+'/'+site.rooms+' cleared</span></div><canvas id="sgDungeon" width="320" height="164" role="img" aria-label="Pixel-art dungeon scene, warrior and current encounter"></canvas><div class="sg-vitals"><div><div class="row between"><b>Party health</b><span>'+r.hp+'/'+r.stats.maxHP+'</span></div>'+sgBar(r.hp,r.stats.maxHP,'health')+'</div><div><div class="row between"><b>Energy</b><span>'+r.energy+'/5</span></div>'+sgBar(r.energy,5,'energy')+'</div></div><p class="sg-partyline">'+(r.crew.length?r.crew.map(i=>SG_ROLES[i].name+' · '+SG_ROLES[i].role).join(' / '):'Solo adventurer')+' · '+r.potions+' healing draughts</p>'+(r.legacy?'<small>Training blessings: '+(r.legacy.blessings.map(i=>L72_BLESS[i][0]).join(' · ')||'None')+(r.legacy.invocation?' · Oathstrike unlocked':'')+'</small>':'<small>V7.1 expedition · original combat and rewards preserved</small>')+action+(r.contract>=0?'<p class="sg-contract"><small>Contract: '+SG_CONTRACTS[r.contract].goal+' · '+(SG_CONTRACTS[r.contract].ok(r,r.mode==='exit'?'clear':'retreat')?'Ready if you return safely':'In progress')+'</small></p>':'')+
 '<details class="sg-haul"><summary>Carried loot · '+held+' equipment</summary><small>Not secured until you return.</small><div class="sg-loot">'+items.join('')+Object.entries(r.loot).filter(([,n])=>n).map(([k,n])=>'<span>'+RES[k]+' ×'+n+'</span>').join('')+'</div></details><div class="sg-battlelog" aria-live="polite">'+r.log.slice(0,4).map(v=>'<div>'+esc(v)+'</div>').join('')+'</div>'+(r.mode==='exit'?'':sgBtn('Retreat with collected loot','sgReturn('+rev+',false)'))+'<small>Every choice is saved. You can exit the app or switch to training at any time.</small></section>';
}
let sgChartZoom=1,sgChartScroll=[[0,0],[0,0]];
function sgChartRemember(el){if(el)sgChartScroll[sgSite>=12?1:0]=[el.scrollLeft,el.scrollTop]}
function sgChartZoomTo(z){if(![1,1.5,2].includes(z))return;const el=$('sgMapScroll'),w=el?.clientWidth||0,h=el?.clientHeight||0,v=typeof a79SagaPoint==='function'?a79SagaPoint(SG_SITES[sgSite],sgSite):SG_SITES[sgSite];sgChartZoom=z;sgChartScroll[sgSite>=12?1:0]=[Math.max(0,v.x/480*w*z-w/2),Math.max(0,v.y/480*w*z-h/2)];render()}
function sgMapHTML(w,d){
 if(d.run)return sgRunHTML(w,d);
 if(!sgKnown(d,sgSite)){sgSite=0;sgDifficulty=0}if(!sgDiffOK(d,sgSite,sgDifficulty))sgDifficulty=0;
 let h=stHome(w),site=SG_SITES[sgSite],crew=sgParty.filter(i=>w.troops.includes(i)&&!stCrewBusy(w,i)).slice(0,sgHouse(d,h.id)[1]>=2?2:1),stats=sgStats(d,h,crew);
 return sgVisitorHTML(w,d)+l72BlessHTML(w,d)+'<section><div class="row between"><h3>'+(sgSite<12?'Uncharted North':'Outer Realms')+'</h3><span class="st-pill">'+sgDiscovered(d)+'/'+SG_SITES.length+' discovered</span></div><div class="sg-choice">'+sgBtn('I · Uncharted North','sgSetChapter(0)',sgSite>=12,sgSite<12)+sgBtn('II · Outer Realms','sgSetChapter(1)',sgSite<12&&sgKnown(d,12),sgSite>=12)+'</div>'+(!sgKnown(d,12)?'<small>Clear The Last Horizon to unlock 12 Outer Realms sites.</small>':'<small>Outer Realms: longer chambers, stronger enemies and six more bosses.</small>')+'<div class="row st-zoom sg-chart-zoom">'+[1,1.5,2].map(z=>'<button class="'+(z===sgChartZoom?'active':'')+'" onclick="sgChartZoomTo('+z+')">'+z+'×</button>').join('')+'</div><div id="sgMapScroll" class="sg-chart-scroll" tabindex="0" aria-label="Scrollable adventure chart" onscroll="sgChartRemember(this)"><div class="sg-world" style="width:'+(sgChartZoom*100)+'%"><canvas id="sgMap" width="480" height="260" role="img" aria-label="Adventure map with unknown locations covered in fog"></canvas>'+SG_SITES.map((v,i)=>sgPageSites().includes(i)&&sgKnown(d,i)?'<button class="sg-pin '+(sgSite===i?'picked':'')+' '+(d.sites[i]?'cleared':'')+'" style="left:'+(typeof a79SagaPoint==='function'?a79SagaPoint(v,i):v).x/480*100+'%;top:'+(typeof a79SagaPoint==='function'?a79SagaPoint(v,i):v).y/260*100+'%" onclick="sgSelectSite('+i+')" aria-label="'+v.name+(d.sites[i]?', cleared':'')+'" aria-pressed="'+(sgSite===i)+'">'+(d.sites[i]?'✓':i+1)+'</button>':'').join('')+'</div></div><small>Zoom for place names and detail. Clear a dungeon to reveal neighboring territories. Gold pins mean cleared; fog hides unknown locations.</small><label>Discovered destination <select onchange="sgSelectSite(+this.value)">'+SG_SITES.map((v,i)=>sgPageSites().includes(i)&&sgKnown(d,i)?'<option value="'+i+'" '+(sgSite===i?'selected':'')+'>'+v.name+(v.boss?' · Boss':'')+'</option>':'').join('')+'</select></label><div class="sg-site"><canvas id="sgSiteArt" width="320" height="164" role="img" aria-label="Pixel-art entrance to '+site.name+'"></canvas><h3>'+site.name+'</h3><div class="row between"><span>'+site.rooms+' chambers · Region '+(sgSite+1)+'/'+SG_SITES.length+'</span><span class="st-pill">'+(d.sites[sgSite]?d.sites[sgSite]+' clears':'Unexplored')+'</span></div><p>'+(site.boss?'Boss: '+site.boss:'Explore the chambers and discover treasure.')+'</p><details '+(crew.length?'open':'')+'><summary>Choose companions ('+crew.length+'/'+(sgHouse(d,h.id)[1]>=2?2:1)+')</summary>'+(w.troops.length?w.troops.map(i=>'<label><input type="checkbox" '+(crew.includes(i)?'checked':'')+' '+(stCrewBusy(w,i)?'disabled':'')+' onchange="sgToggleComp('+i+',this.checked)"> '+SG_ROLES[i].name+' · '+SG_ROLES[i].role+' Lv '+sgCompLevel(d.crewXP[i])+(stCrewBusy(w,i)?' (away)':'')+'</label>').join(''):'<p>Recruit companions in the Troops tab using relative personal records or sustained activity, plus silver.</p>')+'</details>'+sgStatsHTML(stats)+'<label>Challenge <select onchange="sgDifficulty=+this.value;render()">'+SG_DIFFICULTIES.map((n,i)=>'<option value="'+i+'" '+(sgDifficulty===i?'selected':'')+' '+(!sgDiffOK(d,sgSite,i)?'disabled':'')+'>'+n+(sgDiffOK(d,sgSite,i)?' · '+d.mastery[sgSite][i]+' clears':' · clear previous tier')+'</option>').join('')+'</select></label><small>Normal: 1 token · Heroic: 2 · Mythic: 3. '+(l72EntryGate(d,sgSite,sgDifficulty)||'Difficulty eligibility met')+'</small><label><input type="checkbox" '+(l72Provision?'checked':'')+' '+stDisabled(w.legacy.provisions>0)+' onchange="l72Provision=this.checked;render()"> Use 1 provision for an extra draught ('+w.legacy.provisions+' available)</label>'+sgContractHTML(d)+'<p>'+(!d.started?'Your first adventure is free.':sgAvailable(w,d)+' tokens available · Costs '+l72EntryCost(d,sgDifficulty))+'</p>'+sgBtn(!d.started?'Begin first adventure':'Enter dungeon','sgStart('+sgSite+','+sgDifficulty+')',!l72EntryGate(d,sgSite,sgDifficulty)&&sgAvailable(w,d)>=l72EntryCost(d,sgDifficulty),true)+'</div></section>';
}
function sgGearHTML(w,d){
 let h=stHome(w),stats=sgStats(d,h,[]),active=!!d.run;
 return l72BlessHTML(w,d)+'<section><h3>Warrior’s equipment</h3><div class="sg-paperdoll"><canvas id="sgHero" width="120" height="116" role="img" aria-label="Your warrior with equipped pixel-art gear"></canvas><div>'+sgStatsHTML(stats)+'</div></div>'+(active?'<p class="warn">Finish or retreat from the current adventure before changing equipment, selling or crafting.</p>':'')+a74KitText(d)+[0,7].map(start=>'<details '+((sgSlot<7)===(start===0)?'open':'')+'><summary>'+(start===0?'Core equipment · ':'Additional arsenal · ')+d.equipped.slice(start,start===0?7:13).filter(i=>i>=0).length+'/'+(start===0?7:6)+' equipped</summary><div class="sg-equipment">'+SG_SLOTS.slice(start,start===0?7:13).map((name,j)=>{let i=start+j,id=d.equipped[i];return '<button class="'+(sgSlot===i?'picked':'')+'" onclick="sgSlot='+i+';render()"><canvas id="sgEquip-'+i+'" width="32" height="32" aria-hidden="true"></canvas><b>'+name+'</b><small style="color:'+(id<0?'#b8aa97':sgColor(id))+'">'+sgItemLabel(id)+'</small></button>'}).join('')+'</div></details>').join('')+r82ReforgeHTML(w,d)+'<h3>'+SG_SLOTS[sgSlot]+' inventory</h3>'+(d.equipped[sgSlot]>=0?sgBtn('Unequip '+SG_SLOTS[sgSlot],"sgEquip(-1,"+sgSlot+")",!active):'')+
 SG_ITEMS.map((it,i)=>it.slot===sgSlot&&d.gear[i]?'<div class="sg-item"><canvas id="sgItem-'+i+'" width="32" height="32" aria-hidden="true"></canvas><div><b style="color:'+sgColor(i)+'">'+it.name+'</b><small>'+RARITIES[it.rarity]+' · '+sgItemBonus(i)+' · '+sgFreeGear(d,i)+' spare / '+d.gear[i]+' owned</small>'+a74GateHTML(d,it.slot,it.rarity)+'<div class="row">'+sgBtn('Equip','sgEquip('+i+','+it.slot+')',!active&&sgFreeGear(d,i)>0&&d.equipped[it.slot]!==i&&!a74Gate(d,it.slot,it.rarity))+sgBtn('Sell · '+sgSale(w,d,i)+' Silver','sgSellGear('+i+')',!active&&sgFreeGear(d,i)>0)+sgBtn('Dismantle · '+(it.rarity+1)+' fragments','r82Dismantle('+i+')',!active&&sgFreeGear(d,i)>0&&!!sgHouse(d,w.selected)[0])+'</div></div></div>':'').join('')+(d.gear.slice(sgSlot*6,sgSlot*6+6).every(v=>v===0)?'<p class="muted">No equipment found in this slot yet.</p>':'')+'</section><section><h3>Blacksmith</h3><p>Construct and upgrade a blacksmith to craft equipment. Legendary and Mythic recipes require voyage seals. Mythic also requires tier 3, four distinct trophies and the matching Heroic boss blueprint.</p><label>Recipe rarity <select onchange="sgCraftRarity=+this.value;render()">'+RARITIES.map((n,i)=>'<option value="'+i+'" '+(i===sgCraftRarity?'selected':'')+'>'+n+'</option>').join('')+'</select></label>'+(()=>{let id=sgSlot*6+sgCraftRarity,c=sgCost(sgSlot,sgCraftRarity);return '<div class="sg-item"><canvas id="sgRecipe" width="32" height="32" aria-hidden="true"></canvas><div><b style="color:'+sgColor(id)+'">'+SG_ITEMS[id].name+'</b><small>'+sgItemBonus(id)+'</small>'+stCostHTML(w,c)+l72CraftText(d,w,sgSlot,sgCraftRarity)+a74GateHTML(d,sgSlot,sgCraftRarity)+sgBtn('Craft gear','sgCraft('+sgSlot+','+sgCraftRarity+')',!active&&sgCraftOK(d,w,sgCraftRarity)&&l72CraftReq(d,w,sgSlot,sgCraftRarity)&&!a74Gate(d,sgSlot,sgCraftRarity)&&stAfford(w,c),true)+'</div></div>'})()+'</section>';
}
function sgCrewHTML(w,d){
 return '<section><h3>Adventuring companions</h3><p>Your existing hired troops now have dungeon roles and persistent experience. They cannot join a voyage and dungeon at the same time. Returning safely earns companion XP; a second companion requires a tier-2 barracks.</p>'+SG_ROLES.map((v,i)=>{
 let hired=w.troops.includes(i),busy=stCrewBusy(w,i),lv=sgCompLevel(d.crewXP[i]);return '<div class="sg-companion"><canvas id="sgComp-'+i+'" width="64" height="64" aria-hidden="true"></canvas><div><h3>'+v.name+' · '+v.role+'</h3><small>'+v.desc+'</small>'+(hired?'<p>Lv '+lv+'/20 · '+d.crewXP[i]+' XP '+(busy?'· Away':'· Available')+'</p><label>Weapon <select onchange="sgEquip(+this.value,0,'+i+')" '+stDisabled(!busy&&!d.run)+'><option value="-1">None</option>'+SG_ITEMS.slice(0,6).map((it,j)=>d.crewGear[i]===j||sgFreeGear(d,j)>0?'<option value="'+j+'" '+(d.crewGear[i]===j?'selected':'')+'>'+it.name+'</option>':'').join('')+'</select></label>'+l72TalentHTML(w,d,i):'<p>'+TROOPS[i].title+' · '+TROOPS[i].cost+' Silver</p>'+sgBtn('Recruit','stRecruit('+i+')',stRecruitOK(i)&&w.inv.silver>=TROOPS[i].cost))+'</div></div>'}).join('')+'</section>';
}
function sgBuildHTML(w,d){
 let h=stHome(w),b=sgHouse(d,h.id);
 return '<section><h3>Build '+stName(h)+'</h3><canvas id="sgTown" width="320" height="180" role="img" aria-label="Your settlement constructed buildings and longhouse"></canvas><p>Each settlement has its own buildings. Upgrade the existing longhouse to unlock higher building tiers.</p><div class="sg-building-grid">'+SG_BUILDINGS.map((v,i)=>{let l=b[i],cost=sgBuildCost(i,l);return '<div class="st-build"><canvas id="sgBuilding-'+i+'" width="64" height="42" aria-hidden="true"></canvas><div class="row between"><b>'+v.name+'</b><span class="st-pill">'+l+'/3</span></div><small>'+v.desc+'</small>'+(l<3?stCostHTML(w,cost)+(h.hall<l+1?'<p class="warn">Requires hall tier '+(l+1)+'</p>':'')+sgBtn(l?'Upgrade':'Construct','sgUpgrade('+i+')',h.hall>=l+1&&stAfford(w,cost)&&d.run?.home!==h.id):'<p class="good">Fully upgraded</p>')+'</div>'}).join('')+'</div><div class="st-build"><b>Longhouse, docks and shipyard</b><p>Existing hall '+h.hall+'/6 · Dock '+h.dock+'/3 · Fleet '+h.ships.length+'/'+h.slots+'</p>'+sgBtn('Manage harbor',"stSelectView('harbor')")+'</div></section>';
}
function sgQuestHTML(w,d){
 const groups=[['Core saga',0,17],['Outer Realms campaign',17,25],['Lifetime challenges',25,35],['Living Realm',35,SG_QUESTS.length]];
 return r82BoardHTML(w,d)+'<section><h3>Saga quests · '+d.quests.length+'/'+SG_QUESTS.length+' claimed</h3><p>Long-term, one-time rewards. Previously earned rewards and completed milestones retain their original requirements.</p>'+groups.map(([name,start,end],g)=>{
 let ids=Array.from({length:end-start},(_,i)=>start+i),done=ids.filter(i=>d.quests.includes(i)).length,ready=ids.filter(i=>{let q=sgQuestSpec(d,i);return !d.quests.includes(i)&&sgQuestValue(d,q[2],w)>=q[3]}).length;
 return '<details '+(sgQuestOpen.has(g)?'open':'')+' ontoggle="sgQuestToggle('+g+',this.open)"><summary>'+name+' · '+done+'/'+ids.length+' claimed'+(ready?' · '+ready+' ready':'')+'</summary>'+ids.map(i=>{let q=sgQuestSpec(d,i),value=sgQuestValue(d,q[2],w),claimed=d.quests.includes(i);return '<div class="st-build"><div class="row between"><b>'+q[0]+'</b><span class="st-pill">'+(claimed?'Claimed':Math.min(value,q[3])+'/'+q[3])+'</span></div><p>'+q[1]+'</p>'+sgBar(claimed?q[3]:value,q[3],'energy')+'<small>Reward: '+stText(q[4])+'</small>'+sgBtn(claimed?'Reward claimed':'Claim reward','sgClaimQuest('+i+')',!claimed&&value>=q[3],!claimed&&value>=q[3])+'</div>'}).join('')+'</details>'
 }).join('')+'</section>'
}
function sgJournalHTML(w,d){
 let fields=[['Adventures',d.started],['Returned victorious',d.cleared],['Safe retreats',d.retreated],['Defeats',d.defeated],['Chambers explored',d.rooms],['Enemies defeated',d.kills],['Equipment recovered',d.found],['Gear crafted',d.crafted],['Rune puzzles solved',d.puzzles],['World events',d.events],['Contracts completed',d.contracts],['Visitors met',d.visits],['Boss trophies',sgBosses(d)+'/'+SG_TOTAL_BOSSES],['Territories found',sgDiscovered(d)+'/'+SG_SITES.length],['Heroic territories',d.mastery.filter(m=>m[1]>0).length+'/'+SG_SITES.length],['Mythic territories',d.mastery.filter(m=>m[2]>0).length+'/'+SG_SITES.length],['Settlements',w.homes.filter(h=>h.loc!==null).length],['Sea voyages returned',w.completed],['Highest loot rarity',d.bestRarity<0?'—':RARITIES[d.bestRarity]],['Fitness PRs',stStats().prs],['Training days',stStats().days]];
 return l72PrestigeHTML(w,d)+r82OathHTML(w,d)+'<section><h3>Lifetime saga</h3><div class="sg-stats sg-lifetime">'+fields.map(([k,n])=>'<div><small>'+k+'</small><b>'+n+'</b></div>').join('')+'</div><h3>Boss trophy hall</h3><div class="sg-trophies">'+SG_SITES.map((v,i)=>v.boss?'<div class="'+(d.sites[i]?'won':'')+'"><canvas id="sgTrophy-'+i+'" width="48" height="48" aria-hidden="true"></canvas><b>'+(sgKnown(d,i)?v.boss:'Undiscovered')+'</b><small>'+(d.sites[i]?'Defeated '+d.sites[i]+'×':'Not yet earned')+'</small></div>':'').join('')+'</div><details><summary>Adventure chronicle · Last 100 entries</summary>'+d.log.map(e=>'<p><small>'+new Date(e.at).toLocaleString()+'</small><br>'+esc(e.message)+'</p>').join('')+'</details></section>';
}
function sgHTML(){
 let w=S.settlement,d=S.saga;if(!d)return '';
 let nav=[['map',d.run?'Resume expedition':'Explore'],['gear','Equipment'],['crew','Companions'],['build','Buildings'],['quests','Quests'],['journal','Saga']];
 return '<div class="sg-page"><div class="sg-title"><div><small>THE NORSE SAGAS</small><h2>Adventure</h2></div><span class="st-pill">'+(d.run?'Expedition active':sgBosses(d)+'/'+SG_TOTAL_BOSSES+' trophies')+'</span></div>'+(sgMessage?'<p class="st-notice" role="status">'+esc(sgMessage)+'</p>':'')+'<div class="sg-nav">'+nav.map(([id,name])=>'<button class="'+(sgView===id?'active':'')+'" onclick="sgSelectView(\''+id+'\')">'+name+'</button>').join('')+'</div>'+(d.run&&sgView!=='map'?'<p class="sg-resume">'+sgBtn('Resume active expedition',"sgSelectView('map')",true,true)+'</p>':'')+({map:sgMapHTML,gear:sgGearHTML,crew:sgCrewHTML,build:sgBuildHTML,quests:sgQuestHTML,journal:sgJournalHTML}[sgView](w,d))+'<details><summary>Adventure rules</summary><p>After your free first adventure, Normal costs 1, Heroic 2 and Mythic 3 Embarkment tokens shared with timed sea voyages. New Heroic and Mythic victories award exclusive reforging cores; boss heavy attacks are more dangerous on higher difficulty. Training perks are snapshotted at departure. Fitness XP is never spent. All choices save immediately; no real-time deadlines. Defeat discards only unbanked dungeon loot. Retreat safely preserves carried loot. Training readiness, recovery and physique stats are unaffected by the game.</p></details></div>'
}
/* Original low-resolution pixel scenes. Coordinates are logical pixels, scaled by CSS. */
const SG_PALETTES=[
 ['#182a29','#293b36','#46644b','#708167','#b19b69','#2b4034'],
 ['#1a2028','#30333b','#555765','#777b84','#a29b85','#343843'],
 ['#172e40','#264759','#3d6a77','#779a9b','#b9bfa2','#2b4d59'],
 ['#233647','#425b70','#66869b','#a3c6cf','#d8e7df','#405c6f'],
 ['#262538','#3a3b54','#635e7a','#8b83a0','#cfb879','#44405a'],
 ['#35212a','#563033','#854c40','#bd7653','#ffc16f','#593c37']
];
function sgScaled(a,x,y,s=1,flip=false){return {r:(xx,yy,w,h,c)=>a.r(x+(flip?-(xx+w)*s:xx*s),y+yy*s,w*s,h*s,c),p:(ps,c)=>a.p(ps.map(([xx,yy])=>[x+(flip?-xx:xx)*s,y+yy*s]),c)}}
function sgDrawWarrior(a,x,y,s,female,gear=[],role=-1,flip=false){
 const {r,p}=sgScaled(a,x,y,s,flip),trim=gear[2]>=0?sgColor(gear[2]):'#b0a19a',armor=gear[3]>=0?sgColor(gear[3]):'#828d8c',weapon=gear[0]>=0?sgColor(gear[0]):'#b7c1c4',shield=gear[1]>=0?sgColor(gear[1]):'#b88456';
 const cape=role<0?(female?'#7e607f':'#864d44'):['#557c60','#5c7798','#5d8695','#a0784c','#a65349','#81649a'][role];
 r(2,29,20,2,'#131b20');p([[4,12],[17,10],[20,26],[3,26]],'#181d23');p([[5,13],[15,12],[16,24],[4,25]],cape);
 r(6,2,10,2,'#25282d');r(4,4,14,6,'#242831');r(5,4,12,3,trim);r(7,3,8,2,'#e3d6bb');r(5,7,12,2,trim);r(9,7,2,7,'#7c786e');
 r(7,9,9,6,'#d4a47d');r(12,10,2,1,'#29252c');r(8,13,8,3,female?'#d2ae70':'#75482e');r(5,8,2,9,female?'#d9b677':'#674736');
 r(5,15,13,10,'#222b30');r(7,15,9,8,armor);r(7,17,9,1,'#c9c6b8');r(7,20,9,1,'#4d5354');r(6,23,12,2,'#4e392d');r(11,23,3,2,'#d5b66b');
 r(7,25,4,5,'#463d3d');r(13,25,4,5,'#463d3d');r(6,29,5,2,'#242429');r(13,29,5,2,'#242429');
 r(16,16,4,6,'#bd8e73');r(19,9,2,16,'#554337');r(18,7,5,7,weapon);r(22,8,2,5,'#e7ddc8');r(17,14,5,2,'#b88c52');
 p([[2,15],[8,15],[10,18],[10,22],[6,25],[0,22],[0,17]],'#372f2e');p([[2,16],[7,16],[9,18],[9,22],[5,24],[1,22],[1,18]],shield);r(4,18,2,4,'#e0c69a');r(3,19,4,2,'#e0c69a');r(4,19,2,2,'#66533a');
 if(role===5){r(19,6,2,17,'#b78d5c');r(18,4,4,4,'#b6a1ff');r(19,5,2,2,'#f8e9ff')}
}
function sgMonster(a,x,y,theme,boss,site=0,scale=2){
 const {r,p}=sgScaled(a,x,y,scale),pal=SG_PALETTES[theme],skin=['#708764','#85898d','#53838c','#91b9d1','#9282aa','#b65d45'][theme],eye=theme===5?'#fff1a0':'#f0e1a4';
 if(boss&&(site===7||site===11)){// Serpent and worldwyrm have different silhouettes.
  if(site===11){p([[18,6],[4,0],[0,14],[11,24],[21,15]],'#22222c');p([[20,7],[6,4],[4,13],[11,19]],skin);p([[26,7],[39,0],[42,14],[31,24]],'#22222c');p([[28,10],[37,4],[39,14],[32,19]],skin)}
  p([[2,27],[1,22],[8,17],[13,19],[18,23],[27,22],[29,16],[23,10],[21,4],[27,1],[36,5],[38,13],[33,17],[35,25],[29,30],[14,30]],'#20282d');
  p([[4,26],[5,23],[9,21],[18,26],[27,24],[31,16],[25,10],[24,5],[27,3],[35,6],[36,12],[31,15],[33,25],[28,28],[15,28]],skin);
  r(28,6,5,2,eye);r(31,6,1,1,'#301b20');r(31,11,6,2,'#2b2931');r(34,10,1,2,'#ede5cd');r(27,2,2,3,'#dbc6a2');r(31,1,2,4,'#dbc6a2');for(let i=0;i<5;i++)r(7+i*4,25-i%2*2,2,2,pal[3]);return
 }
 // Heavy, broad silhouette for bosses and smaller, bony revenants otherwise.
 r(6,30,20,2,'#131b20');p([[8,2],[21,2],[25,7],[25,13],[29,15],[30,24],[23,25],[23,30],[16,30],[15,24],[12,24],[11,30],[4,30],[4,23],[0,22],[1,15],[6,12],[5,6]],'#1d252b');
 r(8,4,14,10,skin);r(8,3,14,2,pal[3]);r(9,6,3,2,eye);r(17,6,3,2,eye);r(12,11,7,2,'#2b2931');r(13,11,1,2,'#d4cdb7');r(18,11,1,2,'#d4cdb7');
 p([[6,13],[23,13],[25,22],[19,24],[10,24],[4,21]],skin);r(9,15,12,2,pal[3]);r(10,19,10,2,pal[1]);r(5,23,7,6,pal[2]);r(17,23,6,6,pal[2]);r(2,15,4,7,skin);r(24,15,4,7,skin);
 if(boss){r(5,1,3,5,'#cbbd9b');r(21,1,3,5,'#cbbd9b');r(1,13,5,3,'#b79455');r(22,13,7,3,'#b79455');r(27,6,2,20,'#695345');r(24,4,8,5,pal[4]);r(12,2,4,2,pal[4])}
 else{r(26,12,2,14,'#ad9b7d');r(25,10,4,4,'#b6bec0')}
}
function sgChestArt(a,x,y,s=1){const {r,p}=sgScaled(a,x,y,s);r(0,5,22,13,'#211e23');p([[0,5],[3,0],[19,0],[22,5]],'#6a442c');r(2,6,18,10,'#99663a');r(1,5,20,2,'#d0a358');r(4,2,2,14,'#d0a358');r(16,2,2,14,'#d0a358');r(9,6,4,5,'#d0a358');r(10,8,2,2,'#282328')}
function sgScene(canvas,site,r=null){
 let a=stArtist(canvas);if(!a)return;const {r:rect,p}=a,pal=SG_PALETTES[site.theme],phase=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches?0:Math.floor(Date.now()/450)%4;
 rect(0,0,320,164,pal[0]);
 // A receding chamber with layered stone pillars, masonry and a tiled floor.
 p([[0,0],[320,0],[263,38],[56,38]],pal[1]);p([[0,0],[57,38],[57,104],[0,135]],pal[2]);p([[320,0],[263,38],[263,104],[320,135]],pal[2]);
 rect(58,38,204,68,pal[1]);for(let y=40;y<106;y+=12){for(let x=60;x<260;x+=26){let off=(y%24===4?8:0),xx=x+off;if(xx>258)continue;rect(xx,y,Math.min(24,259-xx),10,stHash(x,y)>.6?pal[2]:pal[1]);rect(xx,y,Math.min(24,259-xx),1,pal[3]+'66')}}
 for(const x of [29,73,236,282]){rect(x,12,15,118,pal[0]);rect(x+2,15,11,111,pal[2]);rect(x+3,16,3,108,pal[3]);for(let yy=24;yy<126;yy+=19)rect(x+1,yy,13,2,pal[1]);rect(x-3,10,21,5,pal[3]);rect(x-4,124,23,6,pal[1])}
 // Arched doorway, room-specific atmospheric glow.
 p([[128,104],[128,64],[137,50],[153,42],[169,42],[184,51],[192,64],[192,104]],pal[3]);p([[134,104],[134,66],[143,55],[155,49],[168,49],[182,60],[186,68],[186,104]],'#111c26');
 rect(143,88,35,16,pal[4]+'24');for(let x=141;x<184;x+=7)rect(x,101,3,2,pal[4]);
 p([[0,134],[57,104],[263,104],[320,134],[320,164],[0,164]],pal[5]);
 for(let y=113;y<164;y+=11){rect(0,y,320,1,pal[0]);let step=24+(y-104);for(let x=0;x<320;x+=step){rect(x+(y%2?9:0),y,1,10,pal[0]);rect(x+2,y+1,step-4,1,pal[3]+'55')}}
 for(let x of [50,267]){rect(x-1,73,3,10,'#45352b');rect(x-4,70,9,3,'#a87c50');p([[x-4,70],[x-5,63],[x,55-phase],[x+5,63],[x+4,70]],'#dc8855');rect(x-1,60+phase,3,8,'#ffe0a1')}
 if(r){
 let equip=S.saga.equipped;sgDrawWarrior(a,66,64,2,isValkyrie(),equip);
 r.crew.forEach((i,j)=>sgDrawWarrior(a,30+j*18,89+j*4,1.15,i===1||i===5,[S.saga.crewGear[i]],i));
 if(r.mode==='enemy')sgMonster(a,r.enemy.boss?186:215,r.enemy.boss?55:76,site.theme,r.enemy.boss,r.site,r.enemy.boss?2.6:2);
 else if(r.mode==='puzzle'){rect(208,74,36,46,'#29262f');rect(213,77,26,37,pal[3]);for(let k=0;k<3;k++){rect(221,82+k*10,2,7,pal[4]);rect(218,84+k*10,8,2,pal[4])}}
 else if(r.mode==='event'||r.mode==='choice')sgChestArt(a,217,109,1.45);
 else if(r.mode==='exit'){sgChestArt(a,210,105,1.8);rect(227,96,2,7,'#f2ca76');rect(223,99,10,2,'#f2ca76')}
 }else{sgDrawWarrior(a,73,69,2,isValkyrie(),S.saga.equipped);sgChestArt(a,218,111,1.6)}
}
function sgDrawMap(){
 let a=stArtist($('sgMap'));if(!a)return;let d=S.saga,{r,p}=a,ids=sgPageSites();
 r(0,0,480,260,'#162a38');
 const islands=sgSite>=12?[[88,116,55,83],[146,205,49,40],[238,48,100,38],[224,168,47,60],[352,81,78,60],[345,212,42,40],[417,174,44,64]]:[[80,132,49,64],[181,130,46,68],[268,86,51,73],[297,199,57,40],[403,126,51,108]];
 for(let y=0;y<260;y+=3)for(let x=0;x<480;x+=3){
 let q=stHash(x,y),v=Math.max(...islands.map(([cx,cy,rx,ry],i)=>1-((x-cx)/rx)**2-((y-cy)/ry)**2+.12*Math.sin(x/9+i)*Math.cos(y/11)));
 if(v>0){let near=ids.reduce((a,i)=>Math.hypot(SG_SITES[i].x-x,SG_SITES[i].y-y)<Math.hypot(SG_SITES[a].x-x,SG_SITES[a].y-y)?i:a,ids[0]),known=sgKnown(d,near),pal=SG_PALETTES[SG_SITES[near].theme];r(x,y,3,3,known?(v<.13?'#b6a17a':q>.8?pal[3]:pal[2]):(q>.77?'#4e5864':'#35434f'))}
 else if(q>.986)r(x,y,6,1,'#4a6773')
 }
 for(let i of ids){
 let v=SG_SITES[i];if(!sgKnown(d,i)){for(let j=0;j<11;j++){let x=v.x-20+Math.floor(stHash(i,j)*40),y=v.y-12+Math.floor(stHash(j,i+6)*24);r(x,y,16,7,'#68748066')}continue}
 for(const k of v.requires.filter(k=>ids.includes(k))){let z=SG_SITES[k];for(let t=.07;t<.95;t+=.08)r(z.x+(v.x-z.x)*t,z.y+(v.y-z.y)*t,3,3,'#e6c68c')}
 for(let j=0;j<5;j++){let xx=v.x-20+Math.floor(stHash(i,j)*40),yy=v.y-23+Math.floor(stHash(j,i)*35);if(Math.hypot(xx-v.x,yy-v.y)<12)continue;p([[xx-3,yy+4],[xx,yy-4],[xx+4,yy+4]],SG_PALETTES[v.theme][3])}
 }
 p([[25,14],[28,29],[43,32],[28,35],[25,50],[22,35],[7,32],[22,29]],'#c6ab7a');r(24,17,2,30,'#f1d3a1');
}
function sgDrawIcon(canvas,id,emptySlot=0){
 let a=stArtist(canvas);if(!a)return;let {r,p}=a,it=SG_ITEMS[id],slot=it?.slot??emptySlot,c=it?sgColor(id):'#6a645a',shade=it?'#695b4c':'#393633';r(0,0,32,32,'#242329');r(1,1,30,1,c);r(1,30,30,1,c);
 if(slot===0){p([[9,9],[24,4],[27,8],[22,14],[14,15],[12,27],[7,28],[6,25]],'#181b21');p([[12,10],[24,6],[25,8],[21,12],[15,13]],c);r(10,13,4,13,'#916c4e');r(9,24,6,3,'#c09665')}
 if(slot===1){p([[5,6],[27,6],[27,19],[16,28],[5,19]],shade);p([[7,8],[25,8],[25,18],[16,25],[7,18]],c);r(14,10,4,12,shade);r(11,14,10,4,shade);r(14,14,4,4,'#e4c690')}
 if(slot===2){p([[7,26],[5,15],[8,7],[13,4],[19,4],[25,9],[27,18],[25,26],[19,26],[19,20],[13,20],[13,26]],shade);p([[8,24],[7,15],[10,8],[15,6],[18,6],[23,10],[25,18],[23,24],[21,24],[21,17],[11,17],[11,24]],c);r(14,6,4,17,'#d2c2a1')}
 if(slot===3){p([[6,7],[13,4],[16,9],[19,4],[26,7],[29,16],[24,19],[23,28],[9,28],[8,19],[3,16]],shade);p([[8,9],[13,7],[16,12],[19,7],[24,9],[26,15],[22,17],[21,26],[11,26],[10,17],[6,15]],c);for(let y=14;y<26;y+=4)r(10,y,12,1,shade)}
 if(slot===4){p([[9,5],[23,5],[22,19],[28,22],[28,27],[5,27],[5,21],[10,18]],shade);r(11,7,10,13,c);r(7,21,19,4,c);r(6,26,21,2,'#b7a17b');r(10,9,12,2,'#d2b991')}
 if(slot===5){p([[9,8],[23,8],[27,13],[27,23],[22,28],[10,28],[5,23],[5,13]],c);r(10,14,12,9,'#242329');p([[16,3],[22,8],[16,14],[10,8]],'#d9d0be');r(14,6,4,4,c)}
 if(slot===6){p([[6,4],[9,5],[16,15],[23,5],[26,4],[26,7],[18,18],[18,21],[24,24],[16,30],[8,24],[14,21],[14,18],[6,7]],c);p([[16,20],[21,24],[16,28],[11,24]],shade);r(15,23,2,3,'#e6c68c')}
 if(slot===7){for(let x of [5,18]){p([[x,6],[x+9,6],[x+7,26],[x+2,26]],shade);r(x+1,9,7,2,c);r(x+2,19,6,2,c)}}
 if(slot===8){for(let x of [4,18]){p([[x,13],[x+2,7],[x+9,7],[x+11,15],[x+8,27],[x+2,27]],shade);r(x+2,9,7,4,c);r(x+2,20,7,5,c)}}
 if(slot===9){p([[10,4],[22,4],[28,27],[4,27]],shade);p([[10,6],[22,6],[25,26],[7,26]],c);r(15,4,2,22,shade)}
 if(slot===10){r(3,11,26,13,shade);r(3,13,26,5,c);r(12,10,8,10,'#c7ad73');r(14,12,4,6,shade)}
 if(slot===11){p([[7,5],[25,5],[27,27],[19,27],[16,13],[13,27],[5,27]],shade);r(7,6,18,7,c);r(7,16,6,10,c);r(19,16,6,10,c)}
 if(slot===12){p([[16,3],[26,11],[23,27],[9,27],[6,11]],shade);p([[16,6],[23,12],[21,24],[11,24],[9,12]],c);r(15,9,2,15,'#e6ce9d');r(11,14,10,2,'#e6ce9d')}

}
function sgBuildingArt(a,i,l,x=7,y=35,scale=1){
 const {r,p}=sgScaled(a,x,y,scale),w=45,h=16+l*3;let roof=['#765344','#6c4d3d','#92674c','#6d7059','#777d83','#77708f','#9e8552'][i];
 if(!l){r(1,-1,w,2,'#544a40');for(let k=0;k<4;k++){r(k*10,-5,4,5,'#62574b')}return}
 r(0,-h,w,h,'#855838');for(let j=3;j<h;j+=4)r(0,-j,w,1,'#533d30');p([[-4,-h+1],[w/2,-h-15],[w+4,-h+1]],'#343035');p([[0,-h],[w/2,-h-12],[w,-h]],roof);r(4,-h-1,w-8,1,'#b48b5d');r(18,-12,9,12,'#322c2c');r(31,-h+5,8,5,'#efc27e');r(33,-h+5,1,5,'#77533d');
 if(i===0){r(4,-h-10,5,13,'#6e6e69');r(4,-h-13,6,3,'#bba78d')}
 if(i===4){r(18,-h-18,10,19,'#8e755e');r(16,-h-21,14,5,'#514b45')}
 if(i===5){r(21,-h-20,3,10,'#c5a4ea');r(18,-h-17,9,3,'#b29bda')}
 if(l>=2){r(2,-h+3,5,5,'#f0bf77');r(w-4,-h+2,2,h-2,'#a27b4e')}
 if(l===3){r(22,-h-18,2,9,'#e5c67c');r(24,-h-18,12,5,'#d7ad55')}
}
let sgSeenCanvases=new WeakSet();
function sgTick(){
 if(stView!=='saga'||tab!=='Settlement')return;
 let w=S.settlement,d=S.saga;if(!d)return;
 const once=(id,fn)=>{let c=$(id);if(c&&!sgSeenCanvases.has(c)){sgSeenCanvases.add(c);fn(c)}};
 once('sgMap',()=>sgDrawMap());
 once('sgSiteArt',c=>sgScene(c,SG_SITES[sgSite]));
 let dungeon=$('sgDungeon');if(dungeon&&d.run)sgScene(dungeon,SG_SITES[d.run.site],d.run);
 once('sgHero',c=>{let a=stArtist(c);if(a){a.r(0,0,120,116,'#26333a');sgDrawWarrior(a,27,10,3,isValkyrie(),d.equipped)}});
 for(let i=0;i<SG_SLOTS.length;i++)once('sgEquip-'+i,c=>sgDrawIcon(c,d.equipped[i],i));
 for(let i=0;i<SG_ITEMS.length;i++)once('sgItem-'+i,c=>sgDrawIcon(c,i));once('sgRecipe',c=>sgDrawIcon(c,sgSlot*6+sgCraftRarity));
 for(let i=0;i<6;i++)once('sgComp-'+i,c=>{let a=stArtist(c);if(a){a.r(0,0,64,64,'#283139');sgDrawWarrior(a,11,2,1.9,i===1||i===5,[d.crewGear[i]],i)}});
 let h=stHome(w),b=sgHouse(d,h.id);for(let i=0;i<SG_BUILDINGS.length;i++)once('sgBuilding-'+i,c=>{let a=stArtist(c);if(a){a.r(0,0,64,42,'#283b3a');sgBuildingArt(a,i,b[i],8,39,.95)}});
 once('sgTown',c=>{let a=stArtist(c);if(!a)return;const {r,p}=a;r(0,0,320,180,'#415862');p([[0,75],[35,28],[70,65],[130,19],[196,67],[240,25],[320,75]],'#6e8386');p([[0,89],[42,63],[94,89],[160,52],[225,90],[270,60],[320,92],[320,180],[0,180]],'#4c6551');r(0,95,320,85,'#626d4f');r(0,170,320,10,'#456e78');stHall(a,113,90,h.hall);for(let i=0;i<7;i++)sgBuildingArt(a,i,b[i],9+(i%4)*78,131+Math.floor(i/4)*35,1);stHero(a,289,162,isValkyrie(),0)});
 for(let i=0;i<SG_SITES.length;i++)once('sgTrophy-'+i,c=>{let a=stArtist(c);if(!a)return;a.r(0,0,48,48,'#272a30');if(d.sites[i])sgMonster(a,3,5,SG_SITES[i].theme,true,i,1.05);else{a.r(16,17,16,17,'#675a47');a.p([[18,17],[18,12],[23,8],[29,12],[29,17]],'#946c4c');a.r(22,23,4,5,'#26262b')}})
}
