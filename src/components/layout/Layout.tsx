import { Outlet, ScrollRestoration } from 'react-router-dom';
import { Header } from './Header';
import { MobileNav } from './MobileNav';
import { Footer } from './Footer';
import { QuickViewModal } from '../product/QuickViewModal';
import { MobileSearch } from './MobileSearch';
import { ScrollToTopButton } from '../ui/ScrollToTopButton';

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="mx-auto mt-[80px] w-full max-w-7xl flex-1 px-4 py-4 pb-16 sm:mt-[90px] sm:pb-4">
        <Outlet />
      </main>
      <Footer />
      <MobileNav />
      <ScrollRestoration />
      <QuickViewModal />
      <MobileSearch />
      <ScrollToTopButton />
    </div>
  );
}
