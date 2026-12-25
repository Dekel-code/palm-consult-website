import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const TITLES = {
  '/': 'Palm Consult',
  '/about': 'About — Palm Consult',
  '/services': 'Services — Palm Consult',
  '/services/training-xalc2': 'Training courses — Palm Consult',
  '/services/coaching-npxcw': '24/7 Customer care — Palm Consult',
  '/education': 'Education — Palm Consult',
  '/education/key-performance-indicators': 'Managing key performance indicators — Palm Consult',
  '/education/workflow-methods': 'Designing and monitoring workflow methods — Palm Consult',
  '/education/automated-reporting': 'Maintaining automated reporting — Palm Consult',
  '/education/online-academy': 'Building an online academy — Palm Consult',
  '/education/support-manuals': 'Producing support manuals — Palm Consult',
  '/how-it-works': 'How it works — Palm Consult',
  '/who-we-help': 'Who we help — Palm Consult',
  '/join': 'Join — Palm Consult',
  '/privacy-policy': 'Privacy Policy — Palm Consult',
  '/cookie-policy': 'Cookie Policy — Palm Consult',
  '/terms-and-conditions': 'Terms and Conditions — Palm Consult',
};

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = TITLES[pathname] || 'Palm Consult';
  }, [pathname]);

  return null;
}
