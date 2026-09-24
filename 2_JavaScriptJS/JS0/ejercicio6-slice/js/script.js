const numerosSlice = [5, 10, 15, 20, 25, 30];
const peliculas = ['Inception', 'The Matrix', 'Interstellar', 'Gladiator', 'Titanic'];
const ultimosNumeros = [1, 2, 3, 4, 5, 6, 7, 8];

function mostrarResultado(id, mensaje) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = mensaje;
}

function actualizarDisplay(id, array) {
    const d = document.getElementById(id);
    if (d) d.textContent = `[${array.join(', ')}]`;
}

// 6.1 - Copiar primeros 3
function copiarPrimeros() {
    const copia = numerosSlice.slice(0, 3);
    mostrarResultado('result-1', 
        `Original: [${numerosSlice.join(', ')}]<br>Copia: [<span class="highlight">${copia.join('</span>, <span class="highlight">')}</span>]`
    );
}

// 6.2 - Copiar películas
function copiarPeliculas() {
    const copia = peliculas.slice(2, 5);
    mostrarResultado('result-2', 
        `Original: [${peliculas.join(', ')}]<br>Copia: [<span class="highlight">${copia.join('</span>, <span class="highlight">')}</span>]`
    );
}

// 6.3 - Copiar últimos 3
function copiarUltimos() {
    const copia = ultimosNumeros.slice(-3);
    mostrarResultado('result-3', 
        `Original: [${ultimosNumeros.join(', ')}]<br>Últimos 3: [<span class="highlight">${copia.join('</span>, <span class="highlight">')}</span>]`
    );
}

document.addEventListener('DOMContentLoaded', function() {
    actualizarDisplay('numerosSliceDisplay', numerosSlice);
    actualizarDisplay('peliculasDisplay', peliculas);
    actualizarDisplay('ultimosDisplay', ultimosNumeros);
});