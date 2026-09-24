const usuarios = ['user1', 'admin', 'user2', 'user3'];
const colores = ['rojo', 'azul', 'amarillo', 'naranja'];
let numerosIncludes = [1, 2, 3, 4, 5];

function mostrarResultado(id, mensaje) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = mensaje;
}

// 8.1 - Buscar admin
function buscarAdmin() {
    const existe = usuarios.includes('admin');
    if (existe) {
        mostrarResultado('result-1', 
            `<span class="success">"admin" está en el array</span><br>[${usuarios.join(', ')}]`
        );
    } else {
        mostrarResultado('result-1', 
            `<span class="danger">"admin" no está</span><br>[${usuarios.join(', ')}]`
        );
    }
}

// 8.2 - Buscar verde
function buscarVerde() {
    const existe = colores.includes('verde');
    if (existe) {
        mostrarResultado('result-2', 
            `<span class="success">"verde" está en el array</span><br>[${colores.join(', ')}]`
        );
    } else {
        mostrarResultado('result-2', 
            `<span class="danger">"verde" no está</span><br>[${colores.join(', ')}]`
        );
    }
}

// 8.3 - Verificar número
function verificarNumero() {
    const num = parseInt(document.getElementById('numeroVerificar').value);
    if (isNaN(num)) {
        mostrarResultado('result-3', `<span class="danger">Ingresa un número válido</span>`);
        return;
    }
    if (!numerosIncludes.includes(num)) {
        numerosIncludes.push(num);
        mostrarResultado('result-3', 
            `<span class="success">${num} agregado</span><br>[<span class="highlight">${numerosIncludes.join('</span>, <span class="highlight">')}</span>]`
        );
    } else {
        mostrarResultado('result-3', 
            `<span class="danger">${num} ya está</span><br>[${numerosIncludes.join(', ')}]`
        );
    }
}