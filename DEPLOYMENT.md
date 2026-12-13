# Vercel deployment

## Current deployment

| Setting | Value |
| --- | --- |
| Platform | Vercel |
| Plan | Hobby |
| Project | `vibe-pe-iii` |
| Deployment method | Vercel CLI |
| Deployment status | Ready |
| Automatic Git deployment | Disabled |
| Live URL | [https://vibe-pe-iii.vercel.app](https://vibe-pe-iii.vercel.app) |
| Hosted Node.js version | 26.x |
| Recommended reproducible local Node.js version | 22.x (22.12 or later) |
| Required environment variables | None |

The hosted Node.js version is recorded as deployment information. This documentation does not change it or trigger a deployment.

## Build and routing configuration

[vercel.json](./vercel.json) configures Vercel to:

- Detect the Vite framework.
- Build with `npm run build`.
- Publish the generated `dist/` directory.
- Rewrite all application paths to `/index.html` so the React single-page application can resolve direct nested-route visits and refreshes.

No environment variables are required. The application loads event catalogs from static JSON files in `public/`.

## Manual redeployment

Automatic Git deployments are disabled. To deploy a new version, run the Vercel CLI manually from the repository root after reviewing the target project and confirming that the production deployment is intended:

```bash
npm ci
npm run lint
npm test -- --runInBand
npm run build
vercel login
vercel link --project vibe-pe-iii
vercel --prod
```

If the Vercel CLI is not installed, install it using the documented Vercel CLI installation process before running the commands above. Confirm the linked account and project before deployment; `vercel --prod` publishes to production.

The local Vite recommendation is Node.js 22.x (22.12 or later) for reproducible builds. The hosted deployment is currently on Node.js 26.x; changing that hosted runtime is outside the scope of this guide.
