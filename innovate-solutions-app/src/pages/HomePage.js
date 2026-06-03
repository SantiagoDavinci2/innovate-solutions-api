import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="home-container">
      <h2>Bienvenido a Innovate Solutions</h2>
      <p>Tu plataforma de gestión de proyectos y consultoría.</p>
      {!isAuthenticated ? (
        <p>
          <Link to="/login">Inicia sesión</Link> o <Link to="/register">Regístrate</Link> para continuar.
        </p>
      ) : (
        <p>
          Hola, {user.fullName}! <Link to="/dashboard">Ir al Panel de Control</Link>
        </p>
      )}
    </div>
  );
};

export default HomePage;
