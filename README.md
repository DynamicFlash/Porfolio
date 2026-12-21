# Aldrin Fernandes — Portfolio

Static portfolio built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**, configured for deployment to **GitHub Pages**.

## Local Development

Requires **Node.js 20+** and **npm**.

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run lint
npm run build
npm run preview
```

The compiled static site is generated in `dist/`.

## Updating Content

All portfolio data (profile bio, skills, career highlights, work experience, projects, and education) is stored in [`src/data/portfolio.ts`](src/data/portfolio.ts).

## GitHub Pages Deployment

Pushes to `main` trigger [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). In your GitHub repository settings, ensure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**.
