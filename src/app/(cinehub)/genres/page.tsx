import EmptyState from '@/components/sheared/EmptyState';
import { Grid3X3 } from 'lucide-react';

const Genres = () => {
  return (
    <div className="bg-linear-to-b from-slate-800 to-slate-900 py-16">
      <div className="container">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center">
            <Grid3X3 className="w-6 h-6 text-primary-500" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Browse Genres
            </h1>
            <p className="text-slate-400 mt-1">
              Explore movies by your favorite genres
            </p>
          </div>
        </div>
        <EmptyState
          type="genres"
          actionHref={'/'}
          title="No genres available"
          actionLabel="Discover Movies"
          description="We couldn't find any genres matching your criteria."
        />
      </div>
    </div>
  );
};

export default Genres;
