# TMDB Netflix-Style Frontend

Frontend-only app that fetches movies from TMDB and renders a Netflix-style landing/browse page (hero banner + rows).

## Run locally

```bash
cd tmdb-netflix-frontend
npm install
npm run dev
```

Then open `http://localhost:5173/`.

## TMDB API key

The app reads your TMDB key from `.env.local`:

```bash
VITE_TMDB_API_KEY=YOUR_KEY_HERE
```

(`.env.local` is ignored by git via `*.local`.)

