// URL de l'API Google Apps Script (feuille de calcul des avis validés)
const URL_SHEET_API = "https://script.google.com/macros/s/AKfycbx0U_JI1ZoU223g2tZUJdW56ICdQV27iiHB4bosxElXS7GXbswTGaSWtkmVXH1q5T5f8A/exec";

// Met en minuscules et retire les accents pour comparer les noms de prestations
function normaliser(texte) {
  return String(texte || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

// Construit une carte d'avis en texte brut (aucun HTML injecté : protège contre les avis piégés)
function creerCarteAvis(item) {
  const conteneur = document.createElement('div');
  conteneur.className = 'carrousel-item';

  const carte = document.createElement('article');
  carte.className = 'carte avis';

  const texte = document.createElement('p');
  texte.className = 'avis__texte';
  texte.textContent = '« ' + (item.texte || '') + ' »';

  const auteur = document.createElement('p');
  auteur.className = 'avis__auteur';
  auteur.textContent = '— ' + (item.auteur || 'Anonyme');

  carte.append(texte, auteur);
  conteneur.appendChild(carte);
  return conteneur;
}

// Message affiché tant qu'aucun avis n'est publié
function afficherAucunAvis(carrousel) {
  carrousel.textContent = '';
  const message = document.createElement('p');
  message.className = 'avis__vide';
  message.textContent = 'Les premiers retours arriveront bientôt.';
  message.style.cssText = 'width:100%;text-align:center;font-style:italic;';
  carrousel.appendChild(message);

  const zone = carrousel.parentElement;
  const commandes = zone ? zone.querySelector('.commandes-carrousel') : null;
  if (commandes) commandes.hidden = true;
}

/**
 * Charge et filtre les avis validés depuis Google Sheets
 * @param {string} filtrePrestation - 'TOUS' ou nom de la prestation (ex : 'Soin Énergétique')
 */
async function chargerAvisValides(filtrePrestation = 'TOUS') {
  const carrousel = document.getElementById('carrouselAvis');
  if (!carrousel) return;

  try {
    const reponse = await fetch(URL_SHEET_API);
    if (!reponse.ok) throw new Error('HTTP ' + reponse.status);
    const avisList = await reponse.json();

    const filtre = normaliser(filtrePrestation);
    const avisFiltres = (Array.isArray(avisList) ? avisList : []).filter(item => {
      if (filtrePrestation === 'TOUS') return true;
      return normaliser(item.service).includes(filtre);
    });

    if (avisFiltres.length === 0) {
      afficherAucunAvis(carrousel);
      return;
    }

    carrousel.textContent = '';
    avisFiltres.forEach(item => carrousel.appendChild(creerCarteAvis(item)));
  } catch (erreur) {
    console.error('Erreur lors de la récupération des avis :', erreur);
    afficherAucunAvis(carrousel);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const carrousel = document.getElementById('carrouselAvis');
  const filtre = carrousel ? (carrousel.getAttribute('data-service') || 'TOUS') : 'TOUS';
  chargerAvisValides(filtre);

  const btnGauche = document.getElementById('btnGauche');
  const btnDroite = document.getElementById('btnDroite');
  if (btnGauche && btnDroite && carrousel) {
    btnGauche.addEventListener('click', () => carrousel.scrollBy({ left: -340, behavior: 'smooth' }));
    btnDroite.addEventListener('click', () => carrousel.scrollBy({ left: 340, behavior: 'smooth' }));
  }
});
