// SUNFALL TOMB — audio.js : WebAudio synth only, no audio files, no network
window.SFX = (function(){
  let ctx=null, enabled=true;
  function tone(freq,dur,type,vol,when){
    if(!enabled) return;
    try{
      ctx = ctx || new (window.AudioContext||window.webkitAudioContext)();
      const t=ctx.currentTime+(when||0), o=ctx.createOscillator(), g=ctx.createGain();
      o.type=type||'sine'; o.frequency.value=freq;
      g.gain.setValueAtTime(vol||0.12,t); g.gain.exponentialRampToValueAtTime(0.001,t+dur);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t+dur);
    }catch(e){}
  }
  return {
    toggle(){ enabled=!enabled; return enabled; },
    click(){ tone(660,0.08,'triangle',0.08); },
    pickup(){ tone(880,0.12,'sine',0.12); tone(1320,0.18,'sine',0.1,0.09); },
    unlock(){ tone(392,0.16,'square',0.06); tone(587,0.16,'square',0.06,0.13); tone(784,0.3,'square',0.07,0.26); },
    wrong(){ tone(160,0.22,'sawtooth',0.07); },
    win(){ [523,659,784,1046].forEach((f,i)=>tone(f,0.35,'triangle',0.12,i*0.16)); },
  };
})();
