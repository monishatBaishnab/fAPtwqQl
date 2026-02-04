'use client';

import { TMDB_IMAGE_URL } from '@/config';
import { searchMovies } from '@/service/movie.service';
import { IMovie } from '@/types/movie';
import { Loader2, Search, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Dialog, DialogContent } from '../shadcn/dialog';
import { Input } from '../shadcn/input';
import EmptyState from './EmptyState';

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function SearchModal({ open, onOpenChange }: Props) {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [movies, setMovies] = useState<IMovie[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 500);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (!open) {
      setTimeout(() => {
        setQuery('');
        setMovies([]);
      }, 200);
    }
  }, [open]);

  useEffect(() => {
    const fetchSearchResults = async () => {
      if (!debouncedQuery.trim()) {
        setMovies([]);
        return;
      }

      setLoading(true);
      try {
        const results = await searchMovies(debouncedQuery);
        setMovies(results || []);
      } catch (error) {
        console.error('Search failed:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
  }, [debouncedQuery]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-w-[700px]! p-0 gap-0 bg-slate-900 border-slate-700 h-[80vh] overflow-hidden"
      >
        {/* Search Input */}
        <div className="p-6 border-b border-slate-700 h-[108px]">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              autoFocus
              type="text"
              value={query}
              placeholder="Search for movies..."
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-12 pr-12 py-6 h-14 bg-slate-800 border-slate-700 text-white text-lg placeholder:text-slate-500 rounded-xl focus:ring-0!"
            />
            {loading ? (
              <div className="absolute right-12 top-1/2 -translate-y-1/2 p-1">
                <Loader2 className="w-5 h-5 text-primary-500 animate-spin" />
              </div>
            ) : query ? (
              <button
                onClick={() => setQuery('')}
                className="cursor-pointer absolute right-4 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            ) : null}
          </div>
        </div>

        {/* Results */}
        <div className="overflow-y-auto h-[calc(80vh-120px)]">
          {!debouncedQuery ? (
            <div className="p-12 text-center flex flex-col justify-center h-full">
              <Search className="w-16 h-16 text-slate-700 mx-auto mb-4" />
              <p className="text-slate-400 text-lg">
                Start typing to search for movies
              </p>
              <p className="text-slate-600 text-sm mt-2">
                Try searching for &quot;Matrix&quot; or &quot;Inception&quot;
              </p>
            </div>
          ) : loading && movies.length === 0 ? (
            <div className="p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="space-y-3">
                  <div className="aspect-2/3 w-full rounded-lg bg-slate-800 animate-pulse" />
                  <div className="space-y-2 px-1">
                    <div className="h-3 w-3/4 bg-slate-800 rounded animate-pulse" />
                    <div className="h-2 w-1/2 bg-slate-800 rounded animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          ) : movies.length > 0 ? (
            <div className="p-4">
              <p className="text-slate-400 text-sm mb-4 px-2">
                {movies.length} {movies.length === 1 ? 'result' : 'results'} for
                &quot;{debouncedQuery}&quot;
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {movies.map((movie) => {
                  return (
                    <Link
                      key={movie.id}
                      href={`/movies/${movie.id}`}
                      onClick={() => onOpenChange(false)}
                      className="group relative block"
                    >
                      <div className="relative aspect-2/3 rounded-lg overflow-hidden bg-slate-800 ring-2 ring-transparent group-hover:ring-primary-500 transition-all">
                        <Image
                          width={342}
                          height={513}
                          alt={movie.title}
                          src={
                            movie.poster_path
                              ? `${TMDB_IMAGE_URL}/w342${movie.poster_path}`
                              : '/movie-src-placeholder.jpg'
                          }
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                        <div className="absolute bottom-0 left-0 right-0 p-3">
                          <h3 className="font-semibold text-white text-sm line-clamp-2 leading-tight">
                            {movie.title}
                          </h3>
                          <p className="text-xs text-slate-400 mt-1">
                            {movie.release_date
                              ? new Date(movie.release_date).getFullYear()
                              : ''}
                          </p>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="p-12 flex flex-col justify-center h-full">
              <EmptyState
                type="search"
                title={`No results for "${debouncedQuery}"`}
                description="Try searching with different keywords"
              />
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
