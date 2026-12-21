// SUNFALL TOMB — inventory.js : found-item inventory bar (always visible, bottom-left)
window.ITEMS = {
 'scarab':['🪲','BRASS SCARAB'],'crank':['⚙️','BRONZE CRANK'],'torch':['🔥','TORCH'],
 'gem':['💎','GREEN GEM'],'ankh':['☥','ANKH KEY'],'rope':['🪢','ROPE'],
 'gear':['⚙️','LOOSE GEAR'],'lens-key':['🔑','LENS-KEY'],'star-map':['🗺️','STAR MAP 3·1·4'],
 'prism':['🔺','PRISM'],'ember':['🌋','EMBER'],'tongs':['🗜️','TONGS'],
 'hot-key':['♨️','HOT KEY'],'sun-key':['☀️','SUN KEY'],'moon-key':['🌙','MOON KEY'],
 'eclipse-token':['🌑','ECLIPSE TOKEN'],'dawn-seal':['🌅','DAWN SEAL'],
};
window.renderInventory = function(state){
  const el=document.getElementById('slots'); el.innerHTML='';
  const owned=state.items.slice(-8);
  for(let i=0;i<8;i++){
    const d=document.createElement('div'); const id=owned[i];
    if(id && window.ITEMS[id]){ d.className='slot full'; d.title=window.ITEMS[id][1];
      d.innerHTML='<i>'+window.ITEMS[id][0]+'</i>'+window.ITEMS[id][1]; }
    else { d.className='slot'; d.innerHTML='<i>·</i>empty'; }
    el.appendChild(d);
  }
};
