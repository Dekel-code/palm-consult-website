import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

const root = document.getElementById('root');
const site = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// The build has already written this page into the file, so it only has to come alive.
// An unknown address gets the file of the home page, and there the page is drawn from scratch.
if (root.dataset.page === window.location.pathname) hydrateRoot(root, site);
else createRoot(root).render(site);
