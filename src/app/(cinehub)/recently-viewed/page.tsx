'use client';
import EmptyState from '@/components/sheared/EmptyState';
import MovieCard from '@/components/sheared/MovieCard';
import { IMovie } from '@/types/movie';
import { getRecentlyViewed } from '@/utils/recentlyViewed';
import { Clock } from 'lucide-react';
import { useEffect, useState } from 'react';

const RecentlyViewed = () => {
  const [movies, setMovies] = useState<IMovie[]>([]);

  useEffect(() => {
    const fetchRecentlyViewed = () => {
      setMovies(getRecentlyViewed());
    };

    fetchRecentlyViewed();

    window.addEventListener('recently_viewed_changed', fetchRecentlyViewed);
    return () => {
      window.removeEventListener(
        'recently_viewed_changed',
        fetchRecentlyViewed,
      );
    };
  }, []);

  return (
    <div className="bg-linear-to-b from-slate-800 to-slate-900 min-h-screen py-16">
      <div className="container">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center">
            <Clock className="w-6 h-6 text-primary-500" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Recently Viewed
            </h1>
            <p className="text-slate-400 mt-1">
              {movies.length} {movies.length === 1 ? 'movie' : 'movies'} viewed
              recently
            </p>
          </div>
        </div>

        {movies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <EmptyState
            type="recentlyViewed"
            actionLabel="Discover Movies"
            actionHref={'/'}
          />
        )}
      </div>
    </div>
  );
};

export default RecentlyViewed;
