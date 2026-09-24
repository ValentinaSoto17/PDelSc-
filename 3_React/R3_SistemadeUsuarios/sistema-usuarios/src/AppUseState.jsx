import { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import LoginUseState from './components/LoginUseState';
import RegisterUseState from './components/RegisterUseState';
import DashboardUseState from './components/DashboardUseState';

export default function AppUseState() {
  const { user } = useAuth();
  const [vista, setVista] = useState('login'); // 'login' | 'registro'

  // Si el usuario se loguea → mostramos Dashboard
  // Si se desloguea → volvemos a login
  useEffect(() => {
    if (user) {
      setVista('dashboard');
    } else if (vista === 'dashboard') {
      setVista('login');
    }
  }, [user]);

  // Renderizado condicional según el estado
  if (user) {
    return <DashboardUseState cambiarVista={setVista} />;
  }

  if (vista === 'registro') {
    return <RegisterUseState cambiarVista={setVista} />;
  }

  return <LoginUseState cambiarVista={setVista} />;
}