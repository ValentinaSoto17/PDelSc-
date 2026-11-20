// src/sections/Contacto.jsx
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Fade } from 'react-awesome-reveal';
import { enviarMensaje } from '../services/api';
import './Contacto.css';

export default function Contacto() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [estado, setEstado] = useState({ tipo: '', texto: '' });
  const [cargando, setCargando] = useState(false);

  const onSubmit = async (data) => {
    setEstado({ tipo: '', texto: '' });
    setCargando(true);

    try {
      const res = await enviarMensaje(data);
      setEstado({ tipo: 'ok', texto: res.mensaje || '¡Mensaje enviado!' });
      reset(); // limpiar el formulario
    } catch (e) {
      setEstado({
        tipo: 'error',
        texto: e.response?.data?.error || 'Error al enviar el mensaje',
      });
    } finally {
      setCargando(false);
    }
  };

  return (
    <section id="contacto" className="contacto section">
      <div className="container">
        <Fade direction="up" triggerOnce>
          <h2 className="section-title">Contactame</h2>
          <p className="section-subtitle">
            ¿Tenés una idea, propuesta o simplemente querés saludar? Escribime 💜
          </p>
        </Fade>
        <div className="accent-line"></div>

        <div className="contacto__grid">
          {/* Info de contacto */}
          <Fade direction="left" triggerOnce duration={800}>
            <div className="contacto__info">
              <h3 className="contacto__info-titulo">Encontrame en</h3>

              <a
                href="mailto:valenpilisoto@gmail.com"
                className="contacto__link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contacto__link-icono">📧</span>
                <div>
                  <span className="contacto__link-label">Email</span>
                  <span className="contacto__link-valor">valenpilisoto@gmail.com</span>
                </div>
              </a>

              <a
                href="https://github.com/ValentinaSoto17"
                className="contacto__link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contacto__link-icono">💻</span>
                <div>
                  <span className="contacto__link-label">GitHub</span>
                  <span className="contacto__link-valor">ValentinaSoto17</span>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/valentina-soto-6432203ba"
                className="contacto__link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contacto__link-icono">💼</span>
                <div>
                  <span className="contacto__link-label">LinkedIn</span>
                  <span className="contacto__link-valor">Valentina Soto</span>
                </div>
              </a>
            </div>
          </Fade>

          {/* Formulario */}
          <Fade direction="right" triggerOnce duration={800} delay={200}>
            <form onSubmit={handleSubmit(onSubmit)} className="contacto__form">
              {/* Mensaje estado */}
              {estado.texto && (
                <div className={`contacto__mensaje contacto__mensaje--${estado.tipo}`}>
                  {estado.texto}
                </div>
              )}

              <label className="contacto__label">Tu nombre</label>
              <input
                type="text"
                placeholder="Ej: María García"
                className="contacto__input"
                {...register('nombre', {
                  required: 'El nombre es obligatorio',
                  minLength: { value: 2, message: 'Mínimo 2 caracteres' },
                })}
              />
              {errors.nombre && (
                <span className="contacto__error">{errors.nombre.message}</span>
              )}

              <label className="contacto__label">Tu email</label>
              <input
                type="email"
                placeholder="Ej: maria@email.com"
                className="contacto__input"
                {...register('email', {
                  required: 'El email es obligatorio',
                  pattern: {
                    value: /\S+@\S+\.\S+/,
                    message: 'Email inválido',
                  },
                })}
              />
              {errors.email && (
                <span className="contacto__error">{errors.email.message}</span>
              )}

              <label className="contacto__label">Tu mensaje</label>
              <textarea
                rows="5"
                placeholder="Contame qué tenés en mente..."
                className="contacto__textarea"
                {...register('mensaje', {
                  required: 'El mensaje es obligatorio',
                  minLength: { value: 10, message: 'Mínimo 10 caracteres' },
                })}
              />
              {errors.mensaje && (
                <span className="contacto__error">{errors.mensaje.message}</span>
              )}

              <button
                type="submit"
                disabled={cargando}
                className="contacto__boton btn btn-primary"
              >
                {cargando ? 'Enviando...' : 'Enviar mensaje 💌'}
              </button>
            </form>
          </Fade>
        </div>
      </div>
    </section>
  );
}