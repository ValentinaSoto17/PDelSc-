// =====================================================================
//  UTILIDADES DE INTERFAZ (exports nombrados)
// =====================================================================

const ICONOS_TOAST = { exito: '✅', error: '❌', alerta: '⚠️', info: 'ℹ️' };

export const ICONO_OJO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
export const ICONO_OJO_CERRADO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3l18 18M10.6 10.6a3 3 0 0 0 4.2 4.2M9.9 5.2A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/></svg>';

/** Escapa HTML para evitar inyección al pintar datos del servidor */
export function escapar(texto = '') {
  return String(texto).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/** Muestra una notificación flotante. "errores" es un array opcional */
export function toast(mensaje, tipo = 'info', errores = []) {
  const contenedor = document.getElementById('toasts');
  const el = document.createElement('div');
  el.className = `toast toast--${tipo}`;
  el.innerHTML = `
    <span class="toast__icono">${ICONOS_TOAST[tipo] ?? 'ℹ️'}</span>
    <div class="toast__cuerpo">
      ${escapar(mensaje)}
      ${errores.length ? `<ul>${errores.map(e => `<li>${escapar(e)}</li>`).join('')}</ul>` : ''}
    </div>
    <button class="toast__cerrar" aria-label="Cerrar">×</button>`;
  const quitar = () => { el.classList.add('saliendo'); el.addEventListener('animationend', () => el.remove(), { once: true }); };
  el.querySelector('.toast__cerrar').addEventListener('click', quitar);
  contenedor.appendChild(el);
  setTimeout(quitar, errores.length ? 7000 : 4000);
}

/** Pone un botón en estado de carga y devuelve una función para restaurarlo */
export function cargandoBoton(boton, texto = 'Procesando…') {
  const original = boton.innerHTML;
  boton.disabled = true;
  boton.innerHTML = `<span class="giro"></span> ${texto}`;
  return () => { boton.disabled = false; boton.innerHTML = original; };
}

export function formatoFecha(iso, conHora = true) {
  if (!iso) return 'Nunca';
  return new Date(iso).toLocaleString('es-MX', {
    day: '2-digit', month: 'short', year: 'numeric',
    ...(conHora && { hour: '2-digit', minute: '2-digit' })
  });
}

export function tiempoRelativo(iso) {
  const seg = Math.round((Date.now() - new Date(iso)) / 1000);
  // Vector de unidades: [límite en segundos, divisor, nombre]
  const unidades = [[60, 1, 'segundo'], [3600, 60, 'minuto'], [86400, 3600, 'hora'], [Infinity, 86400, 'día']];
  const [, div, nombre] = unidades.find(([limite]) => seg < limite);
  const valor = Math.max(1, Math.floor(seg / div));
  return `hace ${valor} ${nombre}${valor > 1 ? 's' : ''}`;
}

/** Activa los botones "ojo" para mostrar/ocultar contraseñas (evento click) */
export function activarOjos(raiz = document) {
  raiz.querySelectorAll('[data-ojo]').forEach(boton => {
    const input = document.getElementById(boton.dataset.ojo);
    boton.innerHTML = ICONO_OJO;
    boton.addEventListener('click', () => {
      const visible = input.type === 'text';
      input.type = visible ? 'password' : 'text';
      boton.innerHTML = visible ? ICONO_OJO : ICONO_OJO_CERRADO;
    });
  });
}

/** Ventana de confirmación basada en Promesa (sin usar confirm()) */
export function confirmar(titulo, mensaje, textoBoton = 'Confirmar') {
  return new Promise(resolver => {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
      <div class="modal__caja" role="dialog" aria-modal="true">
        <h3>${escapar(titulo)}</h3>
        <p>${escapar(mensaje)}</p>
        <div class="modal__acciones">
          <button class="boton boton--fantasma" data-r="no">Cancelar</button>
          <button class="boton boton--peligro" data-r="si">${escapar(textoBoton)}</button>
        </div>
      </div>`;
    const cerrar = (valor) => { modal.remove(); document.removeEventListener('keydown', teclado); resolver(valor); };
    const teclado = (e) => { if (e.key === 'Escape') cerrar(false); };
    modal.addEventListener('click', e => {
      if (e.target === modal) return cerrar(false);
      const r = e.target.closest('[data-r]')?.dataset.r;
      if (r) cerrar(r === 'si');
    });
    document.addEventListener('keydown', teclado);
    document.body.appendChild(modal);
  });
}
