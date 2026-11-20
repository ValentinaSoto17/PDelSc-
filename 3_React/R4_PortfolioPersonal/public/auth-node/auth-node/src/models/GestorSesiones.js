// =====================================================================
//  CLASE GestorSesiones — sesiones con token en memoria del servidor
// =====================================================================
import { generarToken } from '../utils/seguridad.js';

export class GestorSesiones {
  #sesiones = new Map(); // token -> { usuarioId, creada, expira }
  #duracionMs;

  constructor(horas = 2) {
    this.#duracionMs = horas * 60 * 60 * 1000;
    // Limpieza periódica de sesiones vencidas
    setInterval(() => this.limpiarExpiradas(), 60_000).unref();
  }

  get activas() { return this.#sesiones.size; }

  crear(usuarioId) {
    const token = generarToken();
    const ahora = Date.now();
    this.#sesiones.set(token, { usuarioId, creada: ahora, expira: ahora + this.#duracionMs });
    return { token, expira: new Date(ahora + this.#duracionMs).toISOString() };
  }

  obtener(token) {
    const sesion = this.#sesiones.get(token);
    if (!sesion) return null;
    if (sesion.expira < Date.now()) {
      this.#sesiones.delete(token);
      return null;
    }
    return sesion;
  }

  eliminar(token) {
    return this.#sesiones.delete(token);
  }

  /** Cierra todas las sesiones de un usuario (ej. al cambiar contraseña) */
  eliminarDeUsuario(usuarioId, excepto = null) {
    // Array.from + filter + forEach sobre las entradas del Map
    Array.from(this.#sesiones.entries())
      .filter(([tok, s]) => s.usuarioId === usuarioId && tok !== excepto)
      .forEach(([tok]) => this.#sesiones.delete(tok));
  }

  limpiarExpiradas() {
    const ahora = Date.now();
    for (const [token, s] of this.#sesiones) {
      if (s.expira < ahora) this.#sesiones.delete(token);
    }
  }
}
