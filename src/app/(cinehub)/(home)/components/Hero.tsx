import { Button } from '@/components/shadcn/button';
import { TMDB_IMAGE_URL } from '@/config';
import { getTrendingMovie } from '@/service/movie.service';
import { Info, Star } from 'lucide-react';
import Link from 'next/link';

const Hero = async () => {
  const movie = await getTrendingMovie();

  if (!movie) return null;

  return (
    <div className="relative h-[70vh] min-h-[500px] overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${TMDB_IMAGE_URL}/original/${movie.backdrop_path})`,
        }}
      />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-linear-to-r from-slate-900 via-slate-900/80 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-slate-900/50" />

      {/* Content */}
      <div className="relative z-10 h-full container flex items-end pb-16">
        <div className="max-w-2xl space-y-4">
          <div className="flex items-center gap-3 text-sm">
            <span className="px-3 py-1 rounded-full bg-primary-500/80 text-white font-medium">
              Trending
            </span>
            <div className="flex items-center gap-1 text-primary-400">
              <Star className="w-4 h-4 fill-yellow-400" />
              <span className="font-semibold">
                {movie.vote_average.toFixed(1)}
              </span>
            </div>
            <span className="text-slate-300">
              {new Date(movie.release_date).getFullYear()}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            {movie.title}
          </h1>

          <p className="text-slate-300 text-lg line-clamp-3 leading-relaxed">
            {movie.overview}
          </p>

          <div className="flex gap-4 pt-4">
            <Link href={`/movies/${movie.id}`}>
              <Button
                size="lg"
                className="bg-primary-500/80 hover:bg-primary-600 gap-2 cursor-pointer text-white"
              >
                <Info className="w-5 h-5" />
                View Details
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Hero;
