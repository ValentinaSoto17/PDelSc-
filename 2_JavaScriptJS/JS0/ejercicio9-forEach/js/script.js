const nombres = ['Ana', 'Pedro', 'Lucía', 'Carlos'];
const numerosForEach = [2, 4, 6, 8, 10];
const usuariosForEach = [
    { nombre: 'Ana', edad: 25 },
    { nombre: 'Pedro', edad: 30 },
    { nombre: 'Lucía', edad: 22 },
    { nombre: 'Carlos', edad: 28 }
];

function mostrarResultado(id, mensaje) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = mensaje;
}

// 9.1 - Saludar nombres
function saludarNombres() {
    let saludos = [];
    nombres.forEach(nombre => {
        saludos.push(`Hola ${nombre}`);
    });
    mostrarResultado('result-1', saludos.join('<br>'));
}

// 9.2 - Mostrar doble
function mostrarDoble() {
    let resultados = [];
    numerosForEach.forEach(num => {
        resultados.push(`${num} × 2 = <span class="highlight">${num * 2}</span>`);
    });
    mostrarResultado('result-2', resultados.join('<br>'));
}

// 9.3 - Mostrar usuarios
function mostrarUsuarios() {
    let resultados = [];
    usuariosForEach.forEach(user => {
        resultados.push(`<span class="highlight">${user.nombre}</span> - ${user.edad} años`);
    });
    mostrarResultado('result-3', resultados.join('<br>'));
}