import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.yera.tsx';
import './index.css';
import './nav-glass.css';
import './yera-home.css';
import './yera-product.css';
import './yera-about.css';
import './yera-blog.css';
import './yera-policy.css';
import './yera-industry.css';
import './yera-page-flow.css';
import './yera-responsive.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
