# RN1 — Login con React Native + Expo

Aplicación móvil de login desarrollada con **React Native + Expo + TypeScript**, con backend en **Node.js + Express + MySQL**.

## 🎯 Características

- ✅ Pantalla de **Login** con formulario y validaciones
- ✅ Pantalla de **Bienvenida** que recibe datos del usuario por **props/params**
- ✅ **Modo claro/oscuro** con persistencia
- ✅ **Responsive** (celular, tablet, web)
- ✅ **Sin `alert`** nativo (usamos componentes propios)
- ✅ Backend con **API REST** que valida usuarios contra MySQL
- ✅ Estructura modular de carpetas

## 🛠️ Tecnologías

### Frontend (App móvil)
- React Native
- Expo
- Expo Router (navegación)
- TypeScript
- React Native Safe Area Context

### Backend
- Node.js
- Express
- MySQL2
- CORS
- Nodemon

### Base de datos
- MySQL (XAMPP)
- Base de datos: `rn1_login_db`
- Tabla: `usuarios`

## 📂 Estructura del proyecto

```
RN1_Login/
├── app/                          # Rutas (Expo Router)
│   ├── _layout.tsx               # Configuración general
│   ├── index.tsx                 # Pantalla de Login
│   └── bienvenida.tsx            # Pantalla de Bienvenida
├── components/                   # Componentes reutilizables
│   ├── Input.tsx                 # Input con label y error
│   └── Mensaje.tsx               # Mensaje sin alert
├── context/
│   └── ThemeContext.tsx          # Contexto de tema claro/oscuro
├── services/
│   └── api.ts                    # Cliente HTTP (fetch)
├── constants/                    # Constantes (vacía por ahora)
├── backend/                      # API Node.js + MySQL
│   ├── db.js                     # Conexión a MySQL
│   ├── index.js                  # Servidor con endpoint /api/login
│   └── package.json
├── assets/                       # Imágenes y recursos
├── app.json                      # Configuración de Expo
├── package.json
└── tsconfig.json
```

## 🚀 Cómo ejecutar

### Requisitos
- Node.js 18+
- XAMPP con MySQL corriendo
- App **Expo Go** en el celular (o emulador)

### 1. Base de datos

Abrir phpMyAdmin y ejecutar el SQL (ver sección "Script de BBDD").

### 2. Backend

```bash
cd backend
npm install
npm run dev
```

El servidor queda en `http://localhost:3001` (y en la red local `http://TU-IP:3001`).

### 3. Frontend

En otra terminal, desde la raíz del proyecto:

```bash
npm install
npx expo start
```

Escanear el QR con **Expo Go**.

⚠️ **Importante:** para que el celu pueda conectarse al backend, hay que:
1. Cambiar la URL en `services/api.ts` a la **IP de la PC** (ej: `http://192.168.1.67:3001/api`).
2. Hacer que el backend escuche en `0.0.0.0` (ya está configurado en `index.js`).

## 🔌 Endpoints de la API

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/` | Health check |
| POST | `/api/login` | Validar usuario y contraseña |

### Ejemplo de login

```bash
POST http://192.168.1.67:3001/api/login
Content-Type: application/json

{
  "email": "valen@test.com",
  "password": "123456"
}
```

**Respuesta OK:**
```json
{
  "existe": true,
  "usuario": { "id": 1, "nombre": "Valentina Soto", "email": "valen@test.com" }
}
```

**Respuesta error:**
```json
{
  "existe": false,
  "error": "Credenciales inválidas"
}
```

## 👥 Usuarios de prueba

| Email | Contraseña |
|---|---|
| valen@test.com | 123456 |
| admin@test.com | 123456 |
| demo@test.com | 1234 |

## 🗄️ Script de la base de datos

```sql
CREATE DATABASE IF NOT EXISTS rn1_login_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE rn1_login_db;

CREATE TABLE IF NOT EXISTS usuarios (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  nombre      VARCHAR(50)  NOT NULL,
  email       VARCHAR(100) NOT NULL UNIQUE,
  password    VARCHAR(255) NOT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO usuarios (nombre, email, password) VALUES
  ('Valentina Soto',  'valen@test.com',   '123456'),
  ('Admin Principal', 'admin@test.com',   '123456'),
  ('Usuario Demo',    'demo@test.com',    '1234');
```

## 🎨 Paleta de colores

### Modo claro
- Fondo: `#f4f6f8`
- Card: `#ffffff`
- Texto: `#222222`
- Primario: `#4a6fa5`

### Modo oscuro
- Fondo: `#12151a`
- Card: `#1e232b`
- Texto: `#eaeef2`
- Primario: `#6a8fc5`

## 🔐 Notas de seguridad

- Las contraseñas se guardan en texto plano por limitaciones de tiempo del trabajo práctico. En un entorno real se deben hashear con **bcrypt**.
- El backend escucha en `0.0.0.0` solo para la red local (no exponer a internet sin autenticación).

## 👩‍💻 Autora

**Valentina Soto**
Estudiante de 7mo año de secundaria técnica