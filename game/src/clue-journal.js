// SUNFALL TOMB — clue-journal.js : every discovered clue, recorded automatically
window.renderJournal = function(state){
  const items = state.journal.length
    ? state.journal.map((c,i)=>'<li><b>Clue '+(i+1)+'.</b> '+c+'</li>').join('')
    : '<li>No clues yet — click the glowing sun-disc!</li>';
  const inv = state.items.map(id=>window.ITEMS[id]?window.ITEMS[id][0]+' '+window.ITEMS[id][1]:id).join(' · ')||'nothing yet';
  return '<button class="close" onclick="closePanel()">✕</button><h2>📓 CLUE JOURNAL</h2>'
    +'<p><b>Carrying:</b> '+inv+'</p><p style="margin:8px 0"><b>Codes found in plain sight:</b> carved 7·2·4 · star map 3·1·4</p><ul>'+items+'</ul>';
};
window.renderMap = function(state){
  const cards = window.ROOMS.map((r,i)=>{
    const open=i<=state.unlocked, done=state.step>= (i+1)*3;
    return '<div class="roomcard'+(open?'':' locked')+'" '+(open?'onclick="goRoom('+i+')"':'')+'>'
      +'<b>'+r.name+(done?' ✓':'')+'</b><span>'+(open?r.blurb:'🔒 Locked — solve the chamber before it.')+'</span>'
      +'<span>⚠ '+r.danger+'</span></div>';
  }).join('');
  return '<button class="close" onclick="closePanel()">✕</button><h2>🗺 CHAMBER MAP — 6 ROOMS</h2>'
    +'<p style="margin-bottom:10px">Puzzle '+(Math.min(state.step+1,18))+'/18 · Score '+state.score+' · Click an open chamber to walk there.</p>'
    +'<div class="mapgrid">'+cards+'</div>';
};
