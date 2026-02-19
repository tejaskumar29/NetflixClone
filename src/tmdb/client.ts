const TMDB_BASE_URL = 'https://api.themoviedb.org/3/'

function getApiKey(): string {
  const key = import.meta.env.VITE_TMDB_API_KEY as string | undefined
  if (!key) {
    throw new Error(
      'Missing VITE_TMDB_API_KEY. Create a .env.local file with VITE_TMDB_API_KEY=YOUR_TMDB_KEY',
    )
  }
  return key
}

export function tmdbImageUrl(
  path: string | null | undefined,
  size: 'original' | 'w500' | 'w342' = 'original',
) {
  if (!path) return ''
  return `https://image.tmdb.org/t/p/${size}${path}`
}

export async function tmdbGet<T>(
  pathWithQuery: string,
  options?: { signal?: AbortSignal },
): Promise<T> {
  const apiKey = getApiKey()
  const normalizedPath = pathWithQuery.startsWith('/')
    ? pathWithQuery.slice(1)
    : pathWithQuery

  const url = new URL(normalizedPath, TMDB_BASE_URL)
  url.searchParams.set('api_key', apiKey)

  console.log('[TMDB] Fetching', url.toString())

  const res = await fetch(url.toString(), { signal: options?.signal })
  const raw = await res.text().catch(() => '')

  if (!res.ok) {
    throw new Error(`TMDB request failed (${res.status}): ${raw || res.statusText}`)
  }

  try {
    return JSON.parse(raw) as T
  } catch (e) {
    console.error('[TMDB] Non-JSON response body', {
      url: url.toString(),
      snippet: raw.slice(0, 200),
    })
    throw new Error('TMDB returned a non-JSON response. See console for details.')
  }
}

