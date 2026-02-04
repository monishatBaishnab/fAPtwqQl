import { TMDB_IMAGE_URL } from '@/config';
import { cn } from '@/lib/utils';
import { getMovieDetails } from '@/service/movie.service';
import { DynamicRouteParams } from '@/types/global';
import { Calendar, Clock, Heart, Star } from 'lucide-react';
import Image from 'next/image';
import { Badge } from '../shadcn/badge';
import { Button } from '../shadcn/button';
import { redirect } from 'next/navigation';

const MovieDetailsContent = async ({ params }: DynamicRouteParams) => {
  const { id } = await params;
  const movie = await getMovieDetails(id);

  if (!movie) return redirect('/');

  return (
    <>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${TMDB_IMAGE_URL}/original${movie.backdrop_path})`,
        }}
      />
      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-linear-to-r from-slate-900 via-slate-900/80 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-slate-900/50" />

      <div className="relative container pb-16 mt-40">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
          <div className="shrink-0 mx-auto md:mx-0">
            <div className="w-48 md:w-64 lg:w-72 aspect-2/3 rounded-xl overflow-hidden shadow-2xl shadow-black/50 ring-1 ring-white/10">
              <Image
                alt={movie.title}
                width={342}
                height={513}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                priority
                src={
                  movie.poster_path
                    ? `${TMDB_IMAGE_URL}/w342${movie.poster_path}`
                    : '/movie-src-placeholder.jpg'
                }
              />
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 text-center md:text-left pt-4 md:pt-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              {movie.title}
            </h1>

            {/* Meta info */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-6">
              <div className="flex items-center gap-1 text-yellow-400">
                <Star className="w-5 h-5 fill-yellow-400" />
                <span className="font-semibold text-lg">
                  {movie.vote_average?.toFixed(1)}
                </span>
              </div>

              <div className="flex items-center gap-1 text-slate-300">
                <Clock className="w-4 h-4" />
                <span>
                  {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
                </span>
              </div>

              <div className="flex items-center gap-1 text-slate-300">
                <Calendar className="w-4 h-4" />
                <span>{new Date(movie.release_date).getFullYear()}</span>
              </div>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-6">
              {movie.genres.map((genre) => (
                <Badge
                  key={genre.id}
                  variant="secondary"
                  className="bg-primary-600/20 text-primary-300 border border-primary-500/30"
                >
                  {genre.name}
                </Badge>
              ))}
            </div>

            {/* Overview */}
            <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-2xl">
              {movie.overview}
            </p>

            {/* Actions */}
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <Button
                className={cn(
                  'gap-2 transition-all cursor-pointer',
                  true
                    ? 'bg-primary-500 hover:bg-primary-600'
                    : 'bg-slate-700 hover:bg-slate-600',
                )}
              >
                <Heart className={cn('w-5 h-5', true && 'fill-current')} />
                {true ? 'In Watch Later' : 'Add to Watch Later'}
              </Button>
            </div>
          </div>
        </div>

        {/* Cast Section */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-white mb-6">Cast</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 flex-wrap">
            {movie.credits.cast.slice(0, 10).map((person) => (
              <div key={person.id} className="shrink-0 w-28 text-center group">
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden bg-slate-800 mb-2">
                  <Image
                    width={185}
                    height={185}
                    alt={person.name}
                    src={
                      person.profile_path
                        ? `${TMDB_IMAGE_URL}/w185${person.profile_path}`
                        : `https://ui-avatars.com/api/?name=${person.name}&background=6366f1&color=fff&size=185`
                    }
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <p className="text-white text-sm font-medium truncate">
                  {person.name}
                </p>
                <p className="text-slate-400 text-xs truncate">
                  {person.character}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default MovieDetailsContent;
