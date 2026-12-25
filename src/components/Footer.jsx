import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { COMPANY } from '../data/copy';
import { GUIDES, pathOf } from '../data/guides';
import { PalmLogo } from './PalmLogo';

const BUILT = __BUILD_YEAR__;

const MAP = [
  [
    'Services',
    [
      ['/services/training-xalc2', 'Training courses'],
      ['/services/coaching-npxcw', '24/7 customer care'],
      ['/how-it-works', 'How it works'],
    ],
  ],
  ['Education', [['/education', 'All five areas'], ...GUIDES.map((g) => [pathOf(g), g.name])]],
  [
    'Company',
    [
      ['/about', 'About'],
      ['/who-we-help', 'Who we help'],
      ['/join', 'Contact'],
    ],
  ],
  [
    'Legal',
    [
      ['/privacy-policy', 'Privacy Policy'],
      ['/cookie-policy', 'Cookie Policy'],
      ['/terms-and-conditions', 'Terms & Conditions'],
    ],
  ],
];

export default function Footer() {
  // The pages are written when the site is built, so the year is checked again in the browser.
  const [year, setYear] = useState(BUILT);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-lead">
          <Link to="/" aria-label="Palm Consult Home">
            <PalmLogo />
          </Link>
          <p>
            An education adviser that helps organizations identify and assess their needs, grow
            toward their targets, ensure compliance and make sound decisions.
          </p>
        </div>
        <nav className="foot-map" aria-label="Site map">
          {MAP.map(([name, links]) => (
            <div key={name}>
              <h2>{name}</h2>
              <ul>
                {links.map(([to, label]) => (
                  <li key={to}>
                    <Link to={to}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="foot-end">
          <p>
            &copy; {year} {COMPANY.name}
          </p>
          <p>
            <a href={`mailto:${COMPANY.email}`} className="link">
              {COMPANY.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
