import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { projects as initialProjects, users, clients } from '../data/mockData';
import '../styles/ProjectManagementPage.css';

const ProjectManagementPage = () => {
  const [currentProjects, setCurrentProjects] = useState(initialProjects);
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    status: 'Pendiente',
    assignedTo: '',
    clientId: '',
  });

  const availableEmployees = users.filter(user => user.role === 'employee');

  const getClientName = (clientId) => {
    const client = clients.find(c => c.id === clientId);
    return client ? client.name : 'N/A';
  };

  const handleEditClick = (project) => {
    setEditingProjectId(project.id);
    setNewProject({ ...project });
  };

  const handleSaveClick = (projectId) => {
    setCurrentProjects(currentProjects.map(project =>
      project.id === projectId ? { ...newProject, id: projectId } : project
    ));
    setEditingProjectId(null);
    setNewProject({ name: '', description: '', status: 'Pendiente', assignedTo: '', clientId: '' });
  };

  const handleCancelClick = () => {
    setEditingProjectId(null);
    setNewProject({ name: '', description: '', status: 'Pendiente', assignedTo: '', clientId: '' });
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!newProject.name || !newProject.description || !newProject.assignedTo || !newProject.clientId) {
      alert('Por favor, completa todos los campos para añadir un proyecto.');
      return;
    }
    const newId = `P${currentProjects.length + 1}`;
    setCurrentProjects([...currentProjects, { ...newProject, id: newId }]);
    setNewProject({ name: '', description: '', status: 'Pendiente', assignedTo: '', clientId: '' });
  };

  return (
    <>
      <Navbar />
      <div className="container project-management-page">
        <h2>Gestión de Proyectos</h2>

        <div className="add-project-section">
          <h3>Añadir Nuevo Proyecto</h3>
          <form onSubmit={handleAddProject} className="add-project-form">
            <div className="form-group">
              <label>Nombre:</label>
              <input
                type="text"
                value={newProject.name}
                onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Descripción:</label>
              <textarea
                value={newProject.description}
                onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                required
              ></textarea>
            </div>
            <div className="form-group">
              <label>Asignar a:</label>
              <select
                value={newProject.assignedTo}
                onChange={(e) => setNewProject({ ...newProject, assignedTo: e.target.value })}
                required
              >
                <option value="">Seleccionar Empleado</option>
                {availableEmployees.map(emp => (
                  <option key={emp.id} value={emp.username}>{emp.fullName}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Cliente:</label>
              <select
                value={newProject.clientId}
                onChange={(e) => setNewProject({ ...newProject, clientId: e.target.value })}
                required
              >
                <option value="">Seleccionar Cliente</option>
                {clients.map(client => (
                  <option key={client.id} value={client.id}>{client.name}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn-primary">Añadir Proyecto</button>
          </form>
        </div>

        <h3>Proyectos Existentes</h3>
        <div className="project-list">
          {currentProjects.map(project => (
            <div key={project.id} className="project-card">
              {editingProjectId === project.id ? (
                <>
                  <div className="form-group">
                    <label>Nombre:</label>
                    <input
                      type="text"
                      value={newProject.name}
                      onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Descripción:</label>
                    <textarea
                      value={newProject.description}
                      onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                    ></textarea>
                  </div>
                  <div className="form-group">
                    <label>Estado:</label>
                    <select
                      value={newProject.status}
                      onChange={(e) => setNewProject({ ...newProject, status: e.target.value })}
                    >
                      <option value="Pendiente">Pendiente</option>
                      <option value="En Progreso">En Progreso</option>
                      <option value="Completado">Completado</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Asignar a:</label>
                    <select
                      value={newProject.assignedTo}
                      onChange={(e) => setNewProject({ ...newProject, assignedTo: e.target.value })}
                    >
                      <option value="">Seleccionar Empleado</option>
                      {availableEmployees.map(emp => (
                        <option key={emp.id} value={emp.username}>{emp.fullName}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Cliente:</label>
                    <select
                      value={newProject.clientId}
                      onChange={(e) => setNewProject({ ...newProject, clientId: e.target.value })}
                    >
                      <option value="">Seleccionar Cliente</option>
                      {clients.map(client => (
                        <option key={client.id} value={client.id}>{client.name}</option>
                      ))}
                    </select>
                  </div>
                  <button onClick={() => handleSaveClick(project.id)} className="btn-save">Guardar</button>
                  <button onClick={handleCancelClick} className="btn-cancel">Cancelar</button>
                </>
              ) : (
                <>
                  <h3>{project.name}</h3>
                  <p><strong>ID:</strong> {project.id}</p>
                  <p><strong>Descripción:</strong> {project.description}</p>
                  <p><strong>Estado:</strong> {project.status}</p>
                  <p><strong>Asignado a:</strong> {users.find(u => u.username === project.assignedTo)?.fullName || project.assignedTo}</p>
                  <p><strong>Cliente:</strong> {getClientName(project.clientId)}</p>
                  <button onClick={() => handleEditClick(project)} className="btn-edit">Editar</button>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ProjectManagementPage;

