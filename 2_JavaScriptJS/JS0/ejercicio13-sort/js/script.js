const numerosSort = [45, 12, 78, 3, 99, 23, 56, 8, 34];
const palabrasSort = ['zanahoria', 'manzana', 'pera', 'banana', 'uva', 'naranja'];
const personas = [
    { nombre: 'Ana', edad: 25 },
    { nombre: 'Pedro', edad: 30 },
    { nombre: 'Lucía', edad: 22 },
    { nombre: 'Carlos', edad: 28 },
    { nombre: 'María', edad: 35 }
];

function mostrarResultado(id, mensaje) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = mensaje;
}

// 13.1 - Ordenar números
function ordenarNumeros() {
    const copia = [...numerosSort];
    copia.sort((a, b) => a - b);
    mostrarResultado('result-1', 
        `Original: [${numerosSort.join(', ')}]<br> Ordenado: [<span class="highlight">${copia.join('</span>, <span class="highlight">')}</span>]`
    );
}

// 13.2 - Ordenar palabras
function ordenarPalabras() {
    const copia = [...palabrasSort];
    copia.sort();
    mostrarResultado('result-2', 
        `Original: [${palabrasSort.join(', ')}]<br> Alfabético: [<span class="highlight">${copia.join('</span>, <span class="highlight">')}</span>]`
    );
}

// 13.3 - Ordenar por edad
function ordenarPorEdad() {
    const copia = [...personas];
    copia.sort((a, b) => a.edad - b.edad);
    mostrarResultado('result-3', 
        `Original:<br>${personas.map(p => `  • ${p.nombre}: ${p.edad} años`).join('<br>')}<br><br> Ordenado por edad:<br>${copia.map(p => `  • ${p.nombre}: <span class="highlight">${p.edad} años</span>`).join('<br>')}`
    );
}