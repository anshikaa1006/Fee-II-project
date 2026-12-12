# Environment and deployment

## Application configuration

The current frontend requires no environment variables. Event data is fetched from the static `public/movies.json`, `public/concerts.json`, and `public/comedy.json` files; images and icons are also served from `public/`. No `.env.example` is needed until a real public configuration value is introduced.

Vite's `VITE_` variables are included in browser code and must never contain private keys, passwords, or other secrets. Future API integrations should use only genuinely public configuration in the frontend and keep credentials on a trusted server.

## Development and production

- `npm run dev` starts Vite's development server with hot module replacement and serves files from `public/` at the site root.
- `npm run build` creates the optimized static site in `dist/`.
- `npm run preview` serves the production build locally for smoke testing.

The production build uses the same root-relative JSON and asset paths. It needs no backend or database.

## Vercel

`vercel.json` selects Vite, builds with `npm run build`, publishes `dist/`, and rewrites SPA routes to `index.html` so direct React Router URLs and refreshes work. No Vercel environment variables are currently required. Use Node.js 22.x (22.12 or later) to satisfy the installed Vite version.
