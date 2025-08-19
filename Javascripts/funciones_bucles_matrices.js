// ========================================
// FUNCIONES, BUCLES Y MATRICES EN JAVASCRIPT
// ========================================

console.log("=== FUNCIONES, BUCLES Y MATRICES ===");
console.log("Aprenderemos sobre funciones, propiedades de datos, bucles y matrices\n");

// ========================================
// 1. PROPIEDADES DE DATOS
// ========================================

console.log("1. PROPIEDADES DE DATOS:");

// Propiedad .length para strings
let texto = "Hola Mundo";
console.log("String:", texto);
console.log("Longitud del string:", texto.length);
console.log("Primer carácter:", texto[0]);
console.log("Último carácter:", texto[texto.length - 1]);
console.log("");

// Propiedad .length para arrays
let frutas = ["manzana", "banana", "naranja", "uva"];
console.log("Array de frutas:", frutas);
console.log("Número de elementos:", frutas.length);
console.log("Primer elemento:", frutas[0]);
console.log("Último elemento:", frutas[frutas.length - 1]);
console.log("");

// Otras propiedades útiles
let numeros = [1, 2, 3, 4, 5];
console.log("Array de números:", numeros);
console.log("Índice del último elemento:", numeros.length - 1);
console.log("¿Está vacío el array?", numeros.length === 0);
console.log("");

// ========================================
// 2. FUNCIONES
// ========================================

console.log("2. FUNCIONES:");

// Función básica
function saludar(nombre) {
    return "¡Hola " + nombre + "!";
}
console.log("Función básica:", saludar("Juan"));

// Función con múltiples parámetros
function sumar(a, b) {
    return a + b;
}
console.log("Suma:", sumar(5, 3));

// Función que trabaja con arrays
function obtenerLongitud(array) {
    return array.length;
}
console.log("Longitud del array frutas:", obtenerLongitud(frutas));

// Función que encuentra el elemento más largo
function elementoMasLargo(array) {
    let masLargo = array[0];
    for (let i = 1; i < array.length; i++) {
        if (array[i].length > masLargo.length) {
            masLargo = array[i];
        }
    }
    return masLargo;
}
console.log("Elemento más largo en frutas:", elementoMasLargo(frutas));

// Función que suma todos los elementos de un array
function sumarArray(array) {
    let suma = 0;
    for (let i = 0; i < array.length; i++) {
        suma += array[i];
    }
    return suma;
}
console.log("Suma de todos los números:", sumarArray(numeros));

// Función que cuenta elementos que cumplen una condición
function contarElementos(array, condicion) {
    let contador = 0;
    for (let i = 0; i < array.length; i++) {
        if (condicion(array[i])) {
            contador++;
        }
    }
    return contador;
}

// Contar números pares
let numerosPares = contarElementos(numeros, function (numero) {
    return numero % 2 === 0;
});
console.log("Números pares en el array:", numerosPares);

// Contar frutas que empiezan con 'm'
let frutasConM = contarElementos(frutas, function (fruta) {
    return fruta[0] === 'm';
});
console.log("Frutas que empiezan con 'm':", frutasConM);
console.log("");

// ========================================
// 3. BUCLES
// ========================================

console.log("3. BUCLES:");

// Bucle for básico
console.log("Bucle for básico:");
for (let i = 0; i < 5; i++) {
    console.log("Iteración:", i);
}
console.log("");

// Bucle for con array
console.log("Bucle for con array:");
for (let i = 0; i < frutas.length; i++) {
    console.log("Fruta", i + 1 + ":", frutas[i]);
}
console.log("");

// Bucle for...of (para valores)
console.log("Bucle for...of (valores):");
for (let fruta of frutas) {
    console.log("Fruta:", fruta);
}
console.log("");

// Bucle for...in (para índices/propiedades)
console.log("Bucle for...in (índices):");
for (let indice in frutas) {
    console.log("Índice:", indice, "Valor:", frutas[indice]);
}
console.log("");

// Bucle while
console.log("Bucle while:");
let contador = 0;
while (contador < 3) {
    console.log("Contador:", contador);
    contador++;
}
console.log("");

// Bucle do...while
console.log("Bucle do...while:");
let numero = 1;
do {
    console.log("Número:", numero);
    numero++;
} while (numero <= 3);
console.log("");

// ========================================
// 4. MATRICES (ARRAYS)
// ========================================

console.log("4. MATRICES (ARRAYS):");

// Crear matrices
let matriz1 = [1, 2, 3];
let matriz2 = [4, 5, 6];
let matriz3 = [7, 8, 9];

console.log("Matriz 1:", matriz1);
console.log("Matriz 2:", matriz2);
console.log("Matriz 3:", matriz3);

// Acceder a elementos
console.log("Primer elemento de matriz1:", matriz1[0]);
console.log("Último elemento de matriz2:", matriz2[matriz2.length - 1]);

// Agregar elementos
matriz1.push(10);
console.log("Matriz 1 después de push:", matriz1);

// Eliminar último elemento
let ultimoElemento = matriz2.pop();
console.log("Último elemento eliminado:", ultimoElemento);
console.log("Matriz 2 después de pop:", matriz2);

// Agregar al inicio
matriz3.unshift(0);
console.log("Matriz 3 después de unshift:", matriz3);

// Eliminar del inicio
let primerElemento = matriz3.shift();
console.log("Primer elemento eliminado:", primerElemento);
console.log("Matriz 3 después de shift:", matriz3);

// Buscar elementos
console.log("¿Existe el 5 en matriz2?", matriz2.includes(5));
console.log("Índice del 5 en matriz2:", matriz2.indexOf(5));

// Ordenar matrices
let numerosDesordenados = [3, 1, 4, 1, 5, 9, 2, 6];
console.log("Números desordenados:", numerosDesordenados);
numerosDesordenados.sort();
console.log("Números ordenados:", numerosDesordenados);

// Invertir matriz
let matrizOriginal = [1, 2, 3, 4, 5];
console.log("Matriz original:", matrizOriginal);
matrizOriginal.reverse();
console.log("Matriz invertida:", matrizOriginal);
console.log("");

// ========================================
// 5. MÉTODOS DE ARRAYS
// ========================================

console.log("5. MÉTODOS DE ARRAYS:");

// forEach - ejecutar función para cada elemento
console.log("forEach - duplicar cada número:");
let numerosParaDuplicar = [1, 2, 3, 4];
numerosParaDuplicar.forEach(function (numero) {
    console.log(numero * 2);
});

// map - crear nuevo array transformando elementos
console.log("\nmap - crear array con números duplicados:");
let numerosDuplicados = numerosParaDuplicar.map(function (numero) {
    return numero * 2;
});
console.log("Array original:", numerosParaDuplicar);
console.log("Array duplicado:", numerosDuplicados);

// filter - crear nuevo array con elementos que cumplan condición
console.log("\nfilter - filtrar números pares:");
let numerosParesFiltrados = numerosParaDuplicar.filter(function (numero) {
    return numero % 2 === 0;
});
console.log("Números pares:", numerosParesFiltrados);

// reduce - reducir array a un solo valor
console.log("\nreduce - sumar todos los números:");
let sumaTotal = numerosParaDuplicar.reduce(function (acumulador, numero) {
    return acumulador + numero;
}, 0);
console.log("Suma total:", sumaTotal);

// find - encontrar primer elemento que cumpla condición
console.log("\nfind - encontrar primer número mayor a 2:");
let primerMayorA2 = numerosParaDuplicar.find(function (numero) {
    return numero > 2;
});
console.log("Primer número mayor a 2:", primerMayorA2);

// some - verificar si al menos un elemento cumple condición
console.log("\nsome - ¿Hay algún número mayor a 3?:");
let hayMayorA3 = numerosParaDuplicar.some(function (numero) {
    return numero > 3;
});
console.log("Resultado:", hayMayorA3);

// every - verificar si todos los elementos cumplen condición
console.log("\nevery - ¿Todos los números son menores a 5?:");
let todosMenoresA5 = numerosParaDuplicar.every(function (numero) {
    return numero < 5;
});
console.log("Resultado:", todosMenoresA5);
console.log("");

// ========================================
// 6. EJEMPLOS PRÁCTICOS
// ========================================

console.log("6. EJEMPLOS PRÁCTICOS:");

// Ejemplo 1: Calcular promedio de notas
function calcularPromedio(notas) {
    if (notas.length === 0) return 0;

    let suma = notas.reduce(function (acum, nota) {
        return acum + nota;
    }, 0);

    return suma / notas.length;
}

let notasEstudiante = [85, 90, 78, 92, 88];
console.log("Notas del estudiante:", notasEstudiante);
console.log("Promedio:", calcularPromedio(notasEstudiante));

// Ejemplo 2: Encontrar palabras más largas
function palabrasMasLargas(palabras, longitud) {
    return palabras.filter(function (palabra) {
        return palabra.length > longitud;
    });
}

let palabras = ["casa", "automóvil", "perro", "computadora", "sol"];
console.log("\nPalabras:", palabras);
console.log("Palabras con más de 4 letras:", palabrasMasLargas(palabras, 4));

// Ejemplo 3: Contar vocales en un texto
function contarVocales(texto) {
    let vocales = ['a', 'e', 'i', 'o', 'u'];
    let contador = 0;

    for (let i = 0; i < texto.length; i++) {
        let letra = texto[i].toLowerCase();
        if (vocales.includes(letra)) {
            contador++;
        }
    }

    return contador;
}

let textoEjemplo = "Hola Mundo JavaScript";
console.log("\nTexto:", textoEjemplo);
console.log("Número de vocales:", contarVocales(textoEjemplo));

// Ejemplo 4: Crear matriz de números pares
function generarNumerosPares(cantidad) {
    let numerosPares = [];
    for (let i = 0; i < cantidad; i++) {
        numerosPares.push(i * 2);
    }
    return numerosPares;
}

console.log("\nPrimeros 5 números pares:", generarNumerosPares(5));

// Ejemplo 5: Verificar si un array está ordenado
function estaOrdenado(array) {
    for (let i = 0; i < array.length - 1; i++) {
        if (array[i] > array[i + 1]) {
            return false;
        }
    }
    return true;
}

let arrayOrdenado = [1, 2, 3, 4, 5];
let arrayDesordenado = [3, 1, 4, 2, 5];

console.log("\n¿Está ordenado [1,2,3,4,5]?:", estaOrdenado(arrayOrdenado));
console.log("¿Está ordenado [3,1,4,2,5]?:", estaOrdenado(arrayDesordenado));

// ========================================
// 7. FUNCIONES AVANZADAS CON BUCLES
// ========================================

console.log("\n7. FUNCIONES AVANZADAS CON BUCLES:");

// Función que encuentra el elemento máximo
function encontrarMaximo(array) {
    if (array.length === 0) return null;

    let maximo = array[0];
    for (let i = 1; i < array.length; i++) {
        if (array[i] > maximo) {
            maximo = array[i];
        }
    }
    return maximo;
}

// Función que encuentra el elemento mínimo
function encontrarMinimo(array) {
    if (array.length === 0) return null;

    let minimo = array[0];
    for (let i = 1; i < array.length; i++) {
        if (array[i] < minimo) {
            minimo = array[i];
        }
    }
    return minimo;
}

let numerosParaAnalizar = [23, 45, 12, 67, 8, 34];
console.log("Números para analizar:", numerosParaAnalizar);
console.log("Máximo:", encontrarMaximo(numerosParaAnalizar));
console.log("Mínimo:", encontrarMinimo(numerosParaAnalizar));

// Función que invierte un array
function invertirArray(array) {
    let invertido = [];
    for (let i = array.length - 1; i >= 0; i--) {
        invertido.push(array[i]);
    }
    return invertido;
}

console.log("\nArray original:", frutas);
console.log("Array invertido:", invertirArray(frutas));

// Función que elimina duplicados
function eliminarDuplicados(array) {
    let unicos = [];
    for (let i = 0; i < array.length; i++) {
        if (!unicos.includes(array[i])) {
            unicos.push(array[i]);
        }
    }
    return unicos;
}

let arrayConDuplicados = [1, 2, 2, 3, 4, 4, 5];
console.log("\nArray con duplicados:", arrayConDuplicados);
console.log("Array sin duplicados:", eliminarDuplicados(arrayConDuplicados));

console.log("\n=== FIN DE LA EXPLICACIÓN ==="); 