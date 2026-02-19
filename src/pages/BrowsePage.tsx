import { useMemo, useState } from 'react'
import Banner from '../components/Banner'
import MovieModal from '../components/MovieModal'
import Navbar from '../components/Navbar'
import Row from '../components/Row'
import { requests } from '../tmdb/requests'
import type { TMDBMovie } from '../tmdb/types'

export default function BrowsePage() {
  const [selected, setSelected] = useState<TMDBMovie | null>(null)

  const rows = useMemo(
    () => [
      { title: 'Trending Now', url: requests.trending },
      { title: 'Top Rated', url: requests.topRated },
      { title: 'Action Movies', url: requests.actionMovies },
      { title: 'Comedy Movies', url: requests.comedyMovies },
      { title: 'Horror Movies', url: requests.horrorMovies },
      { title: 'Romance Movies', url: requests.romanceMovies },
      { title: 'Documentaries', url: requests.documentaries },
    ],
    [],
  )

  return (
    <div className="min-h-screen bg-[#111]">
      <Navbar />

      <main className="pb-16">
        <Banner fetchUrl={requests.trending} onSelect={setSelected} />

        <div className="mx-auto max-w-6xl px-0">
          <div className="-mt-10 px-0">
            {rows.map((r, idx) => (
              <Row
                key={r.title}
                title={r.title}
                fetchUrl={r.url}
                isLarge={idx === 0}
                onSelect={setSelected}
              />
            ))}
          </div>
        </div>
      </main>

      {selected ? <MovieModal movie={selected} onClose={() => setSelected(null)} /> : null}
    </div>
  )
}

