// FETCH API - Obtener usuarios
/**
 * Obtiene usuarios usando la API Fetch nativa
 * @param {string} url - URL de la API
 * @returns {Promise<Array>} - Lista de usuarios
 */
export async function obtenerUsuariosFetch(url = 'https://jsonplaceholder.typicode.com/users') {
    const startTime = performance.now();
    
    try {
        // 1. Realizar la petición con fetch
        const response = await fetch(url);
        
        // 2. Verificar si la respuesta es exitosa
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        // 3. Convertir a JSON
        const data = await response.json();
        
        // 4. Calcular tiempo de carga
        const endTime = performance.now();
        const loadTime = Math.round(endTime - startTime);
        
        return {
            success: true,
            data: data,
            loadTime: loadTime,
            status: response.status,
            method: 'fetch'
        };
        
    } catch (error) {
        console.error('❌ Error en Fetch:', error);
        
        return {
            success: false,
            error: error.message,
            method: 'fetch'
        };
    }
}

/**
 * Formatea los datos de usuario para mostrar
 * @param {Array} usuarios - Lista de usuarios
 * @returns {string} - HTML formateado
 */
export function renderizarUsuariosFetch(usuarios, query = '') {
    if (!usuarios || usuarios.length === 0) {
        return `
            <div class="error-message">
                <i class="fas fa-users-slash"></i>
                <h3>No hay usuarios disponibles</h3>
                <p>No se encontraron usuarios para mostrar.</p>
            </div>
        `;
    }
    
    // Filtrar por búsqueda
    let filtered = usuarios;
    if (query.trim()) {
        const searchTerm = query.toLowerCase().trim();
        filtered = usuarios.filter(user => 
            user.name.toLowerCase().includes(searchTerm) ||
            user.email.toLowerCase().includes(searchTerm) ||
            (user.company && user.company.name.toLowerCase().includes(searchTerm))
        );
    }
    
    if (filtered.length === 0) {
        return `
            <div class="error-message">
                <i class="fas fa-search"></i>
                <h3>No se encontraron resultados</h3>
                <p>No hay usuarios que coincidan con "${query}"</p>
            </div>
        `;
    }
    
    // Generar HTML
    return filtered.map(user => `
        <div class="user-item fetch-item">
            <div class="user-info">
                <div class="user-name">
                    ${user.name}
                    <span class="badge">#${user.id}</span>
                </div>
                <div class="user-email">
                    <i class="fas fa-envelope"></i> ${user.email}
                </div>
                <div class="user-company">
                    <i class="fas fa-building"></i> ${user.company?.name || 'Sin empresa'}
                </div>
            </div>
            <div style="display:flex; gap:8px; align-items:center;">
                <span style="font-size:12px; color:var(--text-muted);">
                    <i class="fas fa-phone"></i> ${user.phone || 'N/A'}
                </span>
            </div>
        </div>
    `).join('');
}