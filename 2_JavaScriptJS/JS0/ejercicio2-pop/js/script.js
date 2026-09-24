let animales = [' Perro', ' Gato', ' Pájaro', ' Pez'];
let compras = ['Pan', 'Leche', 'Huevos', 'Queso', 'Manzanas'];
let numerosPop = [1, 2, 3, 4, 5];

function mostrarResultado(id, mensaje) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = mensaje;
}

function actualizarDisplay(id, array) {
    const d = document.getElementById(id);
    if (d) d.textContent = `[${array.join(', ')}]`;
}

// 2.1 - Eliminar animal
function eliminarAnimal() {
    if (animales.length === 0) {
        mostrarResultado('result-1', `<span class="danger"> No hay más animales</span>`);
        return;
    }
    const eliminado = animales.pop();
    actualizarDisplay('animalesDisplay', animales);
    mostrarResultado('result-1', 
        `<span class="danger"> Eliminado: ${eliminado}</span><br> [<span class="highlight">${animales.join('</span>, <span class="highlight">')}</span>]`
    );
}

function resetearAnimales() {
    animales = [' Perro', ' Gato', ' Pájaro', ' Pez'];
    actualizarDisplay('animalesDisplay', animales);
    mostrarResultado('result-1', `<span class="success">Reseteado</span>`);
}

// 2.2 - Eliminar producto
function eliminarProducto() {
    if (compras.length === 0) {
        mostrarResultado('result-2', `<span class="danger">Lista vacía</span>`);
        return;
    }
    const eliminado = compras.pop();
    actualizarDisplay('comprasDisplay', compras);
    mostrarResultado('result-2', 
        `<span class="danger">Eliminado: ${eliminado}</span><br> [<span class="highlight">${compras.join('</span>, <span class="highlight">')}</span>]`
    );
}

function resetearCompras() {
    compras = ['Pan', 'Leche', 'Huevos', 'Queso', 'Manzanas'];
    actualizarDisplay('comprasDisplay', compras);
    mostrarResultado('result-2', `<span class="success">Reseteado</span>`);
}

// 2.3 - Vaciar array
function vaciarArray() {
    if (numerosPop.length === 0) {
        mostrarResultado('result-3', `<span class="danger">Array ya vacío</span>`);
        return;
    }
    const eliminados = [];
    while (numerosPop.length > 0) {
        eliminados.push(numerosPop.pop());
    }
    actualizarDisplay('numerosDisplayPop', numerosPop);
    mostrarResultado('result-3', 
        `<span class="success">Array vaciado</span><br>🗑️ Eliminados: [<span class="highlight">${eliminados.join('</span>, <span class="highlight">')}</span>]`
    );
}

function resetearNumerosPop() {
    numerosPop = [1, 2, 3, 4, 5];
    actualizarDisplay('numerosDisplayPop', numerosPop);
    mostrarResultado('result-3', `<span class="success">🔄 Reseteado</span>`);
}

document.addEventListener('DOMContentLoaded', function() {
    actualizarDisplay('animalesDisplay', animales);
    actualizarDisplay('comprasDisplay', compras);
    actualizarDisplay('numerosDisplayPop', numerosPop);
});