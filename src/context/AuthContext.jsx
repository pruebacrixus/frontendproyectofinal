import { createContext, useState, useContext, useEffect } from 'react';

// Creamos el contexto de autenticación
const AuthContext = createContext();

// Este es el proveedor que envuelve toda la app
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Al cargar la app, revisamos si hay un token guardado
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    
    if (storedToken && storedUser) {
      // Si encontramos token y usuario, los cargamos al estado
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
    
    setLoading(false);
  }, []);

  // Función para hacer login
  const login = (token, userData) => {
    // Guardamos en localStorage para que persista aunque cierren el navegador
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    
    // Actualizamos el estado
    setToken(token);
    setUser(userData);
  };

  // Función para hacer logout
  const logout = () => {
    // Limpiamos todo
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  // Función helper para saber si el usuario está logueado
  const isAuthenticated = () => {
    return !!token && !!user;
  };

  // Todo lo que pongamos en value estará disponible en cualquier componente
  const value = {
    user,
    token,
    login,
    logout,
    isAuthenticated,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook personalizado para usar el contexto fácilmente
export const useAuth = () => {
  const context = useContext(AuthContext);
  
  // Si alguien intenta usar useAuth fuera del Provider, le avisamos
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  
  return context;
};
