'use client';

import EmptyState from '@/components/sheared/EmptyState';
import MovieCard from '@/components/sheared/MovieCard';
import { IMovie } from '@/types/movie';
import { getWatchLater } from '@/utils/watchLater';
import { Heart } from 'lucide-react';
import { useEffect, useState } from 'react';

const WatchLaterPage = () => {
  const [movies, setMovies] = useState<IMovie[]>([]);

  useEffect(() => {
    const fetchWatchLater = () => {
      setMovies(getWatchLater());
    };

    fetchWatchLater();

    window.addEventListener('watch_later_changed', fetchWatchLater);
    return () => {
      window.removeEventListener('watch_later_changed', fetchWatchLater);
    };
  }, []);

  return (
    <div className="bg-linear-to-b from-slate-800 to-slate-900 min-h-screen py-16">
      <div className="container">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center">
            <Heart className="w-6 h-6 text-primary-500" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-tight">
              Watch <span className="text-primary-500">Later</span>
            </h1>
            <p className="text-slate-400 mt-1 flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
              {movies.length} {movies.length === 1 ? 'movie' : 'movies'} saved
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
            type="watchLater"
            title="Your watch later is empty"
            description="Explore our movies and save some for later!"
            actionLabel="Discover Movies"
            actionHref={'/'}
          />
        )}
      </div>
    </div>
  );
};

export default WatchLaterPage;
