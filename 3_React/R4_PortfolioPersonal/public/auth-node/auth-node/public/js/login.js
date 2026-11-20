// =====================================================================
//  PÁGINA DE LOGIN / REGISTRO — Tema: EVENTOS del navegador + Import
// =====================================================================
import api from './api.js';
import { toast, cargandoBoton, activarOjos } from './ui.js';
import {
  REGLAS_PASSWORD, fortalezaPassword, validarEmail, validarNombre, validarPassword
} from '/shared/reglas.js';   // ← el mismo módulo que usa el servidor

// Si ya hay sesión, ir directo al panel
if (api.haySesion) location.replace('/panel');

const $ = (sel) => document.querySelector(sel);
const formLogin = $('#formLogin');
const formRegistro = $('#formRegistro');
const pestanas = $('#pestanas');

// Vector de textos para cada pestaña
const TEXTOS = {
  login:    ['Bienvenido de nuevo', 'Ingresa tus credenciales para acceder al panel.'],
  registro: ['Crea tu cuenta', 'Solo te tomará un minuto. Todos los campos son obligatorios.']
};
const COLORES_FORTALEZA = ['#ff5c7a', '#ff5c7a', '#ff8a5c', '#f5b84a', '#7cd992', '#22d3a6'];

// ------------------------ Evento: DOMContentLoaded ------------------------
document.addEventListener('DOMContentLoaded', () => {
  activarOjos();
  pintarReglas();
  comprobarServidor();

  const recordado = localStorage.getItem('authnode_recordar');
  if (recordado) { $('#loginEmail').value = recordado; $('#recordar').checked = true; }
});

// ------------------------ Evento: click en pestañas ------------------------
pestanas.addEventListener('click', (e) => {
  const boton = e.target.closest('[data-pestana]');
  if (boton) cambiarPestana(boton.dataset.pestana);
});

function cambiarPestana(nombre) {
  pestanas.dataset.activa = nombre;
  pestanas.querySelectorAll('.pestana').forEach(p => p.classList.toggle('activa', p.dataset.pestana === nombre));
  formLogin.classList.toggle('oculto', nombre !== 'login');
  formRegistro.classList.toggle('oculto', nombre !== 'registro');
  $('#cajaDemo').classList.toggle('oculto', nombre !== 'login');
  const [titulo, sub] = TEXTOS[nombre];
  $('#tituloCaja').textContent = titulo;
  $('#subCaja').textContent = sub;
}

// ------------------------ Evento: submit LOGIN (fetch) ------------------------
formLogin.addEventListener('submit', async (e) => {
  e.preventDefault();
  const { email, password } = Object.fromEntries(new FormData(formLogin));
  const error = $('#loginError');
  error.textContent = '';

  if (!email || !password) { error.textContent = 'Completa correo y contraseña'; return; }

  const restaurar = cargandoBoton(formLogin.querySelector('[type=submit]'), 'Verificando…');
  try {
    const r = await api.iniciarSesion(email, password);
    $('#recordar').checked
      ? localStorage.setItem('authnode_recordar', email)
      : localStorage.removeItem('authnode_recordar');
    toast(r.mensaje, 'exito');
    setTimeout(() => location.assign('/panel'), 600);
  } catch (err) {
    error.textContent = err.message;               // mensaje que respondió el servidor
    toast(err.message, err.estado === 423 ? 'alerta' : 'error');
    formLogin.animate(
      [{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }],
      { duration: 300 }
    );
    restaurar();
  }
});

// ------------------------ Evento: submit REGISTRO (fetch) ------------------------
formRegistro.addEventListener('submit', async (e) => {
  e.preventDefault();
  const datos = Object.fromEntries(new FormData(formRegistro));
  if (!validarFormularioRegistro(datos)) return;

  const restaurar = cargandoBoton(formRegistro.querySelector('[type=submit]'), 'Creando cuenta…');
  try {
    const r = await api.registrar(datos);
    toast(r.mensaje, 'exito');
    formRegistro.reset();
    actualizarFortaleza('');
    formRegistro.querySelectorAll('.entrada').forEach(i => i.classList.remove('valida', 'invalida'));
    cambiarPestana('login');
    $('#loginEmail').value = datos.email;
    $('#loginPassword').focus();
  } catch (err) {
    toast(err.message, 'error', err.errores);       // errores de validación del servidor
  } finally {
    restaurar();
  }
});

// ------------------------ Evento: input (validación en vivo) ------------------------
formRegistro.addEventListener('input', (e) => {
  const { name, value } = e.target;
  if (name === 'password') {
    actualizarFortaleza(value);
    const conf = $('#regConfirmar');
    if (conf.value) marcarCampo(conf, conf.value === value, 'confirmar', 'Las contraseñas no coinciden');
  }
  if (name === 'confirmar') marcarCampo(e.target, value === $('#regPassword').value, 'confirmar', 'Las contraseñas no coinciden');
});

// ------------------------ Evento: blur (al salir del campo) ------------------------
$('#regNombre').addEventListener('blur', (e) => marcarCampo(e.target, validarNombre(e.target.value), 'nombre', 'Entre 3 y 50 caracteres'));
$('#regEmail').addEventListener('blur', (e) => marcarCampo(e.target, validarEmail(e.target.value), 'email', 'Correo no válido'));

// ------------------------ Evento: click en cuenta demo ------------------------
$('#usarDemo').addEventListener('click', () => {
  $('#loginEmail').value = 'admin@demo.com';
  $('#loginPassword').value = 'Admin123!';
  formLogin.requestSubmit();
});

// ------------------------ Evento: teclado (Alt+1 / Alt+2) ------------------------
document.addEventListener('keydown', (e) => {
  if (e.altKey && e.key === '1') cambiarPestana('login');
  if (e.altKey && e.key === '2') cambiarPestana('registro');
});

// ============================ Funciones ============================
function pintarReglas() {
  // map sobre el vector importado para generar los <li>
  $('#listaReglas').innerHTML = REGLAS_PASSWORD
    .map(r => `<li data-regla="${r.id}">${r.mensaje}</li>`)
    .join('');
}

function actualizarFortaleza(password) {
  const f = fortalezaPassword(password);
  $('#barraFortaleza').style.width = `${f.porcentaje}%`;
  $('#barraFortaleza').style.background = COLORES_FORTALEZA[f.puntos];
  $('#textoFortaleza').textContent = password ? `${f.nivel} (${f.puntos}/${f.maximo})` : '—';
  REGLAS_PASSWORD.forEach(r => {
    document.querySelector(`[data-regla="${r.id}"]`).classList.toggle('cumple', r.regex.test(password));
  });
}

function marcarCampo(input, valido, clave, mensaje) {
  input.classList.toggle('valida', valido);
  input.classList.toggle('invalida', !valido);
  const span = formRegistro.querySelector(`[data-error="${clave}"]`);
  if (span) span.textContent = valido ? '' : mensaje;
  return valido;
}

function validarFormularioRegistro({ nombre, email, password, confirmar }) {
  // Vector de comprobaciones; every() exige que todas sean verdaderas
  const resultados = [
    marcarCampo($('#regNombre'), validarNombre(nombre), 'nombre', 'Entre 3 y 50 caracteres'),
    marcarCampo($('#regEmail'), validarEmail(email), 'email', 'Correo no válido'),
    marcarCampo($('#regConfirmar'), password === confirmar && !!confirmar, 'confirmar', 'Las contraseñas no coinciden')
  ];
  const fallosPass = validarPassword(password);
  $('#regPassword').classList.toggle('invalida', fallosPass.length > 0);
  if (fallosPass.length) toast('La contraseña no cumple los requisitos', 'alerta', fallosPass);
  return resultados.every(Boolean) && fallosPass.length === 0;
}

async function comprobarServidor() {
  const punto = $('#puntoEstado');
  const texto = $('#textoEstado');
  try {
    const r = await api.estado();
    punto.className = 'punto-estado en-linea';
    texto.textContent = `Servidor en línea · ${r.usuarios} usuario(s) registrados`;
  } catch {
    punto.className = 'punto-estado fuera';
    texto.textContent = 'Servidor fuera de línea';
  }
}
