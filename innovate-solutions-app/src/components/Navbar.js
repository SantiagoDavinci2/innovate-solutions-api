import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Navbar.css'; // Estilos específicos para la Navbar

const Navbar = () => {
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login'); // Redirigir al login después de cerrar sesión
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Innovate Solutions</Link>
      </div>
      <ul className="navbar-nav">
        {isAuthenticated ? (
          <>
            <li><Link to="/dashboard">Panel de Control</Link></li>
            {isAdmin && (
              <>
                <li><Link to="/users">Usuarios</Link></li>
                <li><Link to="/projects">Proyectos</Link></li>
                <li><Link to="/clients">Clientes</Link></li>
              </>
            )}
            <li>
              <span>Hola, {user.username}</span>
              <button onClick={handleLogout} className="btn-logout">Cerrar Sesión</button>
            </li>
          </>
        ) : (
          <>
            <li><Link to="/login">Iniciar Sesión</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
