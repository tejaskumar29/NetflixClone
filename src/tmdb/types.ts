export type TMDBMovie = {
  id: number
  title?: string
  name?: string
  original_title?: string
  original_name?: string
  overview: string
  backdrop_path: string | null
  poster_path: string | null
  media_type?: 'movie' | 'tv'
  vote_average?: number
  release_date?: string
  first_air_date?: string
}

export type TMDBListResponse<T> = {
  page: number
  results: T[]
  total_pages: number
  total_results: number
}

