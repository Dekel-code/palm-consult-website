import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { PAGES } from '../data/pages';

// Keeps the browser title in step with the page, and starts each new page at its top.
export default function PageHead() {
  const { key, pathname } = useLocation();
  const how = useNavigationType();

  useEffect(() => {
    const page = PAGES[pathname.toLowerCase()];
    if (page) document.title = page.title;
  }, [pathname]);
  useEffect(() => {
    // On the first load and on the way back the browser finds the reader's place itself.
    if (how !== 'POP') window.scrollTo(0, 0);
  }, [key, how]);

  return null;
}
