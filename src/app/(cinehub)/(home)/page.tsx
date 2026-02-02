import GenreCard from '@/components/sheared/GenreCard';
import Movies from '@/components/sheared/Movies';
import { GENRE_DATA } from '@/data/genre';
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

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Top Genres</h2>
          <button className="text-purple-400 hover:text-purple-300 transition-colors">
            View All
          </button>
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
