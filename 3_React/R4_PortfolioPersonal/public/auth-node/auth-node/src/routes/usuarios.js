// =====================================================================
//  RUTAS DE USUARIOS  /api/usuarios/*  y  /api/actividad
// =====================================================================
import { Router } from 'express';
import { usuarios, sesiones } from '../contexto.js';
import { bus } from '../eventos/BusEventos.js';
import { requiereAuth, requiereAdmin } from '../middleware/auth.js';
import { hashPassword, verificarPassword } from '../utils/seguridad.js';
import { validarPassword } from '../../shared/reglas.js';
import { Usuario } from '../models/Usuario.js';

const router = Router();
router.use(requiereAuth); // todas estas rutas requieren sesión

// PUT /api/usuarios/perfil  → cambiar nombre propio (usa el SET de la clase)
router.put('/usuarios/perfil', async (req, res, next) => {
  try {
    req.usuario.nombre = req.body?.nombre;  // el setter valida y lanza error si no es válido
    await usuarios.guardar();
    bus.emit('usuario:actualizado', { usuarioId: req.usuario.id, nombre: req.usuario.nombre, campo: 'su nombre', ip: req.ip });
    res.json({ ok: true, mensaje: 'Perfil actualizado', datos: req.usuario });
  } catch (err) {
    if (err.message.includes('nombre')) return res.status(400).json({ ok: false, mensaje: err.message });
    next(err);
  }
});

// PUT /api/usuarios/password
router.put('/usuarios/password', async (req, res, next) => {
  try {
    const { actual = '', nueva = '', confirmar = '' } = req.body ?? {};
    if (!(await verificarPassword(actual, req.usuario.passwordHash))) {
      return res.status(400).json({ ok: false, mensaje: 'La contraseña actual es incorrecta' });
    }
    const errores = validarPassword(nueva);
    if (nueva !== confirmar) errores.push('Las contraseñas nuevas no coinciden');
    if (actual === nueva)   errores.push('La nueva contraseña debe ser distinta a la actual');
    if (errores.length) return res.status(400).json({ ok: false, mensaje: 'Contraseña no válida', errores });

    req.usuario.passwordHash = await hashPassword(nueva);
    await usuarios.guardar();
    sesiones.eliminarDeUsuario(req.usuario.id, req.token); // cierra otras sesiones
    bus.emit('usuario:actualizado', { usuarioId: req.usuario.id, nombre: req.usuario.nombre, campo: 'su contraseña', ip: req.ip });
    res.json({ ok: true, mensaje: 'Contraseña actualizada. Se cerraron tus otras sesiones' });
  } catch (err) { next(err); }
});

// GET /api/actividad → admin ve todo; usuario normal solo lo suyo
router.get('/actividad', (req, res) => {
  const filtro = req.usuario.esAdmin ? {} : { usuarioId: req.usuario.id };
  res.json({ ok: true, datos: bus.obtenerActividad({ ...filtro, limite: 25 }) });
});

// ----------------------------- SOLO ADMIN -----------------------------

// GET /api/usuarios?buscar=&orden=
router.get('/usuarios', requiereAdmin, (req, res) => {
  const { buscar = '', orden = 'recientes' } = req.query;
  res.json({ ok: true, datos: usuarios.listar({ buscar, orden }) });
});

// GET /api/estadisticas
router.get('/estadisticas', requiereAdmin, (req, res) => {
  res.json({ ok: true, datos: { ...usuarios.estadisticas(), sesionesActivas: sesiones.activas, roles: Usuario.ROLES } });
});

// PATCH /api/usuarios/:id  → cambiar rol o activar/desactivar
router.patch('/usuarios/:id', requiereAdmin, async (req, res, next) => {
  try {
    const objetivo = usuarios.buscarPorId(req.params.id);
    if (!objetivo) return res.status(404).json({ ok: false, mensaje: 'Usuario no encontrado' });
    if (objetivo.id === req.usuario.id) {
      return res.status(400).json({ ok: false, mensaje: 'No puedes modificar tu propia cuenta desde aquí' });
    }
    const { rol, activo } = req.body ?? {};
    const cambios = [];
    if (rol !== undefined)    { objetivo.rol = rol; cambios.push(`rol a ${rol}`); }       // SET valida
    if (activo !== undefined) { objetivo.activo = activo; cambios.push(activo ? 'activación' : 'desactivación'); }
    if (!cambios.length) return res.status(400).json({ ok: false, mensaje: 'No se indicó ningún cambio' });
    if (!objetivo.activo) sesiones.eliminarDeUsuario(objetivo.id);

    await usuarios.guardar();
    bus.emit('usuario:actualizado', { usuarioId: objetivo.id, nombre: req.usuario.nombre, campo: `${cambios.join(' y ')} de ${objetivo.nombre}`, ip: req.ip });
    res.json({ ok: true, mensaje: `Usuario ${objetivo.nombre} actualizado`, datos: objetivo });
  } catch (err) {
    if (err.message.startsWith('Rol')) return res.status(400).json({ ok: false, mensaje: err.message });
    next(err);
  }
});

// DELETE /api/usuarios/:id
router.delete('/usuarios/:id', requiereAdmin, async (req, res, next) => {
  try {
    if (req.params.id === req.usuario.id) {
      return res.status(400).json({ ok: false, mensaje: 'No puedes eliminar tu propia cuenta' });
    }
    const eliminado = await usuarios.eliminar(req.params.id);
    if (!eliminado) return res.status(404).json({ ok: false, mensaje: 'Usuario no encontrado' });
    sesiones.eliminarDeUsuario(eliminado.id);
    bus.emit('usuario:eliminado', { usuarioId: eliminado.id, nombre: eliminado.nombre, ip: req.ip });
    res.json({ ok: true, mensaje: `Se eliminó a ${eliminado.nombre}` });
  } catch (err) { next(err); }
});

export default router;
