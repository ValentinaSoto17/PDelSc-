import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const guardado = localStorage.getItem('biblio_user');
    if (guardado) {
      try { setUser(JSON.parse(guardado)); } catch { /* noop */ }
    }
  }, []);

  const login = (userData) => {
    const { id, nombre, email, rol } = userData;
    const seguro = { id, nombre, email, rol };
    setUser(seguro);
    localStorage.setItem('biblio_user', JSON.stringify(seguro));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('biblio_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);