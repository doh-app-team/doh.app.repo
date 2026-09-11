# my-svelte-app

The Doh App frontend, built with [SvelteKit](https://svelte.dev/docs/kit).

## Getting started

Install dependencies and start the dev server:

```bash
cd my-svelte-app
npm install
npm run dev -- --open
```

## Useful scripts

- `npm run dev` — start the dev server
- `npm run build` — build for production
- `npm run preview` — preview the production build locally
- `npm run check` — type-check the project
- `npm run lint` — lint with ESLint
- `npm run format` — format with Prettier

## Deploying

This project uses [`@sveltejs/adapter-auto`](https://svelte.dev/docs/kit/adapter-auto), which
automatically detects common deployment targets (Vercel, Netlify, Cloudflare Pages, etc.) at
build time — no config needed until you pick a host. Once you know where this will be hosted
long-term, swap in the matching adapter (e.g. `adapter-static`, `adapter-node`) in
`svelte.config.js` for more control.

## CI

`.github/workflows/ci.yml` runs lint, type-check, and build on every push/PR that touches this
folder.
