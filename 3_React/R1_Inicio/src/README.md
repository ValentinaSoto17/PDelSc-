# R1 · Inicio con React

Primer trabajo práctico de React. Son 5 ejercicios básicos, cada uno armado como un **componente independiente**, que se ven todos juntos en una sola página.

La app tiene **modo claro / oscuro** y es **responsiva**: se adapta a la pantalla de una computadora o de un celular.

---

##  Conceptos básicos

| Concepto | Qué es |
|---|---|
| **React** | Librería de JavaScript para armar interfaces dividiéndolas en partes reutilizables llamadas *componentes*. |
| **Vite** | Herramienta que crea el proyecto y lo ejecuta en un servidor local. Cada vez que guardás un archivo, la página se actualiza sola. |
| **Node.js / npm** | Node permite ejecutar JavaScript fuera del navegador. npm es el instalador de paquetes que viene con Node. |
| **Componente** | Una función de JavaScript que devuelve lo que se ve en pantalla (en formato JSX). Por ejemplo `Contador` o `HolaMundo`. |
| **JSX** | Es la forma de escribir HTML dentro de JavaScript. Se usa `className` en vez de `class`, y las variables se ponen entre `{ }`. |
| **Props** | Datos que un componente *padre* le pasa a un componente *hijo*, como si fueran parámetros. El hijo no los puede modificar. |
| **Estado (`useState`)** | Datos que un componente guarda y puede cambiar. Cuando el estado cambia, React vuelve a dibujar el componente. |
| **Hook** | Funciones especiales de React que empiezan con `use`, como `useState` o `useEffect`. |

---

##  Requisitos

- Tener instalado **Node.js** (versión LTS): https://nodejs.org
- Para comprobarlo, ejecutá en la terminal `node -v` y `npm -v`. Si ves números de versión, está todo bien.

---

##  Cómo se creó el proyecto

```bash
npm create vite@latest nombre-del-proyecto
```
Se eligieron estas opciones: **React**, **JavaScript** y el linter **Oxlint**. Después se reemplazó el contenido de la carpeta `src` por el código de los ejercicios.

---

##  Cómo ejecutarlo

1. Abrí la terminal **en la carpeta del proyecto**, que es la que tiene el `package.json`. Si escribís `dir`, tienen que aparecer `package.json`, `index.html` y `src`.
2. La primera vez (o si falta la carpeta `node_modules`), instalá las dependencias:
   ```bash
   npm install
   ```
3. Ejecutá el proyecto:
   ```bash
   npm run dev
   ```
4. Abrí el link que aparece, `http://localhost:5173/`, con **Ctrl + clic**.
5. Para frenar el servidor, apretá **Ctrl + C** en la terminal.

>  **Los proyectos de Vite se ejecutan con `npm run dev`, no con `npm start`.**

---

##  Estructura de carpetas

```
proyecto/
├── node_modules/        → librerías instaladas (no se tocan, las crea npm install)
├── public/              → archivos públicos (ícono de la pestaña)
├── index.html           → página base; React se monta en <div id="root">
├── package.json         → nombre del proyecto, dependencias y scripts (dev, build)
├── vite.config.js       → configuración de Vite
└── src/                 → TODO EL CÓDIGO DE LA APP
    ├── main.jsx         → punto de entrada: monta <App /> en el index.html
    ├── App.jsx          → componente principal: junta los 5 ejercicios
    ├── assets/          → imágenes (logo y avatares de las tarjetas)
    ├── components/      → un componente por carpeta, cada uno con su .jsx y su .css
    │   ├── Header/
    │   ├── HolaMundo/
    │   ├── TarjetaPresentacion/
    │   ├── Contador/
    │   ├── ListaTareas/
    │   └── FormularioBienvenida/
    ├── data/
    │   ├── config.js    → título y subtítulo de la app
    │   └── personas.js  → datos de las tarjetas de presentación
    ├── hooks/
    │   └── useTema.js   → hook propio para el modo claro / oscuro
    └── styles/
        └── global.css   → colores (variables CSS), estilos generales y responsivo
```

**¿Por qué está organizado así?** Cada componente tiene su propia carpeta con su lógica (`.jsx`) y su estilo (`.css`), así es fácil encontrar todo y reutilizarlo. Los datos están separados del código (`data/`), y lo que se usa en toda la app, como los colores o el tema, también tiene su lugar propio.

### Cómo se conectan los archivos

```
index.html  →  main.jsx  →  App.jsx  →  Header
                                     →  HolaMundo
                                     →  TarjetaPresentacion (x3, recibe props)
                                     →  Contador
                                     →  ListaTareas
                                     →  FormularioBienvenida
```

---

##  Los ejercicios

### 1 · Hola mundo — `components/HolaMundo/`
- Muestra "¡Hola, mundo!" tres veces, cada una con un **estilo CSS distinto**: grande en negrita, en cursiva, y tipo "sello" con borde punteado y rotado.
- Tiene un botón **"Cambiar tipografía"** que pasa por 5 fuentes distintas.
- **Cómo funciona:** las fuentes están en un arreglo (`TIPOGRAFIAS`). En el estado se guarda la posición de la fuente actual (`indice`). Cada clic suma 1, y con `%` (resto de la división) vuelve a 0 al llegar al final. La fuente se aplica con un `style` en línea: `style={{ fontFamily: ... }}`.

### 2 · Tarjeta de presentación — `components/TarjetaPresentacion/`
- Muestra nombre, apellido, profesión e imagen.
- **Usa props:** el componente no tiene datos propios, los recibe desde `App.jsx`:
  ```jsx
  <TarjetaPresentacion nombre="Lucía" apellido="Fernández" profesion="..." imagen={...} />
  ```
- Los datos están en `data/personas.js`. En `App.jsx` se recorren con `.map()` para crear una tarjeta por persona. Cada una lleva una `key` única, que React necesita para identificar los elementos de una lista.

### 3 · Contador — `components/Contador/`
- Tiene botones para **sumar**, **restar** y **reiniciar**. No tiene límite, así que puede ser negativo.
- **Usa estado:** `const [contador, setContador] = useState(0)`
  - `contador` es el valor actual.
  - `setContador` es la función para cambiarlo. Nunca se modifica `contador` directamente.
  - `0` es el valor inicial.

### 4 · Lista de tareas — `components/ListaTareas/`
- Permite **agregar** tareas y **marcarlas como completadas** con un checkbox. Las completadas se ven tachadas.
- **Usa un arreglo en el estado.** Cada tarea es un objeto: `{ id, texto, completada }`.
- **Agregar:** `setTareas([...tareas, nuevaTarea])`. Los `...` copian el arreglo viejo y le suman la tarea nueva, porque en React no se modifica el estado directamente, siempre se crea uno nuevo.
- **Completar:** con `.map()` se busca la tarea por su `id` y se invierte su `completada`.
- `e.preventDefault()` evita que el formulario recargue la página al enviarse.

### 5 · Formulario simple — `components/FormularioBienvenida/`
- Pide el nombre y, al enviar, muestra **"¡Bienvenido/a, (nombre)!"**.
- **Input controlado:** el valor del input está en el estado (`value={nombre}`) y se actualiza con cada tecla (`onChange`).
- **Renderizado condicional:** el mensaje solo aparece si hay un nombre enviado:
  ```jsx
  {bienvenido && <p>¡Bienvenido/a, {bienvenido}!</p>}
  ```

---

##  Modo claro / oscuro

- El botón está en el encabezado (`components/Header/`).
- El hook propio `hooks/useTema.js` guarda el tema en el estado y:
  1. Le pone el atributo `data-tema="oscuro"` o `"claro"` a la etiqueta `<html>`.
  2. Lo guarda en `localStorage`, así se recuerda aunque recargues la página.
- En `styles/global.css`, los colores son **variables CSS** (`--color-primario`, `--color-fondo`, etc.). Cuando cambia `data-tema`, cambian los valores de las variables, y como todos los componentes las usan, cambia toda la app de una.

##  Responsivo

- **Celular:** todo en una sola columna.
- **Computadora (más de 768px):** dos columnas, con `@media (min-width: 768px)` en `global.css`. Las secciones con la clase `ancha` ocupan todo el ancho.
- Las tarjetas usan `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))`, que acomoda solas la cantidad de columnas según el espacio.
- Los formularios y botones usan `flex-wrap: wrap` para bajar de línea si no entran.

---

##  Cómo personalizarlo

| Qué querés cambiar | Dónde |
|---|---|
| Título y subtítulo | `src/data/config.js` |
| Colores | Variables al principio de `src/styles/global.css` (claro y oscuro) |
| Personas de las tarjetas | `src/data/personas.js` |
| Tipografías del ejercicio 1 | Arreglo `TIPOGRAFIAS` en `HolaMundo.jsx` |
| Título de la pestaña | `<title>` en `index.html` |

---

##  Errores comunes

| Error | Causa | Solución |
|---|---|---|
| `Missing script: "start"` | Vite no usa `npm start`. | Usar `npm run dev`. |
| `Cannot find module ...server/index.js` o aparece `GestorContactos` | La terminal no está en la carpeta del proyecto, y npm encontró un `package.json` viejo en otra carpeta de más arriba. | Ir con `cd` a la carpeta que tiene el `package.json` de este proyecto. |
| Aparece la página de ejemplo de Vite | No se reemplazó la carpeta `src`. | Pegar la `src` con los ejercicios. |
| `'vite' no se reconoce como comando` | Faltan las dependencias. | Ejecutar `npm install`. |
| Error de sintaxis en un `.jsx` | Falta cerrar una etiqueta, un `}` o un `)`. | Leer el número de línea que indica el error y revisar ahí. |

---

##  Recursos

- [React Ya](https://www.tutorialesprogramacionya.com/reactya/)
- [React (documentación oficial)](https://es.react.dev/)
- [Vite](https://es.vite.dev/)