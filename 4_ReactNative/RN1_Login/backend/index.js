// backend/index.js
import express from 'express';
import cors from 'cors';
import { pool, testConnection } from './db.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Logger
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
});

// Health check
app.get('/', (req, res) => {
  res.json({ mensaje: 'API RN1_Login funcionando 🚀', version: '1.0.0' });
});

// ---------- LOGIN ----------
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      existe: false,
      error: 'Email y contraseña son obligatorios',
    });
  }

  try {
    const [rows] = await pool.query(
      'SELECT id, nombre, email FROM usuarios WHERE email = ? AND password = ?',
      [email, password]
    );

    if (rows.length === 0) {
      return res.status(401).json({
        existe: false,
        error: 'Credenciales inválidas',
      });
    }

    // Usuario encontrado
    res.json({
      existe: true,
      usuario: rows[0],
    });
  } catch (err) {
    console.error('Error en /api/login:', err);
    res.status(500).json({
      existe: false,
      error: 'Error del servidor',
    });
  }
});

// 404
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Arrancar
app.listen(PORT, '0.0.0.0', async () => {
  console.log(`Servidor escuchando en http://0.0.0.0:${PORT}`);
  console.log(`Accesible desde la red en http://192.168.1.67:${PORT}`);
  await testConnection();
});