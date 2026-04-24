import type {
  TMDBMovie,
  TMDBMovieDetails,
  TMDBTVShow,
  TMDBTVDetails,
  TMDBSeasonDetails,
  TMDBCredits,
  TMDBVideosResponse,
  TMDBPaginatedResponse,
  TMDBGenresResponse,
  TMDBImages,
  TMDBMultiSearchResult,
} from '@/types/tmdb';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = process.env.TMDB_API_KEY!;

async function tmdbFetch<T>(
  endpoint: string,
  params: Record<string, string> = {},
  revalidate: number = 3600
): Promise<T> {
  const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
  url.searchParams.set('api_key', API_KEY);
  url.searchParams.set('language', 'en-US');

  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });

  const res = await fetch(url.toString(), {
    next: { revalidate },
  });

  if (!res.ok) {
    throw new Error(`TMDB API error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

// ═══════════════════════════════════════════════════════════════════════
// MOVIES
// ═══════════════════════════════════════════════════════════════════════

export async function getTrendingMovies(
  timeWindow: 'day' | 'week' = 'day'
): Promise<TMDBPaginatedResponse<TMDBMovie>> {
  return tmdbFetch(`/trending/movie/${timeWindow}`, {}, 1800);
}

export async function getPopularMovies(
  page: number = 1
): Promise<TMDBPaginatedResponse<TMDBMovie>> {
  return tmdbFetch('/movie/popular', { page: String(page) });
}

export async function getTopRatedMovies(
  page: number = 1
): Promise<TMDBPaginatedResponse<TMDBMovie>> {
  return tmdbFetch('/movie/top_rated', { page: String(page) });
}

export async function getUpcomingMovies(
  page: number = 1
): Promise<TMDBPaginatedResponse<TMDBMovie>> {
  return tmdbFetch('/movie/upcoming', { page: String(page) });
}

export async function getNowPlayingMovies(
  page: number = 1
): Promise<TMDBPaginatedResponse<TMDBMovie>> {
  return tmdbFetch('/movie/now_playing', { page: String(page) });
}

export async function searchMovies(
  query: string,
  page: number = 1
): Promise<TMDBPaginatedResponse<TMDBMovie>> {
  return tmdbFetch('/search/movie', { query, page: String(page) }, 600);
}

export async function getMovieDetails(id: number): Promise<TMDBMovieDetails> {
  return tmdbFetch(`/movie/${id}`, {}, 3600);
}

export async function getMovieCredits(id: number): Promise<TMDBCredits> {
  return tmdbFetch(`/movie/${id}/credits`, {}, 86400);
}

export async function getMovieVideos(id: number): Promise<TMDBVideosResponse> {
  return tmdbFetch(`/movie/${id}/videos`, {}, 86400);
}

export async function getMovieImages(id: number): Promise<TMDBImages> {
  return tmdbFetch(`/movie/${id}/images`, { include_image_language: 'en,null' }, 86400);
}

export async function getSimilarMovies(
  id: number, page: number = 1
): Promise<TMDBPaginatedResponse<TMDBMovie>> {
  return tmdbFetch(`/movie/${id}/similar`, { page: String(page) });
}

export async function getMovieRecommendations(
  id: number, page: number = 1
): Promise<TMDBPaginatedResponse<TMDBMovie>> {
  return tmdbFetch(`/movie/${id}/recommendations`, { page: String(page) });
}

export async function getGenres(): Promise<TMDBGenresResponse> {
  return tmdbFetch('/genre/movie/list', {}, 86400);
}

export async function discoverMoviesByGenre(
  genreId: number, sortBy: string = 'popularity.desc', page: number = 1
): Promise<TMDBPaginatedResponse<TMDBMovie>> {
  return tmdbFetch('/discover/movie', {
    with_genres: String(genreId),
    sort_by: sortBy,
    page: String(page),
    'vote_count.gte': '50',
  });
}

// ═══════════════════════════════════════════════════════════════════════
// TV SERIES
// ═══════════════════════════════════════════════════════════════════════

export async function getTrendingTV(
  timeWindow: 'day' | 'week' = 'day'
): Promise<TMDBPaginatedResponse<TMDBTVShow>> {
  return tmdbFetch(`/trending/tv/${timeWindow}`, {}, 1800);
}

export async function getPopularTV(
  page: number = 1
): Promise<TMDBPaginatedResponse<TMDBTVShow>> {
  return tmdbFetch('/tv/popular', { page: String(page) });
}

export async function getTopRatedTV(
  page: number = 1
): Promise<TMDBPaginatedResponse<TMDBTVShow>> {
  return tmdbFetch('/tv/top_rated', { page: String(page) });
}

export async function getAiringTodayTV(
  page: number = 1
): Promise<TMDBPaginatedResponse<TMDBTVShow>> {
  return tmdbFetch('/tv/airing_today', { page: String(page) });
}

export async function searchTV(
  query: string, page: number = 1
): Promise<TMDBPaginatedResponse<TMDBTVShow>> {
  return tmdbFetch('/search/tv', { query, page: String(page) }, 600);
}

export async function searchMulti(
  query: string, page: number = 1
): Promise<TMDBPaginatedResponse<TMDBMultiSearchResult>> {
  return tmdbFetch('/search/multi', { query, page: String(page) }, 600);
}

export async function getTVDetails(id: number): Promise<TMDBTVDetails> {
  return tmdbFetch(`/tv/${id}`, {}, 3600);
}

export async function getTVCredits(id: number): Promise<TMDBCredits> {
  return tmdbFetch(`/tv/${id}/credits`, {}, 86400);
}

export async function getTVVideos(id: number): Promise<TMDBVideosResponse> {
  return tmdbFetch(`/tv/${id}/videos`, {}, 86400);
}

export async function getTVRecommendations(
  id: number, page: number = 1
): Promise<TMDBPaginatedResponse<TMDBTVShow>> {
  return tmdbFetch(`/tv/${id}/recommendations`, { page: String(page) });
}

export async function getSimilarTV(
  id: number, page: number = 1
): Promise<TMDBPaginatedResponse<TMDBTVShow>> {
  return tmdbFetch(`/tv/${id}/similar`, { page: String(page) });
}

export async function getTVSeasonDetails(
  tvId: number, seasonNumber: number
): Promise<TMDBSeasonDetails> {
  return tmdbFetch(`/tv/${tvId}/season/${seasonNumber}`, {}, 3600);
}

export async function getTVGenres(): Promise<TMDBGenresResponse> {
  return tmdbFetch('/genre/tv/list', {}, 86400);
}

// ═══════════════════════════════════════════════════════════════════════
// ANIME (TV filtered by Animation genre = 16)
// ═══════════════════════════════════════════════════════════════════════

export async function getTrendingAnime(
  page: number = 1
): Promise<TMDBPaginatedResponse<TMDBTVShow>> {
  return tmdbFetch('/discover/tv', {
    with_genres: '16',
    sort_by: 'popularity.desc',
    page: String(page),
    with_original_language: 'ja',
  }, 1800);
}

export async function getPopularAnime(
  page: number = 1
): Promise<TMDBPaginatedResponse<TMDBTVShow>> {
  return tmdbFetch('/discover/tv', {
    with_genres: '16',
    sort_by: 'popularity.desc',
    page: String(page),
    with_original_language: 'ja',
    'vote_count.gte': '100',
  });
}

export async function getTopRatedAnime(
  page: number = 1
): Promise<TMDBPaginatedResponse<TMDBTVShow>> {
  return tmdbFetch('/discover/tv', {
    with_genres: '16',
    sort_by: 'vote_average.desc',
    page: String(page),
    with_original_language: 'ja',
    'vote_count.gte': '200',
  });
}

// ═══════════════════════════════════════════════════════════════════════
// IMAGE URL HELPERS
// ═══════════════════════════════════════════════════════════════════════

const IMAGE_BASE = process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p';

export function getPosterUrl(path: string | null, size: 'w185' | 'w342' | 'w500' | 'w780' | 'original' = 'w500'): string {
  if (!path) return '/no-poster.svg';
  return `${IMAGE_BASE}/${size}${path}`;
}

export function getBackdropUrl(path: string | null, size: 'w300' | 'w780' | 'w1280' | 'original' = 'w1280'): string {
  if (!path) return '';
  return `${IMAGE_BASE}/${size}${path}`;
}

export function getProfileUrl(path: string | null, size: 'w45' | 'w185' | 'h632' | 'original' = 'w185'): string {
  if (!path) return '/no-avatar.svg';
  return `${IMAGE_BASE}/${size}${path}`;
}

export function getStillUrl(path: string | null, size: 'w185' | 'w300' | 'original' = 'w300'): string {
  if (!path) return '';
  return `${IMAGE_BASE}/${size}${path}`;
}
