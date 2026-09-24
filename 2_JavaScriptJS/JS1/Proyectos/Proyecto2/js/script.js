// ============================================
// PROYECTO 2 - Almacén de Datos
// ============================================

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
});

// ============================================
// ARRAY PRINCIPAL
// ============================================
let productos = [];
let productosFiltrados = [];

// ============================================
// AGREGAR PRODUCTO
// ============================================
function agregarProducto() {
    const producto = document.getElementById('producto').value.trim();
    const categoria = document.getElementById('categoria').value;
    const precio = parseFloat(document.getElementById('precio').value);
    const stock = parseInt(document.getElementById('stock').value);
    const descripcion = document.getElementById('descripcion').value.trim();

    if (!producto) {
        mostrarToast('El nombre del producto es obligatorio', 'error');
        return;
    }
    if (!categoria) {
        mostrarToast('Selecciona una categoría', 'error');
        return;
    }
    if (isNaN(precio) || precio <= 0) {
        mostrarToast('Ingresa un precio válido', 'error');
        return;
    }
    if (isNaN(stock) || stock < 0) {
        mostrarToast('Ingresa un stock válido', 'error');
        return;
    }

    const nuevoProducto = {
        id: Date.now(),
        producto,
        categoria,
        precio,
        stock,
        descripcion: descripcion || 'Sin descripción',
        fecha: new Date().toLocaleDateString()
    };

    productos.push(nuevoProducto);
    productosFiltrados = [...productos];
    actualizarUI();
    limpiarFormulario();
    mostrarToast(`Producto "${producto}" agregado correctamente`, 'success');
}

// ============================================
// ELIMINAR PRODUCTO
// ============================================
function eliminarProducto(id) {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
        productos = productos.filter(p => p.id !== id);
        productosFiltrados = [...productos];
        actualizarUI();
        mostrarToast('Producto eliminado', 'success');
    }
}

// ============================================
// FILTRAR PRODUCTOS
// ============================================
function filtrarProductos() {
    const search = document.getElementById('searchInput').value.toLowerCase().trim();
    const category = document.getElementById('filterCategory').value;

    productosFiltrados = productos.filter(p => {
        const matchSearch = p.producto.toLowerCase().includes(search) ||
                           p.descripcion.toLowerCase().includes(search);
        const matchCategory = !category || p.categoria === category;
        return matchSearch && matchCategory;
    });

    renderizarProductos();
}

// ============================================
// ACTUALIZAR UI
// ============================================
function actualizarUI() {
    productosFiltrados = [...productos];
    renderizarProductos();
    actualizarEstadisticas();
}

// ============================================
// RENDERIZAR PRODUCTOS
// ============================================
function renderizarProductos() {
    const grid = document.getElementById('productsGrid');

    if (productosFiltrados.length === 0) {
        grid.innerHTML = `<p class="empty-message">No hay productos para mostrar</p>`;
        return;
    }

    grid.innerHTML = productosFiltrados.map(p => `
        <div class="product-card">
            <div class="name">${p.producto}</div>
            <div class="category">${p.categoria}</div>
            <div class="price">${p.precio.toFixed(2)}</div>
            <div class="stock">Stock: ${p.stock} unidades</div>
            <div class="desc">${p.descripcion}</div>
            <div style="margin-top:6px; font-size:0.7rem; color:var(--text-secondary);">
                ${p.fecha}
            </div>
            <button class="btn-delete" onclick="eliminarProducto(${p.id})">
                Eliminar
            </button>
        </div>
    `).join('');
}

// ============================================
// ACTUALIZAR ESTADÍSTICAS
// ============================================
function actualizarEstadisticas() {
    const total = productos.length;
    const totalValor = productos.reduce((sum, p) => sum + (p.precio * p.stock), 0);
    const promedio = total > 0 ? productos.reduce((sum, p) => sum + p.precio, 0) / total : 0;

    document.getElementById('totalProductos').textContent = total;
    document.getElementById('valorTotal').textContent = `${totalValor.toFixed(2)}`;
    document.getElementById('precioPromedio').textContent = `${promedio.toFixed(2)}`;
}

// ============================================
// LIMPIAR FORMULARIO
// ============================================
function limpiarFormulario() {
    document.getElementById('producto').value = '';
    document.getElementById('categoria').value = '';
    document.getElementById('precio').value = '';
    document.getElementById('stock').value = '';
    document.getElementById('descripcion').value = '';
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
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 20px;
        border-radius: 8px;
        background: ${tipo === 'success' ? '#4caf50' : '#ff6b6b'};
        color: white;
        font-weight: 500;
        z-index: 1000;
        animation: fadeIn 0.3s ease-out;
        box-shadow: 0 8px 30px rgba(0,0,0,0.3);
        font-size: 0.9rem;
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ============================================
// INICIALIZACIÓN - DATOS DE EJEMPLO
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const ejemplos = [
        { producto: 'Balón de fútbol', categoria: 'Deporte', precio: 10.000, stock: 15, descripcion: 'Balón oficial talla 5' },
        { producto: 'Martillo', categoria: 'Herramienta', precio: 100.000, stock: 8, descripcion: 'Martillo de carpintero' },
        { producto: 'Auriculares Bluetooth', categoria: 'Electrónica', precio: 20.000, stock: 20, descripcion: 'Auriculares inalámbricos' },
        { producto: 'Lámpara LED', categoria: 'Hogar', precio: 130.000, stock: 12, descripcion: 'Lámpara de escritorio' }
    ];

    ejemplos.forEach(ej => {
        productos.push({
            id: Date.now() + Math.random() * 1000,
            ...ej,
            fecha: new Date().toLocaleDateString()
        });
    });

    productosFiltrados = [productos];
    actualizarUI();
});