import { Button } from '@/components/shadcn/button';
import { Info, Star } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  return (
    <div className="relative h-[70vh] min-h-[500px] overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1920&h=1080&fit=crop'})`,
        }}
      />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-linear-to-r from-slate-900 via-slate-900/80 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-slate-900/50" />

      {/* Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-end pb-16">
        <div className="max-w-2xl space-y-4">
          <div className="flex items-center gap-3 text-sm">
            <span className="px-3 py-1 rounded-full bg-primary-500/80 text-white font-medium">
              Featured
            </span>
            <div className="flex items-center gap-1 text-primary-400">
              <Star className="w-4 h-4 fill-yellow-400" />
              <span className="font-semibold">{(8.6)?.toFixed(1)}</span>
            </div>
            <span className="text-slate-300">
              {new Date('2014-11-07').getFullYear()}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Interstellar
          </h1>

          <p className="text-slate-300 text-lg line-clamp-3 leading-relaxed">
            A team of explorers travel through a wormhole in space in an attempt
            to ensure humanity’s survival. As Earth becomes uninhabitable,
            mankind looks to the stars for hope.
          </p>

          <div className="flex gap-4 pt-4">
            <Link href={'/'}>
              <Button
                size="lg"
                className="bg-primary-500/80 hover:bg-primary-600 gap-2 cursor-pointer"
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
}
