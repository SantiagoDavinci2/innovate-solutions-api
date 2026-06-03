import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { users as initialUsers } from '../data/mockData'; 
import '../styles/UserManagementPage.css'; 

const UserManagementPage = () => {
  const [currentUsers, setCurrentUsers] = useState(initialUsers);
  const [editingUserId, setEditingUserId] = useState(null);
  const [editRole, setEditRole] = useState('');

  const handleEditClick = (user) => {
    setEditingUserId(user.id);
    setEditRole(user.role);
  };

  const handleSaveClick = (userId) => {
    setCurrentUsers(currentUsers.map(user =>
      user.id === userId ? { ...user, role: editRole } : user
    ));
    setEditingUserId(null); 
  };

  const handleCancelClick = () => {
    setEditingUserId(null);
  };

  return (
    <>
      <Navbar />
      <div className="container user-management-page">
        <h2>Gestión de Usuarios</h2>
        <div className="user-list">
          {currentUsers.map(user => (
            <div key={user.id} className="user-card">
              <p><strong>Usuario:</strong> {user.username}</p>
              <p><strong>Nombre:</strong> {user.fullName}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <div className="role-section">
                <strong>Rol:</strong>
                {editingUserId === user.id ? (
                  <>
                    <select
                      value={editRole}
                      onChange={(e) => setEditRole(e.target.value)}
                      className="role-select"
                    >
                      <option value="admin">Administrador</option>
                      <option value="employee">Empleado</option>
                    </select>
                    <button onClick={() => handleSaveClick(user.id)} className="btn-save">Guardar</button>
                    <button onClick={handleCancelClick} className="btn-cancel">Cancelar</button>
                  </>
                ) : (
                  <>
                    <span> {user.role === 'admin' ? 'Administrador' : 'Empleado'}</span>
                    <button onClick={() => handleEditClick(user)} className="btn-edit">Editar Rol</button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default UserManagementPage;
