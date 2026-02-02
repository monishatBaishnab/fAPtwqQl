import GenreCard from '@/components/sheared/GenreCard';
import Movies from '@/components/sheared/Movies';
import { GENRE_DATA } from '@/data/genre';
import Link from 'next/link';
import Hero from './components/Hero';

const Home = () => {
  return (
    <div className="space-y-10 pb-10">
      <Hero />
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
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {GENRE_DATA?.slice(0, 12).map((genre) => (
            <GenreCard key={genre.id} genre={genre} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
