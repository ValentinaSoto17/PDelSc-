// Encabezado con logo, nombre de la app y botón de modo claro/oscuro.
// Recibe por props el tema actual y la función para cambiarlo.
import logo from '../../assets/logo.svg'
import { APP_NOMBRE, APP_LEMA } from '../../data/config.js'
import './Header.css'

function Header({ tema, alternarTema }) {
  return (
    <header className="header">
      <div className="header-marca">
        <img src={logo} alt={`Logo de ${APP_NOMBRE}`} className="header-logo" />
        <div>
          <h1>{APP_NOMBRE}</h1>
          <p>{APP_LEMA}</p>
        </div>
      </div>

      <button className="boton header-tema" onClick={alternarTema}>
        {tema === 'claro' ? '🌙 Modo oscuro' : '☀️ Modo claro'}
      </button>
    </header>
  )
}

export default Header
