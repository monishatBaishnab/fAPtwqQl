import { GENRE_CONFIG } from '@/data/genre';
import { cn } from '@/lib/utils';
import { getGenres } from '@/service/movie.service';
import { Film } from 'lucide-react';
import Link from 'next/link';

const Genres = async () => {
  const genres = await getGenres();

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {genres?.map((genre: { id: number; name: string }) => {
        const config = GENRE_CONFIG[genre.id] || {
          gradient: 'from-slate-600 to-slate-500',
          icon: Film,
        };
        const Icon = config.icon;

        return (
          <Link
            key={genre.id}
            href={`/genres/${genre.id}`}
            className="group relative block"
          >
            <div
              className={cn(
                'relative h-24 md:h-28 rounded-xl overflow-hidden bg-linear-to-br shadow-lg transition-all duration-300 group-hover:scale-[1.03]',
                config.gradient,
              )}
            >
              <div className="absolute -right-4 -top-4 w-20 h-20 rounded-full bg-white/10" />
              <div className="absolute -right-2 -bottom-6 w-16 h-16 rounded-full bg-white/5" />

              <div className="relative z-10 h-full flex flex-col justify-center items-center p-4">
                <div className="text-white mb-2 opacity-90 group-hover:opacity-100 transition-opacity">
                  {Icon && <Icon className="w-8 h-8 md:w-10 md:h-10" />}
                </div>
                <h3 className="font-semibold text-white text-sm md:text-base text-center">
                  {genre.name}
                </h3>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default Genres;
