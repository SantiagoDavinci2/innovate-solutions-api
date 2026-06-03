import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  const AUTH_SERVICE_URL = 'http://localhost:5000/auth';

  useEffect(() => {
    const loadUserFromToken = () => {
      try {
        const token = localStorage.getItem('accessToken');
        if (token) {
          const decodedToken = jwtDecode(token);
          if (decodedToken.exp * 1000 < Date.now()) {
            console.warn('Token expirado. Iniciando sesión nuevamente.');
            logout();
          } else {
            setUser({ username: decodedToken.sub, role: decodedToken.role });
            setIsAuthenticated(true);
            setIsAdmin(decodedToken.role === 'admin');
          }
        }
      } catch (error) {
        console.error('Error al decodificar o verificar el token:', error);
        logout();
      } finally {
        setLoading(false);
      }
    };

    loadUserFromToken();
  }, []);

  const login = async (username, password) => {
    setLoading(true);
    try {
      const response = await axios.post(`${AUTH_SERVICE_URL}/login`, {
        username,
        password,
      });
      const { access_token } = response.data;
      localStorage.setItem('accessToken', access_token);

      const decodedToken = jwtDecode(access_token);
      setUser({ username: decodedToken.sub, role: decodedToken.role });
      setIsAuthenticated(true);
      setIsAdmin(decodedToken.role === 'admin');

      setLoading(false);
      return true;
    } catch (error) {
      console.error('Error en el login:', error.response?.data || error.message);
      setLoading(false);
      // Extraer el mensaje de error de la respuesta del backend
      const errorMessage = error.response?.data?.message || error.message || 'Error desconocido al iniciar sesión.';
      throw new Error(errorMessage); // Lanzar un nuevo error con el mensaje legible
    }
  };

  const registerUser = async (username, email, name, password, role = 'user') => {
    setLoading(true);
    try {
      const response = await axios.post(`${AUTH_SERVICE_URL}/register`, {
        username,
        email,
        name,
        password,
        role,
      });
      console.log('Registro exitoso:', response.data.message);
      setLoading(false);
      return response.data;
    } catch (error) {
      console.error('Error en el registro:', error.response?.data || error.message);
      setLoading(false);
      // Extraer el mensaje de error de la respuesta del backend
      const errorMessage = error.response?.data?.message || error.message || 'Error desconocido al registrarse.';
      throw new Error(errorMessage); // Lanzar un nuevo error con el mensaje legible
    }
  };

  const logout = () => {
    localStorage.removeItem('accessToken');
    setUser(null);
    setIsAuthenticated(false);
    setIsAdmin(false);
    console.log('Sesión cerrada.');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isAdmin, login, logout, registerUser, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};