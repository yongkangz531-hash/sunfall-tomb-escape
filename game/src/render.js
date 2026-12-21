// SUNFALL TOMB — render.js : canvas scenes. One room, one frame, one huge prop,
// danger visibly happening (sand / water / magma / eclipse), labelled hotspots.
(function(){
const cv=document.getElementById('scene'), g=cv.getContext('2d');
function rr(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
function txt(s,x,y,size,color,align,weight){g.font=(weight||800)+' '+size+'px Verdana';g.textAlign=align||'center';g.fillStyle=color;g.fillText(s,x,y);}
function circle(x,y,r,fill){g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=fill;g.fill();}
function ring(x,y,r,color,w){g.beginPath();g.arc(x,y,r,0,7);g.strokeStyle=color;g.lineWidth=w;g.stroke();}

function backdrop(room,t){
  const grad=g.createLinearGradient(0,0,0,720); grad.addColorStop(0,room.sky[0]); grad.addColorStop(0.62,room.wall); grad.addColorStop(1,'#0a0f14');
  g.fillStyle=grad; g.fillRect(0,0,1280,720);
  // stone block wall
  g.strokeStyle='rgba(255,255,255,0.10)'; g.lineWidth=2;
  for(let y=150;y<620;y+=64){g.beginPath();g.moveTo(0,y);g.lineTo(1280,y);g.stroke();}
  for(let x=40;x<1280;x+=128){g.beginPath();g.moveTo(x,150);g.lineTo(x,620);g.stroke();}
  // pillars
  [70,1130].forEach(x=>{ const pg=g.createLinearGradient(x,0,x+80,0); pg.addColorStop(0,'#78350f');pg.addColorStop(.5,'#d97706');pg.addColorStop(1,'#78350f');
    g.fillStyle=pg; rr(x,140,80,500,10); g.fill(); g.fillStyle='#ffd34d'; g.fillRect(x-8,140,96,26); g.fillRect(x-8,606,96,26);
    txt('☀',x+40,300,44,'rgba(255,240,180,.85)'); txt('☥',x+40,430,40,'rgba(255,240,180,.7)'); });
  // floor
  const fg=g.createLinearGradient(0,610,0,720); fg.addColorStop(0,'#92400e'); fg.addColorStop(1,'#451a03');
  g.fillStyle=fg; g.fillRect(0,618,1280,102);
  g.strokeStyle='rgba(255,211,77,.35)'; for(let x=0;x<1280;x+=110){g.beginPath();g.moveTo(x,618);g.lineTo(x-40,720);g.stroke();}
  // torch glow pools
  [[210,240],[1070,240]].forEach(p=>{ const rg=g.createRadialGradient(p[0],p[1],5,p[0],p[1],190);
    rg.addColorStop(0,'rgba(255,190,60,.55)'); rg.addColorStop(1,'rgba(255,190,60,0)');
    g.fillStyle=rg; g.fillRect(p[0]-190,p[1]-190,380,380);
    circle(p[0],p[1],13+Math.sin(t*9+p[0])*3,'#ffb020'); circle(p[0],p[1]+4,7,'#fff3c4'); });
  txt(room.name,640,172,25,'#ffffff','center',900);
  txt('⚠ '+room.danger,640,198,16,room.accent,'center',900);
}

function danger(room,t,step){
  const idx=window.ROOMS.indexOf(room);
  if(idx===0){ // rising sand + falling streams
    const h=125+Math.min(step,3)*22;
    g.fillStyle='#e8b64c'; g.beginPath(); g.moveTo(0,720);
    for(let x=0;x<=1280;x+=80) g.lineTo(x,720-h+Math.sin(x*0.02+t)*10);
    g.lineTo(1280,720); g.closePath(); g.fill();
    g.fillStyle='rgba(255,220,130,.9)';
    for(let i=0;i<90;i++){ const x=(i*149)%1280, y=150+((i*97+t*260)%470); g.fillRect(x,y,3,9); }
    txt('▲ SAND RISING ▲',300,640,20,'#7c2d12','center',900);
  }
  if(idx===2){ const h=120+Math.sin(t*1.4)*10;
    g.fillStyle='rgba(14,116,233,.78)'; g.beginPath(); g.moveTo(0,720);
    for(let x=0;x<=1280;x+=64) g.lineTo(x,720-h+Math.sin(x*0.03+t*3)*9);
    g.lineTo(1280,720); g.closePath(); g.fill();
    txt('≈ WATER RISING ≈',330,655,20,'#e0f2fe','center',900); }
  if(idx===4){ g.fillStyle='rgba(249,115,22,.9)';
    for(let i=0;i<70;i++){ const x=(i*173)%1280, y=720-((i*61+t*130)%430); circle(x,y,3+(i%4),'rgba(255,170,60,.9)'); }
    const mg=g.createLinearGradient(0,640,0,720); mg.addColorStop(0,'#f97316'); mg.addColorStop(1,'#dc2626');
    g.fillStyle=mg; g.fillRect(0,655,1280,65); txt('MAGMA',300,695,20,'#fff7ed','center',900); }
  if(idx===3||idx===5){ g.fillStyle='#fff';
    for(let i=0;i<110;i++){ const x=(i*211)%1280,y=150+((i*89)%440); g.globalAlpha=.35+((i*7)%10)/16; g.fillRect(x,y,3,3);} g.globalAlpha=1; }
  if(idx===1){ for(let i=0;i<26;i++){ const x=180+((i*167+t*36*(i%3+1))%920), y=560+((i*53)%90);
    circle(x,y,9,'#14532d'); circle(x-8,y-4,4,'#a3e635'); circle(x+8,y-4,4,'#a3e635'); } }
}

function prop(room,t,state){
  const cx=640, cy=350;
  if(room.prop==='sun-disc'){
    for(let i=0;i<12;i++){ const a=t*0.25+i*Math.PI/6;
      g.strokeStyle='#ffd34d'; g.lineWidth=13; g.beginPath();
      g.moveTo(cx+Math.cos(a)*118,cy+Math.sin(a)*118); g.lineTo(cx+Math.cos(a)*158,cy+Math.sin(a)*158); g.stroke(); }
    const sg=g.createRadialGradient(cx-40,cy-40,10,cx,cy,120);
    sg.addColorStop(0,'#fff7cf'); sg.addColorStop(.55,'#ffd34d'); sg.addColorStop(1,'#d97706');
    circle(cx,cy,118,sg); ring(cx,cy,92,'#92400e',7); ring(cx,cy,58,'#b45309',5);
    txt('☀',cx,cy+34,96,'#92400e'); txt('CLICK ME',cx,cy+148,17,'#ffffff','center',900);
  } else if(room.prop==='scarab'){
    circle(cx,cy,104,'#065f46'); ring(cx,cy,104,'#a3e635',8);
    g.fillStyle='#10b981'; g.beginPath(); g.ellipse(cx,cy+8,62,80,0,0,7); g.fill();
    circle(cx,cy-82,30,'#059669'); txt('🪲',cx,cy+34,92,'#ecfccb');
    [-1,1].forEach(s=>{for(let i=0;i<3;i++){g.strokeStyle='#a3e635';g.lineWidth=8;g.beginPath();
      g.moveTo(cx+s*58,cy-30+i*44);g.lineTo(cx+s*112,cy-52+i*52);g.stroke();}});
    txt('KEYPAD DOOR',cx,cy+140,18,'#ecfccb','center',900);
  } else if(room.prop==='waterwheel'){
    ring(cx,cy,112,'#b45309',18); ring(cx,cy,66,'#92400e',10);
    for(let i=0;i<8;i++){ const a=t*0.7+i*Math.PI/4;
      g.strokeStyle='#d97706'; g.lineWidth=11; g.beginPath();
      g.moveTo(cx,cy); g.lineTo(cx+Math.cos(a)*112,cy+Math.sin(a)*112); g.stroke();
      g.fillStyle='#0ea5e9'; rr(cx+Math.cos(a)*112-17,cy+Math.sin(a)*112-13,34,26,6); g.fill(); }
    circle(cx,cy,30,'#ffd34d'); txt('⚙',cx,cy+13,36,'#7c2d12');
  } else if(room.prop==='telescope'){
    ring(cx,cy,108,'#7c3aed',10); circle(cx,cy,100,'rgba(76,29,149,.55)');
    ['☿','♀','⊕','♂','♃'].forEach((s,i)=>{ const a=t*0.3+i*1.256;
      circle(cx+Math.cos(a)*72,cy+Math.sin(a)*72,21,'#e9d5ff'); txt(s,cx+Math.cos(a)*72,cy+Math.sin(a)*72+8,22,'#4c1d95'); });
    txt('3 · 1 · 4',cx,cy+12,40,'#ffffff','center',900); txt('PLANET DIAL',cx,cy+140,18,'#e9d5ff','center',900);
  } else if(room.prop==='forge'){
    const fg=g.createRadialGradient(cx,cy,8,cx,cy,125);
    fg.addColorStop(0,'#fff7ed'); fg.addColorStop(.45,'#f97316'); fg.addColorStop(1,'#7f1d1d');
    circle(cx,cy,112,fg); ring(cx,cy,112,'#431407',12);
    for(let i=0;i<9;i++){ const a=i*0.7+t*1.6; circle(cx+Math.cos(a)*62,cy+Math.sin(a)*62,10,'rgba(255,240,180,.9)'); }
    txt('🔥',cx,cy+36,88,'#fff'); txt('FORGE HEART',cx,cy+142,18,'#ffedd5','center',900);
  } else if(room.prop==='eclipse'){
    circle(cx,cy,112,'#facc15'); circle(cx+34+Math.sin(t*0.5)*10,cy-12,98,'#111827');
    ring(cx,cy,124,'rgba(253,230,138,.85)',6);
    txt('🌑',cx-52,cy+22,54,'#fff'); txt('ECLIPSE DIAL',cx,cy+148,19,'#fde68a','center',900);
    txt('EXIT → DAYLIGHT',cx,612,22,'#ffffff','center',900);
  }
}

const SPOT_ICONS={'sand-pile':'▲','scarab-niche':'🪲','bronze-door':'🚪','wall-carving':'7·2·4',
 'emerald-beetle':'🪲','oil-lamp':'🪔','stone-sarcophagus':'⚰','vine-grate':'🌿','keypad':'⌨',
 'brass-valve':'☥','floating-crate':'📦','drain-grate':'▦','rope-pulley':'🪢',
 'mirror-array':'🪞','telescope':'🔭','star-chart':'✦','crystal-lens':'💎',
 'bellows':'💨','anvil':'⚒','quench-trough':'💧','coal-cart':'🛒',
 'moon-lock':'🌙','sun-lock':'☀','exit-gate':'🚪','golden-urn':'🏺'};
function hotspots(room,t,state){
  const step=window.STEPS[state.step];
  room.spots.forEach(s=>{
    const [id,label,x,y,r]=s, active=step&&step.spot===id&&step.room===state.room;
    if(SPOT_ICONS[id]){ circle(x,y,Math.min(r*0.5,44),'rgba(3,28,34,.55)');
      txt(SPOT_ICONS[id],x,y+16,42,'#ffffff'); }
    if(active){ const p=1+Math.sin(t*5)*0.07; ring(x,y,r*0.62*p,'#ffffff',5); ring(x,y,r*0.62*p+9,'#ff3b30',4); }
    else ring(x,y,Math.min(r*0.5,44),'rgba(255,255,255,.45)',3);
    g.font='900 14px Verdana'; const w=g.measureText(label).width+22;
    const ly = y>520 ? y-r*0.62-38 : y+r*0.62+10; // bottom-row labels sit above the ring, clear of the HUD
    g.fillStyle=active?'#dc2626':'rgba(3,28,34,.88)'; rr(x-w/2,ly,w,27,13); g.fill();
    g.strokeStyle='#ffe98a'; g.lineWidth=2; rr(x-w/2,ly,w,27,13); g.stroke();
    txt(label,x,ly+19,14,'#ffffff','center',900);
  });
}

window.drawScene=function(state){
  const room=window.ROOMS[state.room], t=performance.now()/1000;
  backdrop(room,t); prop(room,t,state); danger(room,t,state.step); hotspots(room,t,state);
  // progress wall: 18 puzzle pips, top-centre under danger label
  for(let i=0;i<18;i++){ circle(640-17*17+i*34,222,9,i<state.step?'#22c55e':(i===state.step?'#ff3b30':'rgba(255,255,255,.35)')); }
  txt('18 PUZZLES',640,248,12,'rgba(255,255,255,.85)','center',900);
};
})();
