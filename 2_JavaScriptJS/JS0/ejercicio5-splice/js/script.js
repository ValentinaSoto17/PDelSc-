let letras = ['A', 'B', 'C', 'D', 'E', 'F'];
let nombres = ['Ana', 'Pedro', 'Lucía'];
let elementos = ['A', 'B', 'C', 'D', 'E'];

function mostrarResultado(id, mensaje) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = mensaje;
}

function actualizarDisplay(id, array) {
    const d = document.getElementById(id);
    if (d) d.textContent = `[${array.join(', ')}]`;
}

// 5.1 - Eliminar letras
function eliminarLetras() {
    const eliminados = letras.splice(1, 2);
    actualizarDisplay('letrasDisplay', letras);
    mostrarResultado('result-1', 
        `<span class="danger">Eliminados: [${eliminados.join(', ')}]</span><br>[<span class="highlight">${letras.join('</span>, <span class="highlight">')}</span>]`
    );
}

function resetearLetras() {
    letras = ['A', 'B', 'C', 'D', 'E', 'F'];
    actualizarDisplay('letrasDisplay', letras);
    mostrarResultado('result-1', `<span class="success">Reseteado</span>`);
}

// 5.2 - Insertar nombre
function insertarNombre() {
    const nombre = document.getElementById('nombreInsertar').value.trim();
    if (!nombre) {
        mostrarResultado('result-2', `<span class="danger"> Escribe un nombre</span>`);
        return;
    }
    nombres.splice(1, 0, nombre);
    mostrarResultado('result-2', 
        `Insertado "${nombre}" en posición 1<br>[<span class="highlight">${nombres.join('</span>, <span class="highlight">')}</span>]`
    );
}

function resetearNombres() {
    nombres = ['Ana', 'Pedro', 'Lucía'];
    document.getElementById('nombreInsertar').value = 'Carlos';
    mostrarResultado('result-2', 
        `<span class="success">Reseteado</span><br>[<span class="highlight">${nombres.join('</span>, <span class="highlight">')}</span>]`
    );
}

// 5.3 - Reemplazar elementos
function reemplazarElementos() {
    const r1 = document.getElementById('reemplazo1').value.trim();
    const r2 = document.getElementById('reemplazo2').value.trim();
    if (!r1 || !r2) {
        mostrarResultado('result-3', `<span class="danger">Completa ambos campos</span>`);
        return;
    }
    const reemplazados = elementos.splice(2, 2, r1, r2);
    mostrarResultado('result-3', 
        `Reemplazados: [${reemplazados.join(', ')}] → [${r1}, ${r2}]<br>[<span class="highlight">${elementos.join('</span>, <span class="highlight">')}</span>]`
    );
}

function resetearElementos() {
    elementos = ['A', 'B', 'C', 'D', 'E'];
    document.getElementById('reemplazo1').value = 'X';
    document.getElementById('reemplazo2').value = 'Y';
    mostrarResultado('result-3', 
        `<span class="success">Reseteado</span><br>[<span class="highlight">${elementos.join('</span>, <span class="highlight">')}</span>]`
    );
}

document.addEventListener('DOMContentLoaded', function() {
    actualizarDisplay('letrasDisplay', letras);
});