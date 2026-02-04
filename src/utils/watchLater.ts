import { IMovie } from '@/types/movie';

const WATCH_LATER_KEY = 'watch_later_movies';

export const getWatchLater = (): IMovie[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(WATCH_LATER_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const isInWatchLater = (movieId: number): boolean => {
  const current = getWatchLater();
  return current.some((m) => m.id === movieId);
};

export const toggleWatchLater = (movie: IMovie) => {
  if (typeof window === 'undefined') return;

  const current = getWatchLater();
  const isAlreadyAdded = current.some((m) => m.id === movie.id);

  let updated;
  if (isAlreadyAdded) {
    updated = current.filter((m) => m.id !== movie.id);
  } else {
    updated = [movie, ...current];
  }

  localStorage.setItem(WATCH_LATER_KEY, JSON.stringify(updated));
  window.dispatchEvent(new Event('watch_later_changed'));
};
