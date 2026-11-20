# TareasApp – R2: Manejo de Rutas

Aplicación de **lista de tareas** hecha con **React** y **React Router DOM**.
El objetivo del proyecto es practicar el **enrutamiento**: cómo una sola página de React puede mostrar distintas "pantallas" según la URL, sin recargar el navegador.

---

##  ¿Qué se puede hacer?

- Ver la **lista de todas las tareas** (pendientes y completadas).
- Hacer clic en una tarea para ver su **detalle**.
- **Marcar** una tarea como completada o pendiente.
- **Eliminar** una tarea.
- **Crear** una tarea nueva con un formulario validado.
- Cambiar entre **modo claro y modo oscuro**.
- Las tareas y el tema elegido **quedan guardados** aunque cierres el navegador.

---

##  Tecnologías usadas

| Tecnología | Para qué se usa |
|---|---|
| **React 19** | Construir la interfaz con componentes. |
| **React Router DOM 7** | Manejar las rutas (las distintas pantallas). |
| **Font Awesome** | Íconos (casa, más, sol/luna, tachito, etc.). |
| **localStorage** | Guardar las tareas y el tema en el navegador. |
| **Create React App** (`react-scripts`) | Ejecutar y compilar el proyecto. |

---

## Cómo ejecutar el proyecto

### Requisitos
- Tener instalado **Node.js** (versión 18 o superior).

### Pasos

1. Abrir una terminal y **entrar a la carpeta del proyecto** (la que contiene el `package.json`):
   ```bash
   cd R2_ManejodeRutas/mi-app-tareas
   ```
   > Es importante estar dentro de `mi-app-tareas`. Si ejecutás los comandos en `R2_ManejodeRutas`, npm no encuentra el proyecto.

2. Instalar las dependencias (solo la primera vez):
   ```bash
   npm install
   ```

3. Iniciar la aplicación:
   ```bash
   npm start
   ```

4. Cuando la terminal muestre `Compiled successfully!`, se abre el navegador solo. Si no se abre, entrá a:
   **http://localhost:3000**

5. Para detener el proyecto: **Ctrl + C** en la terminal.

---

##  Rutas de la aplicación

| URL | Componente que se muestra | Qué hace |
|---|---|---|
| `/` | `TaskList` | Muestra la lista de todas las tareas. |
| `/tarea/:id` | `TaskDetail` | Muestra el detalle de una tarea. `:id` es el número de la tarea (por ejemplo `/tarea/2`). |
| `/crear` | `TaskForm` | Muestra el formulario para crear una tarea nueva. |

Las tres rutas están **dentro** del componente `Layout`, por eso el encabezado y el pie de página se ven siempre, y lo único que cambia es el contenido del medio.

---

##  Estructura del proyecto

```
mi-app-tareas/
├── public/
│   └── index.html          → Página HTML base. Tiene el <div id="root"> donde se "dibuja" React.
├── src/
│   ├── index.js            → Punto de entrada: monta <App /> dentro del div "root".
│   ├── index.css           → Estilos generales y colores de modo claro / oscuro.
│   ├── App.jsx             → Componente principal: guarda las tareas y define las rutas.
│   ├── App.css             → Animaciones y estilos extra.
│   ├── tasksData.js        → Tareas de ejemplo que aparecen la primera vez.
│   └── components/
│       ├── Layout.jsx      → Encabezado, menú, botón de tema y pie de página.
│       ├── TaskList.jsx    → Lista de tareas.
│       ├── TaskDetail.jsx  → Detalle de una tarea (completar / eliminar).
│       ├── TaskForm.jsx    → Formulario para crear tareas.
│       └── *.css           → Estilos de cada componente.
└── package.json            → Nombre del proyecto, dependencias y comandos (start, build, test).
```

---

##  Cómo funciona, paso a paso

### 1. Arranque
Cuando ejecutás `npm start`, React carga `src/index.js`. Ese archivo busca el `<div id="root">` de `public/index.html` y adentro dibuja el componente **`App`**.

### 2. `App.jsx`: el "cerebro" de la aplicación
`App` hace tres cosas:

**a) Guarda las tareas en un estado (`useState`)**
```js
const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem('tasks');
  return savedTasks ? JSON.parse(savedTasks) : initialTasks;
});
```
- Si ya había tareas guardadas en el navegador (`localStorage`), las usa.
- Si no había nada (la primera vez), usa las tareas de ejemplo de `tasksData.js`.

**b) Guarda el tema (claro u oscuro)**
Hace lo mismo con `isDarkMode`. Cuando cambia, le pone al `<html>` el atributo `data-theme="dark"` o `"light"`, y el CSS de `index.css` cambia los colores.

**c) Guarda los cambios automáticamente (`useEffect`)**
```js
useEffect(() => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}, [tasks]);
```
Cada vez que la lista de tareas cambia (se crea, se completa o se elimina una), se vuelve a guardar en el navegador. Por eso no se pierden al recargar.

**d) Define las rutas**
```jsx
<Router>
  <Routes>
    <Route element={<Layout ... />}>
      <Route path="/" element={<TaskList tasks={tasks} />} />
      <Route path="/tarea/:id" element={<TaskDetail tasks={tasks} setTasks={setTasks} />} />
      <Route path="/crear" element={<TaskForm tasks={tasks} setTasks={setTasks} />} />
    </Route>
  </Routes>
</Router>
```
- `Router` (BrowserRouter) "escucha" la URL del navegador.
- `Routes` elige qué `Route` coincide con la URL actual.
- La ruta padre usa `Layout`, y las rutas hijas se muestran **dentro** de él.
- A cada pantalla se le pasan las tareas (`tasks`) y, si tiene que modificarlas, la función `setTasks`. Esto se llama pasar **props**.

### 3. `Layout.jsx`: el marco que siempre se ve
Contiene:
- El **logo** y los enlaces **Inicio** y **Crear Tarea**. Usan `<Link to="...">` en lugar de `<a href="...">`, así se cambia de pantalla **sin recargar la página**.
- El **botón de sol/luna**, que llama a `toggleTheme` para cambiar el tema.
- El componente **`<Outlet />`**: es el "hueco" donde React Router pone la pantalla que corresponde a la URL (lista, detalle o formulario).
- El **pie de página**.

### 4. `TaskList.jsx`: la lista (ruta `/`)
- Recorre las tareas con `tasks.map(...)` y dibuja una tarjeta por cada una.
- Cada tarjeta es un `<Link to={`/tarea/${task.id}`}>`. Al hacer clic, la URL pasa a ser, por ejemplo, `/tarea/2`.
- Si no hay tareas, muestra un mensaje y un botón para crear la primera.

### 5. `TaskDetail.jsx`: el detalle (ruta `/tarea/:id`)
- Con **`useParams()`** lee el `id` que viene en la URL:
  ```js
  const { id } = useParams();              // si la URL es /tarea/2 → id = "2"
  const task = tasks.find(t => t.id === parseInt(id));
  ```
- Si no encuentra la tarea (por ejemplo `/tarea/999`), muestra "Tarea no encontrada".
- **Marcar como completada/pendiente:** crea una lista nueva donde esa tarea tiene `completed` invertido y la guarda con `setTasks`.
- **Eliminar:** pide confirmación, filtra la tarea fuera de la lista y, con **`useNavigate()`**, vuelve automáticamente al inicio (`/`).

### 6. `TaskForm.jsx`: crear tarea (ruta `/crear`)
- Guarda lo que escribe el usuario en un estado `formData` (título, descripción y si está completada).
- Al apretar **Guardar Tarea**:
  1. **Valida** los datos: el título necesita al menos 3 letras y la descripción al menos 10. Si algo está mal, muestra el error debajo del campo.
  2. Crea la tarea nueva con un **id** (el id más alto + 1) y la **fecha de hoy**.
  3. La agrega a la lista con `setTasks([...tasks, newTask])`.
  4. Con `navigate('/')` vuelve a la lista, donde ya aparece la tarea nueva.
- **Cancelar** vuelve al inicio sin guardar nada.

### 7. Resumen del recorrido

```
npm start
   ↓
index.js  →  dibuja <App />
   ↓
App.jsx   →  carga tareas y tema desde localStorage
          →  mira la URL y elige la ruta
   ↓
Layout    →  muestra encabezado + <Outlet /> + pie
   ↓
<Outlet /> se reemplaza por:
   "/"          → TaskList
   "/tarea/:id" → TaskDetail
   "/crear"     → TaskForm
   ↓
Cualquier cambio en las tareas → setTasks → useEffect lo guarda en localStorage
```

---

##  Comandos disponibles

| Comando | Qué hace |
|---|---|
| `npm start` | Ejecuta la app en modo desarrollo en http://localhost:3000. Se recarga sola cuando guardás un cambio. |
| `npm test` | Ejecuta las pruebas (comprueba que la app se dibuja y muestra "TareasApp"). |
| `npm run build` | Genera una versión optimizada para publicar, en la carpeta `build/`. |

---

##  Problemas comunes

**Aparece el logo de React girando o "Edit src/App.js and save to reload"**
→ Existe un archivo `src/App.js` de la plantilla, y React lo carga antes que `App.jsx`. Borralo (y `src/logo.svg`), detené el proyecto con Ctrl + C y volvé a ejecutar `npm start`.

**`Cannot find module ... server/index.js` o se ejecuta otro proyecto**
→ Estás en la carpeta equivocada. Entrá a `mi-app-tareas` antes de ejecutar `npm install` y `npm start`.

**Aparecen "vulnerabilities" o `DeprecationWarning` al instalar o iniciar**
→ Son avisos normales de `react-scripts` y no impiden que la app funcione. **No ejecutes `npm audit fix --force`**, porque puede romper el proyecto.

**Quiero volver a las tareas de ejemplo**
→ En el navegador, abrí las herramientas de desarrollador (F12) → pestaña *Application* → *Local Storage* → `http://localhost:3000` → borrá la clave `tasks` y recargá la página.