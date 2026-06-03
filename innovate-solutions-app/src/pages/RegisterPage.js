import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotification } from '../context/NotificationContext';
import { useAuth } from '../context/AuthContext'; // Importar useAuth para acceder a registerUser

const RegisterPage = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState(''); // Cambiado de fullName a name
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { showNotification } = useNotification();
  const { registerUser, loading } = useAuth(); // Obtener 'loading' del contexto

  const handleSubmit = async (e) => { // Marcar como async
    e.preventDefault();

    try {
      // Llamar a la función registerUser asíncrona del contexto
      // Asegurarse de que los nombres de los campos coincidan con el backend (username, email, name, password, role)
      await registerUser(username, email, name, password, 'user'); // Puedes cambiar 'user' a 'employee' si es el rol por defecto deseado
      showNotification('¡Registro exitoso! Por favor inicia sesión.', 'success');
      navigate('/login');
    } catch (error) {
      // El AuthContext ya maneja la extracción del mensaje de error del API
      const errorMessage = error.message || 'Error desconocido al registrarse.';
      showNotification(`Error: ${errorMessage}`, 'error');
      console.error('Error de registro en RegisterPage:', error);
    }
  };

  return (
    <div className="container login-container">
      <h2>Registrarse</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">Nombre de Usuario:</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            disabled={loading}
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Correo Electrónico:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
          />
        </div>
        <div className="form-group">
          <label htmlFor="name">Nombre Completo:</label> {/* Cambiado de htmlFor="fullName" */}
          <input
            type="text"
            id="name" // Cambiado de id="fullName"
            value={name}
            onChange={(e) => setName(e.target.value)} // Cambiado de setFullName
            required
            disabled={loading}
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
            disabled={loading}
          />
        </div>
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Registrando...' : 'Registrarse'}
        </button>
      </form>
    </div>
  );
};

export default RegisterPage;