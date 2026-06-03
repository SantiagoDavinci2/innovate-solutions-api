import React, { createContext, useContext, useState, useCallback } from 'react';

const NotificationContext = createContext(null);

export const NotificationProvider = ({ children }) => {
  const [notification, setNotification] = useState(null); // { message: '...', type: 'success|error|info' }
  const [timeoutId, setTimeoutId] = useState(null);

  const showNotification = useCallback((message, type = 'info', duration = 3000) => {
    // Limpiar cualquier notificación anterior que esté pendiente
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    setNotification({ message, type });

    const newTimeoutId = setTimeout(() => {
      setNotification(null);
      setTimeoutId(null);
    }, duration);
    setTimeoutId(newTimeoutId);
  }, [timeoutId]);

  const hideNotification = useCallback(() => {
    if (timeoutId) {
      clearTimeout(timeoutId);
      setTimeoutId(null);
    }
    setNotification(null);
  }, [timeoutId]);

  return (
    <NotificationContext.Provider value={{ notification, showNotification, hideNotification }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  return useContext(NotificationContext);
};
