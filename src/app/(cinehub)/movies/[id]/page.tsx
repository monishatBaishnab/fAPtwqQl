import MovieDetailsContent from '@/components/sheared/MovieDetailsContent';
import Movies from '@/components/sheared/Movies';
import MovieDetailsSkeleton from '@/components/skeleton/MovieDetailsSkeleton';
import { DynamicRouteParams } from '@/types/global';
import { Suspense } from 'react';

const MovieDetails = async ({ params }: DynamicRouteParams) => {
  return (
    <>
      <Suspense fallback={<MovieDetailsSkeleton />}>
        <MovieDetailsContent params={params} />
      </Suspense>
      <div className='mb-16'> 
        <Movies title="Related movies" genreId={28} showViewAll={false} />
      </div>
    </>
  );
};

export default MovieDetails;
