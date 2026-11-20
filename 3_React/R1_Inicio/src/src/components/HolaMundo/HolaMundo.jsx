// Ejercicio 1: muestra "¡Hola, mundo!" con distintos estilos CSS.
// Tiene un botón que cambia la tipografía usando el estado.
import { useState } from 'react'
import './HolaMundo.css'

// Lista de tipografías disponibles (todas vienen con Windows / el navegador)
const TIPOGRAFIAS = [
  { nombre: 'Sans-serif', valor: 'system-ui, "Segoe UI", Roboto, sans-serif' },
  { nombre: 'Serif', valor: 'Georgia, "Times New Roman", serif' },
  { nombre: 'Monoespaciada', valor: '"Courier New", Consolas, monospace' },
  { nombre: 'Manuscrita', valor: '"Comic Sans MS", "Segoe Print", cursive' },
  { nombre: 'Impacto', valor: 'Impact, "Arial Black", sans-serif' },
]

function HolaMundo() {
  // Guardamos la POSICIÓN de la tipografía actual dentro del arreglo
  const [indice, setIndice] = useState(0)

  const cambiarTipografia = () => {
    // Pasa a la siguiente; al llegar a la última vuelve a la primera
    setIndice((indice + 1) % TIPOGRAFIAS.length)
  }

  const tipografiaActual = TIPOGRAFIAS[indice]

  return (
    <div className="hola-mundo">
      {/* style en línea: la fuente cambia según el estado */}
      <div className="hola-textos" style={{ fontFamily: tipografiaActual.valor }}>
        <p className="hola-titulo">¡Hola, mundo!</p>
        <p className="hola-cursiva">¡Hola, mundo!</p>
        <p className="hola-sello">¡Hola, mundo!</p>
      </div>

      <div className="hola-controles">
        <button className="boton" onClick={cambiarTipografia}>
          Cambiar tipografía
        </button>
        <span className="hola-actual">Actual: {tipografiaActual.nombre}</span>
      </div>
    </div>
  )
}

export default HolaMundo
