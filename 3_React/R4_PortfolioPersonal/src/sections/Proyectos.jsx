// src/sections/Proyectos.jsx
import { useState } from 'react';
import { Fade } from 'react-awesome-reveal';
import { proyectos, categorias } from '../data/proyectos';
import './Proyectos.css';

export default function Proyectos() {
  const [filtroActivo, setFiltroActivo] = useState('Todos');

  // Filtrar proyectos según la categoría
  const proyectosFiltrados =
    filtroActivo === 'Todos'
      ? proyectos
      : proyectos.filter((p) => p.categoria === filtroActivo);

  return (
    <section id="proyectos" className="proyectos section">
      <div className="container">
        <Fade direction="up" triggerOnce>
          <h2 className="section-title">Lo que hago</h2>
          <p className="section-subtitle">
            Un poquito de mí: pasiones, hobbies y cosas que me gusta hacer
          </p>
        </Fade>
        <div className="accent-line"></div>

        {/* Filtros */}
        <Fade direction="up" triggerOnce>
          <div className="proyectos__filtros">
            {categorias.map((cat) => (
              <button
                key={cat}
                onClick={() => setFiltroActivo(cat)}
                className={`proyectos__filtro ${
                  filtroActivo === cat ? 'proyectos__filtro--activo' : ''
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Fade>

        {/* Grid de proyectos */}
        <div className="proyectos__grid">
          {proyectosFiltrados.map((proyecto) => (
            <div
              key={proyecto.id}
              className={`proyecto-card proyecto-card--${proyecto.color}`}
            >
              <div className="proyecto-card__header">
                <span className="proyecto-card__emoji">{proyecto.emoji}</span>
                <span className="proyecto-card__estado">{proyecto.estado}</span>
              </div>

              <h3 className="proyecto-card__titulo">{proyecto.titulo}</h3>
              <p className="proyecto-card__descripcion">{proyecto.descripcion}</p>

              <div className="proyecto-card__tecnologias">
                {proyecto.tecnologias.map((tec) => (
                  <span key={tec} className="proyecto-card__chip">
                    {tec}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Mensaje si no hay proyectos en la categoría */}
        {proyectosFiltrados.length === 0 && (
          <p className="proyectos__vacio">No hay proyectos en esta categoría.</p>
        )}
      </div>
    </section>
  );
}