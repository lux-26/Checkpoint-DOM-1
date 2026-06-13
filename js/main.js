// 1. Sélection initiale des boutons et des icônes de la page
let plusButton = document.querySelectorAll(".btnPlus");
let moinsButton = document.querySelectorAll(".btnMoins"); // Adapté à votre classe HTML .btnMoins
let deleteButton = document.querySelectorAll(".del"); // Adapté à votre classe HTML .del
let heartButton = document.querySelectorAll(".fa-heart");
let panierBadge = document.querySelector(".carts span"); // Pour mettre à jour l'icône du panier

// 2. Fonction globale de calcul des totaux et du panier
function calculateTotal() {
  // On re-sélectionne les éléments restants pour éviter les décalages après suppression
  let article = document.querySelectorAll(".product"); // Adapté à votre classe HTML .product
  let qty = document.querySelectorAll(".quantite");
  let price = document.querySelectorAll(".price"); // Adapté à votre classe HTML .price
  let total = document.querySelectorAll(".total");
  let sum = document.querySelector(".prixtotal"); // Adapté à votre classe HTML .prixtotal (minuscule)

  let totalPrice = 0;
  let totalQtyPanier = 0;

  for (let i = 0; i < article.length; i++) {
    // Extraction propre du prix (on retire le "F" ou les espaces éventuels)
    let cleanPrice = parseInt(price[i].textContent.replace(/[^0-9]/g, "")) || 0;
    let itemQty = parseInt(qty[i].value) || 0;

    // Calcul du sous-total pour cet article
    let itemTotal = cleanPrice * itemQty;

    // Affichage du total par produit formaté proprement
    total[i].innerHTML = itemTotal.toLocaleString("fr-FR");

    // Accumulation dans les totaux globaux
    totalPrice += itemTotal;
    totalQtyPanier += itemQty;
  }

  // Mise à jour de la case Prix Total en bas et de la bulle du panier
  if (sum) sum.value = totalPrice.toLocaleString("fr-FR");
  if (panierBadge) panierBadge.textContent = totalQtyPanier;
}

// 3. Attribution des écouteurs d'événements avec la boucle for
for (let i = 0; i < plusButton.length; i++) {
  // Bouton Plus (+)
  plusButton[i].addEventListener("click", function () {
    let qty = document.querySelectorAll(".quantite");
    qty[i].value++;
    calculateTotal();
  });

  // Bouton Moins (-)
  moinsButton[i].addEventListener("click", function () {
    let qty = document.querySelectorAll(".quantite");
    if (parseInt(qty[i].value) > 0) {
      qty[i].value--;
      calculateTotal();
    }
  });

  // Bouton Supprimer (Poubelle)
  deleteButton[i].addEventListener("click", function () {
    let article = document.querySelectorAll(".product");
    article[i].remove();
    calculateTotal(); // Recalcule tout après avoir supprimé l'élément
  });
}

// 4. Gestion des boutons favoris (Cœur)
heartButton.forEach((icon) => {
  icon.addEventListener("click", () => {
    icon.classList.toggle("active"); // Alterne la classe active pour changer la couleur

    // Sécurité visuelle si votre fichier CSS n'est pas encore configuré
    if (icon.classList.contains("active")) {
      icon.style.color = "#e74c3c";
    } else {
      icon.style.color = "";
    }
  });
});

// 5. Appel initial pour afficher "0" partout proprement dès le départ
calculateTotal();
