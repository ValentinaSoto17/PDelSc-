// =====================================================================
//  RUTAS DE AUTENTICACIÓN  /api/auth/*  (respuestas del lado del servidor)
// =====================================================================
import { Router } from 'express';
import { usuarios, sesiones, CONFIG } from '../contexto.js';
import { bus } from '../eventos/BusEventos.js';
import { hashPassword, verificarPassword } from '../utils/seguridad.js';
import { requiereAuth } from '../middleware/auth.js';
import { validarPassword, validarEmail, validarNombre } from '../../shared/reglas.js';

const router = Router();

// POST /api/auth/registro
router.post('/registro', async (req, res, next) => {
  try {
    const { nombre = '', email = '', password = '', confirmar = '' } = req.body ?? {};
    const errores = [];   // vector de errores de validación

    if (!validarNombre(nombre)) errores.push('El nombre debe tener entre 3 y 50 caracteres');
    if (!validarEmail(email))   errores.push('El correo electrónico no es válido');
    errores.push(...validarPassword(password));            // spread de otro array
    if (password !== confirmar) errores.push('Las contraseñas no coinciden');

    if (errores.length) {
      return res.status(400).json({ ok: false, mensaje: 'Revisa los datos del formulario', errores });
    }
    if (usuarios.existeEmail(email)) {
      return res.status(409).json({ ok: false, mensaje: 'Ya existe una cuenta con ese correo' });
    }

    const usuario = await usuarios.agregar({ nombre, email, passwordHash: await hashPassword(password) });
    bus.emit('usuario:registrado', { usuarioId: usuario.id, nombre: usuario.nombre, ip: req.ip });

    res.status(201).json({ ok: true, mensaje: '¡Cuenta creada! Ya puedes iniciar sesión', datos: usuario });
  } catch (err) { next(err); }
});

// POST /api/auth/login
router.post('/login', async (req, res, next) => {
  try {
    const { email = '', password = '' } = req.body ?? {};
    if (!email || !password) {
      return res.status(400).json({ ok: false, mensaje: 'Correo y contraseña son obligatorios' });
    }

    const usuario = usuarios.buscarPorEmail(email);
    const mensajeGenerico = 'Correo o contraseña incorrectos';

    if (!usuario) {
      bus.emit('auth:fallido', { email, ip: req.ip });
      return res.status(401).json({ ok: false, mensaje: mensajeGenerico });
    }
    if (usuario.estaBloqueado) {
      return res.status(423).json({
        ok: false,
        mensaje: `Cuenta bloqueada por intentos fallidos. Intenta en ${usuario.minutosBloqueoRestantes} min`
      });
    }
    if (!usuario.activo) {
      return res.status(403).json({ ok: false, mensaje: 'Tu cuenta está desactivada. Contacta al administrador' });
    }

    const valida = await verificarPassword(password, usuario.passwordHash);
    if (!valida) {
      const bloqueado = usuario.registrarFallo(CONFIG.MAX_INTENTOS, CONFIG.MINUTOS_BLOQUEO);
      await usuarios.guardar();
      bus.emit(bloqueado ? 'auth:bloqueado' : 'auth:fallido', { email: usuario.email, usuarioId: usuario.id, ip: req.ip });
      const restantes = CONFIG.MAX_INTENTOS - usuario.intentosFallidos;
      return res.status(bloqueado ? 423 : 401).json({
        ok: false,
        mensaje: bloqueado
          ? `Demasiados intentos. Cuenta bloqueada ${CONFIG.MINUTOS_BLOQUEO} minutos`
          : `${mensajeGenerico}. Te quedan ${restantes} intento(s)`
      });
    }

    usuario.registrarAccesoExitoso();
    await usuarios.guardar();
    const { token, expira } = sesiones.crear(usuario.id);
    bus.emit('auth:login', { usuarioId: usuario.id, nombre: usuario.nombre, ip: req.ip });

    res.json({ ok: true, mensaje: `¡Bienvenido, ${usuario.nombre}!`, datos: { token, expira, usuario } });
  } catch (err) { next(err); }
});

// POST /api/auth/logout
router.post('/logout', requiereAuth, (req, res) => {
  sesiones.eliminar(req.token);
  bus.emit('auth:logout', { usuarioId: req.usuario.id, nombre: req.usuario.nombre, ip: req.ip });
  res.json({ ok: true, mensaje: 'Sesión cerrada correctamente' });
});

// GET /api/auth/perfil
router.get('/perfil', requiereAuth, (req, res) => {
  res.json({ ok: true, datos: req.usuario });
});

export default router;
