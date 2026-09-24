const letras = ['A', 'B', 'C', 'D', 'E', 'F'];
const numerosReverse = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function mostrarResultado(id, mensaje) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = mensaje;
}

// 14.1 - Invertir letras
function invertirLetras() {
    const copia = [...letras];
    copia.reverse();
    mostrarResultado('result-1', 
        `Original: [${letras.join(', ')}]<br>Invertido: [<span class="highlight">${copia.join('</span>, <span class="highlight">')}</span>]`
    );
}

// 14.2 - Invertir números
function invertirNumeros() {
    const copia = [...numerosReverse];
    copia.reverse();
    mostrarResultado('result-2', 
        `Original: [${numerosReverse.join(', ')}]<br>Invertido: [<span class="highlight">${copia.join('</span>, <span class="highlight">')}</span>]`
    );
}

// 14.3 - Invertir texto
function invertirTexto() {
    const texto = document.getElementById('textoInvertir').value;
    if (!texto) {
        mostrarResultado('result-3', `<span class="danger">Escribe un texto</span>`);
        return;
    }
    const invertido = texto.split('').reverse().join('');
    mostrarResultado('result-3', 
        `Original: "${texto}"<br> Invertido: "<span class="highlight">${invertido}</span>"`
    );
}