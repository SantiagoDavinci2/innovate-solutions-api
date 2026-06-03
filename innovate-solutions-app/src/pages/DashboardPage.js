import React from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { projects, clients } from '../data/mockData'; 
import '../styles/DashboardPage.css'; 

const DashboardPage = () => {
  const { user, isAdmin } = useAuth(); 

  const assignedProjects = user && user.role === 'employee'
    ? projects.filter(p => p.assignedTo === user.username)
    : [];

  const getClientName = (clientId) => {
    const client = clients.find(c => c.id === clientId);
    return client ? client.name : 'Cliente Desconocido';
  };

  return (
    <>
      <Navbar /> 
      <div className="container dashboard-page">
        <h2>Panel de Control</h2>
        {user && (
          <div className="user-info-card">
            <h3>Bienvenido, {user.fullName}!</h3>
            <p><strong>Rol:</strong> {user.role === 'admin' ? 'Administrador' : 'Empleado'}</p>
            <p><strong>Correo:</strong> {user.email}</p>
          </div>
        )}

        {isAdmin ? (
          <div className="admin-overview">
            <h3>Vista General de Administrador</h3>
            <p>Desde aquí puedes gestionar todos los aspectos de Innovate Solutions.</p>
            <ul>
              <li><a href="/users">Gestionar Usuarios</a></li>
              <li><a href="/projects">Gestionar Proyectos</a></li>
              <li><a href="/clients">Gestionar Clientes</a></li>
            </ul>
            <div className="stats-cards">
              <div className="stat-card">
                <h4>Total Proyectos</h4>
                <p>{projects.length}</p>
              </div>
              <div className="stat-card">
                <h4>Proyectos Activos</h4>
                <p>{projects.filter(p => p.status === 'En Progreso' || p.status === 'Pendiente').length}</p>
              </div>
              <div className="stat-card">
                <h4>Total Clientes</h4>
                <p>{clients.length}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="employee-projects">
            <h3>Tus Proyectos Asignados</h3>
            {assignedProjects.length > 0 ? (
              <ul>
                {assignedProjects.map(project => (
                  <li key={project.id} className="project-item">
                    <h4>{project.name}</h4>
                    <p><strong>Descripción:</strong> {project.description}</p>
                    <p><strong>Estado:</strong> {project.status}</p>
                    <p><strong>Cliente:</strong> {getClientName(project.clientId)}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No tienes proyectos asignados actualmente.</p>
            )}
            <p className="note">Contacta a tu administrador para más información.</p>
          </div>
        )}
      </div>
    </>
  );
};

export default DashboardPage;
