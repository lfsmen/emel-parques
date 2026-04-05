import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Nota: StrictMode desativado intencionalmente para evitar o bug de
// double-mount do Leaflet em dev.
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
