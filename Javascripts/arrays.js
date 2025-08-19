

for(var i = 1; i <= 10; i++) {
    console.log("Número:", i);
}

// ========================================
// BUCLES CON ARRAYS
// ========================================

console.log("\n--- BUCLES CON ARRAYS ---");

// Array de frutas
var frutas = ["manzana", "banana", "naranja", "uva", "pera"];

// Recorrer array con for
console.log("Frutas (usando for):");
for (var i = 0; i < frutas.length; i++) {
    console.log("Fruta", i + 1 + ":", frutas[i]);
}

// Recorrer array con forEach (método moderno)
console.log("\nFrutas (usando forEach):");
frutas.forEach(function (fruta, indice) {
    console.log("Fruta", indice + 1 + ":", fruta);
});