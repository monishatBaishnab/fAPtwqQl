import { IMovie } from '@/types/movie';

const RECENTLY_VIEWED_KEY = 'recently_viewed_movies';
const MAX_ITEMS = 20;

export const getRecentlyViewed = (): IMovie[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(RECENTLY_VIEWED_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const addRecentlyViewed = (movie: IMovie) => {
  if (typeof window === 'undefined') return;

  const current = getRecentlyViewed();
  const filtered = current.filter((m) => m.id !== movie.id);
  const updated = [movie, ...filtered].slice(0, MAX_ITEMS);

  localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(updated));
  // Dispatch a custom event so other components can listen for changes
  window.dispatchEvent(new Event('recently_viewed_changed'));
};
