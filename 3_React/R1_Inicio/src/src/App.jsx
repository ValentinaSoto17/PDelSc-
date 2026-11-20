// Componente principal: junta todos los ejercicios.
// Cada ejercicio es un componente independiente.
import Header from './components/Header/Header.jsx'
import HolaMundo from './components/HolaMundo/HolaMundo.jsx'
import TarjetaPresentacion from './components/TarjetaPresentacion/TarjetaPresentacion.jsx'
import Contador from './components/Contador/Contador.jsx'
import ListaTareas from './components/ListaTareas/ListaTareas.jsx'
import FormularioBienvenida from './components/FormularioBienvenida/FormularioBienvenida.jsx'
import { personas } from './data/personas.js'
import { useTema } from './hooks/useTema.js'

function App() {
  const { tema, alternarTema } = useTema()

  return (
    <>
      <Header tema={tema} alternarTema={alternarTema} />

      <main className="contenedor">
        {/* 1- Hola mundo */}
        <section className="seccion ancha">
          <h2>1 · Hola mundo</h2>
          <HolaMundo />
        </section>

        {/* 2- Tarjetas de presentación (datos pasados por props) */}
        <section className="seccion ancha">
          <h2>2 · Tarjeta de presentación</h2>
          <div className="grilla-tarjetas">
            {personas.map((p) => (
              <TarjetaPresentacion
                key={p.id}
                nombre={p.nombre}
                apellido={p.apellido}
                profesion={p.profesion}
                imagen={p.imagen}
              />
            ))}
          </div>
        </section>

        {/* 3- Contador */}
        <section className="seccion">
          <h2>3 · Contador</h2>
          <Contador />
        </section>

        {/* 4- Lista de tareas */}
        <section className="seccion">
          <h2>4 · Lista de tareas</h2>
          <ListaTareas />
        </section>

        {/* 5- Formulario simple */}
        <section className="seccion ancha">
          <h2>5 · Formulario simple</h2>
          <FormularioBienvenida />
        </section>
      </main>
    </>
  )
}

export default App
