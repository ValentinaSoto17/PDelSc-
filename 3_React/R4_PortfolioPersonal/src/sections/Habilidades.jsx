// src/sections/Habilidades.jsx
import { Fade } from 'react-awesome-reveal';
import { habilidadesBlandas, habilidadesTecnicas } from '../data/habilidades';
import './Habilidades.css';

export default function Habilidades() {
  return (
    <section id="habilidades" className="habilidades section">
      <div className="container">
        <Fade direction="up" triggerOnce>
          <h2 className="section-title">Habilidades</h2>
          <p className="section-subtitle">
            Lo que hago bien, y lo que estoy aprendiendo
          </p>
        </Fade>
        <div className="accent-line"></div>

        {/* Blandas */}
        <Fade direction="up" triggerOnce>
          <h3 className="habilidades__subtitulo">
            <span className="habilidades__subtitulo-punto habilidades__subtitulo-punto--lila"></span>
            Personales
          </h3>
        </Fade>

        <div className="habilidades__grid">
          {habilidadesBlandas.map((hab, i) => (
            <Fade direction="up" triggerOnce delay={i * 120} key={hab.titulo}>
              <div className={`habilidad-card habilidad-card--${hab.color}`}>
                <div className="habilidad-card__icono">{hab.icono}</div>
                <h4 className="habilidad-card__titulo">{hab.titulo}</h4>
                <p className="habilidad-card__descripcion">{hab.descripcion}</p>
              </div>
            </Fade>
          ))}
        </div>

        {/* Técnicas */}
        <Fade direction="up" triggerOnce>
          <h3 className="habilidades__subtitulo habilidades__subtitulo--mt">
            <span className="habilidades__subtitulo-punto habilidades__subtitulo-punto--menta"></span>
            Técnicas (en progreso)
          </h3>
        </Fade>

        <div className="habilidades__grid">
          {habilidadesTecnicas.map((hab, i) => (
            <Fade direction="up" triggerOnce delay={i * 120} key={hab.titulo}>
              <div className={`habilidad-card habilidad-card--${hab.color}`}>
                <div className="habilidad-card__icono">{hab.icono}</div>
                <h4 className="habilidad-card__titulo">{hab.titulo}</h4>
                <p className="habilidad-card__descripcion">{hab.descripcion}</p>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}