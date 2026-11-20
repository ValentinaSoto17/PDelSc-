// =====================================================================
//  Middlewares de protección de rutas
// =====================================================================
import { usuarios, sesiones } from '../contexto.js';

export function requiereAuth(req, res, next) {
  const encabezado = req.headers.authorization ?? '';
  const [tipo, token] = encabezado.split(' ');

  if (tipo !== 'Bearer' || !token) {
    return res.status(401).json({ ok: false, mensaje: 'Debes iniciar sesión para continuar' });
  }
  const sesion = sesiones.obtener(token);
  if (!sesion) {
    return res.status(401).json({ ok: false, mensaje: 'Tu sesión expiró. Inicia sesión de nuevo' });
  }
  const usuario = usuarios.buscarPorId(sesion.usuarioId);
  if (!usuario || !usuario.activo) {
    sesiones.eliminar(token);
    return res.status(401).json({ ok: false, mensaje: 'La cuenta no está disponible' });
  }
  req.usuario = usuario;
  req.token = token;
  next();
}

export function requiereAdmin(req, res, next) {
  if (!req.usuario?.esAdmin) {
    return res.status(403).json({ ok: false, mensaje: 'Acceso restringido a administradores' });
  }
  next();
}
