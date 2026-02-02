import EmptyState from '@/components/sheared/EmptyState';
import { Clock } from 'lucide-react';

const RecentlyViewed = () => {
  return (
    <div className="bg-linear-to-b from-slate-800 to-slate-900 py-16">
      <div className="container">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center">
            <Clock className="w-6 h-6 text-primary-500" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Recently Viewed
            </h1>
            <p className="text-slate-400 mt-1">0 movie viewed recently</p>
          </div>
        </div>
        <EmptyState
          type="recentlyViewed"
          actionLabel="Discover Movies"
          actionHref={'/'}
        />
      </div>
    </div>
  );
};

export default RecentlyViewed;
