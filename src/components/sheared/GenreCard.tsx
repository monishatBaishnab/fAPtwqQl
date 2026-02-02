const genreGradients: Record<number, string> = {
  28: 'from-red-600 to-orange-500', // Action
  12: 'from-emerald-600 to-teal-500', // Adventure
  16: 'from-pink-500 to-rose-500', // Animation
  35: 'from-yellow-500 to-amber-500', // Comedy
  80: 'from-slate-700 to-slate-600', // Crime
  99: 'from-blue-600 to-cyan-500', // Documentary
  18: 'from-purple-600 to-violet-500', // Drama
  10751: 'from-green-500 to-emerald-400', // Family
  14: 'from-indigo-600 to-purple-500', // Fantasy
  36: 'from-amber-700 to-yellow-600', // History
  27: 'from-red-800 to-red-600', // Horror
  10402: 'from-fuchsia-600 to-pink-500', // Music
  9648: 'from-slate-800 to-slate-700', // Mystery
  10749: 'from-rose-500 to-pink-400', // Romance
  878: 'from-cyan-600 to-blue-500', // Science Fiction
  10770: 'from-orange-500 to-amber-400', // TV Movie
  53: 'from-gray-700 to-gray-600', // Thriller
  10752: 'from-green-700 to-green-600', // War
  37: 'from-amber-600 to-orange-500', // Western
};

import { ActionIcon, GENRE_ICONS } from '@/icons';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { JSX } from 'react';

const GenreIcon = ({ id, className }: { id: number; className?: string }) => {
  const Icon = GENRE_ICONS[id] || ActionIcon;
  return <Icon className={className} />;
};

export default function GenreCard({
  genre,
}: {
  genre: {
    id: number;
    name: string;
    icon: ({ className }: { className?: string | undefined }) => JSX.Element;
  };
}) {
  return (
    <Link href="/" className="group relative block">
      <div
        className={cn(
          'relative h-24 md:h-28 rounded-xl overflow-hidden bg-linear-to-br shadow-lg transition-all duration-300 group-hover:scale-[1.03]',
          genreGradients[genre.id] || 'from-slate-600 to-slate-500',
        )}
      >
        {/* Decorative circles */}
        <div className="absolute -right-4 -top-4 w-20 h-20 rounded-full bg-white/10" />
        <div className="absolute -right-2 -bottom-6 w-16 h-16 rounded-full bg-white/5" />

        <div className="relative z-10 h-full flex flex-col justify-center items-center p-4">
          <div className="text-white mb-2 opacity-90 group-hover:opacity-100 transition-opacity">
            <GenreIcon id={genre.id} />
          </div>
          <h3 className="font-semibold text-white text-sm md:text-base text-center">
            {genre.name}
          </h3>
        </div>
      </div>
    </Link>
  );
}
