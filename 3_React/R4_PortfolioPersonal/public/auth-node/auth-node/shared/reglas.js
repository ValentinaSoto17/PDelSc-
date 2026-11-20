// =====================================================================
//  MÓDULO COMPARTIDO (se importa en el SERVIDOR y en el NAVEGADOR)
//  Tema: Import / Export, Arrays y Vectores
// =====================================================================

// Vector de reglas de contraseña: cada elemento es un objeto
export const REGLAS_PASSWORD = [
  { id: 'longitud',  regex: /.{8,}/,        mensaje: 'Mínimo 8 caracteres' },
  { id: 'mayuscula', regex: /[A-Z]/,        mensaje: 'Al menos una letra mayúscula' },
  { id: 'minuscula', regex: /[a-z]/,        mensaje: 'Al menos una letra minúscula' },
  { id: 'numero',    regex: /[0-9]/,        mensaje: 'Al menos un número' },
  { id: 'especial',  regex: /[^A-Za-z0-9]/, mensaje: 'Al menos un carácter especial (!@#$...)' }
];

// Vector de niveles de fortaleza (índice = cantidad de reglas cumplidas)
export const NIVELES_FORTALEZA = ['Muy débil', 'Muy débil', 'Débil', 'Regular', 'Buena', 'Excelente'];

export const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Devuelve un array con los mensajes de las reglas NO cumplidas (filter + map) */
export function validarPassword(password = '') {
  return REGLAS_PASSWORD
    .filter(regla => !regla.regex.test(password))
    .map(regla => regla.mensaje);
}

/** Calcula la fortaleza contando reglas cumplidas (reduce) */
export function fortalezaPassword(password = '') {
  const cumplidas = REGLAS_PASSWORD.reduce(
    (total, regla) => total + (regla.regex.test(password) ? 1 : 0), 0
  );
  return {
    puntos: cumplidas,
    maximo: REGLAS_PASSWORD.length,
    nivel: NIVELES_FORTALEZA[cumplidas],
    porcentaje: Math.round((cumplidas / REGLAS_PASSWORD.length) * 100)
  };
}

export function validarEmail(email = '') {
  return REGEX_EMAIL.test(String(email).trim());
}

export function validarNombre(nombre = '') {
  const limpio = String(nombre).trim();
  return limpio.length >= 3 && limpio.length <= 50;
}
