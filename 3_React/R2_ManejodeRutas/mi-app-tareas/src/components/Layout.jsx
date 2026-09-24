import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSun, faMoon, faHome, faPlus } from '@fortawesome/free-solid-svg-icons';
import './Layout.css';

const Layout = ({ isDarkMode, toggleTheme }) => {
  return (
    <div className="layout">
      <header className="header">
        <div className="container header-content">
          <Link to="/" className="logo">
            <span className="logo-icon">📋</span>
            <span className="logo-text">TareasApp</span>
          </Link>
          
          <div className="nav-controls">
            <nav className="nav-links">
              <Link to="/" className="nav-link">
                <FontAwesomeIcon icon={faHome} />
                <span>Inicio</span>
              </Link>
              <Link to="/crear" className="nav-link nav-link-primary">
                <FontAwesomeIcon icon={faPlus} />
                <span>Crear Tarea</span>
              </Link>
            </nav>
            
            <button 
              className="theme-toggle" 
              onClick={toggleTheme}
              aria-label="Cambiar tema"
            >
              <FontAwesomeIcon icon={isDarkMode ? faSun : faMoon} />
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="container">
          <Outlet />
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2026 TareasApp - Lista de tareas con React Router</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;