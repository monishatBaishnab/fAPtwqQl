'use client';
import { IMovie } from '@/types/movie';
import { addRecentlyViewed } from '@/utils/recentlyViewed';
import { useEffect } from 'react';

type Props = {
  movie: IMovie;
};

const PushRecentlyView = ({ movie }: Props) => {
  useEffect(() => {
    if (movie) {
      addRecentlyViewed(movie);
    }
  }, [movie]);

  return null;
};

export default PushRecentlyView;
