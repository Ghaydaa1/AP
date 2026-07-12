/* ==========================================================================
   avatar.js — Léo, l'assistant pédagogique (avatar SVG animé + bulle de texte)
   ========================================================================== */

const Leo = (function(){

  // Dessine le SVG de Léo, un petit hibou savant (couleurs douces, sourcils, livre)
  function svgLeo(){
    return `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Léo, le hibou assistant">
      <ellipse cx="100" cy="185" rx="55" ry="10" fill="#000" opacity="0.08"/>
      <path d="M60 60 Q100 20 140 60 L150 130 Q150 175 100 178 Q50 175 50 130 Z" fill="#3fa9f5"/>
      <path d="M100 20 L92 45 L108 45 Z" fill="#1c7ed6"/>
      <circle cx="70" cy="70" r="24" fill="#fff"/>
      <circle cx="130" cy="70" r="24" fill="#fff"/>
      <circle cx="70" cy="72" r="11" fill="#33415c"/>
      <circle cx="130" cy="72" r="11" fill="#33415c"/>
      <circle cx="73" cy="68" r="3.5" fill="#fff"/>
      <circle cx="133" cy="68" r="3.5" fill="#fff"/>
      <path d="M92 88 L100 96 L108 88" stroke="#e8890a" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M55 108 Q100 128 145 108 Q140 145 100 150 Q60 145 55 108 Z" fill="#ffc93c"/>
      <rect x="70" y="150" width="60" height="18" rx="4" fill="#fff"/>
      <rect x="70" y="150" width="60" height="18" rx="4" fill="none" stroke="#1c7ed6" stroke-width="3"/>
      <line x1="100" y1="150" x2="100" y2="168" stroke="#1c7ed6" stroke-width="2"/>
    </svg>`;
  }

  // Injecte l'avatar de Léo dans un conteneur donné
  function injecter(idConteneur, taillePetite){
    const conteneur = document.getElementById(idConteneur);
    if (!conteneur) return;
    conteneur.innerHTML = svgLeo();
    conteneur.classList.add('leo-avatar');
    if (taillePetite) conteneur.classList.add('petit');
  }

  // Fait réagir Léo visuellement selon l'état : 'parle' | 'content' | 'normal'
  function animer(idConteneur, etat){
    const conteneur = document.getElementById(idConteneur);
    if (!conteneur) return;
    conteneur.classList.remove('parle','content');
    if (etat === 'parle' || etat === 'content'){
      // force le redémarrage de l'animation CSS
      void conteneur.offsetWidth;
      conteneur.classList.add(etat);
    }
  }

  /**
   * Léo dit une phrase : l'affiche dans la bulle + la lit à voix haute + s'anime.
   * @param {string} texte
   * @param {object} options { idBulle, idAvatar, contentJoyeux }
   */
  function dire(texte, options){
    options = options || {};
    const idBulle = options.idBulle || 'texte-bulle-leo';
    const idAvatar = options.idAvatar || 'avatar-leo';
    const bulle = document.getElementById(idBulle);
    if (bulle) bulle.textContent = texte;
    animer(idAvatar, options.contentJoyeux ? 'content' : 'parle');
    Voix.parler(texte);
  }

  return { svgLeo, injecter, animer, dire };
})();
