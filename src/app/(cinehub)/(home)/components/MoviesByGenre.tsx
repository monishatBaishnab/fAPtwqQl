import Movies from '@/components/sheared/Movies';
import MoviesSkeleton from '@/components/skeleton/MoviesSkeleton';
import { getGenres, getMoviesByGenre } from '@/service/movie.service';
import { Suspense } from 'react';

const MoviesByGenre = async () => {
  const genres = await getGenres();

  return (
    <div className="space-y-10">
      {genres.map((genre) => (
        <Suspense fallback={<MoviesSkeleton />} key={genre.id}>
          <Movies
            genreId={genre.id}
            title={genre.name}
            moviesPromise={getMoviesByGenre({ genreId: genre.id })}
          />
        </Suspense>
      ))}
    </div>
  );
};

export default MoviesByGenre;
