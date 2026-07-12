/* ==========================================================================
   script.js — contrôleur principal de l'application (navigation entre écrans)
   ========================================================================== */

let profil = Stockage.charger();
let categorieActive = null;
let difficulteActive = null;

/* ------------------------------ Navigation générale --------------------------- */
function afficherEcran(id){
  document.querySelectorAll('.ecran').forEach(e => e.classList.add('cache'));
  document.getElementById(id).classList.remove('cache');
  window.scrollTo({ top:0, behavior:'smooth' });
}

// Met à jour toutes les barres de statistiques joueur visibles (étoiles, pièces, niveau)
function majBarresJoueur(){
  const html = `
    <span class="item-stat niveau">🚀 Niv. ${profil.niveauGlobal}</span>
    <span class="item-stat etoiles">⭐ ${profil.etoiles}</span>
    <span class="item-stat pieces">🪙 ${profil.pieces}</span>
  `;
  ['barre-joueur-dashboard','barre-joueur-niveaux','barre-joueur-activite','barre-joueur-badges'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  });
}

/* --------------------------------- Écran Accueil ------------------------------- */
function initAccueil(direAccueil){
  Leo.injecter('avatar-accueil');
  document.getElementById('champ-prenom').value = profil.nom || '';

  document.getElementById('btn-muet-accueil').addEventListener('click', function(){
    profil.sonActif = !profil.sonActif;
    Voix.activerSon(profil.sonActif);
    this.textContent = profil.sonActif ? '🔊' : '🔇';
    Stockage.sauvegarder(profil);
  });
  document.getElementById('btn-muet-accueil').textContent = profil.sonActif ? '🔊' : '🔇';

  document.getElementById('btn-commencer').addEventListener('click', () => {
    const prenom = document.getElementById('champ-prenom').value.trim();
    profil.nom = prenom;
    Stockage.sauvegarder(profil);
    Audio2.sonClic();
    allerAuTableauDeBord();
  });

  if (direAccueil){
    setTimeout(() => {
      Leo.dire("Bonjour ! Je suis Léo. Ensemble, nous allons devenir des champions de la lecture ! Tu peux réussir !",
        { idBulle:'texte-bulle-leo', idAvatar:'avatar-accueil', contentJoyeux:true });
    }, 400);
  }
}

/* ------------------------------- Écran Tableau de bord -------------------------- */
function allerAuTableauDeBord(){
  construireDashboard();
  afficherEcran('ecran-dashboard');
}

function construireDashboard(){
  Leo.injecter('avatar-entete-dashboard', true);
  Leo.injecter('avatar-leo-dashboard', true);
  majBarresJoueur();

  const grille = document.getElementById('grille-categories');
  grille.innerHTML = CATEGORIES.map(cat => {
    const pourcentage = Progression.pourcentageCategorie(profil, cat.id);
    return `
      <div class="carte-categorie" style="--cc:var(${cat.couleur})" data-id="${cat.id}">
        <div class="num-badge">${cat.numero}</div>
        <div class="icone">${cat.icone}</div>
        <h3>${cat.titre}</h3>
        <div class="mini-progres"><span style="width:${pourcentage}%"></span></div>
        <button class="btn">${pourcentage > 0 ? 'Continuer' : 'Découvrir'}</button>
      </div>`;
  }).join('');

  grille.querySelectorAll('.carte-categorie').forEach(carte => {
    carte.addEventListener('click', () => {
      Audio2.sonClic();
      ouvrirSelectionNiveau(carte.dataset.id);
    });
  });

  const nomAffiche = profil.nom ? `, ${profil.nom}` : '';
  const message = profil.derniereActivite
    ? `Content de te revoir${nomAffiche} ! Continue ton entraînement, tu progresses bien !`
    : `Bienvenue${nomAffiche} ! Choisis une catégorie pour commencer à t'entraîner !`;
  setTimeout(() => Leo.dire(message, { idBulle:'texte-bulle-leo-dashboard', idAvatar:'avatar-leo-dashboard' }), 300);

  document.getElementById('btn-badges').onclick = () => { Audio2.sonClic(); construireBadges(); afficherEcran('ecran-badges'); };
}

/* ------------------------------- Écran Sélection niveau -------------------------- */
function ouvrirSelectionNiveau(idCategorie){
  categorieActive = idCategorie;
  const cat = CATEGORIES.find(c => c.id === idCategorie);
  document.getElementById('titre-categorie-niveaux').textContent = `${cat.icone} ${cat.titre}`;
  Leo.injecter('avatar-leo-niveaux', true);
  majBarresJoueur();

  const grille = document.getElementById('grille-niveaux');
  const niveaux = [
    { id:'facile', label:'Facile', etoilesLabel:'⭐' },
    { id:'moyen', label:'Moyen', etoilesLabel:'⭐⭐' },
    { id:'difficile', label:'Difficile', etoilesLabel:'⭐⭐⭐' }
  ];
  grille.innerHTML = niveaux.map(n => {
    const debloque = Progression.niveauDebloque(profil, idCategorie, n.id);
    const progresCat = Progression.obtenirCategorie(profil, idCategorie)[n.id];
    return `
      <div class="carte-niveau" data-id="${n.id}" style="${debloque ? '' : 'opacity:.5;'}">
        <div class="etoiles-niveau">${n.etoilesLabel}</div>
        <h3>${n.label}</h3>
        <p>${debloque ? (progresCat.fait ? 'Meilleur score : ' + progresCat.score + '%' : 'Prêt à commencer !') : 'Termine le niveau précédent pour débloquer 🔒'}</p>
        <button class="btn secondaire" ${debloque ? '' : 'disabled'}>${debloque ? 'Jouer' : '🔒 Verrouillé'}</button>
      </div>`;
  }).join('');

  grille.querySelectorAll('.carte-niveau').forEach(carte => {
    const btn = carte.querySelector('button');
    if (!btn.disabled){
      btn.addEventListener('click', () => {
        Audio2.sonClic();
        demarrerActivite(idCategorie, carte.dataset.id);
      });
    }
  });

  setTimeout(() => Leo.dire("Choisis ton niveau de difficulté. Commence par « Facile » si tu n'es pas sûr !",
    { idBulle:'texte-bulle-leo-niveaux', idAvatar:'avatar-leo-niveaux' }), 200);

  afficherEcran('ecran-niveaux');
}

/* ---------------------------------- Écran Activité -------------------------------- */
function demarrerActivite(idCategorie, difficulte){
  categorieActive = idCategorie;
  difficulteActive = difficulte;
  Leo.injecter('avatar-leo-activite', true);
  majBarresJoueur();
  afficherEcran('ecran-activite');

  const conteneur = document.getElementById('panneau-activite');
  Quiz.demarrer(idCategorie, difficulte, conteneur, (pourcentage) => {
    const recompense = Jeu.recompenserActivite(profil, pourcentage);
    Progression.enregistrerResultat(profil, idCategorie, difficulte, pourcentage, recompense.etoilesGagnees);
    Stockage.sauvegarder(profil);
    afficherResultats(pourcentage, recompense);
  });
}

/* ---------------------------------- Écran Résultats -------------------------------- */
function afficherResultats(pourcentage, recompense){
  Leo.injecter('avatar-leo-resultats');
  majBarresJoueur();

  const cat = CATEGORIES.find(c => c.id === categorieActive);
  const etoilesTexte = '⭐'.repeat(recompense.etoilesGagnees) + '☆'.repeat(3 - recompense.etoilesGagnees);
  const aMonteDeNiveau = recompense.niveauApres > recompense.niveauAvant;

  document.getElementById('panneau-resultats').innerHTML = `
    <h2>Résultats — ${cat.titre}</h2>
    <div class="grand-score">${pourcentage}%</div>
    <div class="etoiles-resultat">${etoilesTexte}</div>
    <div class="recompenses-gagnees">
      <div class="recompense-item">🪙 +${recompense.piecesGagnees} pièces</div>
      <div class="recompense-item">✨ +${recompense.xpGagne} XP</div>
      ${aMonteDeNiveau ? `<div class="recompense-item">🚀 Niveau ${recompense.niveauApres} atteint !</div>` : ''}
    </div>
    ${recompense.nouveauxBadges.length ? `
      <div style="margin:14px 0;">
        <strong>Nouveaux badges débloqués :</strong>
        <div class="recompenses-gagnees">
          ${recompense.nouveauxBadges.map(b => `<div class="recompense-item">${b.icone} ${b.titre}</div>`).join('')}
        </div>
      </div>` : ''}
    <div class="actions-activite">
      <button class="btn secondaire" id="btn-rejouer">🔁 Recommencer</button>
      <button class="btn" id="btn-vers-dashboard">🏠 Tableau de bord</button>
    </div>
  `;

  let messageLeo;
  if (pourcentage >= 90) messageLeo = "Excellent travail ! Tu es un vrai champion de la lecture ! Bravo !";
  else if (pourcentage >= 60) messageLeo = "Bien joué ! Continue comme ça, tu progresses !";
  else messageLeo = "Bon essai ! Relis bien les explications et réessaie, tu vas y arriver !";
  if (recompense.nouveauxBadges.length) messageLeo += " Et en plus, tu as gagné un nouveau badge !";

  setTimeout(() => {
    Leo.dire(messageLeo, { idBulle:'texte-bulle-leo-resultats', idAvatar:'avatar-leo-resultats', contentJoyeux: pourcentage >= 60 });
    if (pourcentage >= 60) Anim.confettis(recompense.nouveauxBadges.length ? 90 : 55);
    if (pourcentage >= 60) Audio2.sonVictoire();
    if (recompense.nouveauxBadges.length) Audio2.sonBadge();
  }, 300);

  document.getElementById('btn-rejouer').addEventListener('click', () => {
    Audio2.sonClic();
    demarrerActivite(categorieActive, difficulteActive);
  });
  document.getElementById('btn-vers-dashboard').addEventListener('click', () => {
    Audio2.sonClic();
    allerAuTableauDeBord();
  });

  afficherEcran('ecran-resultats');
}

/* ------------------------------------ Écran Badges ---------------------------------- */
function construireBadges(){
  majBarresJoueur();
  const grille = document.getElementById('grille-badges');
  grille.innerHTML = Jeu.BADGES.map(b => {
    const debloque = profil.badges.includes(b.id);
    return `
      <div class="badge-item ${debloque ? 'debloque' : ''}">
        <div class="icone-badge">${b.icone}</div>
        <h4>${b.titre}</h4>
      </div>`;
  }).join('');
}

/* -------------------------------------- Démarrage ------------------------------------ */
document.addEventListener('DOMContentLoaded', () => {
  Voix.activerSon(profil.sonActif !== false);

  document.getElementById('btn-retour-dashboard-1').addEventListener('click', () => { Voix.arreter(); Audio2.sonClic(); allerAuTableauDeBord(); });
  document.getElementById('btn-retour-dashboard-2').addEventListener('click', () => { Voix.arreter(); Audio2.sonClic(); allerAuTableauDeBord(); });
  document.getElementById('btn-retour-dashboard-3').addEventListener('click', () => { Voix.arreter(); Audio2.sonClic(); allerAuTableauDeBord(); });

  if (profil.nom && profil.nom.length > 0){
    // reprise automatique : l'élève a déjà un profil, on va directement au tableau de bord
    initAccueil(false); // prépare quand même l'écran d'accueil (utile si retour au menu plus tard), sans le faire parler
    allerAuTableauDeBord();
  } else {
    initAccueil(true);
    afficherEcran('ecran-accueil');
  }
});
