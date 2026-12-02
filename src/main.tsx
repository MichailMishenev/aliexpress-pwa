import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { registerNotificationWorker } from './utils/notifications';

// Service worker должен быть активен до отправки первого уведомления:
// на мобильных браузерах системные уведомления показывает только он
void registerNotificationWorker();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
