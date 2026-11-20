# 📚 Biblioteca - Sistema de Usuarios

Trabajo práctico de React que implementa un **sistema de usuarios con login, registro y roles** conectado a una base de datos MySQL.

Incluye **dos implementaciones** de la misma funcionalidad:

- **Sistema A:** Navegación con **React Router** (rutas reales).
- **Sistema B:** Navegación con **useState** (renderizado condicional, sin router).

## 🎯 Características

- ✅ Login y registro de usuarios
- ✅ 3 roles: administrador, bibliotecario, usuario
- ✅ Persistencia de sesión con `localStorage`
- ✅ Rutas protegidas (Sistema A)
- ✅ Tema claro/oscuro con persistencia
- ✅ Validaciones con `react-hook-form`
- ✅ Mensajes de error sin `alert` (componente `Mensaje`)
- ✅ API REST con Express + MySQL
- ✅ Base de datos normalizada en 3FN

## 🛠️ Tecnologías

### Frontend
- React 19
- Vite
- React Router DOM
- React Hook Form
- Axios
- Context API
- CSS con variables (tema claro/oscuro)

### Backend
- Node.js
- Express
- CORS
- MySQL2 (con promesas)
- Nodemon (desarrollo)

### Base de datos
- MySQL (XAMPP)
- Base de datos: `biblioteca_db`
- Tabla: `usuarios`

## 📂 Estructura del proyecto

```
sistema-usuarios/
├── backend/                    # API REST (Express + MySQL)
│   ├── db.js                   # Conexión a MySQL
│   ├── index.js                # Servidor y endpoints
│   └── package.json
├── public/
├── src/
│   ├── components/
│   │   ├── Login.jsx           # Login Sistema A
│   │   ├── Register.jsx        # Registro Sistema A
│   │   ├── Dashboard.jsx       # Dashboard Sistema A
│   │   ├── RutaProtegida.jsx   # Guardia de rutas
│   │   ├── LoginUseState.jsx   # Login Sistema B
│   │   ├── RegisterUseState.jsx
│   │   ├── DashboardUseState.jsx
│   │   └── Mensaje.jsx         # Reemplazo de alert()
│   ├── context/
│   │   └── AuthContext.jsx     # Contexto de autenticación
│   ├── router/
│   │   └── AppRouter.jsx       # Rutas del Sistema A
│   ├── services/
│   │   └── api.js              # Cliente axios
│   ├── styles/
│   │   └── theme.css           # Variables claro/oscuro
│   ├── AppUseState.jsx         # Sistema B
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## 🚀 Cómo ejecutar el proyecto

### Requisitos previos
- Node.js 18+
- XAMPP con MySQL corriendo
- phpMyAdmin (o similar) para gestionar la BBDD

### 1. Base de datos

Abrí phpMyAdmin y ejecutá el script SQL incluido en la sección **"Script de la base de datos"** más abajo.

### 2. Backend

```bash
cd backend
npm install
npm run dev
```

El servidor queda escuchando en `http://localhost:3001`.

### 3. Frontend

En otra terminal, desde la raíz del proyecto:

```bash
npm install
npm run dev
```

La app queda en `http://localhost:5173`.

## 🔌 Endpoints de la API

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/` | Health check |
| POST | `/api/login` | Iniciar sesión |
| POST | `/api/register` | Registrar usuario |

### Ejemplo de login

```bash
POST http://localhost:3001/api/login
Content-Type: application/json

{
  "email": "admin@biblio.com",
  "password": "123456"
}
```

## 👥 Usuarios de prueba

| Email | Contraseña | Rol |
|---|---|---|
| admin@biblio.com | 123456 | administrador |
| biblio@biblio.com | 123456 | bibliotecario |
| juan@biblio.com | 123456 | usuario |

## 🗄️ Script de la base de datos

```sql
CREATE DATABASE IF NOT EXISTS biblioteca_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE biblioteca_db;

CREATE TABLE IF NOT EXISTS usuarios (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  nombre      VARCHAR(50)  NOT NULL,
  email       VARCHAR(100) NOT NULL UNIQUE,
  password    VARCHAR(255) NOT NULL,
  rol         ENUM('administrador','bibliotecario','usuario')
              NOT NULL DEFAULT 'usuario',
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO usuarios (nombre, email, password, rol) VALUES
  ('Admin Principal',  'admin@biblio.com',   '123456', 'administrador'),
  ('Bibliotecario',    'biblio@biblio.com',  '123456', 'bibliotecario'),
  ('Juan Usuario',     'juan@biblio.com',    '123456', 'usuario');
```

## 🔐 Notas de seguridad

- **Contraseñas:** actualmente se guardan en texto plano por limitaciones de tiempo del trabajo práctico. En un entorno de producción real, se deben hashear con **bcrypt** antes de guardarse.
- **localStorage:** solo se guarda `{ id, nombre, email, rol }`. **Nunca se guarda la contraseña** ni tokens sensibles.
- **Validaciones:** se aplican tanto en el cliente (react-hook-form) como en el servidor (Express).

## 📐 Normalización de la base de datos

La tabla `usuarios` cumple con las 3 formas normales:

- **1FN:** todos los campos son atómicos.
- **2FN:** `id` es clave primaria simple, no hay dependencias parciales.
- **3FN:** no hay dependencias transitivas entre campos no clave.

## 🔐 Integración con OAuth 2.0 (Auth0)

Como parte de la ampliación del sistema, se investigó y configuró **OAuth 2.0** usando **Auth0** como proveedor de identidad.

### ¿Qué es OAuth 2.0?

OAuth 2.0 es un estándar de autorización que permite a una aplicación acceder a recursos de un usuario en otro servicio (Google, GitHub, etc.) **sin compartir sus credenciales**. El usuario autoriza a nuestra app a través del proveedor, y este le devuelve un token de acceso.

### Configuración realizada

- **Aplicación creada en Auth0:** `R3_SistemadeUsuarios`
- **Tipo:** Single Page Application (SPA)
- **Proveedores sociales conectados:**
  - ✅ GitHub
  - ✅ Google / Gmail

### Estado

La configuración de Auth0 está completa con los dos proveedores sociales activos. La **integración al código del sistema** (botones "Iniciar con GitHub / Google" en el Login) quedó **pendiente de implementación** por limitaciones de tiempo del trabajo práctico.

### Pendiente / próximos pasos

1. Instalar `@auth0/auth0-react` en el frontend.
2. Configurar el `Auth0Provider` en `main.jsx` con el Domain y Client ID de la app.
3. Agregar botones "Iniciar con GitHub / Google" al componente `Login.jsx`.
4. Al loguearse, Auth0 devuelve un perfil que se puede guardar en la base MySQL igual que un usuario tradicional.

### Capturas

- Configuración de Auth0 con GitHub y Google conectados.
- Aplicación registrada como SPA.

### Recursos

- [¿Qué es OAuth 2.0? - Auth0](https://auth0.com/es/intro-to-iam/what-is-oauth-2)

## 👨‍💻 Autor

**Valentina Soto** — Estudiante de último año de secundaria técnica

Proyecto: Sistema de Usuarios para Biblioteca