// =====================================================================
//  CLASE GestorUsuarios — Tema: VECTOR DE CLASES + métodos de Arrays
//  Mantiene un array de objetos Usuario y lo persiste en un JSON.
// =====================================================================
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { Usuario } from './Usuario.js';

export class GestorUsuarios {
  #usuarios = [];     // ← VECTOR DE CLASES (Usuario[])
  #archivo;

  constructor(archivo) {
    this.#archivo = archivo;
  }

  get total()     { return this.#usuarios.length; }
  get usuarios()  { return [...this.#usuarios]; }

  async cargar() {
    try {
      const texto = await fs.readFile(this.#archivo, 'utf-8');
      const datos = JSON.parse(texto);
      // map: convierte cada objeto plano en una instancia de Usuario
      this.#usuarios = datos.map(d => new Usuario(d));
    } catch (err) {
      if (err.code !== 'ENOENT') console.error('Error leyendo usuarios:', err.message);
      this.#usuarios = [];
    }
    return this.#usuarios.length;
  }

  async guardar() {
    await fs.mkdir(path.dirname(this.#archivo), { recursive: true });
    const datos = this.#usuarios.map(u => u.toPersistencia());
    await fs.writeFile(this.#archivo, JSON.stringify(datos, null, 2), 'utf-8');
  }

  existeEmail(email) {
    const e = String(email).trim().toLowerCase();
    return this.#usuarios.some(u => u.email === e);          // some
  }

  buscarPorEmail(email) {
    const e = String(email).trim().toLowerCase();
    return this.#usuarios.find(u => u.email === e) ?? null;  // find
  }

  buscarPorId(id) {
    return this.#usuarios.find(u => u.id === id) ?? null;
  }

  async agregar({ nombre, email, passwordHash, rol = 'usuario' }) {
    const usuario = new Usuario({ id: crypto.randomUUID(), nombre, email, passwordHash, rol });
    this.#usuarios.push(usuario);                            // push
    await this.guardar();
    return usuario;
  }

  async eliminar(id) {
    const indice = this.#usuarios.findIndex(u => u.id === id); // findIndex
    if (indice === -1) return null;
    const [eliminado] = this.#usuarios.splice(indice, 1);     // splice
    await this.guardar();
    return eliminado;
  }

  /** Lista filtrada y ordenada (filter + sort + map) */
  listar({ buscar = '', orden = 'recientes' } = {}) {
    const texto = buscar.trim().toLowerCase();
    const comparadores = {
      recientes: (a, b) => new Date(b.creadoEn) - new Date(a.creadoEn),
      nombre:    (a, b) => a.nombre.localeCompare(b.nombre, 'es'),
      acceso:    (a, b) => new Date(b.ultimoAcceso ?? 0) - new Date(a.ultimoAcceso ?? 0)
    };
    return this.#usuarios
      .filter(u => !texto || u.nombre.toLowerCase().includes(texto) || u.email.includes(texto))
      .sort(comparadores[orden] ?? comparadores.recientes)
      .map(u => u.toJSON());
  }

  /** Estadísticas usando reduce */
  estadisticas() {
    const hoy = new Date().toDateString();
    return this.#usuarios.reduce((acc, u) => {
      acc.total++;
      acc[u.activo ? 'activos' : 'inactivos']++;
      acc.porRol[u.rol] = (acc.porRol[u.rol] ?? 0) + 1;
      if (u.ultimoAcceso && new Date(u.ultimoAcceso).toDateString() === hoy) acc.accesosHoy++;
      if (u.estaBloqueado) acc.bloqueados++;
      return acc;
    }, { total: 0, activos: 0, inactivos: 0, accesosHoy: 0, bloqueados: 0, porRol: {} });
  }
}
