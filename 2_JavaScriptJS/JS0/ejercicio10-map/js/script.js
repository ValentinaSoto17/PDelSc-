const numerosMap = [1, 2, 3, 4, 5];
const nombresMap = ['ana', 'pedro', 'lucía', 'carlos'];
const precios = [100, 200, 150, 300, 50];

function mostrarResultado(id, mensaje) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = mensaje;
}

// 10.1 - Multiplicar por 3
function multiplicarPorTres() {
    const multiplicados = numerosMap.map(num => num * 3);
    mostrarResultado('result-1', 
        `Original: [${numerosMap.join(', ')}]<br>×3: [<span class="highlight">${multiplicados.join('</span>, <span class="highlight">')}</span>]`
    );
}

// 10.2 - Nombres en mayúsculas
function nombresMayusculas() {
    const mayusculas = nombresMap.map(nombre => nombre.toUpperCase());
    mostrarResultado('result-2', 
        `Original: [${nombresMap.join(', ')}]<br>Mayúsculas: [<span class="highlight">${mayusculas.join('</span>, <span class="highlight">')}</span>]`
    );
}

// 10.3 - Calcular IVA
function calcularIVA() {
    const conIVA = precios.map(precio => precio * 1.21);
    mostrarResultado('result-3', 
        `Original: [${precios.join(', ')}]<br>Con IVA: [<span class="highlight">${conIVA.map(p => p.toFixed(2)).join('</span>, <span class="highlight">')}</span>]`
    );
}