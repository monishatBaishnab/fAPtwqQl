import MovieDetailsContent from '@/components/sheared/MovieDetailsContent';
import Movies from '@/components/sheared/Movies';
import MovieDetailsSkeleton from '@/components/skeleton/MovieDetailsSkeleton';
import MoviesSkeleton from '@/components/skeleton/MoviesSkeleton';
import { getRelatedMovies } from '@/service/movie.service';
import { DynamicRouteParams } from '@/types/global';
import { Suspense } from 'react';

const MovieDetails = async ({ params }: DynamicRouteParams) => {
  return (
    <>
      <Suspense fallback={<MovieDetailsSkeleton />}>
        <MovieDetailsContent params={params} />
      </Suspense>
      <div className="mb-16">
        <Suspense fallback={<MoviesSkeleton />}>
          <Movies
            genreId={28}
            showViewAll={false}
            title="Related movies"
            moviesPromise={getRelatedMovies(params)}
          />
        </Suspense>
      </div>
    </>
  );
};

export default MovieDetails;
