import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link to="/" className="footer-logo-link" aria-label="Palm Consult Home">
          <img
            src="/images/logo-color.png"
            alt="Palm Consult"
            className="footer-logo"
          />
        </Link>

        <p className="footer-tagline">
          An education adviser who helps organizations identify, assess, grow targets and needs,
          ensure compliance, and support sound decision-making.
        </p>

        <h4 className="footer-legal-heading">Legal</h4>

        <div className="footer-legal-links">
          <Link to="/privacy-policy" className="footer-legal-btn">
            Privacy Policy
          </Link>
          <Link to="/cookie-policy" className="footer-legal-btn">
            Cookie Policy
          </Link>
          <Link to="/terms-and-conditions" className="footer-legal-btn">
            Terms &amp; Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}
