# Palm Consult website

The site at [www.palm-consult.com](https://www.palm-consult.com/). React and Vite, with every page written as finished HTML when the site is built. Cloudflare Workers serves it.

## Pages

| Address | Page |
| :--- | :--- |
| `/` (also `/home`) | Home |
| `/services` | Services |
| `/services/training-xalc2` | Training courses |
| `/services/coaching-npxcw` | 24/7 customer care |
| `/education` | Education, with a self-check |
| `/education/…` | Five guides: key performance indicators, workflow methods, automated reporting, online academy, support manuals |
| `/how-it-works` | How it works |
| `/who-we-help` | Who we help |
| `/about` | About |
| `/join` | Contact |
| `/privacy-policy`, `/cookie-policy`, `/terms-and-conditions` | Legal pages |

An address the site does not know leads to the home page.

## Working on the site

```bash
npm install
npm run dev          # local site that updates while you edit
npm run build        # finished site in dist/
npm run preview      # look at the finished site
npm run review-copy  # one clickable copy in review/dist/, to show a change before it goes live
```

| To change | Look in |
| :--- | :--- |
| Shared text, facts, questions and answers | `src/data/copy.js` |
| The five guides | `src/data/guides.js` |
| Page titles and descriptions, the site map | `src/data/pages.js` |
| Text and order of one page | `src/pages/` |
| Colours, lettering and layout | `src/styles/site.css` |
| The growing columns at the top of the home page | `src/blocks/films/`, made by `scripts/film/` |
| The other block pictures | `src/blocks/blocks.js`, `src/blocks/pictures.js` |

A new page needs a route in `src/App.jsx` and an entry in `src/data/pages.js`. The build then writes its HTML file and adds it to the site map.

The growing columns are a film of five seconds, so they run the same on every computer. What it shows is written in `scripts/film/scene.js`. After a change there, `node scripts/film/record.js` makes the film and its last picture again; it needs Playwright and ffmpeg.

In headings and texts, `*words*` are stressed and one `_word_` can have a pen stroke under it.

## Going live

Every push to `main` is built and put live by Cloudflare (`npm run build`, then `npx wrangler deploy`). Other branches do not change the live site.

To return to an earlier version, open the `palm-consult-website` Worker in the Cloudflare dashboard, go to **Deployments** and roll back to the one you want. Then revert the change on `main` as well, so that the next push does not bring it back.

## The contact form

The form on `/join` sends to `/api/join`, which is `functions/api/join.js`, called by `worker/index.js`. It checks the fields and thanks the visitor. It forwards the message when one of these is set under **Settings → Variables and Secrets** of the Worker:

- `RESEND_API_KEY` sends an email through Resend. `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` are optional.
- `FORM_WEBHOOK_URL` posts the message to a web address.
