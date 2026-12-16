/* V7.4: additional equipment specializations. All benefits are fictional.
 Existing item IDs 0–41 and original seven slots remain stable. */
const A74_SLOTS=['Bracers','Gauntlets','Cloak','War Belt','Leg Armor','Runic Relic'];
const A74_NAMES=[
 ['Hide Wraps','Ironbound Bracers','Wolfguard Bracers','Runed Vambraces','Ravenward Bracers','Bracers of Tyr'],
 ['Hide Gloves','Reinforced Gloves','Iron Grasp','Runebound Gauntlets','Jarl’s Grip','Hand of the Thunderer'],
 ['Woolen Mantle','Hunter’s Cloak','Wolfskin Mantle','Ravenweave','Odin’s Shroud','Mantle of the Allfather'],
 ['Leather Belt','Travel Belt','Ironclasp Belt','Runed War Belt','Jarl’s Girdle','Megingjörð'],
 ['Wool Leggings','Stitched Hide Leggings','Iron Greaves','Runic Legguards','Jarl’s Greaves','Worldroot Legguards'],
 ['Carved Pebble','Amber Talisman','Seer’s Runestone','Frost Rune','Golden Sunstone','Heart of the Nine']
];
const A74_OLD_SLOTS=7,A74_OLD_ITEMS=42;
const A74_FOCUS=[
 ['Forearms / brachialis',[7,13]],['Forearms / biceps',[7,6]],['Conditioning',null],['Core',[12]],['Quads / hamstrings / glutes / calves / adductors',[8,9,10,11,17]],['Discipline',null]
];
const A74_LEVELS=[0,0,0,4,7,10],A74_DAYS=[0,0,0,15,40,80],A74_HEROIC=[0,0,0,2,5,8];
const A74_EMPTY=()=>({guard:0,counter:0,pierce:0,ward:0,heal:0,ready:false});
const A74_STAT={
 7:[{},{},{},{},{},{}],
 8:[1,1,2,2,3,3].map(atk=>({atk})),
 9:[1,1,2,2,3,3].map((luck,r)=>({luck,watch:r>=4?1:0})),
 10:[0,0,0,0,1,1].map(potions=>({potions})),
 11:[2,3,5,6,8,9].map((hp,r)=>({hp,def:r>=4?2:r>=2?1:0})),
 12:[1,1,2,2,3,4].map(power=>({power}))
};
const a74ItemStats=(slot,r)=>A74_STAT[slot]?.[r]||{};
const a74Tier=(d,slot)=>{let item=SG_ITEMS[d.equipped[slot]];return item?item.rarity+1:0};
const a74FocusRank=slot=>{let i=slot-7,f=A74_FOCUS[i];if(!f)return 1;if(i===2)return typeof cardioTotal==='function'?l72Rank(cardioTotal()):1;if(i===5)return typeof disciplineTotal==='function'?l72Rank(disciplineTotal()):1;let xp=S.xp||[];return Math.max(1,...f[1].map(j=>l72Rank(xp[j]||0)))};
function a74Gate(d,slot,r){
 if(slot<7||r<3)return '';
 if(a74FocusRank(slot)>=A74_LEVELS[r]||stStats().days>=A74_DAYS[r]||d.mastery.filter(m=>m[1]>0).length>=A74_HEROIC[r])return '';
 return A74_FOCUS[slot-7][0]+' Lv '+A74_LEVELS[r]+' OR '+A74_DAYS[r]+' active training days OR '+A74_HEROIC[r]+' Heroic territories'
}
function a74GateHTML(d,slot,r){if(slot<7)return '';let locked=a74Gate(d,slot,r),rule=r>=3?A74_FOCUS[slot-7][0]+' Lv '+A74_LEVELS[r]+' / '+A74_DAYS[r]+' active days / '+A74_HEROIC[r]+' Heroic territories':'No training gate';return '<small class="'+(locked?'warn':'good')+'">'+(locked?'Locked: '+locked:'Eligible · '+rule)+'</small>'}
function a74RunData(d){let br=a74Tier(d,7),ga=a74Tier(d,8),cl=a74Tier(d,9),be=a74Tier(d,10);return {guard:br,counter:Math.ceil(br/2),pierce:[0,1,2,3,4,6,8][ga],ward:cl,heal:be,ready:false}}
function a74ValidSnapshot(a){return stKeys(a,Object.keys(A74_EMPTY()))&&stInt(a.guard,0,6)&&stInt(a.counter,0,3)&&stInt(a.pierce,0,8)&&stInt(a.ward,0,6)&&stInt(a.heal,0,6)&&typeof a.ready==='boolean'&&(!a.ready||a.counter>0)}
function a74DropSlot(r){if(r.gear.length===42)return sgRoll(r,0,6);let u=sgRand(r);return u<.70?Math.min(6,Math.floor(u/.70*7)):7+Math.min(5,Math.floor((u-.70)/.30*6))}
function a74EffectText(id){let i=SG_ITEMS[id];if(!i||i.slot<7)return '';let n=i.rarity+1;switch(i.slot){
 case 7:return n+' percentage points stronger guard · +'+Math.ceil(n/2)+' damage on next strike after blocking an attack';
 case 8:return '+'+[0,1,2,3,4,6,8][n]+' percentage points guard penetration';
 case 9:return n+'% less heavy/piercing damage'+(n>=5?' · +1 scouting (cap 3)':'');
 case 10:return '+'+n+' percentage points draught healing'+(n>=5?' · +1 starting draught':'');
 case 11:return 'Reinforced leg protection';
 case 12:return n>=5?'Unlocks Oathstrike (once per expedition)':'Strengthens runic skills';
 default:return ''
}}
function a74KitText(d){
 let a=a74RunData(d),items=d.equipped.slice(7).filter(i=>i>=0).length;
 return '<details><summary>Warrior’s Arsenal · '+items+'/6 additional slots</summary><p>Arsenal effects are intentionally modest; Common–Rare are freely usable, Epic–Mythic require the shown training rank, active-day or Heroic-clear alternative. Locked loot may be kept or sold. Core gear is unchanged.</p><p>Current bonuses: guard '+a.guard+' pts · counter +'+a.counter+' · penetration '+a.pierce+' pts · heavy/piercing protection '+a.ward+'% · draught healing +'+a.heal+' pts.</p><small>A full Mythic arsenal adds at most 3 strike, 2 defense, 9 health, 4 skill, 3 luck, 1 draught and up to 1 scouting. All run bonuses snapshot when departing.</small></details>'
}
