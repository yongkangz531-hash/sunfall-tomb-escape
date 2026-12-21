// SUNFALL TOMB — endings.js : 2 endings (escape / secret), stars from time + hints
window.endingFor = function(state){
  const secret = state.items.includes('gem') && state.items.includes('prism') && state.items.includes('dawn-seal')
    && state.hintsUsed<=2 && state.secondsLeft>180;
  const stars = state.hintsUsed===0 && state.secondsLeft>360 ? 3 : (state.hintsUsed<=3 ? 2 : 1);
  return { secret, stars,
    title: secret ? '🌅 SECRET ENDING — DAWN KEEPER' : '☀ YOU ESCAPED!',
    body: secret
      ? 'Gem, prism and dawn seal align in the gate. The tomb does not collapse — it opens, politely, and hands you the sunrise. You are the first Dawn Keeper in 3,000 years.'
      : 'The eclipse gate rolls aside and daylight floods in. Behind you, sand seals the Sunfall Tomb for another 3,000 years. You made it out alive.' };
};
window.renderEnding = function(state){
  const e=window.endingFor(state);
  return '<h2>'+e.title+'</h2><p>'+e.body+'</p>'
    +'<p style="font-size:34px;text-align:center;margin:12px 0">'+'★'.repeat(e.stars)+'☆'.repeat(3-e.stars)+'</p>'
    +'<p style="text-align:center">Score <b>'+state.score+'</b> · Time left <b>'+Math.floor(state.secondsLeft/60)+':'+String(state.secondsLeft%60).padStart(2,'0')+'</b> · Hints used <b>'+state.hintsUsed+'</b></p>'
    +'<p style="text-align:center;margin-top:14px"><button onclick="restartGame()">↻ PLAY AGAIN</button></p>';
};
