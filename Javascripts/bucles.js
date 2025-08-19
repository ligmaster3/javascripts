// ========================================
// EJERCICIOS DE BUCLES (LOOPS)
// ========================================

console.log("=== BUCLES EN JAVASCRIPT ===");

// ========================================
// BUCLE FOR
// ========================================

console.log("\n--- BUCLE FOR ---");

// Contar del 1 al 5
console.log("Contando del 1 al 5:");
for (var i = 1; i <= 5; i++) {
    console.log("Número:", i);
}
// asendente
for (var i = 1; i <= 5; i++) {
    console.log("Número:", i);
}
// descendente
for (var i = 5; i >= 1; i--) {
    console.log("Número:", i);
}

// Contar de 2 en 2
console.log("\nContando de 2 en 2 del 0 al 10:");
for (var i = 0; i <= 10; i += 2) {
    console.log("Número par:", i);
}


// Sumar números del 1 al 10
var suma = 0;
for (var i = 1; i <= 10; i++) {
    suma += i;
}
console.log("\nSuma de números del 1 al 10:", suma);

// ========================================
// BUCLE WHILE
// ========================================

console.log("\n--- BUCLE WHILE ---");

// Contar hasta 5
var contador = 1;
console.log("Contando con while:");
while (contador <= 5) {
    console.log("Contador:", contador);
    contador++;
}
// while descendente
var contador = 5;
console.log("Contando con while:");
while (contador >= 1) {
    console.log("Contador:", contador);
    contador--;
}

var fecha = 2018;
while (fecha <= 2025) {
    console.log("Año:", fecha);
    fecha++;
}
// ========================================
// BUCLE ANIDADO
// ========================================

for (var i = 1; i <= 2; i++) {

    for (var j = 1; j <= 5; j++) {

    }
}

// ========================================
// BUCLE DO-WHILE
// ========================================

console.log("\n--- BUCLE DO-WHILE ---");

// Ejecutar al menos una vez
var numero = 1;
console.log("Ejecutando do-while:");
do {
    console.log("Número:", numero);
    numero++;
} while (numero <= 3);



// ========================================
// BUCLES ANIDADOS
// ========================================

console.log("\n--- BUCLES ANIDADOS ---");

// Tabla de multiplicar del 1 al 3
console.log("Tabla de multiplicar:");
for (var i = 1; i <= 3; i++) {
    console.log("\nTabla del", i + ":");
    for (var j = 1; j <= 5; j++) {
        console.log(i + " x " + j + " = " + (i * j));
    }
}

// ========================================
// BUCLES CON OBJETOS
// condicionales y blucles 

// ========================================
// CONTROL DE BUCLES (BREAK Y CONTINUE)
// ========================================

console.log("\n--- CONTROL DE BUCLES ---");

// Usando break
console.log("Números del 1 al 10 (parando en 5):");
for (var i = 1; i <= 10; i++) {
    if (i === 6) {
        break; // Sale del bucle cuando i es 6
    }
    console.log("Número:", i);
}

// Usando continue
console.log("\nNúmeros del 1 al 10 (saltando el 5):");
for (var i = 1; i <= 10; i++) {
    if (i === 5) {
        continue; // Salta la iteración cuando i es 5
    }
    console.log("Número:", i);
}

// ========================================
// EJERCICIOS PRÁCTICOS
// ========================================
var ejercicio = "Ejercicio práctico de bucles";
for (var i = 1; i <= 10; i++) {
if (i == 1) {
    console.log("Ejercicio práctico de bucles");
} else if(i == 2 ) {
    console.log("Ejercicio práctico de bucles");
} else if (i == 3) {
    console.log("Ejercicio práctico de bucles");
} else {
    console.log(i);
}
}

console.log("\n=== EJERCICIOS PRÁCTICOS ===");

for(var i = 1; i<=10; i++){
    switch(i){
         case(1):
         console.log("Gold medal");
            break;
         case(2):
         console.log("Silver medal");
            break;
         case(3):
         console.log("Bronze medal");
            break;
         default:
         console.log(i);
            break;

    }
}


console.log("\n--- EJERCICIOS PRÁCTICOS ---");

// Calcular factorial
var numero = 5;
var factorial = 1;
for (var i = 1; i <= numero; i++) {
    factorial *= i;
}
console.log("Factorial de", numero + ":", factorial);

// Encontrar números pares del 1 al 20
console.log("\nNúmeros pares del 1 al 20:");
for (var i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i + " es par");
    }
}

// Crear patrón de asteriscos
console.log("\nPatrón de asteriscos:");
for (var i = 1; i <= 5; i++) {
    var linea = "";
    for (var j = 1; j <= i; j++) {
        linea += "* ";
    }
    console.log(linea);
} 