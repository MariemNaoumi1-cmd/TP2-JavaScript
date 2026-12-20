/* ============================================================
   TP 3 - Les callbacks en JavaScript
   Solution complète : Exercice 1 + Exercice 2
   Exécution : node tp3.js
   ============================================================ */

/* ============================================================
   EXERCICE 1 - Traitement d'une liste de produits
   ============================================================ */

const produits = [
    { nom: "Clavier", prix: 250, stock: 10 },
    { nom: "Souris", prix: 120, stock: 0 },
    { nom: "Écran", prix: 1800, stock: 5 },
    { nom: "Casque", prix: 350, stock: 8 },
    { nom: "Webcam", prix: 450, stock: 0 }
];

/* ------------------------------------------------------------
   1. Parcours générique
   ------------------------------------------------------------ */

// Callback : affiche toutes les informations d'un produit
function afficherProduit(produit) {
    console.log(`  ${produit.nom} - ${produit.prix} DH - stock : ${produit.stock}`);
}

// Callback : affiche le produit seulement s'il est disponible
function afficherSiDisponible(produit) {
    if (produit.stock > 0) {
        console.log(`  ${produit.nom} est disponible (stock : ${produit.stock})`);
    }
}

// Callback : affiche le prix avec 10 % de réduction
function afficherAvecReduction(produit) {
    const prixReduit = produit.prix * 0.9;
    console.log(`  ${produit.nom} : ${produit.prix} DH -> ${prixReduit} DH (-10 %)`);
}

// Fonction générique : applique un traitement (callback) à chaque produit
function parcourirProduits(liste, callback) {
    for (let i = 0; i < liste.length; i++) {
        callback(liste[i]);
    }
}

console.log("\n=== Exercice 1.1 - Parcours générique ===");

console.log("\n-- afficherProduit --");
parcourirProduits(produits, afficherProduit);

console.log("\n-- afficherSiDisponible --");
parcourirProduits(produits, afficherSiDisponible);

console.log("\n-- afficherAvecReduction --");
parcourirProduits(produits, afficherAvecReduction);

/* ------------------------------------------------------------
   2. Filtrage (sans utiliser filter())
   ------------------------------------------------------------ */

function filtrerProduits(liste, condition) {
    const resultat = [];
    for (let i = 0; i < liste.length; i++) {
        if (condition(liste[i])) {
            resultat.push(liste[i]);
        }
    }
    return resultat;
}

console.log("\n=== Exercice 1.2 - Filtrage ===");

const disponibles = filtrerProduits(produits, function (p) {
    return p.stock > 0;
});
console.log("\nProduits disponibles :");
disponibles.forEach(p => console.log(`  ${p.nom}`));

const moinsDe500 = filtrerProduits(produits, p => p.prix < 500);
console.log("\nProduits à moins de 500 DH :");
moinsDe500.forEach(p => console.log(`  ${p.nom} (${p.prix} DH)`));

const enRupture = filtrerProduits(produits, p => p.stock === 0);
console.log("\nProduits en rupture de stock :");
enRupture.forEach(p => console.log(`  ${p.nom}`));

/* ------------------------------------------------------------
   3. Transformation
   ------------------------------------------------------------ */

function transformerProduits(liste, callback) {
    const resultat = [];
    for (let i = 0; i < liste.length; i++) {
        resultat.push(callback(liste[i]));
    }
    return resultat;
}

console.log("\n=== Exercice 1.3 - Transformation ===");

const noms = transformerProduits(produits, p => p.nom);
console.log("\nNoms :", noms);

const prixReduits20 = transformerProduits(produits, p => p.prix * 0.8);
console.log("Prix après réduction de 20 % :", prixReduits20);

const valeursStock = transformerProduits(produits, p => p.prix * p.stock);
console.log("Valeurs du stock (prix x stock) :", valeursStock);

/* ------------------------------------------------------------
   4. Formes de fonctions (filtrage des produits disponibles)
   ------------------------------------------------------------ */

console.log("\n=== Exercice 1.4 - Formes de fonctions ===");

// a) Fonction déclarée
function estDisponible(produit) {
    return produit.stock > 0;
}
console.log("Fonction déclarée :",
    filtrerProduits(produits, estDisponible).map(p => p.nom));

// b) Fonction anonyme
console.log("Fonction anonyme :",
    filtrerProduits(produits, function (produit) {
        return produit.stock > 0;
    }).map(p => p.nom));

// c) Fonction fléchée
console.log("Fonction fléchée :",
    filtrerProduits(produits, produit => produit.stock > 0).map(p => p.nom));

/* ------------------------------------------------------------
   5. Méthodes natives : forEach(), filter(), map()
   ------------------------------------------------------------ */

console.log("\n=== Exercice 1.5 - Méthodes natives ===");

console.log("\n-- forEach --");
produits.forEach(p => console.log(`  ${p.nom} - ${p.prix} DH`));

console.log("\n-- filter : produits disponibles --");
console.log(produits.filter(p => p.stock > 0).map(p => p.nom));

console.log("\n-- map : noms --");
console.log(produits.map(p => p.nom));

console.log("\n-- filter + map : noms des produits disponibles à moins de 500 DH --");
const nomsDisponiblesPasChers = produits
    .filter(p => p.stock > 0 && p.prix < 500)
    .map(p => p.nom);
console.log(nomsDisponiblesPasChers);


/* ============================================================
   EXERCICE 2 - Système de paiement en ligne
   ============================================================ */

/* ------------------------------------------------------------
   1. Calcul des frais
   ------------------------------------------------------------ */

function fraisCarte(montant) {
    return montant * 0.02; // 2 %
}

function fraisWallet(montant) {
    return montant * 0.01; // 1 %
}

function fraisLivraison(montant) {
    return 20; // frais fixes
}

/* ------------------------------------------------------------
   2. Paiement générique
   ------------------------------------------------------------ */

function effectuerPaiement(montant, calculerFrais, confirmer) {
    // Vérification du montant
    if (montant <= 0) {
        console.log(`  Erreur : le montant (${montant} DH) doit être strictement positif.`);
        return; // on arrête le traitement
    }

    const frais = calculerFrais(montant);
    const total = montant + frais;

    console.log(`  Montant initial : ${montant} DH`);
    console.log(`  Frais           : ${frais} DH`);
    console.log(`  Total           : ${total} DH`);

    // Callback de confirmation optionnel
    if (typeof confirmer === "function") {
        confirmer(total);
    }
}

/* ------------------------------------------------------------
   3. Tests des trois modes de paiement
   ------------------------------------------------------------ */

console.log("\n=== Exercice 2.3 - Tests des paiements ===");

console.log("\n-- Paiement par carte --");
effectuerPaiement(1000, fraisCarte);

console.log("\n-- Paiement par wallet --");
effectuerPaiement(1000, fraisWallet);

console.log("\n-- Paiement avec livraison --");
effectuerPaiement(1000, fraisLivraison);

/* ------------------------------------------------------------
   4. Nouveau mode : virement bancaire (sans frais)
      => aucune modification de effectuerPaiement()
   ------------------------------------------------------------ */

function fraisVirement(montant) {
    return 0;
}

console.log("\n=== Exercice 2.4 - Virement bancaire ===");
effectuerPaiement(1000, fraisVirement);

/* ------------------------------------------------------------
   5. Plusieurs callbacks : calcul des frais + confirmation
   ------------------------------------------------------------ */

function confirmerEmail(total) {
    console.log(`  [E-mail] Confirmation : paiement de ${total} DH effectué.`);
}

function confirmerSMS(total) {
    console.log(`  [SMS] Confirmation : paiement de ${total} DH effectué.`);
}

console.log("\n=== Exercice 2.5 - Plusieurs callbacks ===");

console.log("\n-- Carte + e-mail --");
effectuerPaiement(1000, fraisCarte, confirmerEmail);

console.log("\n-- Wallet + SMS --");
effectuerPaiement(500, fraisWallet, confirmerSMS);

/* ------------------------------------------------------------
   6. Autres écritures : fonction anonyme + fonction fléchée
   ------------------------------------------------------------ */

console.log("\n=== Exercice 2.6 - Autres écritures ===");

effectuerPaiement(
    800,
    function (montant) {          // fonction anonyme pour les frais
        return montant * 0.05;    // 5 %
    },
    (total) => {                  // fonction fléchée pour la confirmation
        console.log(`  [Notification] Paiement confirmé : ${total} DH.`);
    }
);

/* ------------------------------------------------------------
   Cas d'erreur (montant invalide)
   ------------------------------------------------------------ */

console.log("\n=== Cas d'erreur ===");
effectuerPaiement(-100, fraisCarte);
effectuerPaiement(0, fraisWallet);
