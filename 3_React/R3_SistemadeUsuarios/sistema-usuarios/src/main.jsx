import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import './styles/theme.css';
import { AuthProvider } from './context/AuthContext';
import AppRouter from './router/AppRouter';
import AppUseState from './AppUseState';

function App() {
  const [modo, setModo] = useState('router'); // 'router' | 'useState'
  const [tema, setTema] = useState(() => {
    return localStorage.getItem('biblio_theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', tema);
    localStorage.setItem('biblio_theme', tema);
  }, [tema]);

  const toggleTema = () => setTema(t => (t === 'light' ? 'dark' : 'light'));

  return (
    <AuthProvider>
      <div style={{
        background: 'var(--bg-card)',
        borderBottom: '1px solid var(--border)',
        padding: '10px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 10,
        flexWrap: 'wrap'
      }}>
        <strong style={{ color: 'var(--text)' }}>
          📚 Biblioteca — Sistema de Usuarios
        </strong>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={() => setModo('router')}
            style={{
              background: modo === 'router' ? 'var(--primary)' : 'transparent',
              color: modo === 'router' ? '#fff' : 'var(--text)',
              border: '1px solid var(--border)',
              padding: '6px 12px',
              borderRadius: 6
            }}
          >
            Con React Router
          </button>
          <button
            onClick={() => setModo('useState')}
            style={{
              background: modo === 'useState' ? 'var(--primary)' : 'transparent',
              color: modo === 'useState' ? '#fff' : 'var(--text)',
              border: '1px solid var(--border)',
              padding: '6px 12px',
              borderRadius: 6
            }}
          >
            Con useState
          </button>
          <button
            onClick={toggleTema}
            style={{
              border: '1px solid var(--border)',
              background: 'transparent',
              color: 'var(--text)',
              padding: '6px 12px',
              borderRadius: 6
            }}
          >
            {tema === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </div>

      <main>
        {modo === 'router' ? <AppRouter /> : <AppUseState />}
      </main>
    </AuthProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);