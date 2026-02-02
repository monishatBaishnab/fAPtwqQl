import { Badge } from '@/components/shadcn/badge';
import { Button } from '@/components/shadcn/button';
import Movies from '@/components/sheared/Movies';
import { cn } from '@/lib/utils';
import { Calendar, Clock, Heart, Star } from 'lucide-react';
import Image from 'next/image';

const MovieDetails = () => {
  return (
    <div>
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

      <div className="relative container pb-16 mt-40">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
          <div className="shrink-0 mx-auto md:mx-0">
            <div className="w-48 md:w-64 lg:w-72 aspect-2/3 rounded-xl overflow-hidden shadow-2xl shadow-black/50 ring-1 ring-white/10">
              <Image
                alt=""
                width={342}
                height={513}
                src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&h=750&fit=crop"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 text-center md:text-left pt-4 md:pt-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Interstellar
            </h1>

            {/* Meta info */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-6">
              <div className="flex items-center gap-1 text-yellow-400">
                <Star className="w-5 h-5 fill-yellow-400" />
                <span className="font-semibold text-lg">
                  {(8.6)?.toFixed(1)}
                </span>
              </div>

              <div className="flex items-center gap-1 text-slate-300">
                <Clock className="w-4 h-4" />
                <span>
                  {Math.floor(200 / 60)}h {200 % 60}m
                </span>
              </div>

              <div className="flex items-center gap-1 text-slate-300">
                <Calendar className="w-4 h-4" />
                <span>{new Date(2014).getFullYear()}</span>
              </div>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-6">
              <Badge
                variant="secondary"
                className="bg-primary-600/20 text-primary-300 border border-primary-500/30"
              >
                Unknown
              </Badge>
            </div>

            {/* Overview */}
            <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-2xl">
              Cobb, a skilled thief who commits corporate espionage by
              infiltrating the subconscious of his targets is offered a chance
              to regain his old life as payment for a task considered to be
              impossible: inception, the implantation of another person&apos;s
              idea into a target&apos;s subconscious.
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
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            <div className="shrink-0 w-28 text-center group">
              <div className="w-24 h-24 mx-auto rounded-full overflow-hidden bg-slate-800 mb-2 ring-2 ring-transparent group-hover:ring-purple-500 transition-all">
                <Image
                  width={185}
                  height={185}
                  alt={'John Doe'}
                  src={
                    'https://ui-avatars.com/api/?name=John%20Doe&background=6366f1&color=fff&size=185'
                  }
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <p className="text-white text-sm font-medium truncate">
                John Doe
              </p>
              <p className="text-slate-400 text-xs truncate">Actor</p>
            </div>
          </div>
        </section>
      </div>
      <div className="mb-16">
        <Movies title="You may also like" showViewAll={false} genreId={5} />
      </div>
    </div>
  );
};

export default MovieDetails;
