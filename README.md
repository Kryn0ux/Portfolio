# Kyle | Portfolio

Personal portfolio for **Kyle** —full-stack developer. Built with Nuxt 3, Vue 3, Tailwind CSS, TDesign, and Lenis smooth scroll. Dark midnight-aurora theme (sky + violet accents), projects, credentials, and contact.

**Live site (GitHub Pages):** [kryn0ux.github.io/Portfolio](https://kryn0ux.github.io/Portfolio/)

## Quick start (local)

```bash
npm install
npm run dev
```

Open **http://localhost:3000**.

**Content:** edit `app/data/site.js` and add images under `public/uploads/`. See **[CUSTOMIZE.md](./CUSTOMIZE.md)** for details.

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Local development |
| `npm run build` | Production build (SSR) |
| `npm run generate` | Static export for GitHub Pages |
| `npm run publish:pages` | Copy the generated site to the repo root for GitHub Pages |
| `npm run preview` | Preview production build |

## Deploy

Pushes to `main` run [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml): `nuxt generate` with `NUXT_APP_BASE_URL=/Portfolio/`, copy the static files to the repository root, then GitHub Pages.

GitHub Pages for this repo is a project site, so the published files must include `index.html` and `.nojekyll` at the root. The generated `_nuxt/`, `uploads/`, and HTML files at the repo root are the live site.

## Stack

- Nuxt 3 / Vue 3
- [TDesign Vue Next](https://tdesign.tencent.com/vue-next/overview)
- Tailwind CSS
- Lenis + scroll-reveal
