// ============================================================
// entrees.js : enregistrer une entrée de stock
// - produit existant  -> on augmente sa quantité
// - nouveau produit   -> on le crée dans la liste
// ============================================================

const produits = chargerProduits();

const form = document.getElementById("form-entree");
const selectProduit = document.getElementById("produit");
const champsNouveau = document.getElementById("champs-nouveau");
const message = document.getElementById("message");

// La date du jour est proposée par défaut (format AAAA-MM-JJ)
document.getElementById("date").value = new Date().toISOString().slice(0, 10);

remplirSelectProduits(selectProduit, produits);

// On affiche les champs "nouveau produit" seulement si on en a besoin
selectProduit.addEventListener("change", function () {
  if (selectProduit.value === "nouveau") {
    champsNouveau.style.display = "flex";
  } else {
    champsNouveau.style.display = "none";
  }
});

function afficherMessage(texte, type) {
  message.textContent = texte;
  message.className = "message " + type;
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // empêche le rechargement de la page

  const quantite = Number(document.getElementById("quantite").value);
  const fournisseur = document.getElementById("fournisseur").value.trim();
  const date = document.getElementById("date").value;

  if (Number.isNaN(quantite) || quantite < 1) {
    afficherMessage("La quantité doit être au moins égale à 1.", "error");
    return;
  }

  let produit;

  if (selectProduit.value === "nouveau") {
    const nom = document.getElementById("nom").value.trim();
    const prix = Number(document.getElementById("prix").value);
    const seuil = Number(document.getElementById("seuil").value);

    if (nom === "") {
      afficherMessage("Entrez le nom du nouveau produit.", "error");
      return;
    }

    // Nouvel id = le plus grand id existant + 1
    let maxId = 0;
    for (const p of produits) {
      if (p.id > maxId) maxId = p.id;
    }

    produit = {
      id: maxId + 1,
      reference: creerReference(maxId + 1),
      nom: nom,
      categorie: document.getElementById("categorie").value,
      quantite: quantite,
      prix: prix,
      seuil: seuil
    };
    produits.push(produit);
  } else {
    produit = trouverProduit(produits, Number(selectProduit.value));
    produit.quantite = produit.quantite + quantite;
  }

  sauvegarderProduits(produits);
  ajouterMouvement({
    produit: produit.nom,
    type: "Entrée",
    quantite: quantite,
    date: date,
    detail: fournisseur
  });

  afficherMessage("Entrée enregistrée : +" + quantite + " " + produit.nom + ". Nouveau stock : " + produit.quantite + ".", "success");

  // On recharge la liste pour afficher le nouveau stock
  form.reset();
  document.getElementById("date").value = new Date().toISOString().slice(0, 10);
  selectProduit.innerHTML = '<option value="nouveau">+ Nouveau produit</option>';
  remplirSelectProduits(selectProduit, produits);
  champsNouveau.style.display = "flex";
});
