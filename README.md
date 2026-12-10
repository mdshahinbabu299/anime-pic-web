# 🌸 AnimePic — Discover Your Anime World.

A premium anime wallpaper discovery frontend, powered by the live [AnimePicAPI](https://anime-pic-api-production.up.railway.app/) on Railway. Built with React, TypeScript, Vite, and Tailwind CSS. Deploys as a static site to Cloudflare Pages.

## Pages

- **Home** — hero, trending characters, popular wallpapers, random discovery
- **Explore** — filterable masonry gallery (quality / gender / sort), infinite scroll + load more
- **Characters** — searchable character catalog (AniList favourites, pool counts)
- **Character Details** — character info + paginated gallery with quality filters
- **Favorites** — LocalStorage-backed, no account needed
- **Image Preview** — full-screen lightbox (download, share, copy URL, source link)
- **404** — friendly not-found page

## Development

```bash
pnpm install
pnpm dev
```

Environment (optional — defaults to the live API):

```bash
cp .env.example .env
```

- `VITE_API_BASE_URL` — AnimePicAPI base URL (default: `https://anime-pic-api-production.up.railway.app`)

## Build

```bash
pnpm build   # typechecks then outputs to dist/
pnpm preview # serve the production build locally
```

## Deploy to Cloudflare Pages

1. Push this repository to GitHub.
2. In Cloudflare Pages: **Create project → Connect to Git →** select this repo.
3. Build settings:
   - **Framework preset:** Vite
   - **Build command:** `pnpm build`
   - **Build output directory:** `dist`
4. Environment variables (optional): `VITE_API_BASE_URL = https://anime-pic-api-production.up.railway.app`
5. Deploy. SPA routing is handled by `public/_redirects` (`/* → /index.html 200`).

## Architecture

```
src/
  api/        client (cache + retry + dedupe), characters, endpoints
  components/ layout, gallery (masonry, cards), preview (lightbox), characters, common
  hooks/      useImages, useCharacters, useFavorites, useDebounce
  pages/      Home, Explore, Characters, CharacterDetails, Favorites, ImagePreview, NotFound
  types/      API response interfaces (matched to live API responses)
  utils/      image quality tiers, proxy URL handling, LocalStorage
  styles/     Tailwind entry
```

Quality badges are computed from real image dimensions (4K ≥ 3840, 2K ≥ 2560, FHD ≥ 1920), never from labels. When the API's `meta.relaxed` is true, the gallery shows a notice that the requested tier could not be fully satisfied.

Image loading uses the provider URL first, with the allowlisted AnimePicAPI proxy (`/api/v1/img?u=…`) as fallback for hotlink-blocked hosts.

## Attribution

All images belong to their respective creators and providers (wallhaven, konachan.net, safebooru, yandere, nekosapi, nekosbest, picre) and are served live by AnimePicAPI. AnimePic does not claim ownership of any artwork.
