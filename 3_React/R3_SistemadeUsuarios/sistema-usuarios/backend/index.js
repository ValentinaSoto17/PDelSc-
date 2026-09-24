// backend/index.js
import express from 'express';
import cors from 'cors';
import { pool, testConnection } from './db.js';

const app = express();
const PORT = 3001;

// ---------- MIDDLEWARES ----------
app.use(cors());
app.use(express.json());

// Logger simple de requests
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
});

// ---------- RUTA DE PRUEBA ----------
app.get('/', (req, res) => {
  res.json({ mensaje: 'API Biblioteca funcionando 🚀', version: '1.0.0' });
});

// ---------- ENDPOINT: LOGIN ----------
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email y contraseña son obligatorios' });
  }

  try {
    const [rows] = await pool.query(
      'SELECT id, nombre, email, rol FROM usuarios WHERE email = ? AND password = ?',
      [email, password]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    res.json(rows[0]); // { id, nombre, email, rol }
  } catch (err) {
    console.error('Error en /api/login:', err);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

// ---------- ENDPOINT: REGISTRO ----------
app.post('/api/register', async (req, res) => {
  const { nombre, email, password, rol } = req.body;

  if (!nombre || !email || !password) {
    return res.status(400).json({ error: 'Nombre, email y contraseña son obligatorios' });
  }

  const rolesValidos = ['administrador', 'bibliotecario', 'usuario'];
  const rolFinal = rolesValidos.includes(rol) ? rol : 'usuario';

  try {
    const [result] = await pool.query(
      'INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)',
      [nombre, email, password, rolFinal]
    );

    res.status(201).json({
      ok: true,
      mensaje: 'Usuario registrado correctamente',
      id: result.insertId
    });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'El email ya está registrado' });
    }
    console.error('Error en /api/register:', err);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

// ---------- 404 ----------
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// ---------- ARRANCAR SERVIDOR ----------
app.listen(PORT, async () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
  await testConnection();
});