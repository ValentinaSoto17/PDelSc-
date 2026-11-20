// Ejercicio 5: formulario simple.
// Guarda el nombre en el estado y al enviar muestra un mensaje de bienvenida.
import { useState } from 'react'
import './FormularioBienvenida.css'

function FormularioBienvenida() {
  const [nombre, setNombre] = useState('')         // lo que se escribe en el input
  const [bienvenido, setBienvenido] = useState('') // nombre ya enviado

  const enviar = (e) => {
    e.preventDefault()
    if (nombre.trim() === '') return
    setBienvenido(nombre.trim())
    setNombre('')
  }

  return (
    <div className="formulario">
      <form onSubmit={enviar} className="formulario-form">
        <label htmlFor="nombre">¿Cómo te llamás?</label>
        <div className="formulario-fila">
          <input
            id="nombre"
            type="text"
            className="input"
            placeholder="Escribí tu nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
          <button type="submit" className="boton">
            Enviar
          </button>
        </div>
      </form>

      {/* Renderizado condicional: solo aparece si hay un nombre enviado */}
      {bienvenido && (
        <p className="formulario-mensaje">
          ¡Bienvenido/a, <strong>{bienvenido}</strong>! 👋
        </p>
      )}
    </div>
  )
}

export default FormularioBienvenida
