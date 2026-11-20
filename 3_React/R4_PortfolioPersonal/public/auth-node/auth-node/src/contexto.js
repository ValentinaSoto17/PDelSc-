// Instancias compartidas (patrón singleton mediante módulos ES)
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GestorUsuarios } from './models/GestorUsuarios.js';
import { GestorSesiones } from './models/GestorSesiones.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const CONFIG = {
  MAX_INTENTOS: 3,
  MINUTOS_BLOQUEO: 5,
  HORAS_SESION: 2
};

export const usuarios = new GestorUsuarios(path.join(__dirname, '..', 'data', 'usuarios.json'));
export const sesiones = new GestorSesiones(CONFIG.HORAS_SESION);
