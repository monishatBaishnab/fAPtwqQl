import { TMDB_IMAGE_URL } from '@/config';
import { cn } from '@/lib/utils';
import { IMovie } from '@/types/movie';
import { isInWatchLater, toggleWatchLater } from '@/utils/watchLater';
import { Heart, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type Props = {
  movie: IMovie;
};

export default function MovieCard({ movie }: Props) {
  const [isAdded, setIsAdded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const checkStatus = () => {
      setIsAdded(isInWatchLater(movie.id));
    };

    checkStatus();
    window.addEventListener('watch_later_changed', checkStatus);
    return () => window.removeEventListener('watch_later_changed', checkStatus);
  }, [movie.id]);

  const handleWatchLater = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWatchLater(movie);
  };

  return (
    <Link
      href={`/movies/${movie.id}`}
      className="group relative block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-2/3 rounded-xl overflow-hidden bg-slate-800 shadow-lg transition-all duration-300 group-hover:scale-[1.02]">
        <Image
          alt={movie.title}
          width={342}
          height={513}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
          src={
            movie.poster_path
              ? `${TMDB_IMAGE_URL}/w342${movie.poster_path}`
              : '/movie-src-placeholder.jpg'
          }
          onError={(e) => {
            e.currentTarget.src = `/movie-src-placeholder.jpg`;
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

        {/* Watch Later Button */}
        <button
          onClick={handleWatchLater}
          className={cn(
            'cursor-pointer absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-all duration-300 z-10',
            isAdded
              ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/20'
              : 'bg-black/40 text-white/70 hover:bg-black/60 hover:text-white',
          )}
        >
          <Heart
            className={cn(
              'w-4 h-4 transition-transform',
              isHovered && 'scale-110',
            )}
            fill={isAdded ? 'currentColor' : 'none'}
          />
        </button>

        {/* Rating Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-full bg-black/60 backdrop-blur-sm">
          <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
          <span className="text-xs font-semibold text-white">
            {movie.vote_average?.toFixed(1) || 'N/A'}
          </span>
        </div>

        {/* Movie Info */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="font-semibold text-white text-sm md:text-base line-clamp-2 mb-1 group-hover:text-primary-300 transition-colors">
            {movie.title}
          </h3>
          <p className="text-xs text-slate-400">
            {movie.release_date
              ? new Date(movie.release_date).getFullYear()
              : 'N/A'}
          </p>
        </div>
      </div>
    </Link>
  );
}
