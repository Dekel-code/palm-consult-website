// Entry for the design previews only. Pages are named in the URL hash, and the form sends nothing.
import { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter, useLocation, useNavigate } from 'react-router-dom';
import DesignRoutes from '../designs/shared/DesignRoutes';

const PAGES = {
  home: '/',
  about: '/about',
  services: '/services',
  training: '/services/training-xalc2',
  'customer-care': '/services/coaching-npxcw',
  'how-it-works': '/how-it-works',
  'who-we-help': '/who-we-help',
  join: '/join',
  privacy: '/privacy-policy',
  cookies: '/cookie-policy',
  terms: '/terms-and-conditions',
};
const fromHash = () => PAGES[window.location.hash.slice(1)] || '/';

function HashSync() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    const name = Object.keys(PAGES).find((k) => PAGES[k] === pathname);
    if (name && fromHash() !== pathname) window.location.hash = name;
  }, [pathname]);
  useEffect(() => {
    const onHash = () => navigate(fromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [navigate]);
  return null;
}

export function mount(design) {
  window.fetch = async () =>
    new Response('{"ok":true}', { headers: { 'Content-Type': 'application/json' } });
  createRoot(document.getElementById('root')).render(
    <MemoryRouter initialEntries={[fromHash()]}>
      <HashSync />
      <DesignRoutes design={design} />
    </MemoryRouter>
  );
}
