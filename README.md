# Escorts Hub Noida

Static React 19 + TypeScript + Vite web application serving pre-rendered SEO guides, verified companion listings, and 18 locality hubs for Noida & NCR (`https://wenoidaescorts.com/`).

## Tech Stack
- React 19 + TypeScript + React Router
- Tailwind CSS + Vite 6
- Build-time SSG prerendering (`scripts/prerender.cjs`), sitemap & feed generation (`scripts/generateSitemap.cjs`)
- Cloudflare Static Assets (`wrangler.jsonc`)

## Commands
| Step | Command | Notes |
|------|---------|-------|
| Install dependencies | `npm install` | Requires Node 18+ |
| Start dev server | `npm run dev` | Local development server |
| Type-check | `npx tsc --noEmit` | Verify strict TypeScript |
| Production build | `npm run build` | Generates sitemaps, builds `dist/`, and prerenders all routes |
| Preview production build | `npm run preview` | Serves compiled static `dist/` locally |
