// =====================================================================
//  EVENTOS DEL SERVIDOR — Tema: EventEmitter de Node.js + herencia
// =====================================================================
import { EventEmitter } from 'node:events';

// Vector con la definición de cada evento que escucha el sistema
export const TIPOS_EVENTO = [
  { nombre: 'usuario:registrado', icono: '🆕', nivel: 'exito',  texto: d => `${d.nombre} creó su cuenta` },
  { nombre: 'auth:login',         icono: '🔓', nivel: 'exito',  texto: d => `${d.nombre} inició sesión` },
  { nombre: 'auth:fallido',       icono: '⚠️', nivel: 'alerta', texto: d => `Intento fallido para ${d.email}` },
  { nombre: 'auth:bloqueado',     icono: '⛔', nivel: 'error',  texto: d => `Cuenta ${d.email} bloqueada temporalmente` },
  { nombre: 'auth:logout',        icono: '🔒', nivel: 'info',   texto: d => `${d.nombre} cerró sesión` },
  { nombre: 'usuario:actualizado',icono: '✏️', nivel: 'info',   texto: d => `${d.nombre} actualizó ${d.campo}` },
  { nombre: 'usuario:eliminado',  icono: '🗑️', nivel: 'error',  texto: d => `Se eliminó la cuenta de ${d.nombre}` }
];

export class BusEventos extends EventEmitter {
  #actividad = [];        // vector con el historial de eventos
  #limite;

  constructor(limite = 200) {
    super();
    this.#limite = limite;
    this.#registrarOyentes();
  }

  get actividad() { return [...this.#actividad]; }

  #registrarOyentes() {
    // forEach sobre el vector de tipos: un oyente (.on) por cada evento
    TIPOS_EVENTO.forEach(tipo => {
      this.on(tipo.nombre, (datos) => {
        const registro = {
          id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
          evento: tipo.nombre,
          icono: tipo.icono,
          nivel: tipo.nivel,
          mensaje: tipo.texto(datos),
          usuarioId: datos.usuarioId ?? null,
          ip: datos.ip ?? null,
          fecha: new Date().toISOString()
        };
        this.#actividad.unshift(registro);
        if (this.#actividad.length > this.#limite) this.#actividad.length = this.#limite;
        console.log(`[${registro.fecha}] ${tipo.icono}  ${registro.mensaje}`);
      });
    });
  }

  /** Filtra la actividad (de un usuario o toda) */
  obtenerActividad({ usuarioId = null, limite = 30 } = {}) {
    return this.#actividad
      .filter(a => !usuarioId || a.usuarioId === usuarioId)
      .slice(0, limite);
  }
}

// Instancia única compartida por todo el servidor
export const bus = new BusEventos();
