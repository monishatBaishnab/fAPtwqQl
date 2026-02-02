import Footer from '../../components/sheared/Footer';
import Navigation from '../../components/sheared/Navigation';

const HomeLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className='bg-slate-900 pt-[65px] text-white'>
      <Navigation />
      {children}
      <Footer />
    </main>
  );
};

export default HomeLayout;
