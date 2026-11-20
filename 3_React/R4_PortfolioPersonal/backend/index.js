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
  res.json({ mensaje: 'API del portfolio funcionando ', version: '1.0.0' });
});

// ---------- POST /api/contacto ----------
app.post('/api/contacto', async (req, res) => {
  const { nombre, email, mensaje } = req.body;

  // Validaciones
  if (!nombre || !email || !mensaje) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  if (nombre.length < 2) {
    return res.status(400).json({ error: 'El nombre es muy corto' });
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ error: 'Email inválido' });
  }

  if (mensaje.length < 10) {
    return res.status(400).json({ error: 'El mensaje debe tener al menos 10 caracteres' });
  }

  try {
    const [result] = await pool.query(
      'INSERT INTO mensajes (nombre, email, mensaje) VALUES (?, ?, ?)',
      [nombre, email, mensaje]
    );

    res.status(201).json({
      ok: true,
      mensaje: '¡Gracias por escribirme! Te voy a responder a la brevedad.',
      id: result.insertId,
    });
  } catch (err) {
    console.error('Error en /api/contacto:', err);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

// ---------- GET /api/mensajes (para que veas los mensajes) ----------
app.get('/api/mensajes', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, nombre, email, mensaje, created_at FROM mensajes ORDER BY created_at DESC'
    );
    res.json(rows);
  } catch (err) {
    console.error('Error en /api/mensajes:', err);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

// 404
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.listen(PORT, async () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
  await testConnection();
});