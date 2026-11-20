// Ejercicio 4: lista de tareas.
// Las tareas se guardan en un ARREGLO dentro del estado.
// Se pueden agregar y marcar como completadas.
import { useState } from 'react'
import './ListaTareas.css'

function ListaTareas() {
  const [tareas, setTareas] = useState([
    { id: 1, texto: 'Instalar Node.js', completada: true },
    { id: 2, texto: 'Crear el proyecto con Vite', completada: false },
  ])
  const [nuevaTarea, setNuevaTarea] = useState('')

  const agregarTarea = (e) => {
    e.preventDefault()                    // evita que se recargue la página
    if (nuevaTarea.trim() === '') return  // no agrega tareas vacías

    const tarea = {
      id: Date.now(),
      texto: nuevaTarea.trim(),
      completada: false,
    }
    setTareas([...tareas, tarea])         // copia el arreglo y agrega la nueva
    setNuevaTarea('')
  }

  const alternarCompletada = (id) => {
    setTareas(
      tareas.map((t) => (t.id === id ? { ...t, completada: !t.completada } : t))
    )
  }

  const pendientes = tareas.filter((t) => !t.completada).length

  return (
    <div className="lista-tareas">
      <form onSubmit={agregarTarea} className="lista-form">
        <input
          type="text"
          className="input"
          placeholder="Nueva tarea..."
          value={nuevaTarea}
          onChange={(e) => setNuevaTarea(e.target.value)}
        />
        <button type="submit" className="boton">
          Agregar
        </button>
      </form>

      <p className="lista-resumen">Pendientes: {pendientes}</p>

      <ul>
        {tareas.map((t) => (
          <li key={t.id} className={t.completada ? 'tarea completada' : 'tarea'}>
            <label>
              <input
                type="checkbox"
                checked={t.completada}
                onChange={() => alternarCompletada(t.id)}
              />
              {t.texto}
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ListaTareas
