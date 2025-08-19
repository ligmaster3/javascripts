// ========================================
// TIPOS DE DATOS BOOLEANOS EN JAVASCRIPT
// ========================================

console.log("=== TIPOS DE DATOS BOOLEANOS ===");
console.log("Los booleanos son un tipo de dato primitivo que solo puede tener dos valores: true o false\n");

// ========================================
// 1. VALORES BOOLEANOS PRIMITIVOS
// ========================================

console.log("1. VALORES BOOLEANOS PRIMITIVOS:");
console.log("true:", true, "| Tipo:", typeof true);
console.log("false:", false, "| Tipo:", typeof false);
console.log("");

// ========================================
// 2. CONSTRUCTOR BOOLEAN
// ========================================

console.log("2. CONSTRUCTOR BOOLEAN:");
let booleanTrue = new Boolean(true);
let booleanFalse = new Boolean(false);
console.log("new Boolean(true):", booleanTrue, "| Tipo:", typeof booleanTrue);
console.log("new Boolean(false):", booleanFalse, "| Tipo:", typeof booleanFalse);
console.log("¿Son iguales true y new Boolean(true)?", true === booleanTrue);
console.log("¿Son iguales false y new Boolean(false)?", false === booleanFalse);
console.log("");

// ========================================
// 3. CONVERSIÓN A BOOLEANO
// ========================================

console.log("3. CONVERSIÓN A BOOLEANO:");
console.log("Boolean() - Conversión explícita:");
console.log("Boolean(1):", Boolean(1));
console.log("Boolean(0):", Boolean(0));
console.log("Boolean('hola'):", Boolean('hola'));
console.log("Boolean(''):", Boolean(''));
console.log("Boolean([]):", Boolean([]));
console.log("Boolean({}):", Boolean({}));
console.log("Boolean(null):", Boolean(null));
console.log("Boolean(undefined):", Boolean(undefined));
console.log("");

// ========================================
// 4. VALORES FALSY Y TRUTHY
// ========================================

console.log("4. VALORES FALSY Y TRUTHY:");
console.log("Valores Falsy (se convierten a false):");
console.log("- false:", Boolean(false));
console.log("- 0:", Boolean(0));
console.log("- -0:", Boolean(-0));
console.log("- 0n (BigInt):", Boolean(0n));
console.log("- '' (string vacío):", Boolean(''));
console.log("- null:", Boolean(null));
console.log("- undefined:", Boolean(undefined));
console.log("- NaN:", Boolean(NaN));
console.log("");

console.log("Valores Truthy (se convierten a true):");
console.log("- true:", Boolean(true));
console.log("- Cualquier número distinto de 0:", Boolean(42));
console.log("- Cualquier string no vacío:", Boolean('hola'));
console.log("- Arrays (aunque estén vacíos):", Boolean([]));
console.log("- Objetos (aunque estén vacíos):", Boolean({}));
console.log("- Funciones:", Boolean(function () { }));
console.log("");

// ========================================
// 5. OPERADORES LÓGICOS
// ========================================

console.log("5. OPERADORES LÓGICOS:");
console.log("AND (&&) - Devuelve el primer valor falsy o el último valor si todos son truthy:");
console.log("true && true:", true && true);
console.log("true && false:", true && false);
console.log("false && true:", false && true);
console.log("false && false:", false && false);
console.log("'hola' && 'mundo':", 'hola' && 'mundo');
console.log("'hola' && false:", 'hola' && false);
console.log("");

console.log("OR (||) - Devuelve el primer valor truthy o el último valor si todos son falsy:");
console.log("true || true:", true || true);
console.log("true || false:", true || false);
console.log("false || true:", false || true);
console.log("false || false:", false || false);
console.log("'hola' || 'mundo':", 'hola' || 'mundo');
console.log("'' || 'mundo':", '' || 'mundo');
console.log("");

console.log("NOT (!) - Invierte el valor booleano:");
console.log("!true:", !true);
console.log("!false:", !false);
console.log("!!true:", !!true); // Doble negación
console.log("!!false:", !!false); // Doble negación
console.log("");

// ========================================
// 6. OPERADORES DE COMPARACIÓN
// ========================================

console.log("6. OPERADORES DE COMPARACIÓN:");
console.log("Igualdad estricta (===):");
console.log("true === true:", true === true);
console.log("true === false:", true === false);
console.log("true === 1:", true === 1);
console.log("");

console.log("Igualdad no estricta (==):");
console.log("true == 1:", true == 1);
console.log("false == 0:", false == 0);
console.log("true == 'true':", true == 'true');
console.log("");

// ========================================
// 7. EJEMPLOS PRÁCTICOS
// ========================================

console.log("7. EJEMPLOS PRÁCTICOS:");

// Validación de formulario
let nombre = "Juan";
let email = "";
let edad = 25;

console.log("Validación de formulario:");
console.log("Nombre válido:", Boolean(nombre));
console.log("Email válido:", Boolean(email));
console.log("Edad válida:", Boolean(edad));
console.log("Formulario completo:", Boolean(nombre) && Boolean(email) && Boolean(edad));

// Control de acceso
let usuarioAutenticado = true;
let tienePermisos = false;
let esAdmin = true;

console.log("\nControl de acceso:");
console.log("Puede acceder:", usuarioAutenticado && (tienePermisos || esAdmin));

// Configuración de aplicación
let modoDebug = false;
let modoProduccion = true;
let modoDesarrollo = false;

console.log("\nConfiguración de aplicación:");
console.log("Modo debug activo:", modoDebug);
console.log("Modo producción activo:", modoProduccion);
console.log("Modo desarrollo activo:", modoDesarrollo);

// ========================================
// 8. DIFERENCIAS IMPORTANTES
// ========================================

console.log("\n8. DIFERENCIAS IMPORTANTES:");
console.log("Boolean primitivo vs Constructor Boolean:");
console.log("typeof true:", typeof true);
console.log("typeof new Boolean(true):", typeof new Boolean(true));
console.log("true instanceof Boolean:", true instanceof Boolean);
console.log("new Boolean(true) instanceof Boolean:", new Boolean(true) instanceof Boolean);
console.log("");

console.log("Comparaciones:");
console.log("true == new Boolean(true):", true == new Boolean(true));
console.log("true === new Boolean(true):", true === new Boolean(true));
console.log("");

// ========================================
// 9. MEJORES PRÁCTICAS
// ========================================

console.log("9. MEJORES PRÁCTICAS:");
console.log("✅ Usar valores primitivos booleanos (true/false)");
console.log("❌ Evitar new Boolean() en la mayoría de casos");
console.log("✅ Usar === para comparaciones estrictas");
console.log("✅ Usar conversión explícita Boolean() cuando sea necesario");
console.log("✅ Usar valores truthy/falsy para validaciones simples");
console.log("");

// ========================================
// 10. CASOS DE USO COMUNES
// ========================================

console.log("10. CASOS DE USO COMUNES:");

// Validación condicional
let valor = "texto";
if (valor) {
    console.log("✅ El valor es truthy");
} else {
    console.log("❌ El valor es falsy");
}

// Operador ternario
let resultado = valor ? "Verdadero" : "Falso";
console.log("Resultado del operador ternario:", resultado);

// Valores por defecto
let configuracion = null;
let valorPorDefecto = configuracion || "valor predeterminado";
console.log("Valor por defecto:", valorPorDefecto);

console.log("\n=== FIN DE LA EXPLICACIÓN DE BOOLEANOS ==="); 