// ingrese la base y la altura del rectángulo
let base = parseFloat(prompt("Ingrese la base del rectángulo:"));
let altura = parseFloat(prompt("Ingrese la altura del rectángulo:"));
// calcular el área y el perímetro
let area = base * altura;
let perimetro = 2 * (base + altura);
// mostrar el área y el perímetro
alert("El área del rectángulo es: " + area.toFixed(1));
alert("El perímetro del rectángulo es: " + perimetro.toFixed(1));