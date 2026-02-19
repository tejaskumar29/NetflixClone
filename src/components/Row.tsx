import { useEffect, useMemo, useState } from 'react'
import { tmdbGet, tmdbImageUrl } from '../tmdb/client'
import type { TMDBListResponse, TMDBMovie } from '../tmdb/types'

function titleFor(m: TMDBMovie) {
  return m.title ?? m.name ?? m.original_title ?? m.original_name ?? 'Untitled'
}

export default function Row(props: {
  title: string
  fetchUrl: string
  isLarge?: boolean
  onSelect: (movie: TMDBMovie) => void
}) {
  const [movies, setMovies] = useState<TMDBMovie[]>([])

  useEffect(() => {
    const ac = new AbortController()
    tmdbGet<TMDBListResponse<TMDBMovie>>(props.fetchUrl, { signal: ac.signal })
      .then((data) => setMovies(data.results))
      .catch((e) => {
        if (e?.name !== 'AbortError') console.error(e)
      })
    return () => ac.abort()
  }, [props.fetchUrl])

  const posterSize = props.isLarge ? 'w342' : 'w342'
  const heightClass = props.isLarge ? 'h-[220px]' : 'h-[140px]'

  const visible = useMemo(
    () => movies.filter((m) => (props.isLarge ? m.poster_path : m.backdrop_path || m.poster_path)),
    [movies, props.isLarge],
  )

  return (
    <section className="mt-6">
      <h2 className="mb-2 px-4 text-base font-bold tracking-wide text-white sm:px-0">
        {props.title}
      </h2>
      <div className="relative">
        <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-2 sm:px-0">
          {visible.map((m) => {
            const img = tmdbImageUrl(
              props.isLarge ? m.poster_path : m.backdrop_path ?? m.poster_path,
              posterSize,
            )
            return (
              <button
                key={m.id}
                type="button"
                className={`group relative shrink-0 overflow-hidden rounded ${heightClass} aspect-[16/9] bg-white/5 ring-1 ring-white/10 transition hover:scale-[1.06] hover:ring-white/25 active:scale-[1.02] ${
                  props.isLarge ? 'aspect-[2/3]' : ''
                }`}
                onClick={() => props.onSelect(m)}
                title={titleFor(m)}
              >
                {img ? (
                  <img
                    src={img}
                    alt={titleFor(m)}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs text-white/60">
                    No image
                  </div>
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0 opacity-0 transition group-hover:opacity-100" />
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

