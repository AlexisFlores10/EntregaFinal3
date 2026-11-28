
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

import App from './App.jsx';

import { EventosProvider } from './assets/Context/EventosContext.jsx';
import { SesionProvider } from './assets/Context/SesionContext.jsx';
import { CarritoProvider } from './assets/Context/CarritoContext.jsx';

// Registrar Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register(`${import.meta.env.BASE_URL}sw.js`)
      .then(() => {
        console.log('Service Worker registrado correctamente');
      })
      .catch((error) => {
        console.error('Error al registrar Service Worker:', error);
      });
  });
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SesionProvider>
      <EventosProvider>
        <CarritoProvider>
          <App />
        </CarritoProvider>
      </EventosProvider>
    </SesionProvider>
  </StrictMode>
);
