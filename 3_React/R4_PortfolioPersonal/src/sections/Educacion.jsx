// src/sections/Educacion.jsx
import { Fade } from 'react-awesome-reveal';
import { educacion } from '../data/educacion';
import './Educacion.css';

export default function Educacion() {
  return (
    <section id="educacion" className="educacion section">
      <div className="container">
        <Fade direction="up" triggerOnce>
          <h2 className="section-title">Educación y experiencia</h2>
          <p className="section-subtitle">Mi recorrido hasta acá</p>
        </Fade>
        <div className="accent-line"></div>

        <div className="educacion__timeline">
          {educacion.map((item, i) => (
            <Fade
              direction={i % 2 === 0 ? 'left' : 'right'}
              triggerOnce
              duration={700}
              key={item.id}
            >
              <div className={`timeline-item timeline-item--${item.color}`}>
                <div className="timeline-item__punto"></div>

                <div className="timeline-item__contenido">
                  <div className="timeline-item__header">
                    <span className="timeline-item__anio">{item.anio}</span>
                    <span className="timeline-item__estado">{item.estado}</span>
                  </div>

                  <h3 className="timeline-item__titulo">{item.titulo}</h3>

                  {item.institucion && (
                    <p className="timeline-item__institucion">{item.institucion}</p>
                  )}

                  <p className="timeline-item__descripcion">{item.descripcion}</p>
                </div>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}