import React, { createContext, useState, useContext, useEffect } from 'react';

const ADMIN_USERS = ['admin', 'administrador', 'root'];

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [estudiante, setEstudiante] = useState(null);
  const [usuario, setUsuario] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedEstudiante = localStorage.getItem('estudiante');
      const storedUsuario = localStorage.getItem('usuario');
      const storedIsAdmin = localStorage.getItem('isAdmin') === 'true';
      
      if (storedEstudiante && storedUsuario) {
        setEstudiante(JSON.parse(storedEstudiante));
        setUsuario(storedUsuario);
        setIsAuthenticated(true);
        setIsAdmin(storedIsAdmin);
      }
    } catch (error) {
      console.error('Error al cargar sesión:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (data, user, admin = false) => {
    setEstudiante(data);
    setUsuario(user);
    setIsAuthenticated(true);
    setIsAdmin(admin);
    localStorage.setItem('estudiante', JSON.stringify(data));
    localStorage.setItem('usuario', user);
    localStorage.setItem('isAdmin', String(admin));
  };

  const logout = () => {
    setEstudiante(null);
    setUsuario(null);
    setIsAuthenticated(false);
    setIsAdmin(false);
    localStorage.removeItem('estudiante');
    localStorage.removeItem('usuario');
    localStorage.removeItem('isAdmin');
  };

  const esAdmin = (user) => ADMIN_USERS.includes(user.toLowerCase());

  return (
    <AuthContext.Provider value={{ estudiante, usuario, isAuthenticated, isAdmin, loading, login, logout, esAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return context;
};