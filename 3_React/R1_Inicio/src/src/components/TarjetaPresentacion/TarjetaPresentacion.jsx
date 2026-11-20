// Ejercicio 2: tarjeta de presentación.
// Todos los datos llegan por PROPS desde App.jsx.
import './TarjetaPresentacion.css'

function TarjetaPresentacion({ nombre, apellido, profesion, imagen }) {
  return (
    <article className="tarjeta">
      <img src={imagen} alt={`Foto de ${nombre} ${apellido}`} className="tarjeta-imagen" />
      <h3>
        {nombre} {apellido}
      </h3>
      <span className="tarjeta-profesion">{profesion}</span>
    </article>
  )
}

export default TarjetaPresentacion
