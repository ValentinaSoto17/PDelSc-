const numerosFilter = [5, 12, 8, 20, 3, 15, 7, 25, 9];
const palabras = ['hola', 'javascript', 'programación', 'array', 'desarrollo', 'web', 'computadora'];
const usuariosFilter = [
    { nombre: 'Ana', activo: true },
    { nombre: 'Pedro', activo: false },
    { nombre: 'Lucía', activo: true },
    { nombre: 'Carlos', activo: false },
    { nombre: 'María', activo: true }
];

function mostrarResultado(id, mensaje) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = mensaje;
}

// 11.1 - Filtrar mayores a 10
function filtrarMayores() {
    const mayores = numerosFilter.filter(num => num > 10);
    mostrarResultado('result-1', 
        `Original: [${numerosFilter.join(', ')}]<br> Mayores a 10: [<span class="highlight">${mayores.join('</span>, <span class="highlight">')}</span>]`
    );
}

// 11.2 - Filtrar palabras largas
function filtrarPalabras() {
    const largas = palabras.filter(palabra => palabra.length > 5);
    mostrarResultado('result-2', 
        `Original: [${palabras.join(', ')}]<br> Más de 5 letras: [<span class="highlight">${largas.join('</span>, <span class="highlight">')}</span>]`
    );
}

// 11.3 - Filtrar usuarios activos
function filtrarActivos() {
    const activos = usuariosFilter.filter(user => user.activo);
    const nombresActivos = activos.map(user => user.nombre);
    mostrarResultado('result-3', 
        `Todos: ${usuariosFilter.map(u => `${u.nombre} (${u.activo ? '✅' : '❌'})`).join(', ')}<br> Activos: [<span class="highlight">${nombresActivos.join('</span>, <span class="highlight">')}</span>]`
    );
}