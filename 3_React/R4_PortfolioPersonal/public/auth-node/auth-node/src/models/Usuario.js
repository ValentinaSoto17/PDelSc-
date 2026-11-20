// =====================================================================
//  CLASE Usuario  — Tema: Clases, campos privados, GET y SET
// =====================================================================
import { validarEmail, validarNombre } from '../../shared/reglas.js';

export class Usuario {
  // Vector estático con los roles permitidos
  static ROLES = ['usuario', 'admin'];

  // Campos privados (#): solo se acceden mediante get / set
  #id;
  #nombre;
  #email;
  #passwordHash;
  #rol;
  #activo;
  #creadoEn;
  #ultimoAcceso;
  #intentosFallidos;
  #bloqueadoHasta;
  #historialAccesos; // vector con las últimas fechas de acceso

  constructor({
    id, nombre, email, passwordHash,
    rol = 'usuario', activo = true,
    creadoEn = new Date().toISOString(),
    ultimoAcceso = null, intentosFallidos = 0,
    bloqueadoHasta = null, historialAccesos = []
  }) {
    this.#id = id;
    this.nombre = nombre;   // ← usa el SET (valida)
    this.email = email;     // ← usa el SET (valida y normaliza)
    this.#passwordHash = passwordHash;
    this.rol = rol;         // ← usa el SET (valida)
    this.#activo = Boolean(activo);
    this.#creadoEn = creadoEn;
    this.#ultimoAcceso = ultimoAcceso;
    this.#intentosFallidos = intentosFallidos;
    this.#bloqueadoHasta = bloqueadoHasta;
    this.#historialAccesos = [...historialAccesos];
  }

  // ---------------------------- GETTERS ----------------------------
  get id()               { return this.#id; }
  get nombre()           { return this.#nombre; }
  get email()            { return this.#email; }
  get passwordHash()     { return this.#passwordHash; }
  get rol()              { return this.#rol; }
  get activo()           { return this.#activo; }
  get creadoEn()         { return this.#creadoEn; }
  get ultimoAcceso()     { return this.#ultimoAcceso; }
  get intentosFallidos() { return this.#intentosFallidos; }
  get esAdmin()          { return this.#rol === 'admin'; }
  get historialAccesos() { return [...this.#historialAccesos]; } // copia defensiva
  get iniciales() {
    return this.#nombre
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map(p => p[0].toUpperCase())
      .join('');
  }
  get estaBloqueado() {
    return this.#bloqueadoHasta !== null && new Date(this.#bloqueadoHasta) > new Date();
  }
  get minutosBloqueoRestantes() {
    if (!this.estaBloqueado) return 0;
    return Math.ceil((new Date(this.#bloqueadoHasta) - new Date()) / 60000);
  }

  // ---------------------------- SETTERS ----------------------------
  set nombre(valor) {
    if (!validarNombre(valor)) throw new Error('El nombre debe tener entre 3 y 50 caracteres');
    this.#nombre = String(valor).trim();
  }
  set email(valor) {
    if (!validarEmail(valor)) throw new Error('El correo electrónico no es válido');
    this.#email = String(valor).trim().toLowerCase();
  }
  set passwordHash(hash) {
    if (!hash || !hash.includes(':')) throw new Error('Hash de contraseña inválido');
    this.#passwordHash = hash;
  }
  set rol(valor) {
    if (!Usuario.ROLES.includes(valor)) {
      throw new Error(`Rol inválido. Permitidos: ${Usuario.ROLES.join(', ')}`);
    }
    this.#rol = valor;
  }
  set activo(valor) { this.#activo = Boolean(valor); }

  // ---------------------------- MÉTODOS ----------------------------
  registrarFallo(maxIntentos, minutosBloqueo) {
    this.#intentosFallidos++;
    if (this.#intentosFallidos >= maxIntentos) {
      this.#bloqueadoHasta = new Date(Date.now() + minutosBloqueo * 60000).toISOString();
      this.#intentosFallidos = 0;
      return true; // quedó bloqueado
    }
    return false;
  }

  registrarAccesoExitoso() {
    this.#intentosFallidos = 0;
    this.#bloqueadoHasta = null;
    this.#ultimoAcceso = new Date().toISOString();
    this.#historialAccesos.unshift(this.#ultimoAcceso); // agrega al inicio
    if (this.#historialAccesos.length > 10) this.#historialAccesos.pop(); // máximo 10
  }

  /** Vista pública (lo que se envía al cliente; nunca incluye el hash) */
  toJSON() {
    return {
      id: this.#id,
      nombre: this.#nombre,
      email: this.#email,
      rol: this.#rol,
      activo: this.#activo,
      iniciales: this.iniciales,
      creadoEn: this.#creadoEn,
      ultimoAcceso: this.#ultimoAcceso,
      bloqueado: this.estaBloqueado,
      historialAccesos: this.historialAccesos
    };
  }

  /** Vista para guardar en disco (incluye el hash) */
  toPersistencia() {
    return {
      ...this.toJSON(),
      passwordHash: this.#passwordHash,
      intentosFallidos: this.#intentosFallidos,
      bloqueadoHasta: this.#bloqueadoHasta
    };
  }
}
