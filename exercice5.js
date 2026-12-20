
function calculer(a, b, operation) {
    return operation(a, b);
}

// Fonction anonyme
console.log(calculer(10, 5, function(a, b) {
    return a + b;
}));

// Fonction fléchée : addition
console.log(calculer(10, 5, (a, b) => a + b));

// Fonction fléchée : soustraction
console.log(calculer(10, 5, (a, b) => a - b));
