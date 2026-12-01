import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';
// Este es el punto de entrada de React. App contiene las pantallas.
createRoot(document.getElementById('root')).render(
  <React.StrictMode><App /></React.StrictMode>
);
