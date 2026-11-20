# Portfolio Personal - Valentina Soto

Sitio web tipo portfolio de una sola página, desarrollado con **React + Vite**, con animaciones, hooks, eventos y un formulario de contacto conectado a una base de datos MySQL.

##  Características

- **Una sola página** con secciones: Hero, Sobre mí, Habilidades, Proyectos, Educación y Contacto.
- **Animaciones** con `react-awesome-reveal` (fade, slide, stagger).
- **Formulario de contacto** con validación (`react-hook-form`) que guarda mensajes en MySQL.
- **Filtros dinámicos** en la sección "Lo que hago" con `useState`.
- **Custom hook** `useScrollPosition` para el efecto del navbar al scrollear.
- **Tema claro/oscuro** preparado (variables CSS).
- **Responsive** (mobile, tablet, desktop).
- **Sin `alert` nativo**: todos los mensajes se muestran en pantalla.

##  Tecnologías

### Frontend
- React 19
- Vite
- React Awesome Reveal (animaciones)
- React Hook Form (formulario con validación)
- Axios (HTTP)
- CSS puro con variables (paleta pastel personalizada)

### Backend
- Node.js
- Express
- MySQL2 (con promesas)
- CORS
- Nodemon (desarrollo)

### Base de datos
- MySQL (XAMPP)
- Base de datos: `portfolio_db`
- Tabla: `mensajes`

##  Links

- **Repositorio GitHub:** https://github.com/ValentinaSoto17/portfolio-valentina

##  Estructura del proyecto

```
portfolio-valentina/
├── backend/                      # API Express + MySQL
│   ├── db.js                     # Conexión a MySQL
│   ├── index.js                  # Servidor con endpoints
│   └── package.json
├── public/
│   └── img/                      # Fotos del portfolio
├── src/
│   ├── components/
│   │   ├── Navbar.jsx            # Barra de navegación fija
│   │   └── Footer.jsx
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── SobreMi.jsx
│   │   ├── Habilidades.jsx
│   │   ├── Proyectos.jsx         # Con filtros (useState)
│   │   ├── Educacion.jsx         # Timeline
│   │   └── Contacto.jsx          # Formulario + backend
│   ├── data/
│   │   ├── habilidades.js        # Datos editables
│   │   ├── proyectos.js          # Datos editables
│   │   └── educacion.js          # Datos editables
│   ├── hooks/
│   │   └── useScrollPosition.js  # Custom hook
│   ├── services/
│   │   └── api.js                # Cliente axios
│   ├── styles/
│   │   ├── theme.css             # Paleta pastel + tema oscuro
│   │   └── utilities.css         # Clases reutilizables
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

##  Cómo ejecutar en local

### Requisitos
- Node.js 18+
- XAMPP con MySQL corriendo

### 1. Base de datos
Abrir phpMyAdmin (`http://localhost/phpmyadmin`) y ejecutar el SQL de la sección **"Script de la base de datos"**.

### 2. Backend
```bash
cd backend
npm install
npm run dev
```
El servidor corre en `http://localhost:3001`.

### 3. Frontend
En otra terminal, desde la raíz del proyecto:
```bash
npm install
npm run dev
```
La app queda en `http://localhost:5173`.

## 🗄️ Script de la base de datos

```sql
CREATE DATABASE IF NOT EXISTS portfolio_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE portfolio_db;

CREATE TABLE IF NOT EXISTS mensajes (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  nombre      VARCHAR(100) NOT NULL,
  email       VARCHAR(120) NOT NULL,
  mensaje     TEXT         NOT NULL,
  created_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  leido       BOOLEAN      DEFAULT FALSE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

## 🔌 Endpoints de la API

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/` | Health check |
| POST | `/api/contacto` | Guarda un mensaje de contacto |
| GET | `/api/mensajes` | Lista todos los mensajes (para revisar) |

## 🎨 Paleta de colores

El portfolio usa una paleta pastel personalizada definida en `src/styles/theme.css`:

- **Fondo:** crema claro (`#fdf8f3`)
- **Acentos:** lila, menta, durazno, rosa pastel
- **Botones CTA:** coral (`#e74c3c`)
- **Texto:** gris oscuro elegante (`#2c2c2c`)
- **Tipografía:** Playfair Display (títulos) + Poppins (cuerpo)

## 🔐 Notas de seguridad

- Los mensajes del formulario se validan tanto en el cliente (`react-hook-form`) como en el servidor (Express).
- No se usa `alert()` nativo: todos los mensajes se muestran con componentes propios.
- Las credenciales de MySQL en `db.js` son de desarrollo local (XAMPP).

## ⚠️ Pendientes / mejoras

- **Deploy online del backend:** actualmente el backend corre localmente con XAMPP. Para que el formulario funcione desde un host público, se debería deployar el backend con una BBDD remota (Railway, Render, etc.). Queda como mejora futura por limitaciones de tiempo.
- **Modo oscuro activable:** la paleta oscura está definida en el CSS, solo falta agregar el toggle en el navbar.

## 👩‍💻 Autora

**Valentina Pilar Soto**
Estudiante de 7mo año de secundaria técnica
Email: valenpilisoto@gmail.com
GitHub: [ValentinaSoto17](https://github.com/ValentinaSoto17)
LinkedIn: [Valentina Soto](https://www.linkedin.com/in/valentina-soto-6432203ba)