const PRODUITS_DE_DEPART = [
  { id: 1, reference: "PRD-0012", nom: "Papier A4 - 80 g", categorie: "Papeterie", quantite: 480, prix: 5.90, seuil: 100 },
  { id: 2, reference: "PRD-0048", nom: "Cartouche d'encre noire", categorie: "Consommables", quantite: 12, prix: 24.90, seuil: 20 },
  { id: 3, reference: "PRD-0103", nom: "Classeur à levier bleu", categorie: "Classement", quantite: 156, prix: 3.50, seuil: 30 },
  { id: 4, reference: "PRD-0021", nom: "Ramette A3 - 80 g", categorie: "Papeterie", quantite: 8, prix: 12.50, seuil: 15 },
  { id: 5, reference: "PRD-0076", nom: "Stylo bille bleu - Lot de 10", categorie: "Écriture", quantite: 320, prix: 4.80, seuil: 50 }
];

function chargerProduits() {
  const texte = localStorage.getItem("sm_produits");

  if (texte === null) {
    // Casier vide : c'est la première visite
    return PRODUITS_DE_DEPART;
  }

  return JSON.parse(texte);
}

function sauvegarderProduits(liste) {
  localStorage.setItem("sm_produits", JSON.stringify(liste));
}

// ---------- Mouvements (entrées / sorties) ----------

function chargerMouvements() {
  const texte = localStorage.getItem("sm_mouvements");
  if (texte === null) {
    return [];   // casier vide : aucun mouvement pour l'instant
  }
  return JSON.parse(texte);
}

function ajouterMouvement(mouvement) {
  const mouvements = chargerMouvements();
  mouvements.unshift(mouvement);   // ajoute au DÉBUT : le plus récent en premier
  localStorage.setItem("sm_mouvements", JSON.stringify(mouvements));
}
