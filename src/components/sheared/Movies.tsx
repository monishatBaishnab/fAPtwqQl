'use client';
import { SEARCH_MOVIES } from '@/data/movies';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useRef } from 'react';
import { Button } from '../shadcn/button';
import MovieCard from './MovieCard';

type Props = {
  title: string;
  genreId: number;
  showViewAll?: boolean;
};

export default function Movies({ title, genreId, showViewAll = true }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (!SEARCH_MOVIES || SEARCH_MOVIES.length === 0) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative group/row">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl md:text-2xl font-bold text-white">{title}</h2>
        {showViewAll && genreId && (
          <Link
            href="/"
            className="text-primary-400 hover:text-primary-300 text-sm font-medium transition-colors"
          >
            View All →
          </Link>
        )}
      </div>

      <div className="relative">
        {/* Scroll Buttons */}
        <Button
          size="icon"
          variant="ghost"
          onClick={() => scroll('left')}
          className="cursor-pointer absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/80 text-white rounded-full opacity-0 group-hover/row:opacity-100 transition-opacity -translate-x-2"
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>

        <Button
          size="icon"
          variant="ghost"
          onClick={() => scroll('right')}
          className="cursor-pointer absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/80 text-white rounded-full opacity-0 group-hover/row:opacity-100 transition-opacity translate-x-2"
        >
          <ChevronRight className="w-6 h-6" />
        </Button>

        {/* Movie Cards */}
        <div
          ref={scrollRef}
          style={{ scrollSnapType: 'x mandatory' }}
          className="flex gap-4 overflow-x-auto hide-scrollbar pb-4 -mx-4 px-4"
        >
          {SEARCH_MOVIES.map((movie) => (
            <div
              key={movie.id}
              style={{ scrollSnapAlign: 'start' }}
              className="shrink-0 w-[160px] md:w-[180px]"
            >
              <MovieCard />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
