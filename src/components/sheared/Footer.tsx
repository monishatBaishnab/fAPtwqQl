import { NAV_LINKS } from '@/data/navbar';
import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="border-t border-slate-800 pt-8 pb-[104px] md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="md:w-[228px]">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/cinehub-dark.png"
                alt="Logo"
                width={25}
                height={25}
              />
              <span className="text-white font-bold text-2xl">CineHub</span>
            </Link>
          </div>
          <p className="text-slate-400 text-sm font-medium text-center">
            Discover amazing movies.
          </p>
          <div className="flex gap-4">
            {NAV_LINKS.slice(0, 3).map((item) => (
              <Link
                key={item.name}
                href={item.path}
                className="text-slate-400 hover:text-white text-sm transition-all font-medium"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
