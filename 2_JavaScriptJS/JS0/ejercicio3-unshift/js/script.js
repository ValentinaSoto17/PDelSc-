let colores = [];
let tareas = ['Estudiar', 'Hacer ejercicio', 'Leer'];
let usuarios = ['Ana', 'Pedro', 'Lucía'];

function mostrarResultado(id, mensaje) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = mensaje;
}

// 3.1 - Agregar colores
function agregarColores() {
    const c1 = document.getElementById('color1').value.trim();
    const c2 = document.getElementById('color2').value.trim();
    const c3 = document.getElementById('color3').value.trim();
    if (!c1 || !c2 || !c3) {
        mostrarResultado('result-1', `<span class="danger">❌ Completa todos los colores</span>`);
        return;
    }
    colores = [];
    colores.unshift(c1, c2, c3);
    mostrarResultado('result-1', 
        `Colores agregados<br>[<span class="highlight">${colores.join('</span>, <span class="highlight">')}</span>]`
    );
}

function resetearColores() {
    colores = [];
    document.getElementById('color1').value = 'Rojo';
    document.getElementById('color2').value = 'Verde';
    document.getElementById('color3').value = 'Azul';
    mostrarResultado('result-1', `<span class="success">Reseteado</span><br>Array vacío: []`);
}

// 3.2 - Agregar tarea urgente
function agregarTareaUrgente() {
    const tarea = document.getElementById('tareaUrgente').value.trim();
    if (!tarea) {
        mostrarResultado('result-2', `<span class="danger">Escribe una tarea</span>`);
        return;
    }
    tareas.unshift(tarea);
    mostrarResultado('result-2', 
        `Tarea agregada<br>[<span class="highlight">${tareas.join('</span>, <span class="highlight">')}</span>]`
    );
}

function resetearTareas() {
    tareas = ['Estudiar', 'Hacer ejercicio', 'Leer'];
    document.getElementById('tareaUrgente').value = 'Terminar proyecto';
    mostrarResultado('result-2', 
        `<span class="success">Reseteado</span><br>[<span class="highlight">${tareas.join('</span>, <span class="highlight">')}</span>]`
    );
}

// 3.3 - Agregar usuario
function agregarUsuario() {
    const usuario = document.getElementById('nuevoUsuario').value.trim();
    if (!usuario) {
        mostrarResultado('result-3', `<span class="danger">Escribe un usuario</span>`);
        return;
    }
    usuarios.unshift(` ${usuario} (conectado)`);
    mostrarResultado('result-3', 
        `Usuario agregado<br>[<span class="highlight">${usuarios.join('</span>, <span class="highlight">')}</span>]`
    );
}

function resetearUsuarios() {
    usuarios = ['Ana', 'Pedro', 'Lucía'];
    document.getElementById('nuevoUsuario').value = 'Carlos';
    mostrarResultado('result-3', 
        `<span class="success">Reseteado</span><br> [<span class="highlight">${usuarios.join('</span>, <span class="highlight">')}</span>]`
    );
}

document.addEventListener('DOMContentLoaded', function() {
    mostrarResultado('result-1', `Array vacío: []<br>Escribe colores y presiona "Agregar Colores"`);
    mostrarResultado('result-2', `Tareas iniciales: [<span class="highlight">${tareas.join('</span>, <span class="highlight">')}</span>]`);
    mostrarResultado('result-3', `Usuarios iniciales: [<span class="highlight">${usuarios.join('</span>, <span class="highlight">')}</span>]`);
});