// ============================================
// MAIN - Controlador principal de la aplicación
// ============================================

import { obtenerUsuariosFetch, renderizarUsuariosFetch } from './fetch-api.js';
import { obtenerUsuariosAxios, renderizarUsuariosAxios } from './axios-api.js';

// ========== ESTADO ==========
const state = {
    apiMethod: 'fetch', // 'fetch' | 'axios'
    usuarios: [],
    filteredUsuarios: [],
    isLoading: false,
    theme: 'light',
    searchQuery: ''
};

// ========== DOM ELEMENTOS ==========
const dom = {
    userList: document.getElementById('userList'),
    totalUsers: document.getElementById('totalUsers'),
    loadTime: document.getElementById('loadTime'),
    statusText: document.getElementById('statusText'),
    apiTitle: document.getElementById('apiTitle'),
    searchInput: document.getElementById('searchInput'),
    themeToggle: document.getElementById('themeToggle'),
    btnFetch: document.getElementById('btnFetch'),
    btnAxios: document.getElementById('btnAxios')
};

// ========== FUNCIONES ==========

/**
 * Cambia el tema entre claro y oscuro
 */
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    state.theme = newTheme;
    
    // Actualizar icono
    const icon = dom.themeToggle.querySelector('i');
    icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    
    // Guardar preferencia
    localStorage.setItem('theme', newTheme);
}

/**
 * Carga la preferencia de tema guardada
 */
function loadThemePreference() {
    const saved = localStorage.getItem('theme');
    if (saved) {
        document.documentElement.setAttribute('data-theme', saved);
        state.theme = saved;
        const icon = dom.themeToggle.querySelector('i');
        icon.className = saved === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

/**
 * Cambia el método de API activo
 * @param {string} method - 'fetch' o 'axios'
 */
function setApiMethod(method) {
    state.apiMethod = method;
    
    // Actualizar botones
    dom.btnFetch.classList.toggle('active', method === 'fetch');
    dom.btnAxios.classList.toggle('active', method === 'axios');
    
    // Actualizar título
    const icon = method === 'fetch' ? 'fa-network-wired' : 'fa-cloud';
    const name = method === 'fetch' ? 'Fetch' : 'Axios';
    const color = method === 'fetch' ? 'var(--color-fetch)' : 'var(--color-axios)';
    dom.apiTitle.innerHTML = `
        <i class="fas ${icon}"></i> 
        Usuarios con <span class="highlight" style="color:${color}">${name}</span>
    `;
    
    // Recargar datos
    cargarUsuarios();
}

/**
 * Carga usuarios según el método activo
 */
async function cargarUsuarios() {
    if (state.isLoading) return;
    
    state.isLoading = true;
    dom.userList.innerHTML = `
        <div class="loading-spinner">
            <i class="fas fa-spinner fa-spin"></i>
            <p>Cargando usuarios con ${state.apiMethod === 'fetch' ? 'Fetch' : 'Axios'}...</p>
        </div>
    `;
    dom.statusText.textContent = 'Cargando...';
    dom.statusText.style.color = 'var(--color-warning)';
    
    try {
        let result;
        
        if (state.apiMethod === 'fetch') {
            result = await obtenerUsuariosFetch();
        } else {
            result = await obtenerUsuariosAxios();
        }
        
        if (result.success) {
            state.usuarios = result.data;
            state.filteredUsuarios = state.usuarios;
            
            // Actualizar estadísticas
            dom.totalUsers.textContent = state.usuarios.length;
            dom.loadTime.textContent = `${result.loadTime}ms`;
            dom.statusText.textContent = ' Conectado';
            dom.statusText.style.color = 'var(--color-success)';
            
            // Renderizar usuarios
            renderUsuarios();
            
        } else {
            // Mostrar error
            dom.userList.innerHTML = `
                <div class="error-message">
                    <i class="fas fa-exclamation-triangle"></i>
                    <h3>Error al cargar usuarios</h3>
                    <p>${result.error}</p>
                    <button class="retry-btn" onclick="window.retryLoad()">
                        <i class="fas fa-redo"></i> Reintentar
                    </button>
                </div>
            `;
            dom.statusText.textContent = '❌ Error';
            dom.statusText.style.color = 'var(--color-danger)';
        }
        
    } catch (error) {
        console.error('Error en cargarUsuarios:', error);
        dom.userList.innerHTML = `
            <div class="error-message">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>Error inesperado</h3>
                <p>${error.message}</p>
                <button class="retry-btn" onclick="window.retryLoad()">
                    <i class="fas fa-redo"></i> Reintentar
                </button>
            </div>
        `;
        dom.statusText.textContent = 'Error';
        dom.statusText.style.color = 'var(--color-danger)';
    }
    
    state.isLoading = false;
}

/**
 * Renderiza los usuarios según la búsqueda actual
 */
function renderUsuarios() {
    const query = state.searchQuery;
    let renderHtml = '';
    
    if (state.apiMethod === 'fetch') {
        renderHtml = renderizarUsuariosFetch(state.usuarios, query);
    } else {
        renderHtml = renderizarUsuariosAxios(state.usuarios, query);
    }
    
    dom.userList.innerHTML = renderHtml;
    
    // Actualizar contador filtrado
    const items = dom.userList.querySelectorAll('.user-item');
    if (items.length > 0 && state.usuarios.length > 0) {
        dom.totalUsers.textContent = items.length;
        if (items.length !== state.usuarios.length) {
            dom.totalUsers.textContent = `${items.length} / ${state.usuarios.length}`;
        }
    }
}

/**
 * Maneja la búsqueda de usuarios
 */
function handleSearch(e) {
    state.searchQuery = e.target.value;
    renderUsuarios();
}

// ========== EVENTOS ==========

// Botones de API
dom.btnFetch.addEventListener('click', () => setApiMethod('fetch'));
dom.btnAxios.addEventListener('click', () => setApiMethod('axios'));

// Toggle tema
dom.themeToggle.addEventListener('click', toggleTheme);

// Búsqueda
dom.searchInput.addEventListener('input', handleSearch);

// Función global para reintentar (desde el HTML)
window.retryLoad = function() {
    cargarUsuarios();
};

// ========== INICIALIZACIÓN ==========

// Cargar preferencia de tema
loadThemePreference();

// Cargar usuarios al inicio
cargarUsuarios();

// Mostrar método inicial
console.log('🚀 Aplicación iniciada con:', state.apiMethod);
console.log('📚 API: JSONPlaceholder (https://jsonplaceholder.typicode.com)');

// ========== KEYBOARD SHORTCUTS ==========
document.addEventListener('keydown', (e) => {
    // Ctrl + F para buscar
    if (e.ctrlKey && e.key === 'f') {
        e.preventDefault();
        dom.searchInput.focus();
    }
    // Ctrl + T para cambiar tema
    if (e.ctrlKey && e.key === 't') {
        e.preventDefault();
        toggleTheme();
    }
});