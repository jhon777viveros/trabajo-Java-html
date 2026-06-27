// Ejercicio 1  Terminal


// Datos del cliente
let nombre = "Jhon";
let peso = 3;
let ciudad = "Bogotá";

// Variables
let tarifa = 0;

// Calcular tarifa según el peso
if (peso < 2) {
    tarifa = 8000;
} else if (peso >= 2 && peso <= 5) {
    tarifa = 15000;
} else {
    tarifa = 25000;
}

// Operador ternario
let recargo = ciudad == "Bogotá" ? 5000 : 0;

// Total
let total = tarifa + recargo;

// Mostrar resultados
console.log("===== FACTURA DE ENVÍO =====");
console.log("Cliente:", nombre);
console.log("Ciudad:", ciudad);
console.log("Peso:", peso, "kg");
console.log("Tarifa: $" + tarifa);
console.log("Recargo: $" + recargo);
console.log("Total: $" + total);