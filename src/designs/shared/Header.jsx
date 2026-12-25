import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { PalmLogo } from '../../components/PalmLogo';

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className={`top ${open ? 'is-open' : ''}`}>
      <Link to="/" className="top-logo" aria-label="Palm Consult Home">
        <PalmLogo />
      </Link>
      <button
        type="button"
        className="top-menu"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
      </button>
      <div className="top-panel" id="site-nav">
        <nav aria-label="Primary Navigation">
          <NavLink to="/about">About</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/join">Join</NavLink>
        </nav>
        <Link to="/join" className="btn top-cta">
          Join Now
        </Link>
      </div>
    </header>
  );
}
