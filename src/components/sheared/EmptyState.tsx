import { Button } from '@/components/shadcn/button';
import { EMPTY_CONTENT } from '@/data/empty';
import { AlertCircle, Clock, Film, Grid3X3, Heart, Search } from 'lucide-react';
import Link from 'next/link';

const icons = {
  movie: Film,
  watchLater: Heart,
  recentlyViewed: Clock,
  search: Search,
  error: AlertCircle,
  genres: Grid3X3,
};

type Props = {
  type?: keyof typeof icons;
  title?: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
};

type Key = keyof typeof EMPTY_CONTENT;

export default function EmptyState({
  title,
  actionHref,
  actionLabel,
  description,
  type = 'movie',
}: Props) {
  const Icon = icons[type] || Film;
  const content = EMPTY_CONTENT?.[type as Key] || EMPTY_CONTENT.movie;

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-20 h-20 rounded-full bg-primary-500/20 flex items-center justify-center mb-6">
        <Icon className="w-10 h-10 text-primary-500" />
      </div>
      <h3 className="text-xl font-semibold text-white mb-2 text-center">
        {title || content.title}
      </h3>
      <p className="text-slate-400 text-center max-w-md mb-6">
        {description || content.description}
      </p>
      {actionLabel && actionHref && (
        <Link href={actionHref}>
          <Button className="bg-primary-500/80 hover:bg-primary-600 cursor-pointer">
            {actionLabel}
          </Button>
        </Link>
      )}
    </div>
  );
}
