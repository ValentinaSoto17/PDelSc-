function sumar(a, b) { return a + b; }
function restar(a, b) { return a - b; }
function multiplicar(a, b) { return a * b; }
function dividir(a, b) { return b !== 0 ? a / b : "No se puede dividir por cero"; }

console.log("Ejercicio 3");
console.log("(4+5):", sumar(4, 5));
console.log("(4-2):", restar(3, 6));
console.log("(2*4):", multiplicar(2, 7));
console.log("(20/4):", dividir(20, 4));