/* ==========================================================================
   storage.js — sauvegarde de la progression de l'élève avec LocalStorage
   ========================================================================== */

const Stockage = (function(){

  const CLE = 'leo_lecture_progression_v1';

  // Structure par défaut d'un profil élève
  function profilParDefaut(){
    return {
      nom: '',
      xp: 0,
      niveauGlobal: 1,
      pieces: 0,
      etoiles: 0,
      badges: [],           // ids de badges débloqués
      categories: {},        // { idCategorie: { facile:{fait,score,etoiles}, moyen:{...}, difficile:{...} } }
      derniereActivite: null,
      sonActif: true,
      creeLe: Date.now()
    };
  }

  function charger(){
    try{
      const brut = localStorage.getItem(CLE);
      if (!brut) return profilParDefaut();
      const donnees = JSON.parse(brut);
      // fusion avec les valeurs par défaut au cas où de nouveaux champs auraient été ajoutés
      return Object.assign(profilParDefaut(), donnees);
    }catch(e){
      return profilParDefaut();
    }
  }

  function sauvegarder(profil){
    try{
      localStorage.setItem(CLE, JSON.stringify(profil));
      return true;
    }catch(e){
      return false;
    }
  }

  function reinitialiser(){
    localStorage.removeItem(CLE);
    return profilParDefaut();
  }

  return { charger, sauvegarder, reinitialiser, profilParDefaut };
})();
