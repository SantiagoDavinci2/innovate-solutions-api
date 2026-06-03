import React from 'react';
import './App.css'; 
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage'; 
import DashboardPage from './pages/DashboardPage'; 
import UserManagementPage from './pages/UserManagementPage'; 
import ProjectManagementPage from './pages/ProjectManagementPage'; 
import ClientManagementPage from './pages/ClientManagementPage'; 
import HomePage from './pages/HomePage'; 
import NotificationDisplay from './components/NotificationDisplay'; // Importar el componente de notificaciones

const PrivateRoute = ({ children, requiredRole }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();

  if (loading) {
    return <div>Cargando...</div>; 
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && !isAdmin) { 
    return <Navigate to="/dashboard" replace />; 
  }

  return children;
};

function App() {
  return (
    <div className="App">
      <NotificationDisplay /> {/* Renderizar el display de notificaciones aquí */}
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} /> 
        <Route path="/" element={<HomePage />} /> 

        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <DashboardPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/users"
          element={
            <PrivateRoute requiredRole="admin">
              <UserManagementPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/projects"
          element={
            <PrivateRoute requiredRole="admin">
              <ProjectManagementPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/clients"
          element={
            <PrivateRoute requiredRole="admin">
              <ClientManagementPage />
            </PrivateRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;