import { Link } from 'react-router-dom';
import { PalmLogo } from '../../components/PalmLogo';

const LINE =
  'An education adviser who helps organizations identify, assess, grow targets and needs, ensure compliance, and support sound decision-making.';

export default function Footer({ line = LINE }) {
  return (
    <footer className="foot">
      <Link to="/" className="foot-logo" aria-label="Palm Consult Home">
        <PalmLogo />
      </Link>
      <p className="foot-line">{line}</p>
      <div className="foot-legal">
        <h4>Legal</h4>
        <Link to="/privacy-policy">Privacy Policy</Link>
        <Link to="/cookie-policy">Cookie Policy</Link>
        <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
      </div>
    </footer>
  );
}
