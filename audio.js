/* ==========================================================================
   audio.js — effets sonores générés avec l'API Web Audio
   (aucun fichier externe requis : le site reste 100% hors-ligne)
   ========================================================================== */

const Audio2 = (function(){

  let contexte = null;
  function obtenirContexte(){
    if (!contexte){
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) contexte = new AC();
    }
    return contexte;
  }

  // Joue une courte note (fréquence, durée en secondes, type d'onde)
  function jouerNote(frequence, duree, type, volume){
    const ctx = obtenirContexte();
    if (!ctx || !Stockage.charger().sonActif) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.value = frequence;
    gain.gain.value = volume || 0.12;
    osc.connect(gain);
    gain.connect(ctx.destination);
    const maintenant = ctx.currentTime;
    gain.gain.setValueAtTime(gain.gain.value, maintenant);
    gain.gain.exponentialRampToValueAtTime(0.0001, maintenant + duree);
    osc.start(maintenant);
    osc.stop(maintenant + duree);
  }

  function sonBonneReponse(){
    jouerNote(523.25, .12, 'triangle'); // do
    setTimeout(()=>jouerNote(659.25, .12, 'triangle'), 110); // mi
    setTimeout(()=>jouerNote(783.99, .18, 'triangle'), 220); // sol
  }

  function sonMauvaiseReponse(){
    jouerNote(220, .18, 'sawtooth', .08);
    setTimeout(()=>jouerNote(196, .22, 'sawtooth', .08), 120);
  }

  function sonClic(){
    jouerNote(440, .06, 'square', .05);
  }

  function sonVictoire(){
    [523.25,659.25,783.99,1046.5].forEach((f,i)=>{
      setTimeout(()=>jouerNote(f, .22, 'triangle', .13), i*130);
    });
  }

  function sonBadge(){
    jouerNote(880, .1, 'triangle', .1);
    setTimeout(()=>jouerNote(1108.7, .25, 'triangle', .12), 100);
  }

  return { sonBonneReponse, sonMauvaiseReponse, sonClic, sonVictoire, sonBadge };
})();
