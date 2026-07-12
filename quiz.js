/* ==========================================================================
   quiz.js — moteur générique d'activités (QCM, vrai/faux, texte à trous,
   association par glisser-déposer, remise en ordre, fluence)
   ========================================================================== */

const Quiz = (function(){

  let session = null; // état de la session d'activité en cours

  // Mélange un tableau (Fisher-Yates) sans modifier l'original
  function melanger(tableau){
    const copie = tableau.slice();
    for (let i = copie.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i+1));
      [copie[i], copie[j]] = [copie[j], copie[i]];
    }
    return copie;
  }

  /**
   * Démarre une session d'activité.
   * @param {string} idCategorie
   * @param {string} difficulte  facile | moyen | difficile
   * @param {HTMLElement} conteneur - élément où injecter l'activité
   * @param {function} surTermine - callback(pourcentageScore) appelé à la fin
   */
  function demarrer(idCategorie, difficulte, conteneur, surTermine){
    const banqueDispo = (BANQUE[idCategorie] && BANQUE[idCategorie][difficulte]) || [];
    const exercices = melanger(banqueDispo).map(prepararExercice);

    session = {
      idCategorie, difficulte, conteneur, surTermine,
      exercices,
      indexActuel: 0,
      bonnesReponses: 0,
      chronoDebut: Date.now()
    };
    afficherExerciceActuel();
  }

  // Prépare une copie mélangée d'un exercice (options mélangées, index corrects recalculés)
  function prepararExercice(exOriginal){
    const ex = JSON.parse(JSON.stringify(exOriginal));
    if (ex.type === 'qcm'){
      const bonneValeur = ex.options[ex.correcte];
      ex.options = melanger(ex.options);
      ex.correcte = ex.options.indexOf(bonneValeur);
    }
    if (ex.type === 'trous'){
      ex.phrases.forEach(p => {
        const bonneValeur = p.options[p.correcte];
        p.options = melanger(p.options);
        p.correcte = p.options.indexOf(bonneValeur);
      });
    }
    if (ex.type === 'association'){
      ex.droiteMelangee = melanger(ex.paires.map(p => p.droite));
    }
    if (ex.type === 'ordre'){
      ex.ordreMelange = melanger(ex.elements);
      // si le mélange retombe par hasard sur l'ordre correct, on remélange
      let tentatives = 0;
      while (ex.ordreMelange.join('|') === ex.elements.join('|') && tentatives < 5){
        ex.ordreMelange = melanger(ex.elements);
        tentatives++;
      }
    }
    return ex;
  }

  function exerciceActuel(){ return session.exercices[session.indexActuel]; }

  function afficherExerciceActuel(){
    const ex = exerciceActuel();
    const numero = session.indexActuel + 1;
    const total = session.exercices.length;
    const pourcentageProgres = Math.round(((numero-1)/total)*100);

    let html = `
      <div class="entete-activite">
        <span>Question ${numero} / ${total}</span>
        ${ex.type === 'fluence' ? '' : `<button class="btn petit orange" id="btn-indice">💡 Indice</button>`}
      </div>
      <div class="barre-progres-activite"><span style="width:${pourcentageProgres}%"></span></div>
      <div id="zone-exercice" class="zoom-in"></div>
      <div id="zone-feedback"></div>
      <div class="actions-activite" id="zone-actions"></div>
    `;
    session.conteneur.innerHTML = html;

    const zone = document.getElementById('zone-exercice');
    if (ex.type === 'qcm')          rendreQcm(ex, zone);
    else if (ex.type === 'vrai_faux') rendreVraiFaux(ex, zone);
    else if (ex.type === 'trous')    rendreTrous(ex, zone);
    else if (ex.type === 'association') rendreAssociation(ex, zone);
    else if (ex.type === 'ordre')    rendreOrdre(ex, zone);
    else if (ex.type === 'fluence')  rendreFluence(ex, zone);

    const btnIndice = document.getElementById('btn-indice');
    if (btnIndice){
      btnIndice.addEventListener('click', () => {
        Leo.dire(ex.indice || "Relis bien le texte, tu vas y arriver !", { idAvatar:"avatar-leo-activite" });
      });
    }

    // Léo présente la question au premier affichage
    if (ex.type !== 'fluence'){
      Leo.dire(ex.question || ex.consigne || "À toi de jouer !", { idAvatar:"avatar-leo-activite" });
    } else {
      Leo.dire(ex.consigne, { idAvatar:"avatar-leo-activite" });
    }
  }

  /* ------------------------------- QCM ------------------------------------ */
  function rendreQcm(ex, zone){
    zone.innerHTML = `
      ${ex.passage ? `<div class="texte-passage">${ex.passage}</div>` : ''}
      <div class="question-activite">${ex.question}</div>
      <div class="liste-options">
        ${ex.options.map((opt,i)=>`<button class="option-bouton" data-i="${i}">${opt}</button>`).join('')}
      </div>
    `;
    zone.querySelectorAll('.option-bouton').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = parseInt(btn.dataset.i, 10);
        Audio2.sonClic();
        traiterReponseSimple(i === ex.correcte, ex, zone, () => {
          zone.querySelectorAll('.option-bouton').forEach(b => {
            b.disabled = true;
            const bi = parseInt(b.dataset.i, 10);
            if (bi === ex.correcte) b.classList.add('correcte');
            else if (bi === i) b.classList.add('incorrecte');
          });
        });
      });
    });
  }

  /* ---------------------------- VRAI / FAUX -------------------------------- */
  function rendreVraiFaux(ex, zone){
    zone.innerHTML = `
      ${ex.passage ? `<div class="texte-passage">${ex.passage}</div>` : ''}
      <div class="question-activite">${ex.question}</div>
      <div class="liste-options">
        <button class="option-bouton" data-v="true">✔️ Vrai</button>
        <button class="option-bouton" data-v="false">❌ Faux</button>
      </div>
    `;
    zone.querySelectorAll('.option-bouton').forEach(btn => {
      btn.addEventListener('click', () => {
        const valeur = btn.dataset.v === 'true';
        Audio2.sonClic();
        traiterReponseSimple(valeur === ex.correcte, ex, zone, () => {
          zone.querySelectorAll('.option-bouton').forEach(b => {
            b.disabled = true;
            const bv = b.dataset.v === 'true';
            if (bv === ex.correcte) b.classList.add('correcte');
            else if (bv === valeur) b.classList.add('incorrecte');
          });
        });
      });
    });
  }

  /* ------------------------------ TEXTE À TROUS ----------------------------- */
  function rendreTrous(ex, zone){
    const blocsPhrases = ex.phrases.map((p, ip) => {
      const morceaux = p.texte.split('___');
      const select = `<select class="trou-select" data-p="${ip}">
        <option value="">--</option>
        ${p.options.map((o,io)=>`<option value="${io}">${o}</option>`).join('')}
      </select>`;
      return `<p>${morceaux[0] || ''}${select}${morceaux[1] || ''}</p>`;
    }).join('');

    zone.innerHTML = `
      ${ex.passage ? `<div class="texte-passage">${ex.passage}</div>` : ''}
      <div class="question-activite">${ex.consigne}</div>
      <div class="zone-trous">${blocsPhrases}</div>
    `;
    document.getElementById('zone-actions').innerHTML = `<button class="btn" id="btn-valider">Valider</button>`;
    document.getElementById('btn-valider').addEventListener('click', () => {
      const selects = zone.querySelectorAll('.trou-select');
      let tousRepondu = true, tousCorrects = true;
      selects.forEach(s => {
        if (s.value === '') tousRepondu = false;
        const ip = parseInt(s.dataset.p, 10);
        if (parseInt(s.value,10) !== ex.phrases[ip].correcte) tousCorrects = false;
      });
      if (!tousRepondu){
        Leo.dire("Complète toutes les phrases avant de valider !", { idAvatar:"avatar-leo-activite" });
        return;
      }
      Audio2.sonClic();
      selects.forEach(s => s.disabled = true);
      document.getElementById('btn-valider').disabled = true;
      traiterReponseSimple(tousCorrects, ex, zone, () => {});
    });
  }

  /* ------------------------------ ASSOCIATION -------------------------------- */
  let associationReponses = {};
  function rendreAssociation(ex, zone){
    associationReponses = {};
    zone.innerHTML = `
      <div class="question-activite">${ex.consigne}</div>
      <div class="zone-glisser">
        <div class="colonne-glisser">
          <h4>Éléments</h4>
          <div class="liste-sources" id="sources-assoc">
            ${ex.droiteMelangee.map((d,i)=>`<div class="jeton-glisser" draggable="true" data-val="${encodeURIComponent(d)}" id="jeton-${i}">${d}</div>`).join('')}
          </div>
        </div>
        <div class="colonne-glisser">
          <h4>Associe ici</h4>
          <div class="liste-cibles" id="cibles-assoc">
            ${ex.paires.map((p,i)=>`<div class="case-cible" data-attendu="${encodeURIComponent(p.droite)}" id="cible-${i}"><strong>${p.gauche}</strong></div>`).join('')}
          </div>
        </div>
      </div>
    `;
    document.getElementById('zone-actions').innerHTML = `<button class="btn" id="btn-valider">Valider</button>`;

    // Glisser-déposer (souris / tactile via HTML5 DnD)
    const jetons = zone.querySelectorAll('.jeton-glisser');
    const cibles = zone.querySelectorAll('.case-cible');

    jetons.forEach(j => {
      j.addEventListener('dragstart', e => {
        e.dataTransfer.setData('text/plain', j.id);
      });
      // support tactile simplifié : clic pour sélectionner, puis clic sur la cible
      j.addEventListener('click', () => {
        zone.querySelectorAll('.jeton-glisser').forEach(x=>x.style.outline='');
        j.style.outline = '3px solid var(--bleu)';
        zone.dataset.jetonSelectionne = j.id;
      });
    });

    cibles.forEach(c => {
      c.addEventListener('dragover', e => { e.preventDefault(); c.classList.add('survol'); });
      c.addEventListener('dragleave', () => c.classList.remove('survol'));
      c.addEventListener('drop', e => {
        e.preventDefault();
        c.classList.remove('survol');
        const idJeton = e.dataTransfer.getData('text/plain');
        placerJeton(idJeton, c, ex);
      });
      c.addEventListener('click', () => {
        const idJeton = zone.dataset.jetonSelectionne;
        if (idJeton) placerJeton(idJeton, c, ex);
      });
    });

    document.getElementById('btn-valider').addEventListener('click', () => {
      const total = ex.paires.length;
      const rempli = Object.keys(associationReponses).length;
      if (rempli < total){
        Leo.dire("Place tous les éléments avant de valider !", { idAvatar:"avatar-leo-activite" });
        return;
      }
      let tousCorrects = true;
      Object.keys(associationReponses).forEach(idCible => {
        const c = document.getElementById(idCible);
        if (decodeURIComponent(c.dataset.attendu) !== associationReponses[idCible]) tousCorrects = false;
      });
      Audio2.sonClic();
      traiterReponseSimple(tousCorrects, ex, zone, () => {});
    });
  }

  function placerJeton(idJeton, cible, ex){
    const jeton = document.getElementById(idJeton);
    if (!jeton) return;
    const valeur = decodeURIComponent(jeton.dataset.val);
    cible.innerHTML = `<strong>${cible.querySelector('strong').textContent}</strong> → ${valeur}`;
    cible.classList.add('remplie');
    associationReponses[cible.id] = valeur;
    jeton.remove();
  }

  /* ------------------------------ REMISE EN ORDRE ------------------------------ */
  function rendreOrdre(ex, zone){
    zone.innerHTML = `
      <div class="question-activite">${ex.consigne}</div>
      <div class="zone-ordre" id="liste-ordre">
        ${ex.ordreMelange.map((el,i)=>`
          <div class="carte-ordre" data-val="${encodeURIComponent(el)}">
            <span class="numero-ordre">${i+1}</span>
            <span>${el}</span>
            <span class="fleches">
              <button type="button" class="btn-monter" title="Monter">▲</button>
              <button type="button" class="btn-descendre" title="Descendre">▼</button>
            </span>
          </div>`).join('')}
      </div>
    `;
    document.getElementById('zone-actions').innerHTML = `<button class="btn" id="btn-valider">Valider l'ordre</button>`;

    const liste = document.getElementById('liste-ordre');
    function renumeroter(){
      liste.querySelectorAll('.carte-ordre').forEach((c,i)=>{
        c.querySelector('.numero-ordre').textContent = i+1;
      });
    }
    liste.addEventListener('click', e => {
      const carte = e.target.closest('.carte-ordre');
      if (!carte) return;
      if (e.target.classList.contains('btn-monter')){
        const prec = carte.previousElementSibling;
        if (prec) liste.insertBefore(carte, prec);
      } else if (e.target.classList.contains('btn-descendre')){
        const suiv = carte.nextElementSibling;
        if (suiv) liste.insertBefore(suiv, carte);
      }
      renumeroter();
    });

    document.getElementById('btn-valider').addEventListener('click', () => {
      const ordreActuel = Array.from(liste.querySelectorAll('.carte-ordre')).map(c => decodeURIComponent(c.dataset.val));
      const correct = ordreActuel.join('|') === ex.elements.join('|');
      Audio2.sonClic();
      traiterReponseSimple(correct, ex, zone, () => {});
    });
  }

  /* --------------------------------- FLUENCE ---------------------------------- */
  function rendreFluence(ex, zone){
    const mots = ex.texte.split(' ');
    zone.innerHTML = `
      <div class="bloc-fluence">
        <h3>${ex.titre}</h3>
        <p style="color:var(--gris);font-weight:700;">${ex.consigne}</p>
        <div class="chrono-geant" id="chrono-fluence">${ex.duree}s</div>
        <div class="texte-passage" style="text-align:left;">
          ${mots.map(m=>`<span class="mot-lecture">${m}</span>`).join(' ')}
        </div>
        <button class="btn secondaire" id="btn-demarrer-fluence">▶️ Commencer la lecture</button>
        <button class="btn" id="btn-fini-fluence" style="display:none;">✅ J'ai terminé</button>
      </div>
    `;
    let restant = ex.duree;
    let intervalle = null;
    let debut = null;

    document.getElementById('btn-demarrer-fluence').addEventListener('click', function(){
      this.style.display = 'none';
      document.getElementById('btn-fini-fluence').style.display = 'inline-block';
      debut = Date.now();
      intervalle = setInterval(() => {
        restant--;
        document.getElementById('chrono-fluence').textContent = Math.max(restant,0) + 's';
        if (restant <= 0){
          clearInterval(intervalle);
          terminerLectureFluence(ex, zone, ex.duree);
        }
      }, 1000);
    });

    document.getElementById('btn-fini-fluence').addEventListener('click', () => {
      clearInterval(intervalle);
      const tempsMis = Math.round((Date.now() - debut)/1000);
      terminerLectureFluence(ex, zone, tempsMis);
    });
  }

  function terminerLectureFluence(ex, zone, tempsMis){
    const mots = ex.texte.split(' ').length;
    const mpm = Math.round(mots / (Math.max(tempsMis,1)/60));
    document.getElementById('zone-feedback').innerHTML = `
      <div class="boite-feedback succes">
        🎉 Bravo, lecture terminée !
        <span class="explication">Temps utilisé : ${tempsMis}s — Vitesse estimée : ${mpm} mots/minute.</span>
      </div>`;
    Leo.dire("Bravo ! Tu as terminé ta lecture. Continue à t'entraîner pour lire encore plus vite !", { contentJoyeux:true, idAvatar:"avatar-leo-activite" });
    Audio2.sonVictoire();
    document.getElementById('zone-actions').innerHTML = `<button class="btn" id="btn-suivant">Continuer</button>`;
    session.bonnesReponses++; // la fluence compte toujours comme réussie (auto-évaluation)
    document.getElementById('btn-suivant').addEventListener('click', passerASuite);
  }

  /* -------------------------- Traitement réponse commun ------------------------ */
  function traiterReponseSimple(estCorrecte, ex, zone, appliquerStyles){
    appliquerStyles();
    if (estCorrecte){
      session.bonnesReponses++;
      Audio2.sonBonneReponse();
      Anim.pulserSucces(zone);
      Leo.dire("Bravo ! Excellente réponse !", { contentJoyeux:true, idAvatar:"avatar-leo-activite" });
    } else {
      Audio2.sonMauvaiseReponse();
      Anim.secouer(zone);
      Leo.dire("Ce n'est pas tout à fait ça. Regarde l'explication et continue, tu vas y arriver !", { idAvatar:"avatar-leo-activite" });
    }
    document.getElementById('zone-feedback').innerHTML = `
      <div class="boite-feedback ${estCorrecte ? 'succes' : 'erreur'}">
        ${estCorrecte ? '🎉 Bonne réponse !' : '❌ Pas tout à fait...'}
        <span class="explication">${ex.explication || ''}</span>
      </div>`;
    document.getElementById('zone-actions').innerHTML = `<button class="btn" id="btn-suivant">${estDernier() ? 'Voir mes résultats' : 'Question suivante'}</button>`;
    document.getElementById('btn-suivant').addEventListener('click', passerASuite);
  }

  function estDernier(){
    return session.indexActuel >= session.exercices.length - 1;
  }

  function passerASuite(){
    if (estDernier()){
      const pourcentage = Math.round((session.bonnesReponses / session.exercices.length) * 100);
      const callback = session.surTermine;
      session = null;
      callback(pourcentage);
    } else {
      session.indexActuel++;
      afficherExerciceActuel();
    }
  }

  return { demarrer };
})();
