// src/sections/Hero.jsx
import { Fade, Slide } from 'react-awesome-reveal';
import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      {/* Formas decorativas de fondo */}
      <div className="hero__shapes">
        <div className="hero__shape hero__shape--1"></div>
        <div className="hero__shape hero__shape--2"></div>
        <div className="hero__shape hero__shape--3"></div>
        <div className="hero__shape hero__shape--4"></div>
      </div>

      <div className="hero__container">
        <Fade direction="down" duration={800} triggerOnce>
          <p className="hero__greeting">¡Hola! Soy</p>
        </Fade>

        <Slide direction="up" duration={900} triggerOnce delay={200}>
          <h1 className="hero__name">
            Valentina <span className="hero__name-accent">Soto</span>
          </h1>
        </Slide>

        <Fade duration={900} delay={500} triggerOnce>
          <p className="hero__subtitle">
            Estudiante de 7mo año · Explorando <strong>periodismo digital</strong> y{' '}
            <strong>comunicacion audiovisual</strong>
          </p>
        </Fade>

        <Fade duration={900} delay={800} triggerOnce>
          <blockquote className="hero__quote">
            "No quiero estudiar algo por años y arrepentirme.
            Quiero encontrar lo que realmente va conmigo."
          </blockquote>
        </Fade>

        <Fade duration={900} delay={1100} triggerOnce>
          <div className="hero__buttons">
            <a href="#proyectos" className="btn btn-primary">
              Ver proyectos →
            </a>
            <a href="#contacto" className="btn btn-secondary">
              Contactame
            </a>
          </div>
        </Fade>

        <Fade duration={900} delay={1400} triggerOnce>
          <div className="hero__scroll-hint">
            <span>Deslizá para conocer más</span>
            <div className="hero__scroll-arrow">↓</div>
          </div>
        </Fade>
      </div>
    </section>
  );
}