
function supprimer(bouton) {
    if (confirm("Voulez-vous supprimer cet utilisateur ?")) {
        bouton.parentElement.parentElement.remove();
    }
}
