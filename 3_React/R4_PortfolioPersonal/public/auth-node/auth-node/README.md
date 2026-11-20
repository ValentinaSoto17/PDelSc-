# 🔐 AuthNode — Sistema de autenticación de usuarios con Node.js

Aplicación web completa de registro e inicio de sesión: servidor **Node.js + Express**, contraseñas cifradas, sesiones con token, roles (usuario / admin), bloqueo por intentos fallidos y bitácora de actividad.

## ▶️ Cómo ejecutarlo

```bash
npm install
npm start
```

Abrir **http://localhost:3000**

Cuenta de demostración (se crea sola la primera vez):
- **Correo:** `admin@demo.com`
- **Contraseña:** `Admin123!`

> Requiere Node.js 18 o superior.

---

## 📁 Estructura

```
auth-node/
├── server.js                    # Servidor Express (arranque, middlewares, errores)
├── shared/
│   └── reglas.js                # Validaciones compartidas servidor ↔ navegador
├── src/
│   ├── contexto.js              # Instancias únicas y configuración
│   ├── models/
│   │   ├── Usuario.js           # Clase con campos privados, GET y SET
│   │   ├── GestorUsuarios.js    # Vector de clases Usuario + persistencia JSON
│   │   └── GestorSesiones.js    # Tokens de sesión con expiración
│   ├── eventos/
│   │   └── BusEventos.js        # EventEmitter de Node (bitácora)
│   ├── middleware/auth.js       # Protección de rutas (token / admin)
│   ├── routes/
│   │   ├── auth.js              # /api/auth/registro, login, logout, perfil
│   │   └── usuarios.js          # /api/usuarios, /api/actividad, /api/estadisticas
│   └── utils/seguridad.js       # Hash scrypt + token aleatorio (crypto nativo)
├── public/
│   ├── index.html               # Login / Registro
│   ├── panel.html               # Panel del usuario y administración
│   ├── css/estilos.css
│   └── js/
│       ├── api.js               # Cliente HTTP (fetch + axios)
│       ├── ui.js                # Toasts, modal, formato de fechas
│       ├── login.js             # Lógica y eventos del login
│       └── panel.js             # Lógica y eventos del panel
└── data/usuarios.json           # Se genera automáticamente
```

---

## 📚 Temas del cuatrimestre y dónde se aplican

| Tema | Dónde | Qué se hace |
|---|---|---|
| **Node.js** | `server.js`, `src/` | Servidor Express, módulos nativos `fs/promises`, `crypto`, `events`, `path`, `url` |
| **Arrays** | `GestorUsuarios.js`, `BusEventos.js`, `panel.js` | `map`, `filter`, `find`, `findIndex`, `some`, `every`, `reduce`, `sort`, `splice`, `push`, `unshift`, `slice`, spread |
| **Vectores** | `shared/reglas.js`, `Usuario.js`, `BusEventos.js` | `REGLAS_PASSWORD`, `NIVELES_FORTALEZA`, `Usuario.ROLES`, `TIPOS_EVENTO`, historial de accesos (máx. 10), bitácora (máx. 200) |
| **Clases** | `Usuario`, `GestorUsuarios`, `GestorSesiones`, `BusEventos`, `ClienteAPI`, `ErrorAPI` | Campos privados `#`, métodos privados, propiedades `static`, herencia (`extends EventEmitter`, `extends Error`) |
| **GET** | `Usuario.js`, `api.js` | `get nombre`, `get esAdmin`, `get iniciales`, `get estaBloqueado`, `get token`, `get haySesion`… |
| **SET** | `Usuario.js`, `api.js` | `set nombre` / `set email` / `set rol` **validan y lanzan error**; el servidor los usa al editar perfil o cambiar rol. `set token` guarda en localStorage |
| **Vector de clases** | `GestorUsuarios.js` | `#usuarios` es un `Usuario[]`; al cargar el JSON se hace `datos.map(d => new Usuario(d))` |
| **Import / Export** | Todo el proyecto (`"type": "module"`) | Exports nombrados y por defecto; `shared/reglas.js` lo importan **el servidor y el navegador** |
| **Fetch** | `public/js/api.js` | Registro, login, logout y estado del servidor |
| **Axios** | `public/js/api.js` | Perfil, actividad, usuarios, estadísticas, PUT/PATCH/DELETE; **interceptores** de petición (token) y respuesta (errores/401) |
| **Eventos (servidor)** | `BusEventos.js`, `server.js` | `bus.emit('auth:login')`, `.on(...)` por cada tipo; evento `finish` de la respuesta para el log |
| **Eventos (navegador)** | `login.js`, `panel.js`, `ui.js` | `DOMContentLoaded`, `submit`, `input`, `blur`, `click`, `change`, `keydown`, `hashchange`, delegación de eventos y **`CustomEvent('sesion:expirada')`** |
| **Respuestas del servidor** | `src/routes/*.js` | JSON `{ ok, mensaje, datos, errores }` con códigos 200, 201, 400, 401, 403, 404, 409, 423 y 500 |

---

## 🔌 API REST

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| GET | `/api/estado` | público | Estado del servidor |
| POST | `/api/auth/registro` | público | Crear cuenta (valida todo en el servidor) |
| POST | `/api/auth/login` | público | Inicia sesión y devuelve token |
| POST | `/api/auth/logout` | sesión | Cierra la sesión |
| GET | `/api/auth/perfil` | sesión | Datos del usuario actual |
| PUT | `/api/usuarios/perfil` | sesión | Cambiar nombre |
| PUT | `/api/usuarios/password` | sesión | Cambiar contraseña |
| GET | `/api/actividad` | sesión | Bitácora (admin ve todo) |
| GET | `/api/usuarios?buscar=&orden=` | admin | Listar / buscar / ordenar |
| GET | `/api/estadisticas` | admin | Totales calculados con `reduce` |
| PATCH | `/api/usuarios/:id` | admin | Cambiar rol o activar/desactivar |
| DELETE | `/api/usuarios/:id` | admin | Eliminar usuario |

## 🛡️ Seguridad implementada
- Contraseñas con **scrypt + sal** (nunca en texto plano) y comparación en tiempo constante.
- Política de contraseña: 8+ caracteres, mayúscula, minúscula, número y símbolo.
- **Bloqueo de 5 minutos** tras 3 intentos fallidos (HTTP 423).
- Tokens aleatorios de 256 bits con expiración de 2 h.
- Al cambiar la contraseña se cierran las demás sesiones.
- Escape de HTML al pintar datos para evitar XSS.

## 🧪 Pruebas rápidas sugeridas
1. Crear una cuenta con una contraseña débil → el servidor responde la lista de errores.
2. Registrar el mismo correo dos veces → **409**.
3. Equivocar la contraseña 3 veces → cuenta bloqueada (**423**).
4. Entrar como admin → ver la actividad en vivo, promover/desactivar/eliminar usuarios.
5. Observar la consola del servidor: cada evento queda registrado.
