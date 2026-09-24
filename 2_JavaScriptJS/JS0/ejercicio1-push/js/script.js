let frutas = [];
let amigos = ['Carlos', 'María'];
let numeros = [10, 20, 30];

function mostrarResultado(id, mensaje) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = mensaje;
}

function actualizarDisplayNumeros() {
    const d = document.getElementById('numerosDisplay');
    if (d) d.textContent = `[${numeros.join(', ')}]`;
}

// 1.1 - Agregar frutas
function agregarFrutas() {
    const f1 = document.getElementById('fruta1').value.trim();
    const f2 = document.getElementById('fruta2').value.trim();
    const f3 = document.getElementById('fruta3').value.trim();
    if (!f1 || !f2 || !f3) {
        mostrarResultado('result-1', `<span class="danger">❌ Completa todas las frutas</span>`);
        return;
    }
    frutas = [];
    frutas.push(f1, f2, f3);
    mostrarResultado('result-1', 
        `Frutas agregadas<br> [<span class="highlight">${frutas.join('</span>, <span class="highlight">')}</span>]`
    );
}

function resetearFrutas() {
    frutas = [];
    document.getElementById('fruta1').value = 'Naranja';
    document.getElementById('fruta2').value = 'Banana';
    document.getElementById('fruta3').value = 'Uva';
    mostrarResultado('result-1', `<span class="success"> Reseteado</span><br> Array vacío: []`);
}

// 1.2 - Agregar amigos
function agregarAmigos() {
    const a1 = document.getElementById('amigo1').value.trim();
    const a2 = document.getElementById('amigo2').value.trim();
    const a3 = document.getElementById('amigo3').value.trim();
    if (!a1 || !a2 || !a3) {
        mostrarResultado('result-2', `<span class="danger">❌ Completa todos los nombres</span>`);
        return;
    }
    amigos.push(a1, a2, a3);
    mostrarResultado('result-2', 
        ` Amigos agregados<br> [<span class="highlight">${amigos.join('</span>, <span class="highlight">')}</span>]`
    );
}

function resetearAmigos() {
    amigos = ['Carlos', 'María'];
    document.getElementById('amigo1').value = 'Camila';
    document.getElementById('amigo2').value = 'Ana';
    document.getElementById('amigo3').value = 'Mateo';
    mostrarResultado('result-2', 
        `<span class="success">🔄 Reseteado</span><br> [<span class="highlight">${amigos.join('</span>, <span class="highlight">')}</span>]`
    );
}

// 1.3 - Agregar número condicional
function agregarNumeroCondicional() {
    const num = parseInt(document.getElementById('nuevoNumero').value);
    if (isNaN(num)) {
        mostrarResultado('result-3', `<span class="danger"> Ingresa un número válido</span>`);
        return;
    }
    const ultimo = numeros[numeros.length - 1];
    if (num > ultimo) {
        numeros.push(num);
        actualizarDisplayNumeros();
        mostrarResultado('result-3', 
            `<span class="success"> ${num} > ${ultimo}</span><br> [<span class="highlight">${numeros.join('</span>, <span class="highlight">')}</span>]`
        );
    } else {
        mostrarResultado('result-3', 
            `<span class="danger"> ${num} no es mayor que ${ultimo}</span>`
        );
    }
}

function resetearNumeros() {
    numeros = [10, 20, 30];
    document.getElementById('nuevoNumero').value = '25';
    actualizarDisplayNumeros();
    mostrarResultado('result-3', 
        `<span class="success"> Reseteado</span><br> [<span class="highlight">${numeros.join('</span>, <span class="highlight">')}</span>]`
    );
}

document.addEventListener('DOMContentLoaded', function() {
    actualizarDisplayNumeros();
    mostrarResultado('result-1', ` Array vacío: []<br>💡 Escribe frutas y presiona "Agregar Frutas"`);
    mostrarResultado('result-2', ` Amigos iniciales: [<span class="highlight">${amigos.join('</span>, <span class="highlight">')}</span>]`);
    mostrarResultado('result-3', ` Array inicial: [<span class="highlight">${numeros.join('</span>, <span class="highlight">')}</span>]`);
});