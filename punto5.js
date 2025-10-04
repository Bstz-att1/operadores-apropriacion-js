// Definir las variables
let valor1, valor2, valor3, valor4, valor5, valor6

valor1 = parseInt(20)
valor2 = parseInt(10)
valor3= parseInt(5)
valor4 = parseInt(3)
valor5 = parseInt(2)
valor6 = parseInt(4);

// Realizar la operacion (20 + 10) / 5 + 3 * 2 - 4 * (20 + 10) / 5 + 3 * 2 - 4 * (20 + 10) / 5 + 3 * 2 - 4
let resultado_suma = 
(valor1 + valor2) / valor3 + 
valor4 * valor5 - 
valor6 * (valor1 + valor2) / valor3 + 
valor4 * valor5 - 
valor6 * (valor1 + valor2) / valor3 + 
valor4 * valor5 - 
valor6;

// Mostrar el resultado en consola
console.log(`El resultado de la ecuacion es: ${resultado_suma}`)
