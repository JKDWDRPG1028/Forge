// Timed martial arts and grip logs. Credit is separate from muscle/conditioning XP.
const F84_ACTIVITIES=Object.freeze({wd:{name:'Wooden Dummy',short:'WD',rate:8},ip:{name:'Iron Palm',short:'IP',rate:5},rice:{name:'Rice Bucket',short:'Grip',rate:8}});
const F84_MEDIA=Object.freeze(['Bean bag','Rock bag','Solid stone','Steel plate']);
const F84_IP_RATES=Object.freeze({'Bean bag':5,'Rock bag':10,'Solid stone':15,'Steel plate':20});
// Prior minutes are deliberately NOT part of the game-event history. No XP,
// activity-day gate, recovery deadline, Hearthmark or token credit is produced.
// Use the exact 0–100 time curve from Path of Mastery v11.
const F85_PRIOR_MAX=1000000000; // Storage/input guard, not a daily training cap.
function f85Prior(activity,owner=S){return owner.martialPrior?.[activity]??0}
function f85TimedSeconds(activity,owner=S){return owner.history.reduce((n,h)=>n+(h.martial?.activity===activity?h.martial.seconds:0),0)}
function f85TotalSeconds(activity,owner=S){return f85TimedSeconds(activity,owner)+f85Prior(activity,owner)*60}
function f85Threshold(l){return 25*l*(l+3)}
function f85Level(min){return Math.min(100,Math.max(0,Math.floor((-3+Math.sqrt(9+4*min/25))/2)))}
function f85Minutes(seconds){return (Math.floor(seconds/60)).toLocaleString()+' min'}
function f85LevelCards(){
 return `<div class="f85-ranks">${['wd','ip'].map(k=>{
  const secs=f85TotalSeconds(k),min=secs/60,l=f85Level(min),need=l===100?0:f85Threshold(l+1)-min;
  const pct=l===100?100:Math.max(0,Math.min(100,100*(min-f85Threshold(l))/(f85Threshold(l+1)-f85Threshold(l))));
  return `<div class="panel f85-rank"><div class="row between"><b>${F84_ACTIVITIES[k].name}</b><span class="f85-level">Level ${l}</span></div><p>${f85Minutes(secs)} lifetime</p><div class="bar" role="progressbar" aria-label="${F84_ACTIVITIES[k].name} level progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.floor(pct)}"><i style="width:${pct}%"></i></div><small>${l===100?'Maximum level':Math.ceil(need).toLocaleString()+' min to Level '+(l+1)}</small><small>Previous: ${f85Prior(k).toLocaleString()} min · Timed: ${f85Minutes(f85TimedSeconds(k))}</small></div>`
 }).join('')}</div>`
}
function f85PriorHTML(){return `<details id="f85PriorEditor"><summary>Add or edit previous training</summary><p><small>Enter your cumulative minutes from outside FORGE. These replace the previous totals below and are added to completed FORGE timer sessions. Do not include sessions already logged here.</small></p><div class="f85-inputs"><label>Wooden Dummy · previous minutes<input id="f85WD" type="number" min="0" step="1" max="${F85_PRIOR_MAX}" inputmode="numeric" value="${f85Prior('wd')}"></label><label>Iron Palm · previous minutes<input id="f85IP" type="number" min="0" step="1" max="${F85_PRIOR_MAX}" inputmode="numeric" value="${f85Prior('ip')}"></label></div><p><small>Previous minutes count toward lifetime training time and training levels only; no Embarkment XP, tokens, game activity days, Hearthmarks or recovery timers. Enter 0 to clear a previous total.</small></p><button type="button" class="primary" onclick="f85SavePrior()">Save previous totals</button></details>`}
function f85ValidPrior(value){return value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).length===2&&Object.hasOwn(value,'wd')&&Object.hasOwn(value,'ip')&&['wd','ip'].every(k=>stInt(value[k],0,F85_PRIOR_MAX))}
function f85SavePrior(){
 const wd=$('f85WD')?.value,ip=$('f85IP')?.value;
 if(wd==null||ip==null||wd.trim()===''||ip.trim()==='')return alert('Enter previous whole minutes for both activities (0 if none).');
 const values={wd:Number(wd),ip:Number(ip)};
 if(!f85ValidPrior(values))return alert('Enter valid nonnegative whole minutes.');
 if(f84Transaction(()=>{if(values.wd||values.ip)S.martialPrior=values;else delete S.martialPrior;})){
  f84Open=true;render();
  for(const id of ['martialTraining','f85History','f85PriorEditor']){const el=$(id);if(el)el.open=true}
 }
}

let f84Pick='wd',f84Medium=F84_MEDIA[0],f84Open=false;
function f84Selection(activity,medium){return Object.hasOwn(F84_ACTIVITIES,activity)&&(activity==='ip'?F84_MEDIA.includes(medium):medium===null)}
function f84Used(history=S.history,today=localDay()){return history.filter(h=>h.martial&&(h.localDate||calendarKey(new Date(h.date)))===today).reduce((s,h)=>s+h.embarkXP,0)}
function f84LogName(h){return F84_ACTIVITIES[h.martial.activity].name}
function f84DayName(h){return h.martial?F84_ACTIVITIES[h.martial.activity].short:h.micro?'Micro':h.day}
function f84Time(seconds){return clock(seconds*1000)}
function f84Rate(activity,medium){return activity==='ip'?F84_IP_RATES[medium]:F84_ACTIVITIES[activity].rate}
function f84Seconds(a=S.martialActive,now=Date.now()){return a?Math.floor((a.elapsedMs+(a.runningSince===null?0:Math.max(0,now-a.runningSince)))/1000):0}
function f84CreditEstimate(seconds,activity,medium){return Math.floor(seconds/60)*f84Rate(activity,medium)}
function f84PickActivity(value){if(S.martialActive||!Object.hasOwn(F84_ACTIVITIES,value))return;f84Open=true;f84Pick=value;render()}
function f84Panel(){
 const a=S.martialActive,activity=a?.activity||f84Pick,info=F84_ACTIVITIES[activity],used=f84Used(),seconds=f84Seconds();
 const status=used+' embarkment XP earned today';
 return `<details id="martialTraining" class="f84-martial" ${a||f84Open?'open':''} ontoggle="f84Open=this.open"><summary>Martial Arts &amp; Grip${a?' · '+info.name+(a.runningSince===null?' (paused)':' (active)'):''}</summary>
 <div class="f84-status"><small>${status}</small></div>
 ${a?`<h3>${info.name}${a.medium?' · '+esc(a.medium):''}</h3><div class="big f84-clock" id="f84Elapsed" aria-label="Elapsed training time">${f84Time(seconds)}</div><small id="f84State">${a.runningSince===null?'Paused':'Running'}</small>
 <div class="row f84-controls"><button onclick="f84PauseResume()">${a.runningSince===null?'Resume':'Pause'}</button><button class="primary" onclick="f84Finish()">Finish &amp; save</button><button onclick="f84Discard()">Discard</button></div>
 <p><small>Counts elapsed time until paused or finished, including while the app is closed. Finish when training ends. Rewards are calculated on the finish date; only full minutes earn XP.</small></p>`:`<div class="f84-picker">${Object.entries(F84_ACTIVITIES).map(([k,v])=>`<button class="${k===activity?'active':''}" aria-pressed="${k===activity}" onclick="f84PickActivity('${k}')"><b>${v.name}</b><small>${k==='ip'?'5–20':v.rate} XP/min</small></button>`).join('')}</div>
 ${activity==='ip'?`<label>Conditioning medium<select id="f84Medium" onchange="f84Medium=this.value;f84Open=true;render()">${F84_MEDIA.map(m=>`<option value="${esc(m)}" ${m===f84Medium?'selected':''}>${esc(m)} · ${F84_IP_RATES[m]} XP/min</option>`).join('')}</select></label><small>These are recording options, not a recommended progression or a safety rating. Avoid striking rigid surfaces; stop if you experience pain, swelling or numbness.</small>`:''}
 <button class="primary f84-start" onclick="f84Start()">Start ${info.name} timer</button><p><small>Only completed full minutes earn game XP. No daily XP ceiling for these activities. Gym and cardio credit retain their existing caps. All logged time is retained. XP is a game reward, not a training target.</small></p>`}
 ${a?'':f85LevelCards()+f85PriorHTML()}
 <div class="f84-recovery"><small>Record forearm soreness in daily readiness; hand symptoms can be noted in the recovery journal. Timed training does not automatically change muscle countdowns.</small><button onclick="go('Recovery')">Recovery journal &amp; readiness</button></div></details>`
}
function f84Transaction(change){
 if(storageBlocked){alert('Storage is blocked. Export a backup and reload before logging.');return false}
 const old=S;try{
  S=JSON.parse(JSON.stringify(S));change();validateBackup(S);save();
  if(lastRaw!==JSON.stringify(S))throw Error('Unable to save. Reload before retrying.');
  return true;
 }catch(e){S=old;alert('Martial training not saved: '+e.message);return false}
}
function f84Start(){
 if(S.active||S.martialActive)return alert('Finish or discard the active training session first.');
 const now=Date.now(),activity=f84Pick,medium=activity==='ip'?f84Medium:null;
 if(!f84Selection(activity,medium))return alert('Choose a valid activity and medium.');
 if(f84Transaction(()=>{if(now<S.settlement.incomeCursor)throw Error('Device clock is earlier than the last world save');S.martialActive={activity,medium,start:now,elapsedMs:0,runningSince:now}})){f84Open=true;render()}
}
function f84PauseResume(){
 const a=S.martialActive;if(!a)return;const now=Date.now();
 if(now<a.start||a.runningSince!==null&&now<a.runningSince)return alert('Device clock moved backwards. Check your clock.');
 if(f84Transaction(()=>{let t=S.martialActive;if(t.runningSince===null){if(now-t.start<t.elapsedMs)throw Error('Device clock moved backwards');t.runningSince=now;}else{t.elapsedMs+=now-t.runningSince;t.runningSince=null}}))render();
}
function f84Discard(){if(!S.martialActive||!confirm('Discard this timer? No time or XP will be recorded.'))return;if(f84Transaction(()=>{S.martialActive=null}))render()}
function f84Finish(){
 const a=S.martialActive;if(!a)return;const now=Date.now(),seconds=f84Seconds(a,now);
 if(now<a.start||a.runningSince!==null&&now<a.runningSince||seconds*1000>now-a.start)return alert('Device clock moved backwards. Check your clock.');
 if(seconds<1)return alert('No elapsed training time yet.');
 if(!confirm('Save '+F84_ACTIVITIES[a.activity].name+' · '+f84Time(seconds)+' as completed training?'))return;
 if(f84Transaction(()=>{
  const t=S.martialActive;if(now<S.settlement.incomeCursor)throw Error('Device clock is earlier than the last world save');
  const amount=f84CreditEstimate(seconds,t.activity,t.medium);
  stAccrue(S.settlement,now,S);
  S.history.push({day:'Martial',kind:F84_ACTIVITIES[t.activity].name,date:now,start:t.start,localDate:localDay(),sets:[],exercises:[],xp:M.map(()=>0),prs:[],complete:false,rotation:false,legBonus:false,recovery:[],readiness:{...currentReadiness()},martial:{activity:t.activity,medium:t.medium,seconds},breakdown:{minutes:Math.floor(seconds/60),setXP:0,prXP:0,durationXP:0,completion:0,rotationXP:0}});
  if(!stInt(amount)||!stInt(S.settlement.xp+amount)||!stInt(S.settlement.eligibleXP+amount))throw Error('XP balance exceeds the supported numeric range');
  const h=S.history.at(-1);h.embarkXP=amount;h.embarkSource='martial';S.settlement.xp+=amount;S.settlement.eligibleXP+=amount;S.martialActive=null;
 })){f84Open=false;go('Progress')}
}
function f84Tick(){let el=$('f84Elapsed');if(el&&S.martialActive)el.textContent=f84Time(f84Seconds())}
function f84Summary(h){return `<p>${f84LogName(h)}${h.martial.medium?' · '+esc(h.martial.medium):''} · ${f84Time(h.martial.seconds)}</p><p>Embarkment credit: ${h.embarkXP} XP</p><small>Timed practice; no muscle XP, conditioning XP, PRs or estimated training recovery added.</small>`}
function f84HistoryHTML(){
 const histories=S.history.filter(h=>h.martial);
 const total=hs=>f84Time(hs.reduce((n,h)=>n+h.martial.seconds,0));
 const prior=f85Prior('wd')+f85Prior('ip');
 return `<details id="f85History"><summary>Martial Arts &amp; Grip · ${histories.length} timed sessions</summary>
 <p>Lifetime training time: ${f84Time(histories.reduce((n,h)=>n+h.martial.seconds,0)+prior*60)} · ${histories.reduce((n,h)=>n+h.embarkXP,0)} embarkment XP earned by timers</p>
 ${f85LevelCards()}${f85PriorHTML()}
 <p><b>Rice Bucket</b> · ${histories.filter(h=>h.martial.activity==='rice').length} timed sessions · ${total(histories.filter(h=>h.martial.activity==='rice'))}</p>
 <details><summary>Iron Palm by medium (timed only)</summary>${F84_MEDIA.map(m=>`<p>${esc(m)} · ${total(histories.filter(h=>h.martial.activity==='ip'&&h.martial.medium===m))}</p>`).join('')}${f85Prior('ip')?`<p><small>Previous practice: ${f85Prior('ip').toLocaleString()} min (medium unspecified)</small></p>`:''}</details>
 <details><summary>Timed session history</summary>${histories.slice().reverse().map(h=>`<p><small>${new Date(h.date).toLocaleString()}</small><br>${f84LogName(h)}${h.martial.medium?' · '+esc(h.martial.medium):''} · ${f84Time(h.martial.seconds)} · ${h.embarkXP} XP</p>`).join('')||'<p>No timed training yet.</p>'}</details></details>`
}
function f84ValidateHistory(h){
 const m=h.martial,b=h.breakdown;
 return h.day==='Martial'&&m&&f84Selection(m.activity,m.medium)&&stInt(m.seconds,1)&&stInt(h.start,1)&&stInt(h.date,h.start)&&m.seconds*1000<=h.date-h.start&&/^\d{4}-\d{2}-\d{2}$/.test(h.localDate)&&h.kind===f84LogName(h)
 &&Array.isArray(h.sets)&&!h.sets.length&&Array.isArray(h.exercises)&&!h.exercises.length&&Array.isArray(h.prs)&&!h.prs.length&&Array.isArray(h.recovery)&&!h.recovery.length
 &&h.xp?.length===18&&h.xp.every(x=>x===0)&&h.micro===undefined&&h.complete===false&&h.rotation===false&&h.legBonus===false
 &&b&&b.minutes===Math.floor(m.seconds/60)&&['setXP','prXP','durationXP','completion','rotationXP'].every(k=>b[k]===0)
 &&h.embarkSource==='martial'&&stInt(h.embarkXP)&&h.embarkXP===f84CreditEstimate(m.seconds,m.activity,m.medium);
}
function f84Validate(v){
 if(v.martialPrior!==undefined&&!f85ValidPrior(v.martialPrior))throw Error("Invalid previous martial arts totals");
 const a=v.martialActive;
 if(a!=null&&(!a||typeof a!=='object'||!f84Selection(a.activity,a.medium)||!stInt(a.start,1)||!stInt(a.elapsedMs)||!(a.runningSince===null||stInt(a.runningSince,a.start)&&a.elapsedMs<=a.runningSince-a.start)||v.active))throw Error('Invalid active martial arts timer');
 for(const h of v.history){
  if(h.martial===undefined&&h.day!=='Martial'&&h.embarkSource!=='martial')continue;
  if(!f84ValidateHistory(h))throw Error('Invalid martial arts history');
 }
}
