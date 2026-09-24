// ============================================
// AXIOS - Obtener usuarios
// ============================================

/**
 * Obtiene usuarios usando Axios
 * @param {string} url - URL de la API
 * @returns {Promise<Object>} - Resultado de la petición
 */
export async function obtenerUsuariosAxios(url = 'https://jsonplaceholder.typicode.com/users') {
    const startTime = performance.now();
    
    try {
        // 1. Realizar la petición con axios
        const response = await axios.get(url, {
            timeout: 10000, // 10 segundos
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        });
        
        // 2. Calcular tiempo de carga
        const endTime = performance.now();
        const loadTime = Math.round(endTime - startTime);
        
        return {
            success: true,
            data: response.data,
            loadTime: loadTime,
            status: response.status,
            method: 'axios',
            headers: response.headers
        };
        
    } catch (error) {
        console.error('Error en Axios:', error);
        
        // Manejar diferentes tipos de errores
        let errorMessage = 'Error desconocido';
        
        if (error.response) {
            // El servidor respondió con un código de error
            errorMessage = `Error ${error.response.status}: ${error.response.statusText}`;
        } else if (error.request) {
            // No se recibió respuesta
            errorMessage = 'No se pudo conectar con el servidor';
        } else {
            // Error en la configuración
            errorMessage = error.message;
        }
        
        return {
            success: false,
            error: errorMessage,
            method: 'axios'
        };
    }
}

/**
 * Formatea los datos de usuario para mostrar (versión Axios con más info)
 * @param {Array} usuarios - Lista de usuarios
 * @param {string} query - Término de búsqueda
 * @returns {string} - HTML formateado
 */
export function renderizarUsuariosAxios(usuarios, query = '') {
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
            (user.company && user.company.name.toLowerCase().includes(searchTerm)) ||
            (user.username && user.username.toLowerCase().includes(searchTerm))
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
    
    // Generar HTML con más información
    return filtered.map(user => `
        <div class="user-item axios-item">
            <div class="user-info">
                <div class="user-name">
                    ${user.name}
                    <span class="badge" style="background:rgba(14,165,233,0.1);color:var(--color-axios);">
                        @${user.username}
                    </span>
                </div>
                <div class="user-email">
                    <i class="fas fa-envelope"></i> ${user.email}
                </div>
                <div class="user-company">
                    <i class="fas fa-building"></i> ${user.company?.name || 'Sin empresa'}
                    ${user.company?.catchPhrase ? ` • "${user.company.catchPhrase}"` : ''}
                </div>
            </div>
            <div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
                <span style="font-size:12px; color:var(--text-muted);">
                    <i class="fas fa-globe"></i> ${user.website || 'N/A'}
                </span>
                <span style="font-size:12px; color:var(--text-muted);">
                    <i class="fas fa-phone"></i> ${user.phone || 'N/A'}
                </span>
            </div>
        </div>
    `).join('');
}