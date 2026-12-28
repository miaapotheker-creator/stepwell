const routine=[['Morning calf stretch','3 × 30 seconds each side','8:00 AM'],['Foot roll','5 minutes · frozen bottle or ball','9:00 AM'],['Low-impact movement','10–20 minutes · bike or swim','12:00 PM'],['Strength practice','2 sets · slow and controlled','5:00 PM'],['Evening recovery','Ice and gentle stretch','8:00 PM']];
const key='stepwell-state-v1'; const saved=JSON.parse(localStorage.getItem(key)||'{}');
const state={pain:saved.pain??3,tasks:saved.tasks??Array(routine.length).fill(false),checkin:saved.checkin??false,history:saved.history??[]};
const $=s=>document.querySelector(s); const $$=s=>document.querySelectorAll(s);
function persist(){localStorage.setItem(key,JSON.stringify(state)); render(); window.stepwellState=state; window.stepwellRender=render; window.syncStepwell?.();}
function render(){
  $('#painSlider').value=state.pain; $('#painValue').textContent=state.pain;
  $$('.pain-tags button').forEach(b=>b.classList.toggle('selected',Number(b.dataset.pain)===state.pain));
  $('#routineList').innerHTML=routine.map((r,i)=>`<div class="routine-item ${state.tasks[i]?'done':''}"><button class="check" data-task="${i}" aria-label="${state.tasks[i]?'Undo':'Complete'} ${r[0]}"></button><div><span class="routine-title">${r[0]}</span><span class="routine-detail">${r[1]}</span></div><span class="task-time">${r[2]}</span></div>`).join('');
  const complete=state.tasks.filter(Boolean).length; $('#taskProgress').textContent=`${complete} of ${routine.length}`; $('#completion').textContent=`${Math.round(complete/routine.length*100)}%`;
  $('#streak').textContent=state.history.length+(state.checkin?1:0); $('#painTrend').textContent=state.history.length>1?(state.pain<state.history[state.history.length-1]?'↓ Better':state.pain>state.history[state.history.length-1]?'↑ Higher':'→ Same'):'—';
  $$('.check').forEach(b=>b.onclick=()=>{state.tasks[Number(b.dataset.task)]=!state.tasks[Number(b.dataset.task)];persist();});
}
const today=new Date(); $('#todayDate').textContent=today.toLocaleDateString('en-US',{month:'short',day:'numeric'}); $('#painSlider').oninput=e=>{state.pain=Number(e.target.value);$('#painValue').textContent=state.pain};
$$('.pain-tags button').forEach(b=>b.onclick=()=>{state.pain=Number(b.dataset.pain);render()});
$('#saveCheckin').onclick=()=>{if(!state.checkin){state.history.push(state.pain);state.checkin=true;}persist(); toast('Check-in saved — keep going 🌿');};
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}
$('#planBtn').onclick=()=>$('#planDialog').showModal(); $('#closePlan').onclick=()=>$('#planDialog').close(); $('#settingsBtn').onclick=()=>$('#settingsDialog').showModal(); $('#closeSettings').onclick=()=>$('#settingsDialog').close(); $('#closeSettings2').onclick=()=>$('#settingsDialog').close();
$('#lastRun').value=saved.lastRun||''; $('#lastRun').onchange=e=>{saved.lastRun=e.target.value;localStorage.setItem(key,JSON.stringify({...state,lastRun:e.target.value}));updateDays();window.syncStepwell?.();};
function updateDays(){const val=$('#lastRun').value;if(!val){$('#daysSince').textContent='—';return}const d=Math.max(0,Math.floor((new Date()-new Date(`${val}T00:00:00`))/86400000));$('#daysSince').textContent=d;} window.updateDays=updateDays; updateDays();
$('#ptBtn').onclick=()=>$('#ptDialog').showModal(); $('#closePt').onclick=()=>$('#ptDialog').close();
$$('.bottom-nav button').forEach(b=>b.onclick=()=>{ $$('.bottom-nav button').forEach(x=>x.classList.remove('active'));b.classList.add('active'); if(b.dataset.tab!=='home') toast(`${b.textContent.trim()} section coming next`);});
window.stepwellState=state; window.stepwellRender=render; render();
