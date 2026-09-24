const numerosReduce = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const numerosMultiplicar = [2, 3, 4, 5];
const productos = [
    { nombre: 'Laptop', precio: 1000 },
    { nombre: 'Mouse', precio: 25 },
    { nombre: 'Teclado', precio: 80 },
    { nombre: 'Monitor', precio: 350 },
    { nombre: 'Auriculares', precio: 45 }
];

function mostrarResultado(id, mensaje) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = mensaje;
}

// 12.1 - Sumar elementos
function sumarElementos() {
    const suma = numerosReduce.reduce((acum, actual) => acum + actual, 0);
    mostrarResultado('result-1', 
        `Array: [${numerosReduce.join(', ')}]<br> Suma: <span class="highlight" style="font-size:1.5rem;">${suma}</span>`
    );
}

// 12.2 - Multiplicar elementos
function multiplicarElementos() {
    const producto = numerosMultiplicar.reduce((acum, actual) => acum * actual, 1);
    mostrarResultado('result-2', 
        `Array: [${numerosMultiplicar.join(', ')}]<br> Producto: <span class="highlight" style="font-size:1.5rem;">${producto}</span>`
    );
}

// 12.3 - Total de precios
function totalPrecios() {
    const total = productos.reduce((acum, producto) => acum + producto.precio, 0);
    mostrarResultado('result-3', 
        `Productos:<br>${productos.map(p => `  • ${p.nombre}: $${p.precio}`).join('<br>')}<br><br> Total: <span class="highlight" style="font-size:1.5rem;">$${total}</span>`
    );
}