# Kole Tharun — Personal Portfolio Website

A clean, responsive personal portfolio built with **HTML5**, **CSS3**, **Vanilla JavaScript**, and **Vite** for campus placements, internships, and software engineering applications.

## Project Structure

```text
kole-tharun-portfolio/
├── index.html          # Main entry point (keep in root for Vite)
├── style.css           # Dark navy/charcoal theme & responsive layout
├── script.js           # Navigation, active section highlight, reveal & clipboard helper
├── favicon.svg         # KT monogram favicon (bundled by Vite)
├── profile.jpeg        # Hero profile photograph (bundled & fingerprinted by Vite)
├── resume.pdf          # Resume PDF (copied to dist/resume.pdf on build)
├── package.json        # Vite scripts & devDependencies
├── package-lock.json   # Locked dependency versions
├── vite.config.js      # Production build config (zero duplicate assets)
├── vercel.json         # Vercel deployment, security & caching headers
├── .gitignore          # Excludes node_modules/, dist/, logs & OS files
└── README.md
```

---

## Local Development

Requires [Node.js](https://nodejs.org/) 18 or newer.

```bash
npm install
npm run dev
```

To build and preview the production output locally:

```bash
npm run build
npm run preview
```

---

## Deployment on Vercel

1. Push the project folder to a GitHub repository (`node_modules/` and `dist/` are excluded automatically by `.gitignore`).
2. Sign in to [Vercel](https://vercel.com) with GitHub and click **Add New → Project**.
3. Import your repository. Vercel detects `vite.config.js` and `vercel.json` automatically:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.

### Caching & Asset Strategy

- `index.html` uses `max-age=0, must-revalidate` so visitors receive updates immediately after each deploy.
- `dist/assets/` contains strictly Vite's content-hashed outputs (`CSS`, `JS`, `profile-*.jpeg`, `favicon-*.svg`), cached with `max-age=31536000, immutable`.
- `resume.pdf` is copied cleanly to `dist/resume.pdf` (no duplicate copies) with `max-age=3600, must-revalidate`.
- All **Download Resume** buttons save it as `Kole_Tharun_Resume.pdf`.

---

## Maintaining Content

- **Profile photo:** Replace `profile.jpeg` in the project root with an optimized JPEG/WebP (`800 × 800 px` or similar, under ~200 KB) and rebuild.
- **Resume PDF:** Replace `resume.pdf` in the project root and rebuild.
- **External links & certificates:** Edit the corresponding `<a href="...">` tags directly in `index.html` (GitHub, LinkedIn, CodeAlpha certificate, ExcelR EdTech certificate, `mailto:`, `tel:`).
- **Contact section:** Uses a direct email connect panel (`mailto:` + copy-to-clipboard + quick subject shortcuts) so visitors never encounter a non-functional form. If you later register Formspree or EmailJS, you can add a form back with real credentials.
