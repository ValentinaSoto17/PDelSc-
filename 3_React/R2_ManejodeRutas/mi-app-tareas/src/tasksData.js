// Datos iniciales de tareas
export const initialTasks = [
  {
    id: 1,
    title: "Aprender React Router",
    description: "Estudiar y practicar el enrutamiento en React con React Router DOM",
    creationDate: "2026-01-15",
    completed: false,
  },
  {
    id: 2,
    title: "Crear aplicación de tareas",
    description: "Desarrollar una aplicación completa de lista de tareas con React y React Router",
    creationDate: "2026-01-16",
    completed: false,
  },
  {
    id: 3,
    title: "Implementar modo oscuro",
    description: "Agregar funcionalidad de modo claro/oscuro a la aplicación",
    creationDate: "2026-01-17",
    completed: true,
  },
];

// Función para generar un nuevo ID
export const generateId = () => {
  return Math.max(...initialTasks.map(t => t.id)) + 1;
};