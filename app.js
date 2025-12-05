window.alert ("Favor de ingresar 3 notas por alumno para calcular su promedio final de curso. Las ponderaciones para la Nota 1, Nota 2 y Nota 3 son 25%, 35% y 40% respectivamente.");

// Pedir cantidad de alumnos
let cantidadAlumnos = parseFloat(prompt("Ingrese la cantidad de alumnos del curso:"));

// Acumulador de notas del curso
let notasCurso = 0;

// Ciclo para cada alumno
for (let i = 1; i <= cantidadAlumnos; i++) {
    // Pedir notas
    let nota1 = parseFloat(prompt("Ingrese la Nota 1 del alumno " + i + ":"));
    let nota2 = parseFloat(prompt("Ingrese la Nota 2 del alumno " + i + ":"));
    let nota3 = parseFloat(prompt("Ingrese la Nota 3 del alumno " + i + ":"));

    // Calcular promedio ponderado del alumno
    let promedioAlumno = (nota1 * 0.25) + (nota2 * 0.35) + (nota3 * 0.40);

    // Acumular en notasCurso
    notasCurso += promedioAlumno;
}

// Promedio final del curso
let promedioCurso = notasCurso / cantidadAlumnos;

// Mostrar resultado
document.write("El promedio final del curso es: " + promedioCurso.toFixed(2));
