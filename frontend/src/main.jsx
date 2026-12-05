import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/common.css';
import './styles/dashboard.css';
import './styles/jobs.css';
import './styles/workers.css';
import './styles/settings.css';
import './styles/components.css';
import './styles/responsive.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode><App /></React.StrictMode>,
);

