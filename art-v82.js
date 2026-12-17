/* Original V7.4 equipment sprite atlas, 36 additional icons. */
A71_ATLASES.arsenal={"file":"art-arsenal-v74.webp","w":384,"h":384,"cols":6,"rows":6,"cellW":64,"cellH":64,"bounds":[[2,3,60,58],[66,3,60,57],[130,4,60,56],[194,4,60,56],[258,3,60,58],[322,4,60,55],[2,69,60,54],[66,68,60,55],[130,68,60,55],[194,68,60,55],[258,69,60,53],[322,69,60,54],[5,130,53,60],[69,130,53,60],[134,130,52,60],[197,130,53,60],[260,130,56,60],[325,130,53,60],[2,202,60,43],[66,201,60,45],[130,202,60,43],[194,202,60,44],[258,201,60,46],[322,201,60,46],[8,258,48,60],[71,258,50,60],[133,258,53,60],[196,258,56,60],[261,258,53,60],[324,258,55,60],[7,322,50,60],[75,322,41,60],[137,322,46,60],[202,322,44,60],[260,322,56,60],[326,322,51,60]]};
/* FORGE V7.1 — The Illustrated North.
   Visual rendering only. Original sprite atlases and custom cartographic relief.
   All gameplay, state, hit targets and controls are those of V7.0. */
const A71_ORIG={stDrawMap,stDrawVillage,stRenderShip,stDrawVoyage,stDrawCosmetic,stDrawShipAsset,sgScene,sgDrawMap,sgDrawIcon,sgTick,stCrewHTML,sgVisitorHTML,tickSettlement};
const A71_IMAGES=Object.create(null), A71_FILES={...Object.fromEntries(Object.entries(A71_ATLASES).map(([k,v])=>[k,v.file])),world:'world-parchment-v79.webp',sagaMap:'north-parchment-v79.webp',outerMap:'outer-parchment-v79.webp'};
function a71Ready(k){const im=A71_IMAGES[k];return !!(im&&im.complete!==false&&(im.naturalWidth||im.width)>0)}
function a71Refresh(){try{stMapCanvas=null;stArtCanvases=new WeakSet();sgSeenCanvases=new WeakSet();a71TroopSeen=new WeakSet();a71VillageCanvas=null;if(typeof S!=='undefined'&&tab==='Settlement')tickSettlement()}catch(e){/* original drawing is still available after load */}}
if(typeof Image!=='undefined')for(const [key,file] of Object.entries(A71_FILES)){
 const im=A71_IMAGES[key]=new Image();im.onload=()=>{if(key==='props')document.body?.classList?.add?.('art71-props');a71Refresh()};im.onerror=()=>{/* fallback renderers remain usable */};im.src=file
}
function a71Canvas(canvas,w,h,s=2){
 if(!canvas)return null;
 // Logical dimensions are stable; CSS uses the same intrinsic aspect ratio as V7.0.
 if(canvas.width!==w*s)canvas.width=w*s;if(canvas.height!==h*s)canvas.height=h*s;
 const a=stArtist(canvas);if(!a)return null;a.c.setTransform?.(s,0,0,s,0,0);a.c.imageSmoothingEnabled=true;return a.c
}
function a71Tile(k,id){let b=A71_ATLASES[k]?.bounds[id];return a71Ready(k)&&b?{im:A71_IMAGES[k],b}:null}
function a71Draw(k,id,c,x,y,w,h,align='center',stretch=false){
 const v=a71Tile(k,id);if(!v||!c?.drawImage)return false;
 const [sx,sy,sw,sh]=v.b;
 let dw=w,dh=h;if(!stretch){const f=Math.min(w/sw,h/sh);dw=sw*f;dh=sh*f}
 const dx=x+(w-dw)/2,dy=align==='bottom'?y+h-dh:y+(h-dh)/2;
 c.drawImage(v.im,sx,sy,sw,sh,dx,dy,dw,dh);return true
}
function a71Image(k,c,w,h){if(!a71Ready(k)||!c?.drawImage)return false;c.drawImage(A71_IMAGES[k],0,0,w,h);return true}
function a71Shadow(c,x,y,rx,ry,alpha=.40){
 c.save();c.fillStyle='rgba(10,12,14,'+alpha+')';c.beginPath();c.ellipse(x,y,rx,ry,0,0,2*Math.PI);c.fill();c.restore()
}
function a71Backdrop(c,biome,w,h){
 // Six environment paintings cover the eight settlement districts without moving sites.
 const b=[6,7,8,9,7,10,11,8][biome]??6;
 return a71Draw('scenes',b,c,0,0,w,h,'center',true)
}
function a71Vignette(c,w,h){
 const g=c.createRadialGradient(w*.5,h*.45,h*.18,w*.5,h*.5,w*.63);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(6,9,13,.25)');c.fillStyle=g;c.fillRect(0,0,w,h)
}
// Chart artwork can change without changing the settlement/site IDs or saved game data.
const a79WorldShifts={9:[445,175],11:[145,238],13:[280,250],15:[398,255]};
const a79SagaShifts={2:[175,178],6:[356,140],8:[315,219],18:[281,115]};
const a79WorldPoint=(v,i)=>a79WorldShifts[i]?{...v,x:a79WorldShifts[i][0],y:a79WorldShifts[i][1]}:v;
const a79SagaPoint=(v,i)=>a79SagaShifts[i]?{...v,x:a79SagaShifts[i][0],y:a79SagaShifts[i][1]}:v;
function a79ChartLabels(c,points,selected,w,h,showAll,scale=1,pinRadius=18){
 // The label layout is calculated at render time and avoids markers and other labels.
 const rad=pinRadius/scale+1;const radii=points.map(v=>({x:v.x-rad,y:v.y-rad,w:rad*2,h:rad*2}));
 const taken=[...radii],overlaps=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
 c.save();c.font='bold '+(showAll?9:13)+'px Georgia, serif';c.textBaseline='middle';c.textAlign='center';
 let order=points.map((v,i)=>({v,i})).sort((a,b)=>(b.v.id===selected)-(a.v.id===selected));
 for(const {v,i} of order){if(!showAll&&v.id!==selected)continue;
  let words=v.name.split(' '),rows=[v.name];if(c.measureText(v.name).width>88&&words.length>1){let split=Math.ceil(words.length/2);rows=[words.slice(0,split).join(' '),words.slice(split).join(' ')]}
  let tw=Math.max(...rows.map(x=>c.measureText(x).width))+6,lh=showAll?10:14,th=rows.length*lh+4;
  const gap=rad+2;
  let boxes=[{x:v.x-tw/2,y:v.y+gap,w:tw,h:th},{x:v.x-tw/2,y:v.y-gap-th,w:tw,h:th},{x:v.x+gap,y:v.y-th/2,w:tw,h:th},{x:v.x-gap-tw,y:v.y-th/2,w:tw,h:th}];
  let box=boxes.find(b=>b.x>=2&&b.y>=2&&b.x+b.w<=w-2&&b.y+b.h<=h-2&&!taken.some(a=>overlaps(a,b)));
  if(!box)continue;taken.push(box);
  c.fillStyle='rgba(247,224,180,.91)';c.fillRect(box.x,box.y,box.w,box.h);
  c.fillStyle='#38271a';for(let k=0;k<rows.length;k++)c.fillText(rows[k],box.x+box.w/2,box.y+2+lh*(k+.5))
 }
 c.restore()
}
stDrawMap=function(){
 if(!a71Ready('world'))return A71_ORIG.stDrawMap();
 const canvas=$('stWorld');if(!canvas||canvas===stMapCanvas)return;
 let c=a71Canvas(canvas,480,300,3);if(!c?.drawImage)return A71_ORIG.stDrawMap();stMapCanvas=canvas;a71Image('world',c,480,300);
 a79ChartLabels(c,LOCATIONS.map((v,i)=>({...a79WorldPoint(v,i),id:i})),stPlot,480,300,true,700*stZoom/480,19);
 const sc=$('stMapScroll');if(sc){sc.scrollLeft=stMapScroll;sc.scrollTop=stMapTop}
};
function a71Voronoi(points,i,w,h){
 let poly=[[0,0],[w,0],[w,h],[0,h]],u=points[i];
 for(let j=0;j<points.length;j++){if(j===i)continue;let v=points[j],nx=v.x-u.x,ny=v.y-u.y,b=(v.x*v.x+v.y*v.y-u.x*u.x-u.y*u.y)/2,next=[];
 for(let k=0;k<poly.length;k++){let p=poly[k],q=poly[(k+1)%poly.length],f=nx*p[0]+ny*p[1]-b,g=nx*q[0]+ny*q[1]-b;
 if(f<=0)next.push(p);if((f<=0)!==(g<=0)){let t=f/(f-g);next.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])])}}
 poly=next;if(!poly.length)break}return poly
}
sgDrawMap=function(){
 let map=sgSite>=12?'outerMap':'sagaMap';if(!a71Ready(map))return A71_ORIG.sgDrawMap();
 const c=a71Canvas($('sgMap'),480,260,3);if(!c?.drawImage)return A71_ORIG.sgDrawMap();let d=S.saga,ids=sgPageSites(),points=ids.map(i=>a79SagaPoint(SG_SITES[i],i));
 // A muted parchment wash hides the inkwork of unrevealed territory. The original discovery rules remain intact.
 c.fillStyle='#a39378';c.fillRect(0,0,480,260);
 c.save();c.globalAlpha=.12;a71Image(map,c,480,260);c.restore();
 for(let i of ids)if(sgKnown(d,i)){
 let p=a71Voronoi(points,ids.indexOf(i),480,260);c.save();c.beginPath();p.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.clip();a71Image(map,c,480,260);c.restore()
 }
 // Authored route lines remain live and are only shown when the destination is discovered.
 c.save();c.strokeStyle='#f7e0b4';c.lineWidth=3.1;c.setLineDash([3.1,3.8]);
 let links=[];for(let i of ids)if(sgKnown(d,i))for(let j of SG_SITES[i].requires.filter(j=>ids.includes(j)))links.push([a79SagaPoint(SG_SITES[j],j),a79SagaPoint(SG_SITES[i],i)]);
 for(let [u,v] of links){c.beginPath();c.moveTo(u.x,u.y);c.lineTo(v.x,v.y);c.stroke()}
 c.strokeStyle='#49301b';c.lineWidth=1.35;
 for(let [u,v] of links){c.beginPath();c.moveTo(u.x,u.y);c.lineTo(v.x,v.y);c.stroke()}
 c.restore();
 const sc=$('sgMapScroll');let scale=sc?sc.clientWidth*sgChartZoom/480:sgChartZoom;
 a79ChartLabels(c,ids.filter(i=>sgKnown(d,i)).map(i=>({...a79SagaPoint(SG_SITES[i],i),id:i})),sgSite,480,260,sgChartZoom>1,Math.max(.7,scale));
 if(sc){let pos=sgChartScroll[sgSite>=12?1:0];sc.scrollLeft=pos[0];sc.scrollTop=pos[1]}
};
function a71Star(c,x,y,r,n=8,inner=.35){
 c.beginPath();for(let i=0;i<2*n;i++){let a=-Math.PI/2+i*Math.PI/n,rr=(i%2?inner:1)*r;let q=[x+Math.cos(a)*rr,y+Math.sin(a)*rr];i?c.lineTo(...q):c.moveTo(...q)}c.closePath();c.fill()
}
function a71Path(c,points,fill,stroke=null,lw=1){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}}
function a71Motif(c,id,color='#ecdcb4'){
 c.save();c.fillStyle=color;c.strokeStyle=color;c.lineWidth=5;c.lineJoin='round';c.lineCap='round';
 if(id<=4){if(id){c.fillRect(-7,-36,14,72);if(id%2===0)c.fillRect(-36,-7,72,14)}}
 else if(id===5||id===20){a71Star(c,0,0,32,id===20?12:8,.44);c.beginPath();c.arc(0,0,15,0,Math.PI*2);c.fill();if(id===20){c.beginPath();c.arc(0,0,35,0,Math.PI*2);c.stroke()}}
 else if(id===6){c.beginPath();c.moveTo(8,-26);c.bezierCurveTo(-25,-30,-35,12,-10,25);c.bezierCurveTo(4,34,20,23,24,12);c.bezierCurveTo(-1,18,-17,-6,8,-26);c.closePath();c.fill()}
 else if(id===7||id===14||id===16){a71Path(c,[[-39,-12],[-18,-6],[-9,4],[-7,-12],[0,-22],[9,-12],[11,4],[20,-6],[39,-12],[28,13],[12,20],[0,30],[-12,20],[-28,13]],color);if(id===14){c.fillStyle=color;a71Star(c,25,-27,7,4)}if(id===16){c.lineWidth=2;c.strokeStyle='#d8bb78';for(let i=0;i<3;i++){c.beginPath();c.moveTo(-31+i*6,-6+i*2);c.lineTo(-17+i*4,13);c.stroke();c.beginPath();c.moveTo(31-i*6,-6+i*2);c.lineTo(17-i*4,13);c.stroke()}}}
 else if(id===8){c.beginPath();for(let i=0;i<3;i++){let a=i*2*Math.PI/3;let x=Math.cos(a)*10,y=Math.sin(a)*10;c.ellipse(x,y,28,12,a,0,Math.PI*2)}c.stroke()}
 else if(id===9||id===11){for(let j=-1;j<=1;j++){c.beginPath();c.moveTo(-35,j*16);c.bezierCurveTo(-13,j*16-22,13,j*16+22,35,j*16);c.stroke()}if(id===11){a71Path(c,[[22,-30],[40,-26],[28,-18]],color);c.beginPath();c.arc(33,-26,2,0,2*Math.PI);c.fillStyle='#282226';c.fill()}}
 else if(id===10){for(let j=0;j<5;j++){let a=j*2*Math.PI/5;c.beginPath();c.ellipse(Math.cos(a)*12,Math.sin(a)*12,15,9,a,0,2*Math.PI);c.fill()}c.fillStyle='#493b39';c.beginPath();c.arc(0,0,7,0,2*Math.PI);c.fill()}
 else if(id===12){a71Path(c,[[-29,-31],[-15,-14],[0,-20],[15,-14],[29,-31],[25,9],[11,28],[0,34],[-11,28],[-25,9]],color);c.fillStyle='#33343a';a71Path(c,[[-17,2],[-7,5],[-15,9]],'#33343a');a71Path(c,[[17,2],[7,5],[15,9]],'#33343a');a71Path(c,[[-5,23],[5,23],[0,28]],'#33343a')}
 else if(id===13){for(let j=-1;j<=1;j++)a71Path(c,[[j*17-6,-29],[j*17+5,-33],[j*17+7,-6],[j*17-8,29]],color)}
 else if(id===15){a71Path(c,[[-18,32],[-28,7],[-13,-12],[-10,3],[2,-35],[12,-9],[22,-19],[29,12],[17,32],[0,37]],color);a71Path(c,[[-8,30],[0,1],[11,30]],'#a6532e')}
 else if(id===17){c.beginPath();c.moveTo(0,34);c.lineTo(0,-31);for(let d of [-1,1])for(let y=-18;y<=18;y+=12){c.moveTo(0,y);c.lineTo(d*(20+y*.25),y-12);c.lineTo(d*(28+y*.1),y-5)}c.stroke();for(let d of [-1,1]){c.beginPath();c.moveTo(0,25);c.lineTo(d*20,34);c.stroke()}}
 else if(id===18){for(let j=0;j<6;j++){c.save();c.rotate(j*Math.PI/3);c.beginPath();c.moveTo(0,0);c.lineTo(0,-34);c.moveTo(0,-21);c.lineTo(-10,-29);c.moveTo(0,-21);c.lineTo(10,-29);c.stroke();c.restore()}}
 else if(id===19){a71Path(c,[[-38,0],[-16,-14],[0,-24],[16,-14],[38,0],[16,14],[0,24],[-16,14]],color);a71Path(c,[[0,-20],[6,0],[0,20],[-6,0]],'#301e1b');c.fillStyle='#f1c475';c.beginPath();c.arc(0,0,5,0,Math.PI*2);c.fill()}
 c.restore()
}
function a71Shield(c,cx,cy,d,id){
 c.save();c.translate(cx,cy);c.scale(d/100,d/100);
 const r=48;c.strokeStyle='#251c15';c.lineWidth=5;let g=c.createRadialGradient(-13,-18,5,0,0,51);g.addColorStop(0,'#c5a579');g.addColorStop(.68,'#93704b');g.addColorStop(.91,'#593c2b');g.addColorStop(1,'#b89c71');c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.fill();c.stroke();
 c.save();c.beginPath();c.arc(0,0,41,0,Math.PI*2);c.clip();c.fillStyle=id===0?'#967241':ST_COLORS[id];c.fillRect(-42,-42,84,84);
 for(let x=-42;x<43;x+=12){c.fillStyle='rgba(28,20,16,.17)';c.fillRect(x,-45,1.5,90);c.fillStyle='rgba(255,234,186,.11)';c.fillRect(x+2,-45,2,90)}
 if(id){c.save();c.globalAlpha=.94;a71Motif(c,id,id===6||id===12?'#494238':'#f0d4a1');c.restore()}
 c.restore();c.strokeStyle='#d0b38a';c.lineWidth=4;c.beginPath();c.arc(0,0,43,0,2*Math.PI);c.stroke();
 for(let i=0;i<12;i++){let a=i*Math.PI/6;c.fillStyle='#493a2b';c.beginPath();c.arc(Math.cos(a)*45,Math.sin(a)*45,1.7,0,Math.PI*2);c.fill()}
 let metal=c.createRadialGradient(-4,-5,0,0,0,13);metal.addColorStop(0,'#f1e4c9');metal.addColorStop(.4,'#b6bec0');metal.addColorStop(.78,'#606366');metal.addColorStop(1,'#282d30');c.fillStyle=metal;c.beginPath();c.arc(0,0,13,0,2*Math.PI);c.fill();c.restore()
}
function a71Sail(c,x,y,w,h,id){
 c.save();c.translate(x,y);c.scale(w/100,h/100);
 c.beginPath();c.moveTo(-45,-46);c.quadraticCurveTo(0,-54,45,-46);c.bezierCurveTo(55,-13,57,12,44,47);c.quadraticCurveTo(0,34,-44,47);c.bezierCurveTo(-38,10,-48,-12,-45,-46);c.closePath();
 let g=c.createLinearGradient(-50,0,50,0);let color=id===0?'#d4c2a1':ST_COLORS[id];g.addColorStop(0,'#5c5148');g.addColorStop(.13,color);g.addColorStop(.48,color);g.addColorStop(.63,color);g.addColorStop(1,'#776650');c.fillStyle=g;c.fill();c.lineWidth=2;c.strokeStyle='#5e4734';c.stroke();c.clip();
 for(let i=-40;i<44;i+=12){c.beginPath();c.moveTo(i,-49);c.bezierCurveTo(i+3,-10,i-5,15,i+3,45);c.lineWidth=1.3;c.strokeStyle='rgba(38,29,21,.22)';c.stroke()}
 if(id){c.save();c.scale(.75,.75);a71Motif(c,id,id===6||id===12?'#4a4542':'#f3ddb3');c.restore()}
 c.beginPath();c.moveTo(-45,-45);c.quadraticCurveTo(0,-52,45,-45);c.moveTo(-44,46);c.quadraticCurveTo(0,34,44,46);c.lineWidth=2.3;c.strokeStyle='#c2a981';c.stroke();c.restore()
}
function a71Sea(c,w,h,biome=0,phase=0){
 // Use the real scenic coastal backdrop and extend the water with fine ripple strokes.
 if(!a71Backdrop(c,biome,w,h)){const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#395466');g.addColorStop(.62,'#80959a');g.addColorStop(.63,'#385c6b');g.addColorStop(1,'#1e3c4b');c.fillStyle=g;c.fillRect(0,0,w,h)}
 const g=c.createLinearGradient(0,h*.58,0,h);g.addColorStop(0,'rgba(38,67,77,.12)');g.addColorStop(.4,'rgba(28,54,66,.66)');g.addColorStop(1,'#1c3c4b');c.fillStyle=g;c.fillRect(0,h*.58,w,h*.42);
 c.lineCap='round';for(let i=0;i<36;i++){let x=((i*73+phase*1.7)%w),y=h*.68+(i*19%Math.max(1,Math.floor(h*.29)));c.strokeStyle=i%4===0?'rgba(177,207,211,.45)':'rgba(111,158,170,.28)';c.lineWidth=.5;c.beginPath();c.moveTo(x,y);c.lineTo(x+3+i%11,y-.3);c.stroke()}
}
function a71Ship(c,ship,cx,base,maxW){
 let t=ship.tier-1,v=a71Tile('ships',t);if(!v||!c?.drawImage)return false;
 let w=maxW*(.46+ship.tier*.074),bh=Math.min(maxW*.29,v.b[3]/v.b[2]*w*.81),left=cx-w/2,bottom=base,top=bottom-bh;
 // Tall mast, taut standing rigging, painted cloth; the generated hull is drawn in front.
 let sw=w*(ship.tier<3?.37:.41),sh=Math.min(48,maxW*.23,w*.40),mast=cx-w*.025,saily=Math.max(sh*.57+4,top+bh*.23-sh*.40);
 c.save();c.strokeStyle='#523b2a';c.lineWidth=Math.max(.75,w*.012);c.beginPath();c.moveTo(mast,bottom-3);c.lineTo(mast,saily-sh*.61);c.stroke();c.strokeStyle='#c0a17a';c.lineWidth=Math.max(.4,w*.003);c.beginPath();c.moveTo(left+w*.08,top+bh*.45);c.lineTo(mast,saily-sh*.59);c.lineTo(left+w*.91,top+bh*.36);c.stroke();
 c.strokeStyle='#61462e';c.lineWidth=Math.max(.9,w*.009);c.beginPath();c.moveTo(mast-sw*.57,saily-sh*.47);c.lineTo(mast+sw*.57,saily-sh*.47);c.stroke();
 a71Sail(c,mast,saily,sw,sh,ship.sail);
 a71Shadow(c,cx,bottom+1,w*.41,Math.max(1,bh*.10),.28);
 let recolored=v73TintHull(v,t,ship.wood||0);if(recolored)c.drawImage(recolored,left,top,w,bh);else a71Draw('ships',t,c,left,top,w,bh,'bottom',true);
 // Shields are individually drawn from the same selected gallery design.
 let count=[2,3,4,5,6,7,8][t],d=Math.min(w/(count+3)*.76,bh*.30),sy=bottom-bh*.24;
 for(let n=0;n<count;n++)a71Shield(c,left+w*.24+(w*.52)*(count===1?.5:n/(count-1)),sy,d,ship.shield);
 c.restore();return true
}
stRenderShip=function(canvas,ship){
 if(!a71Ready('ships')||!a71Ready('scenes'))return A71_ORIG.stRenderShip(canvas,ship);
 let c=a71Canvas(canvas,256,112);if(!c?.drawImage)return A71_ORIG.stRenderShip(canvas,ship);
 a71Sea(c,256,112,1);a71Ship(c,ship,128,97,241);a71Vignette(c,256,112)
};
stDrawVoyage=function(s,v,now){
 const canvas=$('stVoyageArt-'+v.id);if(!canvas||!canvas.offsetWidth)return;
 if(!a71Ready('ships')||!a71Ready('scenes'))return A71_ORIG.stDrawVoyage(s,v,now);
 let c=a71Canvas(canvas,256,112);if(!c?.drawImage)return A71_ORIG.stDrawVoyage(s,v,now);
 let h=s.homes[v.home-1],ship=h.ships.find(x=>x.id===v.ship);if(!ship)return;
 let progress=Math.max(0,Math.min(1,(now-v.start)/(v.end-v.start))),reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,phase=reduce||now>=v.end?0:Math.floor(now/450)%16;
 a71Sea(c,256,112,[0,1,7,3,6,4,3,3][v.route]||0,phase);a71Ship(c,ship,116+progress*24,97+(phase%4>1?.7:0),216);a71Vignette(c,256,112)
};
stDrawCosmetic=function(canvas,kind,id){
 if(!['shield','sail'].includes(kind)){let c=a71Canvas(canvas,64,64);if(c?.createLinearGradient)v73Swatch(c,kind,id);return}
 if(!a71Ready('ships'))return A71_ORIG.stDrawCosmetic(canvas,kind,id);
 let c=a71Canvas(canvas,64,64);if(!c?.createLinearGradient)return A71_ORIG.stDrawCosmetic(canvas,kind,id);
 let g=c.createRadialGradient(32,28,4,32,32,44);g.addColorStop(0,'#3a3833');g.addColorStop(1,'#1d1e22');c.fillStyle=g;c.fillRect(0,0,64,64);
 if(kind==='shield'){a71Shadow(c,32,58,22,2,.44);a71Shield(c,32,31,53,id)}else{c.strokeStyle='#806346';c.lineWidth=2;c.beginPath();c.moveTo(5,8);c.lineTo(59,8);c.stroke();a71Sail(c,32,32,51,49,id);c.strokeStyle='#937855';c.lineWidth=.8;c.beginPath();c.moveTo(8,8);c.lineTo(11,54);c.moveTo(56,8);c.lineTo(54,54);c.stroke()}
};
function a71Hall(c,level,x,y,w,h){
 if(level===6){
  a71Draw('buildings',15,c,x,y+h*.41,w*.43,h*.59,'bottom');
  a71Draw('buildings',15,c,x+w*.57,y+h*.41,w*.43,h*.59,'bottom');
  return a71Draw('buildings',11,c,x+w*.07,y,w*.86,h,'bottom')
 }
 return a71Draw('buildings',6+level,c,x,y,w,h,'bottom')
}
function a71Dock(c,level,x,y,w,h){return level>0&&a71Draw('buildings',11+level,c,x,y,w,h,'bottom')}
function a71Building(c,i,l,x,y,w,h,preview=false){
 if(!l&&!preview){c.save();c.strokeStyle='#a99a72';c.lineWidth=1;c.setLineDash([3,2]);c.strokeRect(x+w*.22,y+h*.77,w*.55,h*.18);c.restore();return}
 let s=l===0?.77:l===1?.80:l===2?.90:1,dx=x+(w-w*s)/2,dy=y+(h-h*s);
 c.save();if(!l)c.globalAlpha=.40;
 if(l>=2){a71Draw('buildings',i,c,dx-w*.10,dy+h*.13,w*s*.52,h*s*.80,'bottom')}
 a71Draw('buildings',i,c,dx,dy,w*s,h*s,'bottom');
 if(l===3){c.strokeStyle='#7e6444';c.lineWidth=1;c.beginPath();c.moveTo(x+w*.79,y+h*.84);c.lineTo(x+w*.79,y+h*.22);c.stroke();a71Path(c,[[x+w*.79,y+h*.22],[x+w*.96,y+h*.26],[x+w*.79,y+h*.38]],'#c99b54','#513923',.4)}
 c.restore()
}
let a71VillageCanvas=null;
stDrawVillage=function(){
 const canvas=$('stVillage');if(!canvas)return;
 if(!a71Ready('scenes')||!a71Ready('buildings')||!a71Ready('ships'))return A71_ORIG.stDrawVillage();
 if(canvas===a71VillageCanvas)return;
 let c=a71Canvas(canvas,320,168);if(!c?.drawImage)return A71_ORIG.stDrawVillage();a71VillageCanvas=canvas;let w=S.settlement,h=stHome(w);if(stView==='vanity'&&v73HomeKind(stCosmetic))h={...h,[stCosmetic]:stCosmeticPick};let biome=h.loc===null?0:LOCATIONS[h.loc].theme;
 a71Backdrop(c,biome,320,168);
 // The shoreline extends into the foreground so vessels actually float beside the pier.
 c.save();c.beginPath();c.moveTo(320,97);c.bezierCurveTo(290,103,262,96,249,103);c.bezierCurveTo(241,116,209,119,211,138);c.bezierCurveTo(206,151,185,158,180,168);c.lineTo(320,168);c.lineTo(320,97);c.closePath();
 let water=c.createLinearGradient(0,94,0,168);water.addColorStop(0,'#668b9a');water.addColorStop(.45,'#466c7d');water.addColorStop(1,'#284753');c.fillStyle=water;c.fill();c.clip();
 let coast=a71Tile('scenes',6);if(coast){let [x,y,w,h]=coast.b;c.globalAlpha=.61;c.drawImage(coast.im,x+w*.82,y+h*.50,w*.17,h*.29,180,97,140,71);c.globalAlpha=1}
 let shade=c.createLinearGradient(0,98,0,168);shade.addColorStop(0,'rgba(71,113,132,.09)');shade.addColorStop(1,'rgba(23,49,62,.42)');c.fillStyle=shade;c.fillRect(180,97,140,71);
 for(let i=0;i<58;i++){let y=94+i*17%74,x=188+i*43%140;c.strokeStyle=i%4===0?'rgba(185,214,216,.33)':'rgba(111,157,173,.36)';c.lineWidth=.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+4+i%15,y-.1);c.stroke()}c.restore();a71Vignette(c,320,168);
 // Buildings on the left bank, pier and ship on the water side.
 let hallW=93+h.hall*15,hallH=56+h.hall*9;
 a71Shadow(c,102,128,hallW*.35,6,.26);a71Hall(c,h.hall,102-hallW/2,126-hallH,hallW,hallH);if(h.banner){let bw=12+h.hall*1.4,bh=22+h.hall*2;v73Banner(c,102-hallW*.27,122-bh,bw,bh,h.banner);v73Banner(c,102+hallW*.27-bw,122-bh,bw,bh,h.banner)}
 if(h.dock)a71Dock(c,h.dock,171,105,82+h.dock*9,47);
 let vessel=h.ships[0];if(vessel)a71Ship(c,vessel,260,151,109);
 if(h.grounds&&a71Ready('props'))v73Grounds(c,h.grounds,48,133,100,27);
 if(a71Ready('warriors')){a71Shadow(c,35,151,8,2,.37);a71Draw('warriors',isValkyrie()?1:0,c,23,105,24,45,'bottom')}
};
function a71Warrior(c,who,x,y,w,h){a71Shadow(c,x+w/2,y+h-1,w*.29,h*.027);return a71Draw('warriors',who,c,x,y,w,h,'bottom')}
const A71_BOSSES={1:6,3:7,5:8,7:9,9:10,11:11,13:6,15:7,17:8,19:9,21:10,23:11};
function a71Monster(c,theme,boss,site,x,y,w,h){a71Shadow(c,x+w/2,y+h-1,w*.32,h*.034);c.save();if(site>=12)c.filter='hue-rotate(32deg) saturate(1.22)';let drawn=a71Draw('monsters',boss?(A71_BOSSES[site]??6):theme,c,x,y,w,h,'bottom');c.restore();return drawn}
function a74GearDraw(id,c,x,y,w,h){return a71Draw(id<42?'gear':'arsenal',id<42?id:id-42,c,x,y,w,h)}
function a71Loadout(c,gear,x,y,sz){
 // Show the actual equipped gear in compact framed item portraits, rather than falsely changing the base character art.
 if(!a71Ready('gear'))return;let ids=gear.filter(i=>i>=0);ids.forEach((id,j)=>{let xx=x+j*(sz+2);c.fillStyle='#202326d9';c.fillRect(xx,y,sz,sz);c.strokeStyle=SG_TINT[SG_ITEMS[id].rarity];c.lineWidth=.65;c.strokeRect(xx+.4,y+.4,sz-.8,sz-.8);a74GearDraw(id,c,xx+1,y+1,sz-2,sz-2)})
}
sgScene=function(canvas,site,run=null){
 if(!a71Ready('scenes')||!a71Ready('warriors')||!a71Ready('monsters')||!a71Ready('props'))return A71_ORIG.sgScene(canvas,site,run);
 let c=a71Canvas(canvas,320,164);if(!c?.drawImage)return A71_ORIG.sgScene(canvas,site,run);
 a71Draw('scenes',site.theme,c,0,0,320,164,'center',true);a71Vignette(c,320,164);
 // Clear silhouettes at the front of the scene, with the chosen companion sprites on the same ground plane.
 let equip=S.saga.equipped;
 if(run){
 run.crew.forEach((i,j)=>a71Warrior(c,i+2,10+j*25,70+j*4,55,79-j*4));a71Warrior(c,isValkyrie()?1:0,57,43,83,108);
 if(run.mode==='enemy'){let boss=run.enemy.boss;a71Monster(c,site.theme,boss,run.site,boss?169:201,boss?27:56,boss?144:105,boss?125:94)}
 else {let prop=(run.mode==='puzzle'||run.mode==='shrine')?13:run.mode==='event'?14:12,wh=(run.mode==='puzzle'||run.mode==='shrine')?[65,84]:run.mode==='event'?[72,56]:[66,55];a71Shadow(c,239,148,24,3,.5);a71Draw('props',prop,c,239-wh[0]/2,148-wh[1],wh[0],wh[1],'bottom')}
 a71Loadout(c,equip,10,5,17)
 }else{a71Warrior(c,isValkyrie()?1:0,63,45,79,106);a71Shadow(c,231,148,28,4);a71Draw('props',12,c,203,99,62,49,'bottom')}
};
sgDrawIcon=function(canvas,id,emptySlot=0){
 if(!a71Ready((id<0?emptySlot*6:id)<42?'gear':'arsenal'))return A71_ORIG.sgDrawIcon(canvas,id,emptySlot);
 let c=a71Canvas(canvas,48,48);if(!c?.drawImage)return A71_ORIG.sgDrawIcon(canvas,id,emptySlot);
 let rarity=id>=0?SG_ITEMS[id].rarity:-1,color=rarity>=0?SG_TINT[rarity]:'#776f61';let g=c.createRadialGradient(24,18,2,24,24,32);g.addColorStop(0,'#3c3834');g.addColorStop(1,'#1c2026');c.fillStyle=g;c.fillRect(0,0,48,48);c.strokeStyle=color;c.lineWidth=.8;c.strokeRect(1,1,46,46);
 if(id<0){c.save();c.globalAlpha=.27;a74GearDraw(emptySlot*6,c,5,5,38,38);c.restore()}else{a74GearDraw(id,c,3,3,42,42);if(rarity>=4){c.fillStyle=color;a71Star(c,43,5,3.4,4,.28)}}
};
sgTick=function(){
 if(stView!=='saga'||tab!=='Settlement')return;
 if(!a71Ready('warriors')||!a71Ready('monsters')||!a71Ready('buildings')||!a71Ready('gear')||!a71Ready('scenes')||!a71Ready('props'))return A71_ORIG.sgTick();
 let w=S.settlement,d=S.saga;if(!d)return;
 const once=(id,fn)=>{let canvas=$(id);if(canvas&&!sgSeenCanvases.has(canvas)){sgSeenCanvases.add(canvas);fn(canvas)}};
 once('sgMap',()=>sgDrawMap());once('sgSiteArt',c=>sgScene(c,SG_SITES[sgSite]));if(d.run)once('sgDungeon',c=>sgScene(c,SG_SITES[d.run.site],d.run));
 once('sgHero',canvas=>{let c=a71Canvas(canvas,120,144);if(!c?.drawImage)return;a71Draw('scenes',1,c,0,0,120,144,'center',true);a71Vignette(c,120,144);a71Warrior(c,isValkyrie()?1:0,6,5,108,132)});
 for(let i=0;i<SG_SLOTS.length;i++)once('sgEquip-'+i,c=>sgDrawIcon(c,d.equipped[i],i));
 for(let i=0;i<SG_ITEMS.length;i++)once('sgItem-'+i,c=>sgDrawIcon(c,i));once('sgRecipe',c=>sgDrawIcon(c,sgSlot*6+sgCraftRarity));
 once('sgVisitorArt',canvas=>{let v=d.visitor;if(!v)return;if(v.kind===0)sgDrawIcon(canvas,v.item);else{let c=a71Canvas(canvas,48,48);if(!c?.drawImage)return;c.fillStyle='#252822';c.fillRect(0,0,48,48);a71Draw('props',v.kind===1?3:0,c,3,3,42,42)}});
 for(let i=0;i<6;i++)once('sgComp-'+i,canvas=>a71Portrait(canvas,i+2));
 let h=stHome(w),b=sgHouse(d,h.id),biome=h.loc===null?0:LOCATIONS[h.loc].theme;
 for(let i=0;i<SG_BUILDINGS.length;i++)once('sgBuilding-'+i,canvas=>{let c=a71Canvas(canvas,100,82);if(!c?.drawImage)return;a71Backdrop(c,biome,100,82);a71Building(c,i,b[i],4,4,92,74,true)});
 once('sgTown',canvas=>{let c=a71Canvas(canvas,320,195);if(!c?.drawImage)return;a71Backdrop(c,biome,320,195);a71Vignette(c,320,195);a71Hall(c,h.hall,95,6,130,92);
 // A readable settlement plan: each slot is shown as its real building, with room for tier extensions.
 let positions=[[4,75],[83,85],[162,75],[241,85],[24,132],[120,132],[216,132]];
 for(let i=0;i<7;i++){let [x,y]=positions[i];a71Building(c,i,b[i],x,y,75,59)}
 });
 for(let i=0;i<SG_SITES.length;i++)once('sgTrophy-'+i,canvas=>{let c=a71Canvas(canvas,72,76);if(!c?.drawImage)return;let g=c.createRadialGradient(36,32,3,36,38,54);g.addColorStop(0,'#423a2e');g.addColorStop(1,'#20252b');c.fillStyle=g;c.fillRect(0,0,72,76);
 if(d.sites[i]){a71Monster(c,SG_SITES[i].theme,true,i,2,3,68,70);c.strokeStyle='#bda36a';c.lineWidth=1;c.strokeRect(1,1,70,74)}else{c.save();c.globalAlpha=.6;a71Draw('props',15,c,15,14,42,48);c.restore()}
 })
};
function a71Portrait(canvas,who){
 let c=a71Canvas(canvas,76,92);if(!c?.drawImage)return;let g=c.createRadialGradient(38,31,2,38,46,58);g.addColorStop(0,'#53616a');g.addColorStop(1,'#20282e');c.fillStyle=g;c.fillRect(0,0,76,92);a71Warrior(c,who,4,3,68,86)
}
// Improve the separate sea recruitment roster with the same portraits; no recruitment or layout logic is altered.
stCrewHTML=function(s){
 let html=A71_ORIG.stCrewHTML(s);TROOPS.forEach((t,i)=>{const token='<div class="row between"><b>'+t.name+'</b>';html=html.replace(token,'<canvas id="stTroop-'+i+'" class="st-troop-art" width="76" height="92" aria-hidden="true"></canvas>'+token)});return html
};
sgVisitorHTML=function(w,d){
 return A71_ORIG.sgVisitorHTML(w,d).replace('<section class="sg-visitor">','<section class="sg-visitor"><canvas id="sgVisitorArt" class="sg-visitor-art" width="48" height="48" aria-hidden="true"></canvas>')
};
let a71TroopSeen=new WeakSet();
tickSettlement=function(){
 A71_ORIG.tickSettlement();
 if(tab!=='Settlement'||!a71Ready('warriors'))return;
 for(let i=0;i<6;i++){let c=$('stTroop-'+i);if(c&&!a71TroopSeen.has(c)){a71TroopSeen.add(c);a71Portrait(c,i+2)}}
};
