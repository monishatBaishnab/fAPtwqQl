'use-client';

import { cn } from '@/lib/utils';
import { Heart, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function MovieCard() {
  const [isInWatchLater] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      href="/"
      className="group relative block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-2/3 rounded-xl overflow-hidden bg-slate-800 shadow-lg transition-all duration-300 group-hover:scale-[1.02]">
        <Image
          alt=""
          width={342}
          height={513}
          src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&h=750&fit=crop"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

        {/* Watch Later Button */}
        <button
          className={cn(
            'absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-all duration-300',
            isInWatchLater
              ? 'bg-primary-500/90 text-white'
              : 'bg-black/40 text-white/70 hover:bg-black/60 hover:text-white',
          )}
        >
          <Heart
            className={cn(
              'w-4 h-4 transition-transform',
              isHovered && 'scale-110',
            )}
            fill={isInWatchLater ? 'currentColor' : 'none'}
          />
        </button>

        {/* Rating Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-full bg-black/60 backdrop-blur-sm">
          <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
          <span className="text-xs font-semibold text-white">
            {(8.6)?.toFixed(1) || 'N/A'}
          </span>
        </div>

        {/* Movie Info */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="font-semibold text-white text-sm md:text-base line-clamp-2 mb-1 group-hover:text-primary-300 transition-colors">
            {'Interstellar'}
          </h3>
          <p className="text-xs text-slate-400">{2014}</p>
        </div>
      </div>
    </Link>
  );
}
