/* ==========================================================================
   speech.js — gestion de la voix de Léo (Web Speech API : SpeechSynthesis)
   ========================================================================== */

const Voix = (function(){

  let vocabulaireVoix = [];
  let voixChoisie = null;
  let actif = true; // son activé / désactivé

  // Charge la liste des voix disponibles et choisit une voix française si possible
  function chargerVoix(){
    vocabulaireVoix = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
    if (!vocabulaireVoix.length) return;
    voixChoisie =
      vocabulaireVoix.find(v => v.lang && v.lang.toLowerCase().startsWith('fr') && /fem|female/i.test(v.name)) ||
      vocabulaireVoix.find(v => v.lang && v.lang.toLowerCase().startsWith('fr')) ||
      vocabulaireVoix[0];
  }

  if ('speechSynthesis' in window){
    chargerVoix();
    window.speechSynthesis.onvoiceschanged = chargerVoix;
  }

  /**
   * Fait parler Léo.
   * @param {string} texte - texte à lire
   * @param {function} surFin - callback optionnel appelé à la fin de la lecture
   */
  function parler(texte, surFin){
    if (!actif || !('speechSynthesis' in window) || !texte){
      if (typeof surFin === 'function') surFin();
      return;
    }
    try{
      window.speechSynthesis.cancel(); // stoppe une lecture précédente
      const enonce = new SpeechSynthesisUtterance(texte);
      enonce.lang = 'fr-FR';
      enonce.rate = 0.95;
      enonce.pitch = 1.15;
      if (voixChoisie) enonce.voice = voixChoisie;
      if (typeof surFin === 'function') enonce.onend = surFin;
      window.speechSynthesis.speak(enonce);
    }catch(e){
      if (typeof surFin === 'function') surFin();
    }
  }

  function arreter(){
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }

  function activerSon(valeur){
    actif = valeur;
    if (!valeur) arreter();
  }

  function estActif(){ return actif; }

  return { parler, arreter, activerSon, estActif };
})();
