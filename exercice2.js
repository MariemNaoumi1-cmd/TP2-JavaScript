
const addition = function(a, b) {
    return a + b;
};

const estPair = function(n) {
    return n % 2 === 0;
};

const multiplier = function(a, b) {
    return a * b;
};

const maximum = function(a, b) {
    if (a > b) {
        return a;
    }
    return b;
};

console.log(addition(5, 3));
console.log(estPair(4));
console.log(multiplier(4, 5));
console.log(maximum(10, 7));
