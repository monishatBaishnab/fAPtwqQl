'use client';

import { cn } from '@/lib/utils';
import { IMovie } from '@/types/movie';
import { isInWatchLater, toggleWatchLater } from '@/utils/watchLater';
import { Heart } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '../shadcn/button';

type Props = {
  movie: IMovie;
  className?: string;
  variant?:
    | 'default'
    | 'outline'
    | 'secondary'
    | 'ghost'
    | 'link'
    | 'destructive';
};

export default function WatchLaterButton({
  movie,
  className,
  variant = 'default',
}: Props) {
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    const checkStatus = () => {
      setIsAdded(isInWatchLater(movie.id));
    };

    checkStatus();
    window.addEventListener('watch_later_changed', checkStatus);
    return () => window.removeEventListener('watch_later_changed', checkStatus);
  }, [movie.id]);

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWatchLater(movie);
  };

  return (
    <Button
      onClick={handleToggle}
      variant={variant}
      className={cn(
        'gap-2 transition-all cursor-pointer',
        isAdded
          ? 'bg-primary-500 hover:bg-primary-600 border-primary-500 text-white'
          : '',
        className,
      )}
    >
      <Heart className={cn('w-5 h-5', isAdded && 'fill-current')} />
      {isAdded ? 'In Watch Later' : 'Add to Watch Later'}
    </Button>
  );
}
