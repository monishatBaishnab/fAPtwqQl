import { Clock, Grid3X3, Heart, Home } from 'lucide-react';

export const NAV_LINKS = [
  { name: 'Home', icon: Home, path: '/' },
  { name: 'Genres', icon: Grid3X3, path: '/genres' },
  { name: 'Recently Viewed', icon: Clock, path: '/recently-viewed' },
  { name: 'Watch Later', icon: Heart, path: '/watch-later' },
];
