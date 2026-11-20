// src/sections/SobreMi.jsx
import { Fade, Slide } from 'react-awesome-reveal';
import './SobreMi.css';

export default function SobreMi() {
  return (
    <section id="sobre-mi" className="sobre-mi section">
      <div className="container">
        <Fade direction="up" triggerOnce>
          <h2 className="section-title">Sobre mí</h2>
        </Fade>
        <div className="accent-line"></div>

        <div className="sobre-mi__grid">
          {/* Foto */}
          <Slide direction="left" triggerOnce duration={800}>
            <div className="sobre-mi__foto-wrapper">
              <div className="sobre-mi__foto-decoracion"></div>
              <img
                src="/img/sobre-mi.jpg"
                alt="Valentina Soto"
                className="sobre-mi__foto"
              />
            </div>
          </Slide>

          {/* Texto */}
          <Slide direction="right" triggerOnce duration={800} delay={200}>
            <div className="sobre-mi__texto">
              <p className="sobre-mi__intro">
                Tengo <strong>19 años</strong> y estoy terminando el secundario técnico.
              </p>

              <p>
                Todavía no tengo del todo claro qué quiero estudiar, pero hay dos caminos que me llaman
                mucho la atención: <strong>periodismo digital</strong> y{' '}
                <strong>comunicacion audiovisual</strong>. Siento que van conmigo porque
                combinan lo que más me gusta: creatividad, comunicación y diseño visual.
              </p>

              <p>
                Estoy en un momento de <em>explorar, aprender y probar</em>. Prefiero tomarme el
                tiempo de encontrar algo que realmente me apasione antes que apurarme y
                arrepentirme después.
              </p>

              <p>
                Mientras tanto, me interesa todo lo relacionado con{' '}
                <strong>crear cosas lindas</strong>, organizar ideas y darles forma.
              </p>

              {/* Datos rápidos */}
              <div className="sobre-mi__datos">
                <div className="sobre-mi__dato">
                  <span className="sobre-mi__dato-icono">🎂</span>
                  <span>19 años</span>
                </div>
                <div className="sobre-mi__dato">
                  <span className="sobre-mi__dato-icono">🎓</span>
                  <span>7mo año técnico</span>
                </div>
                <div className="sobre-mi__dato">
                  <span className="sobre-mi__dato-icono">💡</span>
                  <span>Explorando mi vocación</span>
                </div>
              </div>
            </div>
          </Slide>
        </div>
      </div>
    </section>
  );
}