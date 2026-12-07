import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const LIGHT_HEADER_ROUTES = [
  '/join',
  '/privacy-policy',
  '/cookie-policy',
  '/terms-and-conditions',
];

export default function Header() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const isDarkText = LIGHT_HEADER_ROUTES.includes(pathname);
  const isServicesActive = pathname === '/services' || pathname.startsWith('/services/');

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`site-header ${
          isDarkText ? 'site-header--dark-text' : 'site-header--light-text'
        }`}
      >
        <div className="header-inner">
          <Link to="/" className="header-logo-link" aria-label="Palm Consult Home">
            <img
              src="/images/logo-white.png"
              alt="Palm Consult"
              className="header-logo"
            />
          </Link>

          <nav className="header-nav" aria-label="Primary Navigation">
            <Link
              to="/about"
              className={`header-nav-link ${pathname === '/about' ? 'active' : ''}`}
            >
              About
            </Link>
            <Link
              to="/services"
              className={`header-nav-link ${isServicesActive ? 'active' : ''}`}
            >
              Services
            </Link>
            <Link
              to="/join"
              className={`header-nav-link ${pathname === '/join' ? 'active' : ''}`}
            >
              Join
            </Link>
          </nav>

          <div className="header-cta-wrap">
            <Link to="/join" className="header-cta">
              Join Now
            </Link>
          </div>

          <button
            type="button"
            className={`mobile-menu-btn ${menuOpen ? 'is-open' : ''}`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="burger-lines">
              <span className="burger-line" />
              <span className="burger-line" />
            </span>
          </button>
        </div>
      </header>

      <div className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <Link
          to="/about"
          className={`mobile-drawer-link ${pathname === '/about' ? 'active' : ''}`}
        >
          About
        </Link>
        <Link
          to="/services"
          className={`mobile-drawer-link ${isServicesActive ? 'active' : ''}`}
        >
          Services
        </Link>
        <Link
          to="/join"
          className={`mobile-drawer-link ${pathname === '/join' ? 'active' : ''}`}
        >
          Join
        </Link>
        <Link to="/join" className="btn btn-black" style={{ marginTop: 12 }}>
          Join Now
        </Link>
      </div>
    </>
  );
}
