// ============================================
// API - Conexión con el backend
// ============================================

const API_URL = 'http://localhost:3001/api';

/**
 * Obtiene una palabra aleatoria del backend
 */
async function obtenerPalabraAleatoria() {
    try {
        const response = await axios.get(`${API_URL}/palabra-aleatoria`);
        return response.data.palabra;
    } catch (error) {
        console.error('Error obteniendo palabra:', error);
        // Palabras de respaldo si la API falla
        const palabras = ['JAVASCRIPT', 'PROGRAMACION', 'DESARROLLO', 'COMPUTADORA'];
        return palabras[Math.floor(Math.random() * palabras.length)];
    }
}

/**
 * Obtiene el ranking de jugadores
 */
async function obtenerRanking() {
    try {
        const response = await axios.get(`${API_URL}/ranking`);
        return response.data;
    } catch (error) {
        console.error('Error obteniendo ranking:', error);
        return [];
    }
}

/**
 * Guarda el score de un jugador
 */
async function guardarScore(nombre, puntos, tiempo, palabra, intentos) {
    try {
        const response = await axios.post(`${API_URL}/scores`, {
            nombre,
            puntos,
            tiempo,
            palabra,
            intentos
        });
        return response.data;
    } catch (error) {
        console.error('Error guardando score:', error);
        return { success: false, error: error.message };
    }
}