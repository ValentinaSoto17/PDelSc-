// ============================================
// PROYECTO 1 - Formularios Dinámicos
// ============================================

// ===== ARRAY PARA ALMACENAR USUARIOS =====
let usuarios = [];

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
    
    // Usuarios de ejemplo
    usuarios = [
        { nombre: 'Ana García', email: 'ana@mail.com', metodo: 'Ejemplo' },
        { nombre: 'Luis Martínez', email: 'luis@mail.com', metodo: 'Ejemplo' }
    ];
    actualizarUsuarios();
});

// ============================================
// ACTUALIZAR LISTA DE USUARIOS
// ============================================
function actualizarUsuarios() {
    const grid = document.getElementById('usersGrid');
    
    if (usuarios.length === 0) {
        grid.innerHTML = `<p class="empty-message">No hay usuarios registrados aún</p>`;
        return;
    }

    grid.innerHTML = usuarios.map((user, index) => `
        <div class="user-card">
            <span class="name">${user.nombre}</span>
            <span class="method">${user.metodo}</span>
        </div>
    `).join('');
}

// ============================================
// MOSTRAR RESULTADO
// ============================================
function mostrarResultado(id, nombre, email, metodo) {
    const el = document.getElementById(id);
    
    // Agregar usuario
    usuarios.push({ nombre, email, metodo });
    actualizarUsuarios();
    
    el.innerHTML = `
        <span class="success"> Datos recibidos</span><br>
        <div class="data-row"> <span class="highlight">${nombre}</span></div>
        <div class="data-row"> <span class="highlight">${email}</span></div>
        <div class="data-row" style="font-size:0.8rem; color:var(--text-secondary); margin-top:4px;">
            Método: ${metodo}
        </div>
    `;
}

// ============================================
// FORMA 1: document.forms
// ============================================
function leerForm1() {
    const form = document.forms['form1'];
    const nombre = form['nombre1'].value.trim();
    const email = form['email1'].value.trim();
    
    if (!nombre || !email) {
        document.getElementById('result1').innerHTML = 
            `<span class="danger">Completa todos los campos</span>`;
        return;
    }
    
    mostrarResultado('result1', nombre, email, 'document.forms');
}

// ============================================
// FORMA 2: getElementById
// ============================================
function leerForm2() {
    const nombre = document.getElementById('nombre2').value.trim();
    const email = document.getElementById('email2').value.trim();
    
    if (!nombre || !email) {
        document.getElementById('result2').innerHTML = 
            `<span class="danger">Completa todos los campos</span>`;
        return;
    }
    
    mostrarResultado('result2', nombre, email, 'getElementById');
}

// ============================================
// FORMA 3: querySelector
// ============================================
function leerForm3() {
    const nombre = document.querySelector('.input-nombre3').value.trim();
    const email = document.querySelector('.input-email3').value.trim();
    
    if (!nombre || !email) {
        document.getElementById('result3').innerHTML = 
            `<span class="danger">Completa todos los campos</span>`;
        return;
    }
    
    mostrarResultado('result3', nombre, email, 'querySelector');
}