const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// ========== CONEXIÓN A MYSQL ==========
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',        // Tu usuario de MySQL
    password: '',        // Tu contraseña (vacía en XAMPP por defecto)
    database: 'Score',   // Nombre de tu base de datos
    port: 3306
});

// Probar conexión
db.connect((err) => {
    if (err) {
        console.error('Error conectando a MySQL:', err);
        return;
    }
    console.log('Conectado a MySQL - Base de datos: Score');
});

// ========== RUTAS DE LA API ==========

// Obtener una palabra aleatoria para el juego
app.get('/api/palabra-aleatoria', (req, res) => {
    const palabras = [
        'JAVASCRIPT', 'PROGRAMACION', 'DESARROLLO', 'COMPUTADORA',
        'ALGORITMO', 'BASE_DATOS', 'FRONTEND', 'BACKEND',
        'HTML', 'CSS', 'REACT', 'NODEJS', 'EXPRESS',
        'MONGODB', 'POSTGRESQL', 'MYSQL', 'PYTHON', 'JAVA',
        'ANGULAR', 'VUEJS', 'GITHUB', 'DEPLOY', 'SERVER'
    ];
    const palabra = palabras[Math.floor(Math.random() * palabras.length)];
    res.json({ palabra });
});

// Obtener todas las palabras
app.get('/api/palabras', (req, res) => {
    const palabras = [
        'JAVASCRIPT', 'PROGRAMACION', 'DESARROLLO', 'COMPUTADORA',
        'ALGORITMO', 'BASE_DATOS', 'FRONTEND', 'BACKEND',
        'HTML', 'CSS', 'REACT', 'NODEJS', 'EXPRESS',
        'MONGODB', 'POSTGRESQL', 'MYSQL', 'PYTHON', 'JAVA',
        'ANGULAR', 'VUEJS', 'GITHUB', 'DEPLOY', 'SERVER'
    ];
    res.json({ palabras });
});

// Obtener ranking
app.get('/api/ranking', (req, res) => {
    const sql = 'SELECT id, nombre, puntos, tiempo, fecha, palabra, intentos FROM score ORDER BY puntos DESC, tiempo ASC LIMIT 20';
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error en ranking:', err);
            return res.status(500).json({ error: 'Error en la base de datos' });
        }
        res.json(results);
    });
});

// Guardar score
app.post('/api/scores', (req, res) => {
    const { nombre, puntos, tiempo, palabra, intentos } = req.body;
    
    // Validaciones
    if (!nombre || puntos === undefined || tiempo === undefined) {
        return res.status(400).json({ error: 'Faltan datos requeridos' });
    }
    
    const sql = 'INSERT INTO score (nombre, puntos, tiempo, palabra, intentos) VALUES (?, ?, ?, ?, ?)';
    const values = [nombre, puntos, tiempo, palabra || 'DESCONOCIDA', intentos || 0];
    
    db.query(sql, values, (err, result) => {
        if (err) {
            console.error('Error guardando score:', err);
            return res.status(500).json({ error: 'Error en la base de datos' });
        }
        res.json({ 
            success: true, 
            id: result.insertId,
            message: 'Score guardado correctamente'
        });
    });
});

// Eliminar score (opcional)
app.delete('/api/scores/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM score WHERE id = ?';
    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: 'Error eliminando score' });
        }
        res.json({ success: true, message: 'Score eliminado' });
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(` Servidor corriendo en http://localhost:${PORT}`);
    console.log(` API disponible en:`);
    console.log(`   - GET  /api/palabra-aleatoria`);
    console.log(`   - GET  /api/ranking`);
    console.log(`   - POST /api/scores`);
});