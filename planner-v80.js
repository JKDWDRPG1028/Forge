// FORGE v8.0: planning metadata only; no personal records or XP changes.
const A80_PROFILES = {"Incline barbell bench press":["chest press",4,0],"Decline dumbbell press":["chest press",3,0],"Neutral-grip dumbbell press":["chest press",3,0],"Dumbbell floor press":["chest press",3,0],"Incline machine chest press":["chest press",2,0],"Single-arm standing cable chest press":["chest press",2,0],"Deficit push-up":["chest press",2,0],"Incline push-up":["chest press",1,0],"Pec deck fly":["chest fly",1,1],"Low-to-high cable fly":["chest fly",1,1],"High-to-low cable fly":["chest fly",1,1],"Machine lateral raise":["lateral raise",1,1],"Arnold press":["overhead press",3,0],"Standing barbell overhead press":["overhead press",4,0],"Dumbbell front raise":["front raise",1,1],"Half-kneeling single-arm landmine press":["overhead press",3,0],"Lean-away dumbbell lateral raise":["lateral raise",1,1],"EZ-bar skull crusher":["triceps extension",1,1],"Close-grip barbell bench press":["chest press",4,0],"Dumbbell triceps kickback":["triceps extension",1,1],"Cross-body cable triceps extension":["triceps extension",1,1],"JM press":["chest press",3,0],"Seated machine triceps extension":["triceps extension",1,1],"Cable triceps kickback":["triceps extension",1,1],"Chin-up":["vertical pull",4,0],"Neutral-grip pull-up":["vertical pull",4,0],"Close neutral-grip lat pulldown":["vertical pull",3,0],"Single-arm cable lat pulldown":["vertical pull",2,0],"Straight-arm cable pulldown":["lat isolation",1,1],"Machine pullover":["lat isolation",1,1],"Seated neutral-grip cable row":["horizontal pull",3,0],"Wide-grip cable row":["horizontal pull",3,0],"T-bar row (unsupported)":["horizontal pull",4,0],"Single-arm cable row":["horizontal pull",2,0],"Inverted row":["horizontal pull",3,0],"Cable face pull":["rear delt pull",1,0],"Rear delt dumbbell row":["rear delt pull",2,0],"Band pull-apart":["rear delt isolation",1,1],"Barbell shrug":["shrug",2,1],"Dumbbell shrug":["shrug",2,1],"Prone incline Y raise":["scapular raise",1,1],"Incline dumbbell curl":["elbow flexion",1,1],"EZ-bar preacher curl":["elbow flexion",1,1],"Behind-the-body cable curl":["elbow flexion",1,1],"Concentration dumbbell curl":["elbow flexion",1,1],"Standing barbell curl":["elbow flexion",1,1],"Rope cable hammer curl":["neutral curl",1,1],"Zottman curl":["neutral curl",1,1],"Machine biceps curl":["elbow flexion",1,1],"Dumbbell wrist extension":["wrist extension",1,1],"Dumbbell wrist pronation":["forearm rotation",1,1],"Dumbbell wrist supination":["forearm rotation",1,1],"Dumbbell wrist radial deviation":["wrist deviation",1,1],"Hand gripper closes":["grip",1,1],"Cross-body dumbbell hammer curl":["neutral curl",1,1],"Front barbell squat":["squat",4,0],"Goblet squat":["squat",3,0],"Hack squat machine":["squat",3,0],"Smith machine squat":["squat",3,0],"Belt squat":["squat",3,0],"Heels-elevated dumbbell squat":["squat",3,0],"Conventional barbell deadlift":["hinge",4,0],"Trap-bar deadlift":["hinge",4,0],"Sumo barbell deadlift":["hinge",4,0],"Single-leg dumbbell Romanian deadlift":["hinge",3,0],"Good morning":["hinge",4,0],"Reverse lunge":["lunge",3,0],"Lateral lunge":["lunge",3,0],"Front-foot-elevated split squat":["lunge",3,0],"Dumbbell step-up":["lunge",3,0],"Single-leg press":["squat",2,0],"Nordic hamstring curl":["knee flexion",3,1],"Sliding hamstring curl":["knee flexion",2,1],"Single-leg lying hamstring curl":["knee flexion",1,1],"Barbell glute bridge":["hip extension",3,0],"Cable pull-through":["hip extension",2,0],"Cable glute kickback":["hip extension",1,1],"Standing cable hip abduction":["hip abduction",1,1],"Banded lateral walk":["hip abduction",1,1],"Seated hip adduction machine":["hip adduction",1,1],"Standing cable hip adduction":["hip adduction",1,1],"Seated calf raise (bent knee)":["calf raise",1,1],"Leg press calf raise":["calf raise",1,1],"Single-leg dumbbell calf raise":["calf raise",1,1],"Dumbbell squat-to-press (thruster)":["full body press",4,0],"Renegade row":["full body pull",3,0],"Push-up with alternating shoulder tap":["full body press",2,0],"Alternating dumbbell suitcase march":["loaded core",2,0],"Kneeling ab wheel rollout":["anti extension",2,0],"Stability ball rollout":["anti extension",2,0],"Reverse crunch":["core flexion",1,1],"Hanging knee raise with pelvic curl":["core flexion",2,0],"Hanging straight-leg raise with pelvic curl":["core flexion",3,0],"Bicycle crunch":["core rotation",1,1],"Side plank hip dip":["lateral core",1,0],"Bird dog":["anti extension",1,0],"Bench back extension (hip hinge)":["hip extension",2,0],"Lumbar extension machine":["back extension",1,1],"Reverse hyperextension":["hip extension",2,0],"Low-to-high cable lift":["core rotation",2,0],"Hollow body rock":["anti extension",1,1],"Mountain climber (count reps)":["anti extension",1,0],"Quadruped dumbbell row":["full body pull",2,0]};
// Classify by movement pattern; explicit known names override heuristics for custom movements.
function a80Profile(e){
 const explicit=Object.hasOwn(A80_PROFILES,e.name)&&A80_PROFILES[e.name];
 if(explicit)return {family:explicit[0],demand:explicit[1],iso:!!explicit[2]};
 const n=e.name.toLowerCase().replace(/[-_]/g,' ');
 let p=(family,demand,iso=false)=>({family,demand,iso});
 if(/fly|flies|pec deck|pull apart/.test(n))return p(/reverse|rear|pull apart/.test(n)?'rear delt isolation':'chest fly',1,true);
 if(/lateral raise/.test(n))return p('lateral raise',1,true);
 if(/front raise/.test(n))return p('front raise',1,true);
 if(/skull crusher|triceps? (?:extension|pushdown|kickback)|pushdown/.test(n))return p('triceps extension',1,true);
 if(/shoulder press|overhead press|arnold press|military press|landmine press/.test(n))return p('overhead press',/standing|barbell/.test(n)?4:3);
 if(/bench press|chest press|dumbbell press|push\s*ups?|\bdips?\b|floor press/.test(n))return p('chest press',/barbell/.test(n)?4:/machine|push\s*up/.test(n)?2:3);
 if(/straight arm.*pulldown|pullover/.test(n))return p('lat isolation',1,true);
 if(/pull\s*ups?|chin\s*ups?|pulldown/.test(n))return p('vertical pull',/pulldown/.test(n)?3:4);
 if(/face pull|rear delt.*row/.test(n))return p('rear delt pull',2);
 if(/\brows?\b/.test(n))return p('horizontal pull',/barbell|unsupported/.test(n)?4:/chest supported|machine/.test(n)?2:3);
 if(/wrist|gripper|grip trainer/.test(n))return p('grip',1,true);
 if(/shrug/.test(n))return p('shrug',2,true);
 if(/calf raise/.test(n))return p('calf raise',1,true);
 if(/leg curl|hamstring curl/.test(n))return p('knee flexion',1,true);
 if(/leg extension/.test(n))return p('knee extension',1,true);
 if(/hip abduction|lateral walk/.test(n))return p('hip abduction',1,true);
 if(/hip adduction/.test(n))return p('hip adduction',1,true);
 if(/kickback/.test(n))return p('hip extension',1,true);
 if(/deadlift|good morning/.test(n))return p('hinge',/single leg|dumbbell/.test(n)?3:4);
 if(/hip thrust|glute bridge|pull through|back extension/.test(n))return p('hip extension',2);
 if(/lunge|split squat|step up/.test(n))return p('lunge',3);
 if(/squat|leg press/.test(n))return p('squat',/barbell/.test(n)?4:3);
 if(/hammer curl|reverse.*curl/.test(n))return p('neutral curl',1,true);
 if(/curl/.test(n))return p('elbow flexion',1,true);
 if(/crunch|twist|woodchop|pallof|side bend|dead bug/.test(n))return p('core '+(/twist|woodchop/.test(n)?'rotation':'control'),1,true);
 return p('muscle '+dominantMuscle(e),e.kind?1:2,!!e.kind);
}
// Include prior custom exercises in a relevant split, based on their largest contribution.
// Explicit full-body movements stay in Custom. Custom always shows the entire library.
function a80Pool(split){
 if(split==='Custom')return all();
 return all().filter(e=>e.day===split||e.day==='Custom'&&groups[split]?.includes(dominantMuscle(e))&&!a80Profile(e).family.startsWith('full body'));
}
// Extra estimated synergist/bracing fatigue is for ranking only, not saved recovery or XP.
// Keep the app's pre-existing fatigue overrides.
function a80Fatigue(e){
 const w={...fatigue(e)},p=a80Profile(e),add=(i,v)=>w[i]=Math.max(w[i]||0,v),n=e.name.toLowerCase();
 if(p.family==='chest press'){add(1,.15);add(4,.2);if(/push.?up/.test(n))add(12,.12)}
 if(p.family==='overhead press'){add(1,.3);add(2,.15);add(4,.2);if(/standing|military|barbell/.test(n))add(12,.15)}
 if(['vertical pull','horizontal pull'].includes(p.family)){add(6,.15);add(13,.12);add(7,.15);if(p.family==='horizontal pull'&&p.demand===4){add(16,.3);add(12,.2)}}
 if(p.family==='hinge'){add(16,.3);add(12,.18);if(!/good morning/.test(n))add(7,.15)}
 if(p.family==='squat'&&/barbell|front squat|goblet/.test(n)){add(12,.3);add(16,.2)}
 return w;
}
function a80Risk(e,r){
 return Object.entries(a80Fatigue(e)).filter(([i,w])=>w>=.15&&(remain(+i)>0||['Moderate','Severe'].includes(sorenessAt(r,i)))).map(([i])=>+i);
}
function a80Mild(e,r){
 return Object.entries(a80Fatigue(e)).reduce((sum,[i,w])=>sum+(sorenessAt(r,i)==='Mild'?w:0),0);
}
function a80Overlap(w,fat){return Object.entries(w).reduce((s,[i,v])=>s+v*(fat[i]||0),0)}
function a80Sequence(pool,prio,initial,readiness){
 const r=readiness||planningReadiness(),pending=pool.slice(),fat=initial?initial.slice():M.map(()=>0),out=[],notes=Object.create(null);
 let previous=null;
 while(pending.length){
  const safe=pending.filter(e=>!a80Risk(e,r).length);
  const candidates=safe.length?safe:pending;
  const first=out.length===0;
  let priorityFirst=false,eligible=candidates;
  // Explicit priority: an effective compound targeting it first, or direct isolation
  // when no such compound exists. A flagged exercise never displaces a ready one.
  if(first&&prio>=0&&(!initial||(initial[prio]||0)<.55)){
   const compound=candidates.filter(e=>!a80Profile(e).iso&&(e.weights[prio]||0)>=.45);
   const direct=candidates.filter(e=>a80Profile(e).iso&&(e.weights[prio]||0)>=.7);
   const targeted=compound.length?compound:direct.length?direct:candidates.filter(e=>(e.weights[prio]||0)>=.3);
   if(targeted.length){eligible=targeted;priorityFirst=true}
  }
  if(!priorityFirst){const compounds=candidates.filter(e=>!a80Profile(e).iso);eligible=compounds.length?compounds:candidates;}
  const score=e=>{
   const p=a80Profile(e),f=a80Fatigue(e),overlap=a80Overlap(f,fat);
   const recent=previous?a80Overlap(f,a80Fatigue(previous)):0;
   return 2.2*p.demand+(e.weights[prio]||0)*(priorityFirst?6:2)-overlap*(p.iso?1.25:2.1)-recent*2.4-a80Mild(e,r)*2.2;
  };
  const e=eligible.slice().sort((a,b)=>score(b)-score(a))[0],p=a80Profile(e),f=a80Fatigue(e);
  pending.splice(pending.indexOf(e),1);
  const shared=Object.keys(f).map(Number).filter(i=>f[i]>=.15&&fat[i]>=.55);
  const warning=a80Risk(e,r);
  const reasons=[priorityFirst?'Selected muscle priority first.':p.iso?'Accessory or direct muscle work.':'Compound work before isolation; complexity and fatigue considered.'];
  if(priorityFirst&&p.iso&&pending.some(x=>!a80Profile(x).iso&&a80Overlap(f,a80Fatigue(x))>=.15))reasons.push('May reduce performance in later overlapping compounds.');
  if(warning.length)reasons.push('Recovery/readiness flag: '+warning.map(i=>M[i]).join(', ')+'. Consider omitting or modifying this exercise; timer estimates are not clearance to train.');
  else if(shared.length)reasons.push('Overlap with earlier work: '+shared.map(i=>M[i]).join(', ')+'. Rest and adjust load as needed.');
  else if(previous)reasons.push('Little accumulated fatigue in its main muscles.');
  if(a80Mild(e,r)>0)reasons.push('Mild soreness reported in involved muscles.');
  notes[e.name]=reasons.join(' ');
  out.push(e);for(const [i,w] of Object.entries(f))fat[i]+=3*w;previous=e;
 }
 return {out,notes};
}
// Recommend a diverse pool from estimated deficits. Never change the target or stored volume.
function a80Suggest(split,prio,r,vol,limit=6){
 const v=vol.slice(),pending=a80Pool(split).filter(e=>!a80Risk(e,r).length),chosen=[],families=new Map(),mains=new Map();
 while(pending.length&&chosen.length<limit){
  const score=e=>{
   const p=a80Profile(e);
   let benefit=0;
   for(const [i,w] of Object.entries(e.weights)){
    const deficit=Math.max(0,target(+i)-v[i]);
    if(deficit>0)benefit+=w*Math.min(1,deficit/3)*(+i===prio?1.65:1)*(sorenessAt(r,i)==='Mild'?.7:1);
   }
   const familyCount=families.get(p.family)||0,mainCount=mains.get(dominantMuscle(e))||0;
   const mainPatterns=split==='Push'?['chest press','overhead press']:split==='Pull'?['horizontal pull','vertical pull']:split==='Legs'?['squat','hinge','lunge','knee flexion']:['chest press','overhead press','horizontal pull','vertical pull','squat','hinge'];
   // Favor an uncovered foundational movement if it still contributes to a weekly gap.
   const coverage=mainPatterns.includes(p.family)&&!familyCount?1.36:1;
   const compoundCount=chosen.filter(x=>!a80Profile(x).iso).length;
   const heavyCount=chosen.filter(x=>a80Profile(x).demand>=4).length;
   const sessionLoad=(compoundCount>=3&&!p.iso?.72:1)*(heavyCount>=2&&p.demand>=4?.6:1);
   return benefit*coverage*sessionLoad*(chosen.length===0&&!p.iso?1.16:1)*Math.pow(.42,familyCount)*Math.pow(.83,mainCount);
  };
  const best=pending.slice().sort((a,b)=>score(b)-score(a))[0];
  if(score(best)<=0)break;
  pending.splice(pending.indexOf(best),1);chosen.push(best);
  const family=a80Profile(best).family,main=dominantMuscle(best);
  families.set(family,(families.get(family)||0)+1);mains.set(main,(mains.get(main)||0)+1);
  for(const [i,w] of Object.entries(best.weights))v[i]+=3*effectiveWeight(best.weights,w);
 }
 return chosen;
}

// Preferred resistance mode for unlogged exercises; existing logged mode takes precedence.
function a80BodyweightDefault(n){return /push.?up|pull.?up|chin.?up|\bdips?\b|body.?weight|walking lunge|inverted row|nordic hamstring curl|sliding hamstring curl|ab wheel rollout|stability ball rollout|\breverse crunch\b|\bhanging.*raise\b|bicycle crunch|side plank hip dip|bird dog|hollow body rock|mountain climber|\bdead bug\b|\bab crunch\b/.test(n.toLowerCase())}
