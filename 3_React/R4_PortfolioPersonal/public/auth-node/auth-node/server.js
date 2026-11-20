// =====================================================================
//  SERVIDOR PRINCIPAL — Node.js + Express
//  Ejecutar:  npm install  →  npm start  →  http://localhost:3000
// =====================================================================
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { usuarios } from './src/contexto.js';
import { bus } from './src/eventos/BusEventos.js';
import { hashPassword } from './src/utils/seguridad.js';
import rutasAuth from './src/routes/auth.js';
import rutasUsuarios from './src/routes/usuarios.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PUERTO = process.env.PORT || 3000;

// ----------------------------- Middlewares -----------------------------
app.use(express.json({ limit: '20kb' }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/shared', express.static(path.join(__dirname, 'shared')));                       // módulo compartido
app.use('/vendor/axios', express.static(path.join(__dirname, 'node_modules/axios/dist'))); // Axios para el navegador

// Registro de cada petición (método, ruta, código, tiempo)
app.use((req, res, next) => {
  const inicio = Date.now();
  res.on('finish', () => {                       // evento 'finish' de la respuesta
    if (req.path.startsWith('/api')) {
      console.log(`  ${req.method.padEnd(6)} ${req.originalUrl} → ${res.statusCode} (${Date.now() - inicio} ms)`);
    }
  });
  next();
});

// -------------------------------- Rutas --------------------------------
app.get('/api/estado', (req, res) => {
  res.json({ ok: true, servidor: 'activo', usuarios: usuarios.total, hora: new Date().toISOString() });
});
app.use('/api/auth', rutasAuth);
app.use('/api', rutasUsuarios);

app.get('/panel', (req, res) => res.sendFile(path.join(__dirname, 'public', 'panel.html')));

// 404 para rutas de la API
app.use('/api', (req, res) => {
  res.status(404).json({ ok: false, mensaje: `Ruta ${req.method} ${req.originalUrl} no existe` });
});

// Manejador central de errores
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ ok: false, mensaje: 'El cuerpo de la petición no es JSON válido' });
  }
  console.error('💥 Error:', err);
  res.status(500).json({ ok: false, mensaje: 'Error interno del servidor' });
});

// ------------------------------ Arranque -------------------------------
async function iniciar() {
  const cantidad = await usuarios.cargar();

  // Si no hay usuarios, crea un administrador de demostración
  if (cantidad === 0) {
    await usuarios.agregar({
      nombre: 'Administrador General',
      email: 'admin@demo.com',
      passwordHash: await hashPassword('Admin123!'),
      rol: 'admin'
    });
    console.log('👤 Admin de demostración creado → admin@demo.com / Admin123!');
  }

  app.listen(PUERTO, () => {
    console.log('\n╔══════════════════════════════════════════════╗');
    console.log(`║  🔐 AuthNode corriendo en http://localhost:${PUERTO} ║`);
    console.log('╚══════════════════════════════════════════════╝');
    console.log(`   Usuarios cargados: ${usuarios.total} · Oyentes de eventos: ${bus.eventNames().length}\n`);
  });
}

iniciar();
