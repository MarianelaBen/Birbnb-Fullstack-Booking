import React, { createContext, useContext, useState } from 'react';

// 1. Creamos el contexto
const AuthContext = createContext();

// 2. Proveedor que envuelve la app
export function AuthProvider({ children }) {
  // user = null | { nombre, email, tipo }
  const [user, setUser] = useState(null);

  // Función de login "mock"
  const signIn = ({ email, password }) => {
    // Aquí podrías validar contra un arreglo de usuarios hardcodeados,
    // o simplemente aceptar cualquier credencial:
    const mockUser = {
      nombre: 'Usuario de Prueba',
      email,
      tipo: 'INVITADO'
    };
    setUser(mockUser);
  };

  // Función de logout
  const signOut = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      signIn,
      signOut
    }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook para usar el contexto
export function useAuth() {
  return useContext(AuthContext);
}