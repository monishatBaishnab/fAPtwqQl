'use client';

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/shadcn/pagination';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/shadcn/select';
import EmptyState from '@/components/sheared/EmptyState';
import MovieCard from '@/components/sheared/MovieCard';
import MoviesGridSkeleton from '@/components/skeleton/MoviesGridSkeleton';
import { getGenres, getMoviesByGenre } from '@/service/movie.service';
import { DynamicRouteParams } from '@/types/global';
import { IGenre, IMovie } from '@/types/movie';
import { Clock } from 'lucide-react';
import { use, useCallback, useEffect, useState } from 'react';

const GenresMoviesPage = ({ params }: DynamicRouteParams) => {
  const { id: genreId } = use(params);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [movies, setMovies] = useState<IMovie[]>([]);
  const [sortBy, setSortBy] = useState('popularity.desc');
  const [genreName, setGenreName] = useState('Movies');
  const [totalResults, setTotalResults] = useState(0);

  const fetchMovies = useCallback(
    async (pageNumber = 1, sort = sortBy) => {
      setLoading(true);
      const data = await getMoviesByGenre({
        genreId,
        page: pageNumber,
        sortBy: sort,
      });

      setMovies(data.results);
      setPage(data.page);
      setTotalPages(Math.min(data.total_pages, 500)); // TMDB limit
      setTotalResults(data.total_results);
      setLoading(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [genreId, sortBy],
  );

  useEffect(() => {
    fetchMovies(page);
  }, [fetchMovies, page]);

  useEffect(() => {
    const fetchGenreName = async () => {
      const genres = await getGenres();
      const genre = genres.find((g: IGenre) => g.id.toString() === genreId);
      if (genre) {
        setGenreName(genre.name);
      }
    };
    fetchGenreName();
  }, [genreId]);

  const renderPaginationItems = () => {
    const items = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        items.push(
          <PaginationItem key={i}>
            <PaginationLink
              href="#"
              isActive={page === i}
              onClick={(e) => {
                e.preventDefault();
                setPage(i);
              }}
            >
              {i}
            </PaginationLink>
          </PaginationItem>,
        );
      }
    } else {
      // Always show first page
      items.push(
        <PaginationItem key={1}>
          <PaginationLink
            href="#"
            isActive={page === 1}
            onClick={(e) => {
              e.preventDefault();
              setPage(1);
            }}
          >
            1
          </PaginationLink>
        </PaginationItem>,
      );

      if (page > 3) {
        items.push(
          <PaginationItem key="ellipsis-start">
            <PaginationEllipsis />
          </PaginationItem>,
        );
      }

      // Show pages around current
      const start = Math.max(2, page - 1);
      const end = Math.min(totalPages - 1, page + 1);

      for (let i = start; i <= end; i++) {
        if (i === 1 || i === totalPages) continue;
        items.push(
          <PaginationItem key={i}>
            <PaginationLink
              href="#"
              isActive={page === i}
              onClick={(e) => {
                e.preventDefault();
                setPage(i);
              }}
            >
              {i}
            </PaginationLink>
          </PaginationItem>,
        );
      }

      if (page < totalPages - 2) {
        items.push(
          <PaginationItem key="ellipsis-end">
            <PaginationEllipsis />
          </PaginationItem>,
        );
      }

      // Always show last page
      items.push(
        <PaginationItem key={totalPages}>
          <PaginationLink
            href="#"
            isActive={page === totalPages}
            onClick={(e) => {
              e.preventDefault();
              setPage(totalPages);
            }}
          >
            {totalPages}
          </PaginationLink>
        </PaginationItem>,
      );
    }

    return items;
  };

  return (
    <div className="bg-linear-to-b from-slate-800 to-slate-900 min-h-screen py-16">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center text-primary-500">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-tight">
                {genreName} <span className="text-primary-500">Movies</span>
              </h1>
              <p className="text-slate-400 mt-1 flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                {totalResults.toLocaleString()} results found
              </p>
            </div>
          </div>
          <Select
            value={sortBy}
            onValueChange={(value) => {
              setSortBy(value);
              setPage(1);
            }}
          >
            <SelectTrigger className="w-[180px] bg-slate-900/50 border-slate-700 text-slate-200 backdrop-blur-sm">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-slate-700 text-slate-200">
              <SelectGroup>
                <SelectItem value="popularity.desc">Popularity</SelectItem>
                <SelectItem value="release_date.desc">Release Date</SelectItem>
                <SelectItem value="vote_average.desc">Vote Average</SelectItem>
                <SelectItem value="original_title.asc">Title A-Z</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        {loading ? (
          <MoviesGridSkeleton />
        ) : movies.length > 0 ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mb-16">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>

            {totalPages > 1 && (
              <Pagination className="mt-8">
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        if (page > 1) setPage(page - 1);
                      }}
                      className={
                        page === 1 ? 'pointer-events-none opacity-50' : ''
                      }
                    />
                  </PaginationItem>

                  {renderPaginationItems()}

                  <PaginationItem>
                    <PaginationNext
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        if (page < totalPages) setPage(page + 1);
                      }}
                      className={
                        page === totalPages
                          ? 'pointer-events-none opacity-50'
                          : ''
                      }
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            )}
          </>
        ) : (
          <EmptyState
            type="movie"
            actionLabel="Discover Movies"
            actionHref="/"
          />
        )}
      </div>
    </div>
  );
};

export default GenresMoviesPage;
