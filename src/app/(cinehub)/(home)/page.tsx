import Genres from '@/components/sheared/Genres';
import Movies from '@/components/sheared/Movies';
import GenresSkeleton from '@/components/skeleton/GenresSkeleton';
import HeroSkeleton from '@/components/skeleton/HeroSkeleton';
import Link from 'next/link';
import { Suspense } from 'react';
import Hero from './components/Hero';

const Home = async () => {
  return (
    <div className="space-y-10 pb-10">
      <Suspense fallback={<HeroSkeleton />}>
        <Hero />
      </Suspense>
      <Movies title="Trending Movies" genreId={1} />
      <Movies title="Popular in Horror" genreId={2} />
      <Movies title="Popular in Drama" genreId={3} />
      <Movies title="Popular in Action" genreId={4} />
      <Movies title="Popular in Comedy" genreId={5} />

      <section className="container mb-8 md:mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Top Genres</h2>
          <Link href="/genres">
            <button className="text-primary-500 hover:text-primary-400 transition-colors cursor-pointer">
              View All →
            </button>
          </Link>
        </div>
        <Suspense fallback={<GenresSkeleton />}>
          <Genres />
        </Suspense>
      </section>
    </div>
  );
};

export default Home;
