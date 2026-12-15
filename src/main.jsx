import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Global styles first so component styles can override them
import './styles/variables.css';
import './styles/global.css';
import './styles/typography.css';
import './styles/animations.css';
import './styles/responsive.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
