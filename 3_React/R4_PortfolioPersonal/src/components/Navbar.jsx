// src/components/Navbar.jsx
import { useState } from 'react';
import useScrollPosition from '../hooks/useScrollPosition';
import './Navbar.css';

export default function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const scrolled = useScrollPosition(50);

  const links = [
    { label: 'Sobre mí', href: '#sobre-mi' },
    { label: 'Habilidades', href: '#habilidades' },
    { label: 'Proyectos', href: '#proyectos' },
    { label: 'Educación', href: '#educacion' },
    { label: 'Contacto', href: '#contacto' },
  ];

  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__container">
        {/* Logo / Marca */}
        <a href="#hero" className="navbar__logo" onClick={cerrarMenu}>
          <img
            src="/valentina-foto.jpg"
            alt="Foto de Valentina Soto"
            className="navbar__foto"
          />
        </a>

        {/* Links desktop */}
        <ul className={`navbar__links ${menuAbierto ? 'navbar__links--open' : ''}`}>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={cerrarMenu}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Botón hamburguesa (mobile) */}
        <button
          className={`navbar__toggle ${menuAbierto ? 'navbar__toggle--open' : ''}`}
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-label="Abrir menú"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}