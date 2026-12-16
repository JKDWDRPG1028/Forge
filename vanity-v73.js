/* FORGE V7.3: purely cosmetic collection, locally saved. */
const V73_WOOD=[
 ['Original oak','#856344',0],['Ash','#c0ad88',110],['Birch','#dac7a4',150],['Pine','#bd9863',180],['Larch','#a87c46',220],
 ['Honey oak','#bc874a',280],['Red cedar','#a05b39',340],['Walnut','#755044',420],['Dark oak','#59402e',520],['Bog oak','#3b312a',700]
];
const V73_BANNERS=[
 ['Unadorned hall','#72604b',0,0],['Linen standard','#b9a586',100,1],['Pine grove','#64744d',180,17],['Fjord blue','#426b86',260,9],['Raven standard','#303238',340,7],['Wolf clan','#737b80',440,12],['Ember oath','#994d35',560,15],['Royal ochre','#b7904b',700,20],['Winter sigil','#9daab0',850,18],['Ancient rune','#665342',1000,8]
];
const V73_GROUNDS=[
 ['Unadorned grounds',0,[]],['Harbor lanterns',120,[14,14]],['Standing runestone',220,[13]],['Carved waystone',320,[4]],['Golden hall guardian',440,[10]],['Merchants’ display',560,[12,14]],['Runestone avenue',700,[13,4]],['Jarl’s shrine',900,[10,13,14]],['Hall of the Ancestors',1200,[4,10,13,14]]
];
const V73_CATS=['shield','sail','wood','banner','grounds'];
const V73_LABELS={shield:'Shields',sail:'Sails',wood:'Wood finishes',banner:'Hall banners',grounds:'Grounds'};
const V73_MAX={shield:20,sail:20,wood:V73_WOOD.length-1,banner:V73_BANNERS.length-1,grounds:V73_GROUNDS.length-1};
const v73HomeKind=k=>k==='banner'||k==='grounds';
function v73Price(k,i){if(!V73_CATS.includes(k)||!stInt(i,0,V73_MAX[k]))return Infinity;return k==='shield'||k==='sail'?ST_PRICE(i):k==='wood'?V73_WOOD[i][2]:k==='banner'?V73_BANNERS[i][2]:V73_GROUNDS[i][1]}
function v73Name(k,i){return (k==='shield'?SHIELD_NAMES[i]:k==='sail'?SAIL_NAMES[i]:k==='wood'?V73_WOOD[i]?.[0]:k==='banner'?V73_BANNERS[i]?.[0]:V73_GROUNDS[i]?.[0])||'Starter design'}
function v73Owned(s,k){return s.unlocked[k]||[0]}
function v73CosmeticOK(s,k,i){return k==='shield'||k==='sail'?l72CosmeticOK(s,i):true}
function v73UnlockText(i,k){return k==='shield'||k==='sail'?l72CosmeticText(i):''}
function v73MigrateWorld(s){
 s.unlocked.wood??=[0];s.unlocked.banner??=[0];s.unlocked.grounds??=[0];
 for(let h of s.homes){h.banner??=0;h.grounds??=0;for(let v of h.ships)v.wood??=0}
 return s
}
function v73ValidateUnlocks(u){
 if(!stObj(u)||!['shield','sail'].every(k=>Object.hasOwn(u,k))||Object.keys(u).some(k=>!V73_CATS.includes(k)))return false;
 return Object.entries(u).every(([k,a])=>Array.isArray(a)&&a.includes(0)&&new Set(a).size===a.length&&a.every(i=>stInt(i,0,V73_MAX[k])))
}
function v73ValidHome(h,s){return ['banner','grounds'].every(k=>h[k]===undefined||stInt(h[k],0,V73_MAX[k])&&v73Owned(s,k).includes(h[k]))}
function v73ValidShip(v,s){return v.wood===undefined||stInt(v.wood,0,V73_MAX.wood)&&v73Owned(s,'wood').includes(v.wood)}
function v73Target(s,h,k){return v73HomeKind(k)?h:h.ships.find(v=>v.id===stShipPick)||h.ships[0]}
function v73MarketHTML(s,h,marks){
 let k=stCosmetic,i=stCosmeticPick;if(!V73_CATS.includes(k)){k=stCosmetic='shield';i=stCosmeticPick=0}if(!stInt(i,0,V73_MAX[k]))i=stCosmeticPick=0;
 let target=v73Target(s,h,k),own=v73Owned(s,k).includes(i),home=v73HomeKind(k),current=(target[k]??0)===i,gate=v73CosmeticOK(s,k,i);
 return `<section><h3>Hearthmark Gallery</h3><p>Earn Hearthmarks from settlements and spend them on permanent cosmetic collections. Unlock once, equip on any ship or settlement. No combat, training or economic advantage.</p><div class="st-subnav">${V73_CATS.map(t=>`<button class="${t===k?'active':''}" onclick="stCosmeticType('${t}')">${V73_LABELS[t]}</button>`).join('')}</div>${home?'':`<label>Vessel <select onchange="stPickShip(+this.value)">${h.ships.map(v=>`<option value="${v.id}" ${target.id===v.id?'selected':''}>Ship ${v.id} · ${SHIPS[v.tier-1].name}${stBusy(s,h,v.id)?' · Away':''}</option>`).join('')}</select></label>`}
 ${home?'<canvas id="stVillage" width="320" height="168" role="img" aria-label="Preview settlement decorations"></canvas>':'<canvas id="stVanityShip" width="256" height="112" role="img" aria-label="Preview ship design"></canvas>'}
 <div class="st-build"><b>${v73Name(k,i)}</b><p>${own?'Owned':v73Price(k,i)+' Hearthmarks'+(!gate?' · '+v73UnlockText(i,k):'')} · ${current?'Currently equipped':'Preview'}</p>${own?`<button class="primary" onclick="stEquip('${k}',${i},${target.id})" ${stDisabled(h.loc!==null&&!current&&(home||!stBusy(s,h,target.id)))}>Equip on this ${home?'settlement':'ship'}</button>`:`<button class="primary" onclick="stBuyCosmetic('${k}',${i})" ${stDisabled(h.loc!==null&&gate&&marks>=v73Price(k,i))}>Unlock design</button>`}</div>
 <div class="st-cosmetic-grid">${Array.from({length:V73_MAX[k]+1},(_,j)=>`<button onclick="stPreviewCosmetic(${j})" aria-pressed="${j===i}" class="${j===i?'st-cosmetic-picked':''}"><canvas id="stDesign-${j}" width="64" height="64" aria-hidden="true"></canvas><span>${v73Name(k,j)}</span><small>${v73Owned(s,k).includes(j)?'Owned':v73Price(k,j)+' HM'}</small></button>`).join('')}</div></section>`
}
// Pixel tint only the brown wooden pixels of the original atlas; preserve transparency, ropes and gold trim.
const V73_TINT_CACHE=new Map();
function v73TintHull(tile,t,wood){
 if(!wood||!V73_WOOD[wood])return null;let key=t+':'+wood;if(V73_TINT_CACHE.has(key))return V73_TINT_CACHE.get(key);
 try{let [sx,sy,w,h]=tile.b,canvas=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(w,h):document.createElement('canvas');canvas.width=w;canvas.height=h;let c=canvas.getContext('2d',{willReadFrequently:true});c.drawImage(tile.im,sx,sy,w,h,0,0,w,h);
 let im=c.getImageData(0,0,w,h),d=im.data,col=V73_WOOD[wood][1],rgb=[1,3,5].map(i=>parseInt(col.slice(i,i+2),16));
 let base=.299*rgb[0]+.587*rgb[1]+.114*rgb[2];
 for(let i=0;i<d.length;i+=4){let r=d[i],g=d[i+1],b=d[i+2];if(!d[i+3]||r<g*.94||g<b*.96||r-b<9||r>150&&g>105&&r-g>44&&g-b>35)continue;let lum=.299*r+.587*g+.114*b;let ratio=Math.pow(Math.max(.05,lum/110),.90);for(let j=0;j<3;j++)d[i+j]=Math.max(0,Math.min(255,rgb[j]*ratio))}
 c.putImageData(im,0,0);V73_TINT_CACHE.set(key,canvas);return canvas}catch{return null}
}
function v73Banner(c,x,y,w,h,i){if(!i||!V73_BANNERS[i])return;let item=V73_BANNERS[i];c.save();a71Path(c,[[x,y],[x+w,y],[x+w,y+h*.83],[x+w*.5,y+h],[x,y+h*.83]],item[1],'#d0a873',.7);c.strokeStyle='#b99b6c';c.lineWidth=1.4;c.beginPath();c.moveTo(x-2,y);c.lineTo(x+w+2,y);c.stroke();c.translate(x+w/2,y+h*.43);c.scale(w*.009,h*.007);a71Motif(c,item[3],'#e5d3a1');c.restore()}
function v73Grounds(c,i,x=32,y=134,w=126,h=28){let items=V73_GROUNDS[i]?.[2]||[];items.forEach((p,j)=>{let size=p===14?h*.69:h,xx=items.length===1?x+w*.1:x+j*w/Math.max(1,items.length-1);a71Shadow(c,xx+size/2,y+h-1,size*.32,1.5,.42);a71Draw('props',p,c,xx,y+h-size,size,size,'bottom')})}
function v73Swatch(c,kind,id){
 c.fillStyle='#252421';c.fillRect(0,0,64,64);if(kind==='wood'){let base=V73_WOOD[id][1],g=c.createLinearGradient(0,0,0,64);g.addColorStop(0,base);g.addColorStop(.45,base);g.addColorStop(1,'#34281f');c.fillStyle=g;c.fillRect(5,8,54,48);for(let i=0;i<7;i++){c.strokeStyle=i%2?'rgba(255,230,190,.15)':'rgba(34,22,13,.4)';c.beginPath();c.moveTo(5,10+i*7);c.bezierCurveTo(20,5+i*7,39,14+i*7,59,9+i*7);c.stroke()}}else if(kind==='banner'){if(id)v73Banner(c,17,9,30,47,id);else{c.strokeStyle='#b79a6a';c.strokeRect(16,10,32,44)}}else if(kind==='grounds'){if(id)v73Grounds(c,id,5,21,43,29);else{c.strokeStyle='#807663';c.strokeRect(8,18,48,28)}}
}
