# Dennis M B — Portfolio

A Next.js + Tailwind portfolio with a terminal/data-pipeline visual identity.

## 1. Before you run it

- Drop your resume PDF into `public/resume/Dennis_MB_Resume.pdf` (exact filename matters — it's linked from the homepage).
- Open `app/contact/page.tsx`:
  - Replace `YOUR_FORM_ID` with a real one from https://formspree.io (free — sign up, create a form, copy the ID, no backend needed).
  - Replace `your-email@example.com` with your real email.
  - Replace the `href="#"` LinkedIn link with your actual profile URL.
- Update GitHub links in `data/projects.ts` if you want each project linking to its specific repo instead of your profile.

## 2. Run locally

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## 3. Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/DennisMB5/portfolio.git
git push -u origin main
```

(Create the empty `portfolio` repo on GitHub first via the website, no README/license, so the push doesn't conflict.)

## 4. Deploy on Vercel (free)

1. Go to vercel.com → sign in with GitHub
2. Click "Add New Project" → select your `portfolio` repo
3. Leave all settings as default (Next.js is auto-detected) → Deploy
4. You'll get a live URL like `dennis-portfolio.vercel.app` in under 2 minutes

Every time you `git push` to `main`, Vercel auto-redeploys. No further cost, no credit card needed.

## 5. Optional: custom domain

In Vercel → Project → Settings → Domains, you can attach a custom domain
(e.g. from Namecheap/GoDaddy, ~$8-12/year) any time later — the free
`.vercel.app` subdomain works perfectly well until then.

## Structure

- `app/page.tsx` — homepage / hero
- `app/projects/page.tsx` — projects grid
- `app/projects/[slug]/page.tsx` — auto-generated detail page per project
- `data/projects.ts` — single source of truth; add a new object here to get
  a brand-new project page automatically
- `app/about/page.tsx`, `app/contact/page.tsx` — standalone pages
- `components/` — Nav, Footer, TerminalPanel (hero), ProjectCard
