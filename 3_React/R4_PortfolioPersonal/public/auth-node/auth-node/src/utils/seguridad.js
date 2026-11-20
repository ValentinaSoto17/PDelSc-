// =====================================================================
//  Utilidades de seguridad con el módulo nativo 'crypto' de Node.js
// =====================================================================
import crypto from 'node:crypto';
import { promisify } from 'node:util';

const scrypt = promisify(crypto.scrypt);

/** Genera "sal:hash" usando scrypt (las contraseñas nunca se guardan en texto plano) */
export async function hashPassword(password) {
  const sal = crypto.randomBytes(16).toString('hex');
  const derivada = await scrypt(password, sal, 64);
  return `${sal}:${derivada.toString('hex')}`;
}

/** Compara la contraseña con el hash guardado en tiempo constante */
export async function verificarPassword(password, almacenado) {
  const [sal, hash] = almacenado.split(':');
  const derivada = await scrypt(password, sal, 64);
  const original = Buffer.from(hash, 'hex');
  return original.length === derivada.length && crypto.timingSafeEqual(original, derivada);
}

export function generarToken() {
  return crypto.randomBytes(32).toString('hex');
}
