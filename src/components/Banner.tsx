import { useEffect, useMemo, useState } from 'react'
import { tmdbGet, tmdbImageUrl } from '../tmdb/client'
import type { TMDBListResponse, TMDBMovie } from '../tmdb/types'

function titleFor(m: TMDBMovie) {
  return m.title ?? m.name ?? m.original_title ?? m.original_name ?? 'Untitled'
}

function truncate(s: string, n: number) {
  if (!s) return ''
  return s.length > n ? `${s.slice(0, n - 1)}…` : s
}

export default function Banner(props: {
  fetchUrl: string
  onSelect: (movie: TMDBMovie) => void
}) {
  const [movie, setMovie] = useState<TMDBMovie | null>(null)

  useEffect(() => {
    const ac = new AbortController()
    tmdbGet<TMDBListResponse<TMDBMovie>>(props.fetchUrl, { signal: ac.signal })
      .then((data) => {
        const results = data.results.filter((m) => m.backdrop_path || m.poster_path)
        const pick = results[Math.floor(Math.random() * Math.max(1, results.length))]
        setMovie(pick ?? null)
      })
      .catch((e) => {
        if (e?.name !== 'AbortError') console.error(e)
      })
    return () => ac.abort()
  }, [props.fetchUrl])

  const background = useMemo(() => {
    const img = tmdbImageUrl(movie?.backdrop_path ?? movie?.poster_path, 'original')
    return img ? `url("${img}")` : undefined
  }, [movie])

  return (
    <section className="relative h-[56vh] min-h-[420px] w-full">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: background }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/55 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />

      <div className="relative mx-auto flex h-full max-w-6xl items-end px-4 pb-16 pt-24">
        <div className="max-w-xl">
          <h1 className="text-4xl font-extrabold tracking-tight text-white drop-shadow sm:text-5xl">
            {movie ? titleFor(movie) : 'Loading…'}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
            {movie ? truncate(movie.overview, 170) : ' '}
          </p>
          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              className="rounded bg-white px-5 py-2 text-sm font-semibold text-black hover:bg-white/90 active:bg-white/80"
              onClick={() => movie && props.onSelect(movie)}
              disabled={!movie}
            >
              Play
            </button>
            <button
              type="button"
              className="rounded bg-white/20 px-5 py-2 text-sm font-semibold text-white ring-1 ring-white/25 hover:bg-white/25 active:bg-white/15"
              onClick={() => movie && props.onSelect(movie)}
              disabled={!movie}
            >
              More Info
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

