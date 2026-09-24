// ============================================
// PROYECTO 3 - LocalStorage Personas
// ============================================

// ===== CONSTANTES =====
const STORAGE_KEY = 'personas_data';
let personas = [];

// ============================================
// MODO OSCURO/CLARO
// ============================================
function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById('themeToggle');
    
    body.classList.toggle('light-mode');
    
    if (body.classList.contains('light-mode')) {
        btn.textContent = '☀️';
        localStorage.setItem('theme', 'light');
    } else {
        btn.textContent = '🌙';
        localStorage.setItem('theme', 'dark');
    }
}

// ============================================
// BOTÓN SCROLL
// ============================================
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('scroll', function() {
    const btn = document.getElementById('scrollTopBtn');
    if (btn) {
        if (window.scrollY > 300) {
            btn.classList.add('show');
        } else {
            btn.classList.remove('show');
        }
    }
});

// ============================================
// INICIALIZAR TEMA GUARDADO
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('theme');
    const btn = document.getElementById('themeToggle');
    
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        if (btn) btn.textContent = '☀️';
    } else {
        if (btn) btn.textContent = '🌙';
    }
    
    cargarDesdeLocalStorage();
    renderizarPersonas();
});

// ============================================
// TOGGLE HIJOS
// ============================================
function toggleHijos() {
    const select = document.getElementById('hijos');
    const group = document.getElementById('hijosGroup');
    group.style.display = select.value === 'si' ? 'block' : 'none';
}

// ============================================
// VALIDAR Y GUARDAR PERSONA
// ============================================
function guardarPersona() {
    document.querySelectorAll('.error').forEach(el => el.textContent = '');

    const nombre = document.getElementById('nombre').value.trim();
    const apellido = document.getElementById('apellido').value.trim();
    const edad = document.getElementById('edad').value.trim();
    const fechaNacimiento = document.getElementById('fechaNacimiento').value;
    const sexo = document.getElementById('sexo').value;
    const documento = document.getElementById('documento').value.trim();
    const estadoCivil = document.getElementById('estadoCivil').value;
    const nacionalidad = document.getElementById('nacionalidad').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const email = document.getElementById('email').value.trim();
    const tieneHijos = document.getElementById('hijos').value === 'si';
    const cantidadHijos = parseInt(document.getElementById('cantidadHijos').value) || 0;

    let valido = true;

    if (!nombre || nombre.length < 2) {
        document.getElementById('nombreError').textContent = 'Mínimo 2 caracteres';
        valido = false;
    }
    if (!apellido || apellido.length < 2) {
        document.getElementById('apellidoError').textContent = 'Mínimo 2 caracteres';
        valido = false;
    }
    if (!edad || parseInt(edad) < 1 || parseInt(edad) > 120) {
        document.getElementById('edadError').textContent = 'Edad 1-120';
        valido = false;
    }
    if (!fechaNacimiento) {
        document.getElementById('fechaError').textContent = 'Requerida';
        valido = false;
    }
    if (!sexo) {
        document.getElementById('sexoError').textContent = 'Selecciona';
        valido = false;
    }
    if (!documento || documento.length < 5) {
        document.getElementById('documentoError').textContent = 'Mínimo 5 caracteres';
        valido = false;
    }
    if (!estadoCivil) {
        document.getElementById('estadoError').textContent = 'Selecciona';
        valido = false;
    }
    if (!nacionalidad || nacionalidad.length < 3) {
        document.getElementById('nacionalidadError').textContent = 'Mínimo 3 caracteres';
        valido = false;
    }
    if (!telefono || !/^[0-9]{9,15}$/.test(telefono.replace(/\s/g, ''))) {
        document.getElementById('telefonoError').textContent = '9-15 dígitos';
        valido = false;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById('emailError').textContent = 'Email inválido';
        valido = false;
    }

    if (!valido) {
        mostrarToast('❌ Corrige los errores', 'error');
        return;
    }

    const persona = {
        id: Date.now(),
        nombre,
        apellido,
        edad: parseInt(edad),
        fechaNacimiento,
        sexo,
        documento,
        estadoCivil,
        nacionalidad,
        telefono,
        email,
        tieneHijos,
        cantidadHijos: tieneHijos ? cantidadHijos : 0,
        fechaRegistro: new Date().toLocaleString()
    };

    personas.push(persona);
    guardarEnLocalStorage();
    renderizarPersonas();
    limpiarFormulario();
    mostrarToast(`✅ ${nombre} ${apellido} registrado`, 'success');
}

// ============================================
// ELIMINAR PERSONA
// ============================================
function eliminarPersona(id) {
    if (confirm('¿Eliminar esta persona?')) {
        personas = personas.filter(p => p.id !== id);
        guardarEnLocalStorage();
        renderizarPersonas();
        mostrarToast('🗑️ Persona eliminada', 'success');
    }
}

// ============================================
// BUSCAR PERSONA
// ============================================
function buscarPersona() {
    const search = document.getElementById('searchPersona').value.toLowerCase().trim();
    renderizarPersonas(search);
}

// ============================================
// RENDERIZAR PERSONAS
// ============================================
function renderizarPersonas(search = '') {
    const grid = document.getElementById('personasGrid');
    const contador = document.getElementById('contadorPersonas');
    let lista = personas;

    if (search) {
        lista = personas.filter(p => 
            p.nombre.toLowerCase().includes(search) ||
            p.apellido.toLowerCase().includes(search) ||
            `${p.nombre} ${p.apellido}`.toLowerCase().includes(search)
        );
    }

    contador.textContent = `${lista.length} persona${lista.length !== 1 ? 's' : ''}`;

    if (lista.length === 0) {
        grid.innerHTML = `<p class="empty-message">${personas.length === 0 ? 'No hay personas registradas' : 'No se encontraron resultados'}</p>`;
        return;
    }

    grid.innerHTML = lista.map(p => `
        <div class="persona-card">
            <div class="fullname">${p.nombre} ${p.apellido}</div>
            <div class="detail">📅 Edad: <span>${p.edad} años</span></div>
            <div class="detail">📅 Nac.: <span>${p.fechaNacimiento}</span></div>
            <div class="detail">⚤ Sexo: <span>${p.sexo}</span></div>
            <div class="detail">🪪 Doc.: <span>${p.documento}</span></div>
            <div class="detail">💍 Estado: <span>${p.estadoCivil}</span></div>
            <div class="detail">🌍 Nac.: <span>${p.nacionalidad}</span></div>
            <div class="detail">📞 Tel.: <span>${p.telefono}</span></div>
            <div class="detail">📧 Email: <span>${p.email}</span></div>
            <div class="detail">👶 Hijos: <span>${p.tieneHijos ? p.cantidadHijos : 'No'}</span></div>
            <div class="actions">
                <button class="btn-delete" onclick="eliminarPersona(${p.id})">🗑️ Eliminar</button>
            </div>
        </div>
    `).join('');
}

// ============================================
// GUARDAR EN LOCALSTORAGE
// ============================================
function guardarEnLocalStorage() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(personas));
    } catch (e) {
        mostrarToast('❌ Error al guardar', 'error');
    }
}

// ============================================
// CARGAR DESDE LOCALSTORAGE
// ============================================
function cargarDesdeLocalStorage() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        if (data) {
            personas = JSON.parse(data);
        } else {
            const ejemplos = [
                { nombre: 'Juan', apellido: 'Pérez', edad: 30, fechaNacimiento: '1994-05-15', sexo: 'Masculino', documento: '12345678A', estadoCivil: 'Casado/a', nacionalidad: 'Española', telefono: '600000001', email: 'juan@email.com', tieneHijos: true, cantidadHijos: 2 },
                { nombre: 'María', apellido: 'González', edad: 25, fechaNacimiento: '1999-08-22', sexo: 'Femenino', documento: '87654321B', estadoCivil: 'Soltero/a', nacionalidad: 'Argentina', telefono: '600000002', email: 'maria@email.com', tieneHijos: false, cantidadHijos: 0 }
            ];
            personas = ejemplos.map((p, i) => ({
                ...p,
                id: Date.now() + i,
                fechaRegistro: new Date().toLocaleString()
            }));
            guardarEnLocalStorage();
        }
    } catch (e) {
        mostrarToast('❌ Error al cargar', 'error');
        personas = [];
    }
}

// ============================================
// ELIMINAR TODOS
// ============================================
function eliminarTodos() {
    if (personas.length === 0) {
        mostrarToast('❌ No hay personas', 'error');
        return;
    }
    if (confirm('⚠️ ¿Eliminar TODAS las personas?')) {
        personas = [];
        guardarEnLocalStorage();
        renderizarPersonas();
        mostrarToast('🗑️ Todas eliminadas', 'success');
    }
}

// ============================================
// EXPORTAR CSV
// ============================================
function exportarCSV() {
    if (personas.length === 0) {
        mostrarToast('❌ No hay datos', 'error');
        return;
    }

    const headers = ['Nombre', 'Apellido', 'Edad', 'Fecha Nac.', 'Sexo', 'Documento', 'Estado Civil', 'Nacionalidad', 'Teléfono', 'Email', 'Hijos'];
    const rows = personas.map(p => [
        p.nombre, p.apellido, p.edad, p.fechaNacimiento, p.sexo,
        p.documento, p.estadoCivil, p.nacionalidad, p.telefono,
        p.email, p.tieneHijos ? p.cantidadHijos : 0
    ]);

    let csv = headers.join(',') + '\n';
    rows.forEach(row => {
        csv += row.join(',') + '\n';
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `personas_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);

    mostrarToast('✅ CSV exportado', 'success');
}

// ============================================
// LIMPIAR FORMULARIO
// ============================================
function limpiarFormulario() {
    document.getElementById('nombre').value = '';
    document.getElementById('apellido').value = '';
    document.getElementById('edad').value = '';
    document.getElementById('fechaNacimiento').value = '';
    document.getElementById('sexo').value = '';
    document.getElementById('documento').value = '';
    document.getElementById('estadoCivil').value = '';
    document.getElementById('nacionalidad').value = '';
    document.getElementById('telefono').value = '';
    document.getElementById('email').value = '';
    document.getElementById('hijos').value = 'no';
    document.getElementById('cantidadHijos').value = '0';
    document.getElementById('hijosGroup').style.display = 'none';
    document.querySelectorAll('.error').forEach(el => el.textContent = '');
}

// ============================================
// MOSTRAR TOAST
// ============================================
function mostrarToast(mensaje, tipo) {
    const existing = document.querySelector('.toast-message');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast-message ${tipo}`;
    toast.textContent = mensaje;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}