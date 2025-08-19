// ========================================
// EJERCICIOS DE ESTRUCTURAS CONDICIONALES
// ========================================

console.log("\n=== EJEMPLOS PRÁCTICOS ===");

var edad = 10;

if (edad >= 65) {
    console.log("usted obtiene sus ingresos de pension")
} else if (edad < 65 && edad >= 18) {
    console.log("cada mes reciben un salario");
} else if (edad < 18) {
    console.log("Obtiene una asignación");
} else { console.log("El valor de la variable edad no es numérico"); }


// emplo practico 2

var day = "Domingo";
switch (day) {

    case "Lunes":
        console.log("Hoy es lunes");
        break;
    case "Martes":
        console.log("Hoy es martes");
        break;
    case "Miercoles":
        console.log("Hoy es miercoles");
        break;
    case "Jueves":
        console.log("Hoy es jueves");
        break;
    case "Viernes":
        console.log("Hoy es viernes");
        break;
    case "Sabado":
        console.log("Hoy es sabado");
        break;
    case "Domingo":
        console.log("Hoy es domingo");
        break;
    default:
        console.log('There is no such day');
        break;
}
// ========================================
// ejercicio practico 3
