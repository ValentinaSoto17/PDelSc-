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

// ---------- HEALTH CHECK ----------
app.get('/', (req, res) => {
  res.json({ mensaje: 'API R5 - Login Social funcionando 🚀', version: '1.0.0' });
});

// ---------- LOGIN TRADICIONAL ----------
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

    res.json(rows[0]);
  } catch (err) {
    console.error('Error en /api/login:', err);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

// ---------- REGISTRO TRADICIONAL ----------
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

// ---------- LOGIN OAUTH (Auth0) ----------
// Recibe el perfil de Auth0 y lo guarda/actualiza en la BBDD
app.post('/api/oauth-login', async (req, res) => {
  const { oauth_id, proveedor, nombre, email, avatar } = req.body;

  if (!oauth_id || !proveedor) {
    return res.status(400).json({ error: 'Faltan datos del usuario OAuth' });
  }

  try {
    // ¿Ya existe este usuario OAuth?
    const [existe] = await pool.query(
      'SELECT id, oauth_id, nombre, email, avatar, rol FROM usuarios_oauth WHERE oauth_id = ?',
      [oauth_id]
    );

    if (existe.length > 0) {
      // Ya existe → actualizamos el último login
      await pool.query(
        'UPDATE usuarios_oauth SET ultimo_login = NOW() WHERE oauth_id = ?',
        [oauth_id]
      );
      return res.json(existe[0]);
    }

    // No existe → lo creamos
    const [result] = await pool.query(
      `INSERT INTO usuarios_oauth (oauth_id, proveedor, nombre, email, avatar, rol)
       VALUES (?, ?, ?, ?, ?, 'usuario')`,
      [oauth_id, proveedor, nombre, email, avatar]
    );

    const [nuevo] = await pool.query(
      'SELECT id, oauth_id, nombre, email, avatar, rol FROM usuarios_oauth WHERE id = ?',
      [result.insertId]
    );

    res.status(201).json(nuevo[0]);
  } catch (err) {
    console.error('Error en /api/oauth-login:', err);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

// ---------- 404 ----------
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// ---------- ARRANCAR ----------
app.listen(PORT, async () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
  await testConnection();
});