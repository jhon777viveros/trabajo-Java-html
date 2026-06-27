// Ejercicio 3  Terminal

// Arreglo de los estudiantes
const estudiantes = [
    { nombre: "Jhon", nota: 4.5 },
    { nombre: "Maria", nota: 3.8 },
    { nombre: "messi", nota: 2.9 },
    { nombre: "tatiana", nota: 5.0 },
    { nombre: "Pedro", nota: 3.2 },
    { nombre: "Sofia", nota: 4.1 }
];

// Variables
let sumaNotas = 0;
let notaMayor = estudiantes[0].nota;
let notaMenor = estudiantes[0].nota;
let aprobados = 0;

// Recorrer el arreglo
for (const estudiante of estudiantes) {

    let estado;

    if (estudiante.nota >= 3.5) {
        estado = "APROBADO";
        aprobados++;
    } else {
        estado = "REPROBADO";
    }

    console.log("Nombre:", estudiante.nombre);
    console.log("Nota:", estudiante.nota);
    console.log("Estado:", estado);
    console.log("----------------------");

    sumaNotas = sumaNotas + estudiante.nota;

    if (estudiante.nota > notaMayor) {
        notaMayor = estudiante.nota;
    }

    if (estudiante.nota < notaMenor) {
        notaMenor = estudiante.nota;
    }

}

// Calcular promedio

let promedio = sumaNotas / 6;

// Mostrar resultados
console.log("===== REPORTE FINAL =====");
console.log("Promedio del grupo:", promedio);
console.log("Nota más alta:", notaMayor);
console.log("Nota más baja:", notaMenor);
console.log("Estudiantes aprobados:", aprobados);