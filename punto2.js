// ingrese las tres notas
let Nota1 = parseFloat(prompt("Ingrese la primera nota:"));
let Nota2 = parseFloat(prompt("Ingrese la segunda nota:"));
let Nota3 = parseFloat(prompt("Ingrese la tercera nota:"));
// calcular el promedio
let Promedio = (Nota1 + Nota2 + Nota3) / 3;
// mostrar el promedio
alert("El promedio de las notas es: " + Promedio.toFixed(1));