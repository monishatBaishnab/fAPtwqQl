'use client';
import { SEARCH_MOVIES } from '@/data/movies';
import { Search, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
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

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (!open) {
      setTimeout(() => setQuery(''), 200);
    }
  }, [open]);

  const searchResults = useMemo(() => {
    if (!debouncedQuery) return [];

    const searchLower = debouncedQuery.toLowerCase();
    return SEARCH_MOVIES.filter((movie) =>
      movie.title.toLowerCase().includes(searchLower),
    )
      .sort((a, b) => b.popularity - a.popularity)
      .slice(0, 12);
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
            {query && (
              <button
                onClick={() => setQuery('')}
                className="cursor-pointer absolute right-4 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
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
          ) : searchResults.length > 0 ? (
            <div className="p-4">
              <p className="text-slate-400 text-sm mb-4 px-2">
                {searchResults.length}{' '}
                {searchResults.length === 1 ? 'result' : 'results'} for &quot;
                {debouncedQuery}&quot;
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {searchResults.map((movie) => {
                  return (
                    <Link
                      key={movie.id}
                      href="/"
                      onClick={() => onOpenChange(false)}
                      className="group relative block"
                    >
                      <div className="relative aspect-2/3 rounded-lg overflow-hidden bg-slate-800 ring-2 ring-transparent group-hover:ring-primary-500 transition-all">
                        <Image
                          width={342}
                          height={513}
                          alt={movie.title}
                          src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=342&h=513&fit=crop"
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
