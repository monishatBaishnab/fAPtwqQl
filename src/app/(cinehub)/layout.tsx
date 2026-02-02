import Footer from '../../components/sheared/Footer';
import Navigation from '../../components/sheared/Navigation';

const HomeLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="bg-slate-900 pt-[65px] text-white">
      <Navigation />
      <div className="min-h-[calc(100vh-306px)] md:min-h-[calc(100vh-162px)]">{children}</div>
      <Footer />
    </main>
  );
};

export default HomeLayout;
