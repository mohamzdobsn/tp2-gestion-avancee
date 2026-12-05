function supprimerapprenant(bouton) {
bouton.parentElement.remove();
}
Modifier également la fonction ajouterapprenant() en ajoutant, juste après
element.textContent = nom; :
const bouton = document.createElement("button");
bouton.textContent = "Supprimer";
bouton.onclick = function () {
supprimerapprenant(bouton);
};
element.appendChild(bouton);