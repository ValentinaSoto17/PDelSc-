import { useAuth } from '../context/AuthContext';

export default function DashboardUseState({ cambiarVista }) {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    cambiarVista('login');
  };

  const coloresRol = {
    administrador: '#c0392b',
    bibliotecario: '#2980b9',
    usuario: '#27ae60'
  };

  return (
    <div style={estilos.contenedor}>
      <div style={estilos.card}>
        <div style={estilos.avatar}>
          {user.nombre.charAt(0).toUpperCase()}
        </div>

        <h1 style={estilos.titulo}>¡Hola, {user.nombre}!</h1>

        <span style={{
          ...estilos.badge,
          background: coloresRol[user.rol] || '#666'
        }}>
          {user.rol.toUpperCase()}
        </span>

        <p style={estilos.subtitulo}>
          (Sistema B — sin React Router)
        </p>

        <div style={estilos.info}>
          <p><strong>ID:</strong> {user.id}</p>
          <p><strong>Nombre:</strong> {user.nombre}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Rol:</strong> {user.rol}</p>
        </div>

        <button onClick={handleLogout} style={estilos.boton}>
          Cerrar sesión
        </button>
      </div>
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
  card: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 10,
    padding: 32,
    width: '100%',
    maxWidth: 420,
    textAlign: 'center',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: '50%',
    background: 'var(--primary)',
    color: '#fff',
    fontSize: 36,
    fontWeight: 700,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 16px'
  },
  titulo: { marginBottom: 8, color: 'var(--text)', fontSize: 22 },
  badge: {
    display: 'inline-block',
    color: '#fff',
    padding: '4px 12px',
    borderRadius: 20,
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: 1,
    marginBottom: 8
  },
  subtitulo: {
    color: 'var(--text-muted)',
    fontSize: 13,
    marginBottom: 20
  },
  info: {
    textAlign: 'left',
    background: 'var(--bg)',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
    color: 'var(--text)',
    fontSize: 14,
    lineHeight: 1.8
  },
  boton: {
    width: '100%',
    padding: '10px 12px',
    background: '#c0392b',
    color: '#fff',
    border: 'none',
    borderRadius: 6,
    fontSize: 15,
    fontWeight: 600
  }
};