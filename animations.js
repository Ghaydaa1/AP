/* ==========================================================================
   animations.js — effets visuels déclenchés en JavaScript (confettis, secousse...)
   ========================================================================== */

const Anim = (function(){

  const COULEURS_CONFETTI = ['#3fa9f5','#58cc02','#ffc93c','#ff9f43','#a56bff','#ff6b6b'];

  // Lance une pluie de confettis pendant quelques secondes
  function confettis(nombre){
    nombre = nombre || 60;
    const conteneur = document.createElement('div');
    conteneur.className = 'confetti-conteneur';
    document.body.appendChild(conteneur);

    for (let i = 0; i < nombre; i++){
      const morceau = document.createElement('div');
      morceau.className = 'confetti';
      morceau.style.left = Math.random()*100 + 'vw';
      morceau.style.background = COULEURS_CONFETTI[Math.floor(Math.random()*COULEURS_CONFETTI.length)];
      morceau.style.animationDuration = (2 + Math.random()*1.8) + 's';
      morceau.style.animationDelay = (Math.random()*0.6) + 's';
      morceau.style.transform = `rotate(${Math.random()*360}deg)`;
      conteneur.appendChild(morceau);
    }
    setTimeout(()=> conteneur.remove(), 4200);
  }

  // Secoue un élément (mauvaise réponse)
  function secouer(element){
    if (!element) return;
    element.classList.remove('secoue');
    void element.offsetWidth;
    element.classList.add('secoue');
  }

  // Pulsation verte de succès
  function pulserSucces(element){
    if (!element) return;
    element.classList.remove('pulse-succes');
    void element.offsetWidth;
    element.classList.add('pulse-succes');
  }

  return { confettis, secouer, pulserSucces };
})();
