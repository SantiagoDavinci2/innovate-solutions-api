import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { clients as initialClients } from '../data/mockData';
import '../styles/ClientManagementPage.css';

const ClientManagementPage = () => {
  const [currentClients, setCurrentClients] = useState(initialClients);
  const [editingClientId, setEditingClientId] = useState(null);
  const [newClient, setNewClient] = useState({
    name: '',
    contactPerson: '',
    contactEmail: '',
  });

  const handleEditClick = (client) => {
    setEditingClientId(client.id);
    setNewClient({ ...client });
  };

  const handleSaveClick = (clientId) => {
    setCurrentClients(currentClients.map(client =>
      client.id === clientId ? { ...newClient, id: clientId } : client
    ));
    setEditingClientId(null);
    setNewClient({ name: '', contactPerson: '', contactEmail: '' });
  };

  const handleCancelClick = () => {
    setEditingClientId(null);
    setNewClient({ name: '', contactPerson: '', contactEmail: '' });
  };

  const handleAddClient = (e) => {
    e.preventDefault();
    if (!newClient.name || !newClient.contactPerson || !newClient.contactEmail) {
      alert('Por favor, completa todos los campos para añadir un cliente.');
      return;
    }
    const newId = `C${currentClients.length + 1}`;
    setCurrentClients([...currentClients, { ...newClient, id: newId }]);
    setNewClient({ name: '', contactPerson: '', contactEmail: '' });
  };

  const handleDeleteClient = (clientId) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este cliente?')) {
      setCurrentClients(currentClients.filter(client => client.id !== clientId));
    }
  };

  return (
    <>
      <Navbar />
      <div className="container client-management-page">
        <h2>Gestión de Clientes</h2>

        <div className="add-client-section">
          <h3>Añadir Nuevo Cliente</h3>
          <form onSubmit={handleAddClient} className="add-client-form">
            <div className="form-group">
              <label>Nombre del Cliente:</label>
              <input
                type="text"
                value={newClient.name}
                onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Persona de Contacto:</label>
              <input
                type="text"
                value={newClient.contactPerson}
                onChange={(e) => setNewClient({ ...newClient, contactPerson: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Correo de Contacto:</label>
              <input
                type="email"
                value={newClient.contactEmail}
                onChange={(e) => setNewClient({ ...newClient, contactEmail: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="btn-primary">Añadir Cliente</button>
          </form>
        </div>

        <h3>Clientes Existentes</h3>
        <div className="client-list">
          {currentClients.map(client => (
            <div key={client.id} className="client-card">
              {editingClientId === client.id ? (
                <>
                  <div className="form-group">
                    <label>Nombre del Cliente:</label>
                    <input
                      type="text"
                      value={newClient.name}
                      onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Persona de Contacto:</label>
                    <input
                      type="text"
                      value={newClient.contactPerson}
                      onChange={(e) => setNewClient({ ...newClient, contactPerson: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Correo de Contacto:</label>
                    <input
                      type="email"
                      value={newClient.contactEmail}
                      onChange={(e) => setNewClient({ ...newClient, contactEmail: e.target.value })}
                    />
                  </div>
                  <button onClick={() => handleSaveClick(client.id)} className="btn-save">Guardar</button>
                  <button onClick={handleCancelClick} className="btn-cancel">Cancelar</button>
                </>
              ) : (
                <>
                  <h3>{client.name}</h3>
                  <p><strong>ID:</strong> {client.id}</p>
                  <p><strong>Contacto:</strong> {client.contactPerson}</p>
                  <p><strong>Email:</strong> {client.contactEmail}</p>
                  <button onClick={() => handleEditClick(client)} className="btn-edit">Editar</button>
                  <button onClick={() => handleDeleteClient(client.id)} className="btn-delete">Eliminar</button>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ClientManagementPage;

