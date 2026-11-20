// =====================================================================
//  CLIENTE DE LA API — Tema: FETCH y AXIOS + Clases + Export
//  · Autenticación (registro, login, logout) → fetch()
//  · Datos protegidos (perfil, usuarios, actividad…) → axios
// =====================================================================

const CLAVE_TOKEN = 'authnode_token';
const CLAVE_USUARIO = 'authnode_usuario';

/** Error personalizado que conserva el código HTTP y la lista de errores del servidor */
export class ErrorAPI extends Error {
  constructor(mensaje, estado = 0, errores = []) {
    super(mensaje);
    this.name = 'ErrorAPI';
    this.estado = estado;
    this.errores = errores;
  }
}

class ClienteAPI {
  #http; // instancia de axios

  constructor() {
    // global "axios" viene del <script> en el HTML
    this.#http = window.axios.create({ baseURL: '/api', timeout: 8000 });

    // Interceptor de petición: agrega el token automáticamente
    this.#http.interceptors.request.use(config => {
      if (this.token) config.headers.Authorization = `Bearer ${this.token}`;
      return config;
    });

    // Interceptor de respuesta: convierte errores y detecta sesión vencida
    this.#http.interceptors.response.use(
      respuesta => respuesta.data,
      error => {
        const datos = error.response?.data ?? {};
        const estado = error.response?.status ?? 0;
        if (estado === 401) {
          this.limpiarSesion();
          window.dispatchEvent(new CustomEvent('sesion:expirada', { detail: datos.mensaje }));
        }
        throw new ErrorAPI(datos.mensaje ?? 'No se pudo conectar con el servidor', estado, datos.errores ?? []);
      }
    );
  }

  // ------------------------- GET / SET del token -------------------------
  get token() { return localStorage.getItem(CLAVE_TOKEN); }
  set token(valor) {
    valor ? localStorage.setItem(CLAVE_TOKEN, valor) : localStorage.removeItem(CLAVE_TOKEN);
  }
  get usuarioGuardado() {
    try { return JSON.parse(localStorage.getItem(CLAVE_USUARIO)); } catch { return null; }
  }
  set usuarioGuardado(u) {
    u ? localStorage.setItem(CLAVE_USUARIO, JSON.stringify(u)) : localStorage.removeItem(CLAVE_USUARIO);
  }
  get haySesion() { return Boolean(this.token); }

  limpiarSesion() {
    this.token = null;
    this.usuarioGuardado = null;
  }

  // ------------------------------ FETCH ------------------------------
  async #fetchJSON(ruta, { metodo = 'GET', cuerpo, conToken = false } = {}) {
    const encabezados = { 'Content-Type': 'application/json' };
    if (conToken && this.token) encabezados.Authorization = `Bearer ${this.token}`;

    let respuesta;
    try {
      respuesta = await fetch(`/api${ruta}`, {
        method: metodo,
        headers: encabezados,
        body: cuerpo ? JSON.stringify(cuerpo) : undefined
      });
    } catch {
      throw new ErrorAPI('No se pudo conectar con el servidor');
    }
    const datos = await respuesta.json().catch(() => ({}));
    if (!respuesta.ok) throw new ErrorAPI(datos.mensaje ?? 'Error desconocido', respuesta.status, datos.errores ?? []);
    return datos;
  }

  estado()            { return this.#fetchJSON('/estado'); }
  registrar(datos)    { return this.#fetchJSON('/auth/registro', { metodo: 'POST', cuerpo: datos }); }

  async iniciarSesion(email, password) {
    const r = await this.#fetchJSON('/auth/login', { metodo: 'POST', cuerpo: { email, password } });
    this.token = r.datos.token;
    this.usuarioGuardado = r.datos.usuario;
    return r;
  }

  async cerrarSesion() {
    try { await this.#fetchJSON('/auth/logout', { metodo: 'POST', conToken: true }); }
    finally { this.limpiarSesion(); }
  }

  // ------------------------------ AXIOS ------------------------------
  perfil()                     { return this.#http.get('/auth/perfil'); }
  actualizarNombre(nombre)     { return this.#http.put('/usuarios/perfil', { nombre }); }
  cambiarPassword(datos)       { return this.#http.put('/usuarios/password', datos); }
  actividad()                  { return this.#http.get('/actividad'); }
  listarUsuarios(params = {})  { return this.#http.get('/usuarios', { params }); }
  estadisticas()               { return this.#http.get('/estadisticas'); }
  modificarUsuario(id, cambios){ return this.#http.patch(`/usuarios/${id}`, cambios); }
  eliminarUsuario(id)          { return this.#http.delete(`/usuarios/${id}`); }
}

// Exportamos una única instancia (export por defecto) y la clase de error (export nombrado)
const api = new ClienteAPI();
export default api;
