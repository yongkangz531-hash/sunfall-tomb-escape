// SUNFALL TOMB — main.js : state machine, input, timer/score, panels, save, shot states
(function(){
const SAVE_KEY='sunfall-tomb-save-v1';
let state=fresh();
function fresh(){ return {room:0,step:0,unlocked:0,items:[],journal:[],score:0,hintsUsed:0,
  secondsLeft:720,paused:false,over:false,started:Date.now()}; }
function save(){ try{localStorage.setItem(SAVE_KEY,JSON.stringify(state));}catch(e){} }
function $(id){return document.getElementById(id);}
function fmt(s){return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}

function refresh(){
  const step=window.STEPS[state.step];
  $('timer').textContent=fmt(Math.max(0,state.secondsLeft));
  $('score').textContent=state.score;
  $('chamber').textContent=(state.room+1)+'/6';
  $('puzzle').textContent=Math.min(state.step+1,18)+'/18';
  $('objectiveText').innerHTML = state.over ? '☀ <b>YOU ESCAPED THE SUNFALL TOMB!</b>'
    : '🎯 NEXT: <b>'+step.obj+'</b> &nbsp;·&nbsp; Chamber '+(step.room+1)+' of 6';
  window.renderInventory(state);
}
function say(m){ $('msg').textContent=m; }
window.closePanel=function(){ $('panel').classList.add('hidden'); };
function openPanel(html){ const p=$('panel'); p.innerHTML=html; p.classList.remove('hidden'); }
window.goRoom=function(i){ if(i<=state.unlocked){ state.room=i; window.SFX.click();
  say(window.ROOMS[i].name+' — '+window.ROOMS[i].blurb); closePanel(); refresh(); save(); } };
window.restartGame=function(){ state=fresh(); closePanel();
  say('Sand is pouring in! Click the glowing sun-disc — now!'); refresh(); save(); };

function completeStep(){
  const step=window.STEPS[state.step];
  if(step.item && !state.items.includes(step.item)) state.items.push(step.item);
  if(step.clue) state.journal.push(step.clue);
  state.step++; state.score+=250;
  const next=window.STEPS[state.step];
  if(next && next.room>state.unlocked){ state.unlocked=next.room; }
  if(next && next.room!==state.room && step.room!==next.room){ /* stay; player walks via map or door click */ }
  say(step.msg); closePanel();
  if(state.step>=18){ state.over=true; state.score+=state.secondsLeft;
    window.SFX.win(); openPanel(window.renderEnding(state)); }
  else window.SFX.unlock();
  refresh(); save();
}

function openCodePanel(step){
  if(step.panel==='keypad'){
    let entered='';
    openPanel('<button class="close" onclick="closePanel()">✕</button><h2>⌨ KEYPAD LOCK</h2>'
      +'<p>Three digits. The clue was carved in plain sight in Chamber 1.</p><div id="codeout">_ _ _</div>'
      +'<div class="keypad">'+[1,2,3,4,5,6,7,8,9,'⌫',0,'⏎'].map(k=>'<button data-k="'+k+'">'+k+'</button>').join('')+'</div>');
    document.querySelectorAll('.keypad button').forEach(b=>b.onclick=()=>{
      const k=b.dataset.k; window.SFX.click();
      if(k==='⌫') entered=entered.slice(0,-1);
      else if(k==='⏎'){ if(entered===step.code) completeStep();
        else { window.SFX.wrong(); say('BUZZ! Wrong code. Journal [J] holds the carved numbers.'); entered=''; } }
      else if(entered.length<3) entered+=k;
      $('codeout').textContent=(entered+'___').slice(0,3).split('').join(' ');
    });
  } else {
    const dials=[0,0,0];
    const draw=()=>{ openPanel('<button class="close" onclick="closePanel()">✕</button><h2>☀ '+(step.room===5?'ECLIPSE':'PLANET')+' DIAL</h2>'
      +'<p>Set three rings, then pull the lever. Codes live in your clue journal [J].</p>'
      +'<div class="dialrow">'+dials.map((d,i)=>'<div class="dial"><div class="num">'+d+'</div>'
        +'<button data-i="'+i+'">▲ +1</button></div>').join('')+'</div>'
      +'<p style="text-align:center"><button id="lever" style="font-size:19px;padding:14px 26px">⚙ PULL THE LEVER</button></p>');
      document.querySelectorAll('.dial button').forEach(b=>b.onclick=()=>{
        dials[+b.dataset.i]=(dials[+b.dataset.i]+1)%10; window.SFX.click(); draw(); });
      $('lever').onclick=()=>{ if(dials.join('')===step.code) completeStep();
        else { window.SFX.wrong(); say('GRIND… the rings reject '+dials.join('-')+'. Check the journal [J].'); } };
    };
    draw();
  }
}

function clickSpot(id){
  if(state.over||state.paused) return;
  const step=window.STEPS[state.step];
  if(step && step.room===state.room && step.spot===id){
    if(step.panel) openCodePanel(step); else { window.SFX.pickup(); completeStep(); }
    return;
  }
  window.SFX.click();
  if(step && step.room!==state.room){
    say('Your next puzzle is in '+window.ROOMS[step.room].name+'. Press MAP [M] to walk there.');
    state.room=step.room; refresh(); return;
  }
  const room=window.ROOMS[state.room];
  const spot=room.spots.find(s=>s[0]===id);
  say((spot?spot[1]:id)+': '+(step?('not yet — first: '+step.obj):''));
  state.score=Math.max(0,state.score-10); refresh();
}

$('scene').addEventListener('click',e=>{
  const r=e.target.getBoundingClientRect();
  const x=(e.clientX-r.left)*1280/r.width, y=(e.clientY-r.top)*720/r.height;
  const room=window.ROOMS[state.room];
  let best=null,bd=1e9;
  room.spots.forEach(s=>{ const d=Math.hypot(x-s[2],y-s[3]); if(d<s[4]+26&&d<bd){bd=d;best=s[0];} });
  if(best) clickSpot(best);
  else say('Nothing there but hot stone. Follow the red objective banner ↑');
});

function hint(){ if(state.over) return; state.hintsUsed++; state.score=Math.max(0,state.score-150);
  say('💡 HINT: '+window.HINTS[state.step]+'  (−150)'); refresh(); save(); }
$('btnMap').onclick=()=>{window.SFX.click();openPanel(window.renderMap(state));};
$('btnJournal').onclick=()=>{window.SFX.click();openPanel(window.renderJournal(state));};
$('btnHint').onclick=hint;
$('btnPause').onclick=e=>{ state.paused=!state.paused; e.target.textContent=state.paused?'▶ RESUME':'⏸ PAUSE';
  say(state.paused?'Paused. The sand waits… briefly.':'Go! The sand does not wait!'); };
$('btnSound').onclick=e=>{ e.target.textContent=window.SFX.toggle()?'🔊 SOUND':'🔇 MUTED'; };
$('btnRestart').onclick=()=>window.restartGame();
document.addEventListener('keydown',e=>{
  const k=e.key.toLowerCase();
  if(k==='m') $('btnMap').click(); else if(k==='j') $('btnJournal').click();
  else if(k==='h') hint(); else if(k==='p'||k===' ') { e.preventDefault(); $('btnPause').click(); }
  else if(k==='escape') closePanel();
  else if(k>='1'&&k<='6') window.goRoom(+k-1);
});

// Screenshot states: real game states via the same rendering code (?shot=cover|map|inventory|puzzle)
function applyShot(name){
  const give=n=>{ for(let i=0;i<n;i++){ const s=window.STEPS[i];
    if(s.item&&!state.items.includes(s.item)) state.items.push(s.item);
    if(s.clue) state.journal.push(s.clue); }
    state.step=n; state.score=n*250; state.unlocked=Math.min(5,Math.floor(n/3)); };
  if(name==='cover'){ give(1); state.room=0; state.secondsLeft=695;
    say('CLUNK! The sun-disc turns — brass scarab found! Sand still rising…'); }
  else if(name==='map'){ give(8); state.room=2; state.secondsLeft=560; openPanel(window.renderMap(state));
    say('Chamber 3 — Flooded Cistern. Water rising. Map open: 6 chambers.'); }
  else if(name==='inventory'){ give(11); state.room=3; state.secondsLeft=470; openPanel(window.renderJournal(state));
    say('Mirror Observatory — clue journal + inventory open.'); }
  else if(name==='puzzle'){ give(17); state.room=5; state.secondsLeft=310;
    openCodePanel(window.STEPS[17]); say('Final lock: set the Eclipse Dial and pull the lever!'); }
}
const shot=new URLSearchParams(location.search).get('shot');
if(shot) applyShot(shot);
else { try{ const saved=JSON.parse(localStorage.getItem(SAVE_KEY));
  if(saved && saved.step>0 && saved.step<18){ state=saved; say('Welcome back — the sand kept rising. Objective banner ↑'); } }catch(e){} }

refresh();
setInterval(()=>{ if(!state.paused&&!state.over&&!shot){ state.secondsLeft--;
  if(state.secondsLeft===60) say('⚠ ONE MINUTE! The tomb is sealing!');
  if(state.secondsLeft<=0){ state.over=true; say('The sand wins this time. Press RESTART and run it faster!');
    openPanel('<h2>⏳ BURIED… THIS TIME</h2><p>The Sunfall Tomb seals shut. Your clues survive in the journal — restart and use them.</p><p style="text-align:center;margin-top:14px"><button onclick="restartGame()">↻ TRY AGAIN</button></p>'); }
  refresh(); } },1000);
(function loop(){ window.drawScene(state); requestAnimationFrame(loop); })();
window.__sunfallState=()=>state;
})();
