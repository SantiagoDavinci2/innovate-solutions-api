import React from 'react';
import { useNotification } from '../context/NotificationContext';
import '../styles/NotificationDisplay.css'; 

const NotificationDisplay = () => {
  const { notification, hideNotification } = useNotification();

  if (!notification) return null;

  const notificationClass = `notification-bar notification-${notification.type}`;

  return (
    <div className={notificationClass} onClick={hideNotification}>
      <p>{notification.message}</p>
      <button onClick={hideNotification} className="close-btn">X</button>
    </div>
  );
};

export default NotificationDisplay;
