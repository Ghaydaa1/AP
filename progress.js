/* ==========================================================================
   progress.js — suivi de la progression par catégorie et par niveau
   ========================================================================== */

const Progression = (function(){

  // Renvoie l'objet de progression d'une catégorie (le crée si besoin)
  function obtenirCategorie(profil, idCategorie){
    if (!profil.categories[idCategorie]){
      profil.categories[idCategorie] = {
        facile:    { fait:false, score:0, etoiles:0, nbFois:0 },
        moyen:     { fait:false, score:0, etoiles:0, nbFois:0 },
        difficile: { fait:false, score:0, etoiles:0, nbFois:0 }
      };
    }
    return profil.categories[idCategorie];
  }

  // Un niveau de difficulté est-il débloqué pour cette catégorie ?
  function niveauDebloque(profil, idCategorie, difficulte){
    if (difficulte === 'facile') return true;
    const cat = obtenirCategorie(profil, idCategorie);
    if (difficulte === 'moyen') return cat.facile.fait;
    if (difficulte === 'difficile') return cat.moyen.fait;
    return false;
  }

  // Pourcentage global de progression d'une catégorie (0-100), utilisé pour la mini barre des cartes
  function pourcentageCategorie(profil, idCategorie){
    const cat = obtenirCategorie(profil, idCategorie);
    let fait = 0;
    ['facile','moyen','difficile'].forEach(n => { if (cat[n].fait) fait++; });
    return Math.round((fait/3)*100);
  }

  // Enregistre le résultat d'une activité terminée
  function enregistrerResultat(profil, idCategorie, difficulte, pourcentageScore, etoilesGagnees){
    const cat = obtenirCategorie(profil, idCategorie);
    const niv = cat[difficulte];
    niv.fait = true;
    niv.score = Math.max(niv.score, pourcentageScore);
    niv.etoiles = Math.max(niv.etoiles, etoilesGagnees);
    niv.nbFois = (niv.nbFois || 0) + 1;
    profil.derniereActivite = { idCategorie, difficulte, date: Date.now() };
  }

  return { obtenirCategorie, niveauDebloque, pourcentageCategorie, enregistrerResultat };
})();
