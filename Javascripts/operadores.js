// ========================================
// EJERCICIOS DE OPERADORES
// ========================================

// Operaciones aritméticas 
console.log("=== OPERADORES ARITMÉTICOS ===");
console.log("Suma: 5 + 3 =", 5 + 3);
console.log("Resta: 10 - 4 =", 10 - 4);
console.log("Multiplicación: 6 * 7 =", 6 * 7);
console.log("División: 20 / 5 =", 20 / 5);
console.log("Módulo: 10 % 3 =", 10 % 3);

// Operadores de comparación o relacionales
console.log("\n=== OPERADORES DE COMPARACIÓN ===");
console.log("Igual a: 5 == 5", 5 == 5);
console.log("No igual a: 5 != 3", 5 != 3);
console.log("Mayor que: 10 > 5", 10 > 5);
console.log("Menor que: 3 < 7", 3 < 7);
console.log("Mayor o igual que: 5 >= 5", 5 >= 5);
console.log("Menor o igual que: 4 <= 6", 4 <= 6);

// Operadores lógicos o booleanos
console.log("\n=== OPERADORES LÓGICOS ===");
console.log("AND (&&): true && false =", true && false);
console.log("OR (||): true || false =", true || false);
console.log("NOT (!): !true =", !true);

// Ejemplos prácticos con operadores
console.log("\n=== EJEMPLOS PRÁCTICOS ===");

var score = 8; // Variable de puntuación
console.log("Mid-level skills:", score > 0 && score < 8); // Verifica si la puntuación está entre 0 y 8

var timeRemaining = 0; // Variable de tiempo restante
var energy = 10; // Variable de energía
console.log("Game over: ", timeRemaining == 0 || energy == 0);

var num1 = 2;
var num2 = 5;
var test1 = num1 % 2;
var test2 = num2 % 2;
var result1 = test1 == 0;
var result2 = test2 == 0;
console.log("Is", num1, "an even number?", result1); // Verifica si num1 es par  
console.log("Is", num2, "an even number?", result2); // Verifica si num2 es par

console.log("Resultado de 5 + 10:", 5 + 10); 