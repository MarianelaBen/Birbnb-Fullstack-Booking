import React, { createContext, useContext, useState } from 'react';
import { registerUser } from './api/register';

// 1. Creamos el contexto
const AuthContext = createContext();

// 2. Proveedor que envuelve la app
export function AuthProvider({ children }) {
  // user = null | { nombre, email, tipo }
  const [user, setUser] = useState(null);

  //sign in es registro de usuario
  const signUp = ({
    name,
    email,
    password,
    confirmPassword,
    isAnfitrion
  }) => {
    registerUser({
      email, contrasena: password, confirmarContrasena: confirmPassword, nombre: name, tipo: isAnfitrion ? "ANFITRION" : "HUESPED"
    }).then(res => {
      console.log(res)
      debugger
    }).catch((err) => {
      console.error(err)
      debugger
    })

  };

  // Función de logout
  const signOut = () => {
    setUser(null);
  };

  const login = (params) => {
    console.log(params);
  };

  return (
    <AuthContext.Provider value={{
      signUp,
      login,
      user,
      isAuthenticated: !!user,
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