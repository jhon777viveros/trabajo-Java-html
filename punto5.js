// Ejercicio 5 Terminal


let nombre = "Jhon";
let saldo = 500000;
let retiro = 200000;

// procesar el retiro
function procesarRetiro(nombre, saldo, retiro) {

    if (retiro <= 0) {
        return {
            mensaje: "El monto debe ser mayor a cero"
        };
    }

    if (saldo >= retiro) {

        let nuevoSaldo = saldo - retiro;

        return {
            nombre: nombre,
            saldoAnterior: saldo,
            montoRetirado: retiro,
            saldoNuevo: nuevoSaldo,
            mensaje: "Retiro realizado con éxito"
        };

    } else {

        let falta = retiro - saldo;

        return {
            nombre: nombre,
            saldoDisponible: saldo,
            falta: falta,
            mensaje: "Saldo insuficiente"
        };

    }

}

let resultado = procesarRetiro(nombre, saldo, retiro);

console.log(resultado.mensaje);

if (resultado.saldoNuevo != undefined) {

    console.log("Nombre:", resultado.nombre);
    console.log("Saldo anterior:", resultado.saldoAnterior);
    console.log("Monto retirado:", resultado.montoRetirado);
    console.log("Nuevo saldo:", resultado.saldoNuevo);

} else if (resultado.falta != undefined) {

    console.log("Nombre:", resultado.nombre);
    console.log("Saldo disponible:", resultado.saldoDisponible);
    console.log("Le faltan:", resultado.falta);

}