// =====================================================================
//  PANEL DEL USUARIO — Axios + Eventos + Arrays + Import
// =====================================================================
import api from './api.js';
import { toast, cargandoBoton, activarOjos, formatoFecha, tiempoRelativo, escapar, confirmar } from './ui.js';
import { fortalezaPassword, validarNombre } from '/shared/reglas.js';

if (!api.haySesion) location.replace('/');

const $ = (sel) => document.querySelector(sel);

// Estado de la página
const estado = {
  usuario: null,
  usuarios: [],       // vector de usuarios (solo admin)
  vista: 'inicio'
};

const SUBTITULOS = {
  inicio: 'Este es el resumen de tu cuenta.',
  perfil: 'Consulta y edita tu información personal.',
  seguridad: 'Mantén tu cuenta protegida.',
  usuarios: 'Administra las cuentas registradas en el sistema.'
};
const COLORES_FORTALEZA = ['#ff5c7a', '#ff5c7a', '#ff8a5c', '#f5b84a', '#7cd992', '#22d3a6'];

// ============================ Arranque ============================
document.addEventListener('DOMContentLoaded', async () => {
  activarOjos();
  iniciarReloj();
  try {
    const { datos } = await api.perfil();     // axios GET
    estado.usuario = datos;
    pintarUsuario();
    await cargarInicio();
    const hash = location.hash.slice(1);
    if (hash) mostrarVista(hash);
  } catch (err) {
    toast(err.message, 'error');
  } finally {
    $('#pantallaCarga').remove();
  }
});

// Evento personalizado disparado por api.js cuando el servidor responde 401
window.addEventListener('sesion:expirada', (e) => {
  toast(e.detail ?? 'Sesión expirada', 'alerta');
  setTimeout(() => location.replace('/'), 1200);
});

// ============================ Navegación ============================
$('#menu').addEventListener('click', (e) => {
  const item = e.target.closest('[data-vista]');
  if (!item) return;
  mostrarVista(item.dataset.vista);
  $('#lateral').classList.remove('abierto');
});
$('#btnMenu').addEventListener('click', () => $('#lateral').classList.toggle('abierto'));
window.addEventListener('hashchange', () => mostrarVista(location.hash.slice(1) || 'inicio'));

function mostrarVista(nombre) {
  if (!SUBTITULOS[nombre]) return;
  if (nombre === 'usuarios' && estado.usuario?.rol !== 'admin') return;
  estado.vista = nombre;
  history.replaceState(null, '', `#${nombre}`);
  document.querySelectorAll('.vista').forEach(v => v.classList.toggle('activa', v.id === `vista-${nombre}`));
  document.querySelectorAll('.menu__item').forEach(m => m.classList.toggle('activo', m.dataset.vista === nombre));
  $('#subtitulo').textContent = SUBTITULOS[nombre];
  if (nombre === 'usuarios') cargarUsuarios();
  if (nombre === 'inicio') cargarInicio();
}

// ============================ Usuario ============================
function pintarUsuario() {
  const u = estado.usuario;
  const esAdmin = u.rol === 'admin';
  const primerNombre = u.nombre.split(' ')[0];
  const hora = new Date().getHours();
  const saludo = hora < 12 ? 'Buenos días' : hora < 19 ? 'Buenas tardes' : 'Buenas noches';

  $('#saludo').textContent = `${saludo}, ${primerNombre} 👋`;
  $('#miniAvatar').textContent = $('#perfilAvatar').textContent = u.iniciales;
  $('#miniNombre').textContent = u.nombre;
  $('#miniRol').textContent = esAdmin ? 'Administrador' : 'Usuario';
  $('#perfilNombre').textContent = u.nombre;
  $('#nuevoNombre').value = u.nombre;
  $('#perfilEtiquetas').innerHTML = `
    <span class="etiqueta etiqueta--${u.rol}">${u.rol}</span>
    <span class="etiqueta etiqueta--${u.activo ? 'activo' : 'inactivo'}">${u.activo ? 'activo' : 'inactivo'}</span>`;

  // Vector de pares [etiqueta, valor] → map para generar el HTML
  const filas = [
    ['Correo', escapar(u.email)],
    ['ID de usuario', `<span class="mono">${u.id.slice(0, 18)}…</span>`],
    ['Miembro desde', formatoFecha(u.creadoEn, false)],
    ['Último acceso', formatoFecha(u.ultimoAcceso)],
    ['Accesos registrados', u.historialAccesos.length]
  ];
  $('#perfilDatos').innerHTML = filas.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');

  document.querySelectorAll('[data-solo-admin]').forEach(el => el.classList.toggle('oculto', !esAdmin));
}

// ============================ Inicio ============================
async function cargarInicio() {
  const esAdmin = estado.usuario.rol === 'admin';
  try {
    // Peticiones en paralelo con axios + Promise.all
    const [actividad, stats] = await Promise.all([
      api.actividad(),
      esAdmin ? api.estadisticas() : Promise.resolve(null)
    ]);
    pintarActividad(actividad.datos);
    esAdmin ? pintarStatsAdmin(stats.datos) : pintarStatsUsuario(actividad.datos);
  } catch (err) {
    toast(err.message, 'error');
  }
}

function pintarStatsAdmin(s) {
  $('#insigniaUsuarios').textContent = s.total;
  const tarjetas = [
    { etiqueta: 'Usuarios registrados', valor: s.total,           nota: `${s.porRol.admin ?? 0} admin · ${s.porRol.usuario ?? 0} usuarios`, c: 'var(--primario)' },
    { etiqueta: 'Cuentas activas',      valor: s.activos,         nota: `${s.inactivos} desactivadas`, c: 'var(--acento)' },
    { etiqueta: 'Accesos hoy',          valor: s.accesosHoy,      nota: 'usuarios distintos', c: 'var(--info)' },
    { etiqueta: 'Sesiones abiertas',    valor: s.sesionesActivas, nota: `${s.bloqueados} cuenta(s) bloqueadas`, c: 'var(--alerta)' }
  ];
  pintarTarjetas(tarjetas);

  $('#tituloLateral').textContent = 'Distribución de cuentas';
  const barras = [
    ['Activas', s.activos], ['Inactivas', s.inactivos],
    ['Administradores', s.porRol.admin ?? 0], ['Usuarios estándar', s.porRol.usuario ?? 0]
  ];
  $('#panelLateral').innerHTML = `<div class="barras">${barras.map(([nombre, n]) => `
    <div class="barra-fila">
      <div class="barra-fila__cab"><span>${nombre}</span><b>${n}</b></div>
      <div class="barra-fila__pista"><div class="barra-fila__relleno" style="width:${s.total ? (n / s.total) * 100 : 0}%"></div></div>
    </div>`).join('')}</div>`;
}

function pintarStatsUsuario(actividad) {
  const u = estado.usuario;
  const dias = Math.max(1, Math.ceil((Date.now() - new Date(u.creadoEn)) / 86400000));
  const fallidos = actividad.filter(a => a.evento === 'auth:fallido' || a.evento === 'auth:bloqueado').length;
  pintarTarjetas([
    { etiqueta: 'Días con nosotros', valor: dias, nota: `desde ${formatoFecha(u.creadoEn, false)}`, c: 'var(--primario)' },
    { etiqueta: 'Inicios de sesión', valor: u.historialAccesos.length, nota: 'últimos registrados', c: 'var(--acento)' },
    { etiqueta: 'Intentos fallidos', valor: fallidos, nota: 'en la bitácora reciente', c: 'var(--alerta)' },
    { etiqueta: 'Tipo de cuenta', valor: u.rol === 'admin' ? 'Admin' : 'Estándar', nota: 'rol asignado', c: 'var(--info)' }
  ]);

  $('#tituloLateral').textContent = 'Tus últimos accesos';
  $('#panelLateral').innerHTML = u.historialAccesos.length
    ? `<ul class="linea-tiempo">${u.historialAccesos.map((f, i) => `
        <li><span class="linea-tiempo__icono exito">${i === 0 ? '🟢' : '🔓'}</span>
        <div><p>${i === 0 ? 'Sesión actual' : 'Inicio de sesión'}</p><small>${formatoFecha(f)}</small></div></li>`).join('')}</ul>`
    : '<p class="vacio">Sin accesos registrados</p>';
}

function pintarTarjetas(tarjetas) {
  $('#gridStats').innerHTML = tarjetas.map(t => `
    <div class="stat" style="--c:${t.c}">
      <div class="stat__etiqueta">${t.etiqueta}</div>
      <div class="stat__valor">${t.valor}</div>
      <div class="stat__nota">${t.nota}</div>
    </div>`).join('');
}

function pintarActividad(lista) {
  $('#listaActividad').innerHTML = lista.length
    ? lista.map(a => `
        <li>
          <span class="linea-tiempo__icono ${a.nivel}">${a.icono}</span>
          <div><p>${escapar(a.mensaje)}</p><small title="${formatoFecha(a.fecha)}">${tiempoRelativo(a.fecha)}</small></div>
        </li>`).join('')
    : '<li class="vacio">Aún no hay actividad registrada desde que arrancó el servidor</li>';
}

$('#btnRefrescar').addEventListener('click', async (e) => {
  const restaurar = cargandoBoton(e.currentTarget, '');
  await cargarInicio();
  restaurar();
  toast('Datos actualizados desde el servidor', 'info');
});

// ============================ Perfil ============================
$('#formNombre').addEventListener('submit', async (e) => {
  e.preventDefault();
  const nombre = $('#nuevoNombre').value;
  $('#errorNombre').textContent = '';
  if (!validarNombre(nombre)) { $('#errorNombre').textContent = 'Debe tener entre 3 y 50 caracteres'; return; }
  if (nombre.trim() === estado.usuario.nombre) { toast('No hay cambios que guardar', 'info'); return; }

  const restaurar = cargandoBoton(e.submitter, 'Guardando…');
  try {
    const r = await api.actualizarNombre(nombre);    // axios PUT
    estado.usuario = r.datos;
    api.usuarioGuardado = r.datos;
    pintarUsuario();
    toast(r.mensaje, 'exito');
  } catch (err) {
    $('#errorNombre').textContent = err.message;
  } finally { restaurar(); }
});

// ============================ Seguridad ============================
$('#passNueva').addEventListener('input', (e) => {
  const f = fortalezaPassword(e.target.value);
  $('#barraFortaleza').style.width = `${f.porcentaje}%`;
  $('#barraFortaleza').style.background = COLORES_FORTALEZA[f.puntos];
  $('#textoFortaleza').textContent = e.target.value ? f.nivel : '—';
});

$('#formPassword').addEventListener('submit', async (e) => {
  e.preventDefault();
  const datos = Object.fromEntries(new FormData(e.target));
  if (Object.values(datos).some(v => !v)) { toast('Completa los tres campos', 'alerta'); return; }

  const restaurar = cargandoBoton(e.submitter, 'Actualizando…');
  try {
    const r = await api.cambiarPassword(datos);       // axios PUT
    toast(r.mensaje, 'exito');
    e.target.reset();
    $('#barraFortaleza').style.width = '0';
    $('#textoFortaleza').textContent = '—';
  } catch (err) {
    toast(err.message, 'error', err.errores);
  } finally { restaurar(); }
});

// ============================ Usuarios (admin) ============================
let temporizadorBusqueda;
$('#buscarUsuario').addEventListener('input', () => {
  clearTimeout(temporizadorBusqueda);                 // "debounce" para no saturar al servidor
  temporizadorBusqueda = setTimeout(cargarUsuarios, 300);
});
$('#ordenUsuarios').addEventListener('change', cargarUsuarios);

async function cargarUsuarios() {
  try {
    const r = await api.listarUsuarios({                // axios GET con query params
      buscar: $('#buscarUsuario').value,
      orden: $('#ordenUsuarios').value
    });
    estado.usuarios = r.datos;
    pintarTablaUsuarios();
  } catch (err) { toast(err.message, 'error'); }
}

function pintarTablaUsuarios() {
  const yo = estado.usuario.id;
  $('#contadorUsuarios').textContent = `· ${estado.usuarios.length} resultado(s)`;
  $('#tablaUsuarios').innerHTML = estado.usuarios.length
    ? estado.usuarios.map(u => `
      <tr data-id="${u.id}">
        <td><div class="celda-usuario"><div class="avatar">${escapar(u.iniciales)}</div>
          <div><b>${escapar(u.nombre)}</b> ${u.id === yo ? '<span class="tu">(tú)</span>' : ''}<small>${escapar(u.email)}</small></div></div></td>
        <td><span class="etiqueta etiqueta--${u.rol}">${u.rol}</span></td>
        <td><span class="etiqueta etiqueta--${u.activo ? 'activo' : 'inactivo'}">${u.bloqueado ? 'bloqueado' : u.activo ? 'activo' : 'inactivo'}</span></td>
        <td>${formatoFecha(u.creadoEn, false)}</td>
        <td>${u.ultimoAcceso ? tiempoRelativo(u.ultimoAcceso) : 'Nunca'}</td>
        <td><div class="acciones">${u.id === yo ? '<span class="tu">—</span>' : `
          <button class="boton boton--fantasma boton--chico" data-accion="rol">${u.rol === 'admin' ? 'Quitar admin' : 'Hacer admin'}</button>
          <button class="boton boton--fantasma boton--chico" data-accion="estado">${u.activo ? 'Desactivar' : 'Activar'}</button>
          <button class="boton boton--peligro boton--chico" data-accion="eliminar">Eliminar</button>`}
        </div></td>
      </tr>`).join('')
    : '<tr><td colspan="6" class="vacio">No se encontraron usuarios</td></tr>';
}

// Delegación de eventos: un solo listener para todos los botones de la tabla
$('#tablaUsuarios').addEventListener('click', async (e) => {
  const boton = e.target.closest('[data-accion]');
  if (!boton) return;
  const id = boton.closest('tr').dataset.id;
  const u = estado.usuarios.find(x => x.id === id);   // find sobre el vector
  const accion = boton.dataset.accion;

  try {
    if (accion === 'eliminar') {
      const ok = await confirmar('Eliminar usuario', `¿Seguro que deseas eliminar a ${u.nombre}? Esta acción no se puede deshacer.`, 'Eliminar');
      if (!ok) return;
      const r = await api.eliminarUsuario(id);       // axios DELETE
      toast(r.mensaje, 'exito');
    } else {
      const cambios = accion === 'rol'
        ? { rol: u.rol === 'admin' ? 'usuario' : 'admin' }
        : { activo: !u.activo };
      const r = await api.modificarUsuario(id, cambios); // axios PATCH
      toast(r.mensaje, 'exito');
    }
    await cargarUsuarios();
  } catch (err) { toast(err.message, 'error'); }
});

// ============================ Cerrar sesión ============================
$('#btnSalir').addEventListener('click', async (e) => {
  cargandoBoton(e.currentTarget, 'Saliendo…');
  try { await api.cerrarSesion(); } catch { /* aunque falle, limpiamos local */ }
  location.replace('/');
});

// ============================ Reloj ============================
function iniciarReloj() {
  const tick = () => { $('#reloj').textContent = new Date().toLocaleTimeString('es-MX'); };
  tick();
  setInterval(tick, 1000);
}
