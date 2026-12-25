// Used by scripts/prerender.js: turns one page into HTML while the site is being built.
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';

export { PAGES, SITE } from './data/pages';

export const render = (path) =>
  renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>
  );
