// Ejercicio 3: contador sin límite.
// El valor se guarda en el estado con useState.
import { useState } from 'react'
import './Contador.css'

function Contador() {
  const [contador, setContador] = useState(0)

  const incrementar = () => setContador(contador + 1)
  const decrementar = () => setContador(contador - 1)
  const reiniciar = () => setContador(0)

  return (
    <div className="contador">
      <p className="contador-numero">{contador}</p>

      <div className="contador-botones">
        <button className="boton" onClick={decrementar}>
          − Restar
        </button>
        <button className="boton" onClick={incrementar}>
          + Sumar
        </button>
      </div>

      <button className="boton boton-secundario" onClick={reiniciar}>
        Reiniciar
      </button>
    </div>
  )
}

export default Contador
