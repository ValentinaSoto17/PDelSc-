let numerosShift = [10, 20, 30, 40, 50];
let mensajes = ['Hola', '¿Cómo estás?', 'Nos vemos mañana', '¡Feliz cumpleaños!'];
let cola = ['Cliente 1', 'Cliente 2', 'Cliente 3', 'Cliente 4'];

function mostrarResultado(id, mensaje) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = mensaje;
}

function actualizarDisplay(id, array) {
    const d = document.getElementById(id);
    if (d) d.textContent = `[${array.join(', ')}]`;
}

// 4.1 - Quitar primer número
function quitarPrimerNumero() {
    if (numerosShift.length === 0) {
        mostrarResultado('result-1', `<span class="danger">Array vacío</span>`);
        return;
    }
    const eliminado = numerosShift.shift();
    actualizarDisplay('numerosDisplayShift', numerosShift);
    mostrarResultado('result-1', 
        `<span class="danger">Eliminado: ${eliminado}</span><br>[<span class="highlight">${numerosShift.join('</span>, <span class="highlight">')}</span>]`
    );
}

function resetearNumerosShift() {
    numerosShift = [10, 20, 30, 40, 50];
    actualizarDisplay('numerosDisplayShift', numerosShift);
    mostrarResultado('result-1', `<span class="success">Reseteado</span>`);
}

// 4.2 - Eliminar mensaje
function eliminarMensaje() {
    if (mensajes.length === 0) {
        mostrarResultado('result-2', `<span class="danger">No hay mensajes</span>`);
        return;
    }
    const eliminado = mensajes.shift();
    actualizarDisplay('mensajesDisplay', mensajes);
    mostrarResultado('result-2', 
        `<span class="danger">Leído: "${eliminado}"</span><br>[<span class="highlight">${mensajes.join('</span>, <span class="highlight">')}</span>]`
    );
}

function resetearMensajes() {
    mensajes = ['Hola', '¿Cómo estás?', 'Nos vemos mañana', '¡Feliz cumpleaños!'];
    actualizarDisplay('mensajesDisplay', mensajes);
    mostrarResultado('result-2', `<span class="success">Reseteado</span>`);
}

// 4.3 - Atender cliente
function atenderCliente() {
    if (cola.length === 0) {
        mostrarResultado('result-3', `<span class="danger">No hay clientes</span>`);
        return;
    }
    const atendido = cola.shift();
    actualizarDisplay('colaDisplay', cola);
    mostrarResultado('result-3', 
        `<span class="success">Atendiendo: ${atendido}</span><br>[<span class="highlight">${cola.join('</span>, <span class="highlight">')}</span>]`
    );
}

function resetearCola() {
    cola = ['Cliente 1', 'Cliente 2', 'Cliente 3', 'Cliente 4'];
    actualizarDisplay('colaDisplay', cola);
    mostrarResultado('result-3', `<span class="success">Reseteado</span>`);
}

document.addEventListener('DOMContentLoaded', function() {
    actualizarDisplay('numerosDisplayShift', numerosShift);
    actualizarDisplay('mensajesDisplay', mensajes);
    actualizarDisplay('colaDisplay', cola);
});