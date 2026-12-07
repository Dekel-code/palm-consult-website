# Palm Consult — Standalone Website (`palm-consult.com`)

Standalone **Vite + React** website engineered for **GitHub + Cloudflare Pages**, faithfully replicating the visual design, typography, colors, layouts, and content of `https://www.palm-consult.com/` with zero Squarespace dependencies.

---

## Included Routes

| Route | Page |
| :--- | :--- |
| `/` (and `/home` redirect) | Home |
| `/about` | About |
| `/services` | Services Overview |
| `/services/training-xalc2` | Training Courses |
| `/services/coaching-npxcw` | 24/7 Customer Care |
| `/join` | Contact / Join (with animated golden bokeh canvas & 4-field form) |
| `/privacy-policy` | Privacy Policy |
| `/cookie-policy` | Cookie Policy |
| `/terms-and-conditions` | Terms & Conditions |
| `POST /api/join` | Cloudflare Pages Function handling `/join` contact form submissions |

---

## Local Development

```bash
npm install
npm run dev
```

Build production bundle:

```bash
npm run build
npm run preview
```

---

## Deploy to GitHub + Cloudflare Pages (5 Minutes)

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial standalone Palm Consult website"
git branch -M main
git remote add origin https://github.com/<your-username>/palm-consult-website.git
git push -u origin main
```

### 2. Connect Repository in Cloudflare Pages

1. Log in to **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select your `palm-consult-website` GitHub repository.
3. Use these exact build settings:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Click **Save and Deploy**. Cloudflare automatically builds the React site AND deploys `functions/api/join.js` as a serverless endpoint at `/api/join`.

### 3. Wire Up `/join` Form Email Delivery to `sales@palm-consult.com`

In Cloudflare Pages → **Settings** → **Variables and Secrets**, add **either**:

- **Option A — Resend (recommended, free 3,000 emails/month):**
  - `RESEND_API_KEY`: Your API key from [resend.com](https://resend.com)
  - `CONTACT_TO_EMAIL`: `sales@palm-consult.com`
  - `CONTACT_FROM_EMAIL`: `Palm Consult Website <noreply@palm-consult.com>` (verify domain in Resend)
- **Option B — Formspree / Make / Zapier Webhook:**
  - `FORM_WEBHOOK_URL`: Your Formspree endpoint (e.g., `https://formspree.io/f/xxxxxxxx`) or webhook URL.

After adding environment variables, trigger a redeploy in Cloudflare Pages.

### 4. Connect Your Custom Domain (`palm-consult.com`)

1. In Cloudflare Pages → your project → **Custom domains** → **Set up a custom domain**.
2. Add both `www.palm-consult.com` and `palm-consult.com`.
3. Update only your web `CNAME` / `A` records (leaving `MX` and `TXT`/SPF/DKIM email records untouched so `sales@palm-consult.com` continues receiving email seamlessly).
4. Once SSL shows **Active** and you verify a test `/join` submission, you can safely cancel your Squarespace website subscription.
