// Ejercicio 2  Terminal


// Datos del afiliado
let nombre = "Jhon";
let edad = 17;
let plan = 2;

// Variables
let nombrePlan = "";
let valorPlan = 0;
let descuento = 0;
let total = 0;

// Determinar el plan
switch (plan) {
    case 1:
        nombrePlan = "Basico";
        valorPlan = 80000;
        break;

    case 2:
        nombrePlan = "Estandar";
        valorPlan = 130000;
        break;

    case 3:
        nombrePlan = "Premium";
        valorPlan = 200000;
        break;

    default:
        console.log("Opcion no valida");
}

// Solo realiza el cálculo si el plan existe
if (valorPlan > 0) {

    // Calcular descuento
    if (edad < 18) {
        descuento = valorPlan * 0.20;
    } else if (edad >= 60 && edad <= 99) {
        descuento = valorPlan * 0.30;
    } else {
        descuento = 0;
    }

    // Valor final
    total = valorPlan - descuento;

    // Mostrar resultados
    console.log("====== GIMNASIO ======");
    console.log("Afiliado:", nombre);
    console.log("Edad:", edad);
    console.log("Plan:", nombrePlan);
    console.log("Valor del plan: $" + valorPlan);
    console.log("Descuento: $" + descuento);
    console.log("Valor final: $" + total);
}