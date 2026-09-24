import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { registerRequest } from '../services/api';
import Mensaje from './Mensaje';

export default function RegisterUseState({ cambiarVista }) {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [msg, setMsg] = useState({ tipo: '', texto: '' });
  const [cargando, setCargando] = useState(false);

  const onSubmit = async (data) => {
    setMsg({ tipo: '', texto: '' });
    setCargando(true);
    try {
      await registerRequest(data);
      setMsg({ tipo: 'ok', texto: '¡Registrado! Volviendo al login...' });
      setTimeout(() => cambiarVista('login'), 1200);
    } catch (e) {
      setMsg({
        tipo: 'error',
        texto: e.response?.data?.error || 'Error al registrar'
      });
    } finally {
      setCargando(false);
    }
  };

  return (
    <div style={estilos.contenedor}>
      <form onSubmit={handleSubmit(onSubmit)} style={estilos.form}>
        <h2 style={estilos.titulo}>📚 Crear cuenta (useState)</h2>

        <Mensaje tipo={msg.tipo}>{msg.texto}</Mensaje>

        <label style={estilos.label}>Nombre completo</label>
        <input
          placeholder="Juan Pérez"
          style={estilos.input}
          {...register('nombre', {
            required: 'El nombre es obligatorio',
            minLength: { value: 3, message: 'Mínimo 3 caracteres' }
          })}
        />
        {errors.nombre && <Mensaje tipo="error">{errors.nombre.message}</Mensaje>}

        <label style={estilos.label}>Email</label>
        <input
          type="email"
          placeholder="juan@biblio.com"
          style={estilos.input}
          {...register('email', {
            required: 'El email es obligatorio',
            pattern: { value: /\S+@\S+\.\S+/, message: 'Email inválido' }
          })}
        />
        {errors.email && <Mensaje tipo="error">{errors.email.message}</Mensaje>}

        <label style={estilos.label}>Contraseña</label>
        <input
          type="password"
          placeholder="••••••"
          style={estilos.input}
          {...register('password', {
            required: 'La contraseña es obligatoria',
            minLength: { value: 4, message: 'Mínimo 4 caracteres' }
          })}
        />
        {errors.password && <Mensaje tipo="error">{errors.password.message}</Mensaje>}

        <label style={estilos.label}>Rol</label>
        <select style={estilos.input} {...register('rol')}>
          <option value="usuario">Usuario</option>
          <option value="bibliotecario">Bibliotecario</option>
          <option value="administrador">Administrador</option>
        </select>

        <button type="submit" disabled={cargando} style={estilos.boton}>
          {cargando ? 'Registrando...' : 'Registrarme'}
        </button>

        <p style={estilos.pie}>
          ¿Ya tenés cuenta?{' '}
          <button
            type="button"
            onClick={() => cambiarVista('login')}
            style={estilos.linkBoton}
          >
            Iniciá sesión
          </button>
        </p>
      </form>
    </div>
  );
}

const estilos = {
  contenedor: {
    minHeight: 'calc(100vh - 60px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },
  form: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 10,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
  },
  titulo: { marginBottom: 16, color: 'var(--text)', textAlign: 'center' },
  label: { display: 'block', marginTop: 12, marginBottom: 4, fontSize: 14, color: 'var(--text-muted)' },
  input: {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid var(--border)',
    borderRadius: 6,
    background: 'var(--bg)',
    color: 'var(--text)',
    fontSize: 15
  },
  boton: {
    width: '100%',
    marginTop: 20,
    padding: '10px 12px',
    background: 'var(--primary)',
    color: '#fff',
    border: 'none',
    borderRadius: 6,
    fontSize: 15,
    fontWeight: 600
  },
  pie: { marginTop: 16, textAlign: 'center', fontSize: 14, color: 'var(--text-muted)' },
  linkBoton: {
    background: 'transparent',
    border: 'none',
    color: 'var(--primary)',
    textDecoration: 'underline',
    fontWeight: 600,
    fontSize: 14,
    padding: 0
  }
};