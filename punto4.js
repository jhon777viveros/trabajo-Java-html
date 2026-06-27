// Ejercicio 4  Terminal


const ventas = [
    { dia: "Lunes", vendedor: "Ana", unidades: 12, totalVendido: 250000 },
    { dia: "Martes", vendedor: "Carlos", unidades: 8, totalVendido: 180000 },
    { dia: "Miércoles", vendedor: "Pedro", unidades: 15, totalVendido: 300000 },
    { dia: "Jueves", vendedor: "María", unidades: 9, totalVendido: 200000 },
    { dia: "Viernes", vendedor: "Juan", unidades: 14, totalVendido: 280000 }
];

// calcular el total de la semana
function calcularTotal() {
    return ventas.reduce((total, venta) => total + venta.totalVendido, 0);
}

// encontrar el día con mayor venta
function mejorDia() {
    return ventas.reduce((mayor, venta) => {
        if (venta.totalVendido > mayor.totalVendido) {
            return venta;
        } else {
            return mayor;
        }
    });
}

// filtrar los días con más de 10 unidades
function diasDestacados() {
    return ventas.filter((venta) => venta.unidades > 10);
}

//  imprimir el reporte
function imprimirReporte() {

    console.log("===== REPORTE SEMANAL =====");

    console.log("Total de la semana:", calcularTotal());

    let mejor = mejorDia();

    console.log(" ");
    console.log("Día con mayor venta:");
    console.log("Día:", mejor.dia);
    console.log("Vendedor:", mejor.vendedor);
    console.log("Unidades:", mejor.unidades);
    console.log("Total vendido:", mejor.totalVendido);

    console.log(" ");
    console.log("Días con más de 10 unidades:");

    let destacados = diasDestacados();

    for (const venta of destacados) {
        console.log("----------------------");
        console.log("Día:", venta.dia);
        console.log("Vendedor:", venta.vendedor);
        console.log("Unidades:", venta.unidades);
        console.log("Total vendido:", venta.totalVendido);
    }
}

imprimirReporte();