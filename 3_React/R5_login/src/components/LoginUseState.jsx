import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import { loginRequest } from '../services/api';
import Mensaje from './Mensaje';

export default function LoginUseState({ cambiarVista }) {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);
  const { login } = useAuth();

  const onSubmit = async (data) => {
    setError('');
    setCargando(true);
    try {
      const user = await loginRequest(data);
      login(user);
      // No navegamos con navigate: AppUseState detecta user y muestra Dashboard
    } catch (e) {
      setError(e.response?.data?.error || 'Error al conectar con el servidor');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div style={estilos.contenedor}>
      <form onSubmit={handleSubmit(onSubmit)} style={estilos.form}>
        <h2 style={estilos.titulo}>📚 Iniciar sesión (useState)</h2>

        <Mensaje tipo="error">{error}</Mensaje>

        <label style={estilos.label}>Email</label>
        <input
          type="email"
          placeholder="admin@biblio.com"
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

        <button type="submit" disabled={cargando} style={estilos.boton}>
          {cargando ? 'Ingresando...' : 'Ingresar'}
        </button>

        <p style={estilos.pie}>
          ¿No tenés cuenta?{' '}
          <button
            type="button"
            onClick={() => cambiarVista('registro')}
            style={estilos.linkBoton}
          >
            Registrate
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
    maxWidth: 360,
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