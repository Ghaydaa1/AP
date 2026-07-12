/* ==========================================================================
   gamification.js — XP, niveaux, pièces, étoiles, badges, trophées
   ========================================================================== */

const Jeu = (function(){

  // Liste des badges disponibles dans le site
  const BADGES = [
    { id:'premier_pas',   icone:'🐣', titre:'Premier pas',        condition: p => p.activitesTerminees >= 1 },
    { id:'cinq_etoiles',  icone:'⭐', titre:'Collectionneur d\'étoiles', condition: p => p.etoiles >= 5 },
    { id:'quinze_etoiles',icone:'🌟', titre:'Pluie d\'étoiles',    condition: p => p.etoiles >= 15 },
    { id:'perseverant',   icone:'💪', titre:'Persévérant',        condition: p => p.activitesTerminees >= 5 },
    { id:'marathonien',   icone:'🏃', titre:'Marathonien',        condition: p => p.activitesTerminees >= 15 },
    { id:'sans_faute',    icone:'💯', titre:'Sans faute',         condition: p => p.aEuScoreParfait },
    { id:'riche',         icone:'💰', titre:'Petit trésor',       condition: p => p.pieces >= 50 },
    { id:'niveau5',       icone:'🚀', titre:'Niveau 5',           condition: p => p.niveauGlobal >= 5 },
    { id:'toutes_categories', icone:'👑', titre:'Maître lecteur', condition: p => p.categoriesCompletes >= 11 },
    { id:'lecteur_rapide',icone:'⏱️', titre:'Lecteur rapide',     condition: p => p.aReussiFluence }
  ];

  const XP_PAR_NIVEAU = 120;

  function calculerNiveau(xp){
    return Math.floor(xp / XP_PAR_NIVEAU) + 1;
  }

  function xpVersProchainNiveau(xp){
    const reste = xp % XP_PAR_NIVEAU;
    return { actuel: reste, requis: XP_PAR_NIVEAU };
  }

  // Calcule des statistiques agrégées à partir du profil pour vérifier les badges
  function statistiques(profil){
    let activitesTerminees = 0, categoriesCompletes = 0, aEuScoreParfait = false, aReussiFluence = false;
    Object.keys(profil.categories || {}).forEach(idCat => {
      const cat = profil.categories[idCat];
      let niveauxFaits = 0;
      ['facile','moyen','difficile'].forEach(niv => {
        if (cat[niv] && cat[niv].fait){
          activitesTerminees += cat[niv].nbFois || 1;
          niveauxFaits++;
          if (cat[niv].score === 100) aEuScoreParfait = true;
          if (idCat === 'fluence' && cat[niv].fait) aReussiFluence = true;
        }
      });
      if (niveauxFaits >= 3) categoriesCompletes++;
    });
    return {
      activitesTerminees, categoriesCompletes, aEuScoreParfait, aReussiFluence,
      etoiles: profil.etoiles, pieces: profil.pieces, niveauGlobal: profil.niveauGlobal
    };
  }

  // Vérifie les nouveaux badges débloqués, met à jour le profil, renvoie la liste des nouveaux badges
  function verifierBadges(profil){
    const stats = statistiques(profil);
    const nouveaux = [];
    BADGES.forEach(b => {
      const dejaDebloque = profil.badges.includes(b.id);
      if (!dejaDebloque && b.condition(stats)){
        profil.badges.push(b.id);
        nouveaux.push(b);
      }
    });
    return nouveaux;
  }

  /**
   * Applique les récompenses d'une activité terminée au profil.
   * @returns {object} résumé { etoiles, pieces, xpGagne, niveauAvant, niveauApres, nouveauxBadges }
   */
  function recompenserActivite(profil, pourcentage){
    const etoilesGagnees = pourcentage >= 90 ? 3 : pourcentage >= 60 ? 2 : pourcentage >= 30 ? 1 : 0;
    const piecesGagnees = 5 + etoilesGagnees * 5;
    const xpGagne = 15 + etoilesGagnees * 10;

    const niveauAvant = profil.niveauGlobal;
    profil.etoiles += etoilesGagnees;
    profil.pieces += piecesGagnees;
    profil.xp += xpGagne;
    profil.niveauGlobal = calculerNiveau(profil.xp);
    const niveauApres = profil.niveauGlobal;

    const nouveauxBadges = verifierBadges(profil);

    return { etoilesGagnees, piecesGagnees, xpGagne, niveauAvant, niveauApres, nouveauxBadges };
  }

  return { BADGES, calculerNiveau, xpVersProchainNiveau, statistiques, verifierBadges, recompenserActivite };
})();
