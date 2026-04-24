import type { FavoriteItem, WatchHistoryEntry } from '@/types/tmdb';

const FAVORITES_KEY = 'dohaflix_favorites';
const RECENT_SEARCHES_KEY = 'dohaflix_recent_searches';
const WATCH_HISTORY_KEY = 'dohaflix_watch_history';
const MAX_RECENT_SEARCHES = 10;
const MAX_HISTORY = 40;

// ─── Favorites ─────────────────────────────────────────────────────────

export function getFavorites(): FavoriteItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function addFavorite(item: FavoriteItem): void {
  const favorites = getFavorites();
  if (!favorites.find((f) => f.id === item.id && f.media_type === item.media_type)) {
    favorites.unshift({ ...item, addedAt: Date.now() });
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }
}

export function removeFavorite(id: number, mediaType: 'movie' | 'tv' = 'movie'): void {
  const favorites = getFavorites().filter(
    (f) => !(f.id === id && f.media_type === mediaType)
  );
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

export function isFavorite(id: number, mediaType: 'movie' | 'tv' = 'movie'): boolean {
  return getFavorites().some((f) => f.id === id && f.media_type === mediaType);
}

export function toggleFavorite(item: FavoriteItem): boolean {
  if (isFavorite(item.id, item.media_type)) {
    removeFavorite(item.id, item.media_type);
    return false;
  } else {
    addFavorite(item);
    return true;
  }
}

// ─── Recent Searches ───────────────────────────────────────────────────

export function getRecentSearches(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(RECENT_SEARCHES_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function addRecentSearch(query: string): void {
  const trimmed = query.trim();
  if (!trimmed) return;
  let searches = getRecentSearches().filter((s) => s !== trimmed);
  searches.unshift(trimmed);
  searches = searches.slice(0, MAX_RECENT_SEARCHES);
  localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(searches));
}

export function removeRecentSearch(query: string): void {
  const searches = getRecentSearches().filter((s) => s !== query);
  localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(searches));
}

export function clearRecentSearches(): void {
  localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify([]));
}

// ─── Watch History ─────────────────────────────────────────────────────

export function getWatchHistory(): WatchHistoryEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(WATCH_HISTORY_KEY);
    if (!data) return [];
    const history = JSON.parse(data) as WatchHistoryEntry[];
    return history.sort((a, b) => b.watchedAt - a.watchedAt);
  } catch {
    return [];
  }
}

export function addToWatchHistory(entry: Omit<WatchHistoryEntry, 'watchedAt'>): void {
  let history = getWatchHistory().filter(
    (h) => !(h.id === entry.id && h.media_type === entry.media_type)
  );
  history.unshift({ ...entry, watchedAt: Date.now() });
  history = history.slice(0, MAX_HISTORY);
  localStorage.setItem(WATCH_HISTORY_KEY, JSON.stringify(history));
}

export function removeFromWatchHistory(id: number, mediaType: 'movie' | 'tv' = 'movie'): void {
  const history = getWatchHistory().filter(
    (h) => !(h.id === id && h.media_type === mediaType)
  );
  localStorage.setItem(WATCH_HISTORY_KEY, JSON.stringify(history));
}

export function clearWatchHistory(): void {
  localStorage.setItem(WATCH_HISTORY_KEY, JSON.stringify([]));
}

// ─── Vidrock URL Helpers ───────────────────────────────────────────────

export function getVidrockMovieUrl(tmdbId: number): string {
  return `https://vidrock.net/movie/${tmdbId}`;
}

export function getVidrockTVUrl(tmdbId: number, season: number, episode: number): string {
  return `https://vidrock.net/tv/${tmdbId}/${season}/${episode}`;
}
