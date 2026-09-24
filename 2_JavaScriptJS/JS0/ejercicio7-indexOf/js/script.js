const animales = ['gato', 'perro', 'pájaro', 'pez'];
const numeros = [10, 25, 50, 75, 100];
const ciudades = ['Madrid', 'Barcelona', 'Valencia', 'Sevilla'];

function mostrarResultado(id, mensaje) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = mensaje;
}

// 7.1 - Buscar perro
function buscarPerro() {
    const index = animales.indexOf('perro');
    if (index !== -1) {
        mostrarResultado('result-1', 
            `<span class="success">"perro" en posición ${index}</span><br>[${animales.join(', ')}]`
        );
    } else {
        mostrarResultado('result-1', `<span class="danger">"perro" no encontrado</span>`);
    }
}

// 7.2 - Buscar número 50
function buscarNumero() {
    const index = numeros.indexOf(50);
    if (index !== -1) {
        mostrarResultado('result-2', 
            `<span class="success">50 en posición ${index}</span><br>[${numeros.join(', ')}]`
        );
    } else {
        mostrarResultado('result-2', `<span class="danger">50 no encontrado</span>`);
    }
}

// 7.3 - Buscar ciudad
function buscarCiudad() {
    const ciudad = document.getElementById('ciudadBuscar').value.trim();
    if (!ciudad) {
        mostrarResultado('result-3', `<span class="danger">Escribe una ciudad</span>`);
        return;
    }
    const index = ciudades.indexOf(ciudad);
    if (index !== -1) {
        mostrarResultado('result-3', 
            `<span class="success">"${ciudad}" en posición ${index}</span><br>[${ciudades.join(', ')}]`
        );
    } else {
        mostrarResultado('result-3', 
            `<span class="danger">"${ciudad}" no encontrada</span><br>[${ciudades.join(', ')}]`
        );
    }
}