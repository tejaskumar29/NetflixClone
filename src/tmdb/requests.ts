export const requests = {
  trending: '/trending/all/week?language=en-US',
  topRated: '/movie/top_rated?language=en-US',
  actionMovies: '/discover/movie?language=en-US&with_genres=28',
  comedyMovies: '/discover/movie?language=en-US&with_genres=35',
  horrorMovies: '/discover/movie?language=en-US&with_genres=27',
  romanceMovies: '/discover/movie?language=en-US&with_genres=10749',
  documentaries: '/discover/movie?language=en-US&with_genres=99',
} as const

