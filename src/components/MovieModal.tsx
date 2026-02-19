import { useEffect } from 'react'
import { tmdbImageUrl } from '../tmdb/client'
import type { TMDBMovie } from '../tmdb/types'

function titleFor(m: TMDBMovie) {
  return m.title ?? m.name ?? m.original_title ?? m.original_name ?? 'Untitled'
}

function dateFor(m: TMDBMovie) {
  return m.release_date ?? m.first_air_date ?? ''
}

export default function MovieModal(props: {
  movie: TMDBMovie
  onClose: () => void
}) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') props.onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [props])

  const bg = tmdbImageUrl(props.movie.backdrop_path ?? props.movie.poster_path, 'original')
  const poster = tmdbImageUrl(props.movie.poster_path, 'w500')
  const vote =
    typeof props.movie.vote_average === 'number'
      ? `${props.movie.vote_average.toFixed(1)} / 10`
      : ''
  const date = dateFor(props.movie)

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) props.onClose()
      }}
    >
      <div className="w-full max-w-3xl overflow-hidden rounded-lg bg-neutral-900 shadow-2xl ring-1 ring-white/10">
        <div className="relative h-72 w-full bg-black">
          {bg && (
            <img
              src={bg}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-95"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/30 to-black/20" />
          <button
            type="button"
            className="absolute right-3 top-3 rounded-full bg-black/60 px-3 py-1.5 text-sm font-semibold text-white ring-1 ring-white/20 hover:bg-black/70"
            onClick={props.onClose}
          >
            Close
          </button>
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-2xl font-extrabold tracking-tight text-white">
              {titleFor(props.movie)}
            </h3>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/80">
              {vote ? <span className="font-semibold text-green-400">{vote}</span> : null}
              {date ? <span>{date}</span> : null}
              {props.movie.media_type ? <span className="uppercase">{props.movie.media_type}</span> : null}
            </div>
          </div>
        </div>

        <div className="grid gap-6 p-5 sm:grid-cols-[160px_1fr]">
          <div className="hidden sm:block">
            {poster ? (
              <img
                src={poster}
                alt={titleFor(props.movie)}
                className="w-full rounded bg-white/5 ring-1 ring-white/10"
                loading="lazy"
              />
            ) : (
              <div className="flex h-56 items-center justify-center rounded bg-white/5 text-xs text-white/60 ring-1 ring-white/10">
                No poster
              </div>
            )}
          </div>
          <div>
            <p className="text-sm leading-relaxed text-white/85">
              {props.movie.overview || 'No overview available.'}
            </p>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                className="rounded bg-white px-5 py-2 text-sm font-semibold text-black hover:bg-white/90 active:bg-white/80"
                onClick={props.onClose}
              >
                Play
              </button>
              <button
                type="button"
                className="rounded bg-white/20 px-5 py-2 text-sm font-semibold text-white ring-1 ring-white/25 hover:bg-white/25 active:bg-white/15"
                onClick={props.onClose}
              >
                Add to My List
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

