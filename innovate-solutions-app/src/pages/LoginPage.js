import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useNotification } from '../context/NotificationContext';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading } = useAuth(); // Obtener 'loading' del contexto
  const navigate = useNavigate();
  const { showNotification } = useNotification();

  const handleSubmit = async (e) => { // Marcar como async
    e.preventDefault();

    try {
      // Llamar a la función login asíncrona del contexto
      await login(username, password);
      showNotification('¡Inicio de sesión exitoso!', 'success');
      navigate('/dashboard');
    } catch (error) {
      // El error ya viene formateado desde AuthContext.js
      const errorMessage = error.message || 'Error desconocido al iniciar sesión.';
      showNotification(`Error: ${errorMessage}`, 'error');
      console.error('Error de login en LoginPage:', error);
    }
  };

  return (
    <div className="container login-container">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleSubmit}>
         <div className="form-group">
          <label htmlFor="username">Nombre de Usuario:</label>
           <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            disabled={loading} // Deshabilitar formulario durante la carga
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Contraseña:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading} // Deshabilitar formulario durante la carga
          />
     </div>
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Cargando...' : 'Entrar'} {/* Mostrar estado de carga */}
        </button>
      </form>
    </div>
   );
 };

export default LoginPage;