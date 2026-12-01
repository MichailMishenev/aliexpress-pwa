import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { Layout } from './components/layout/Layout';
import Home from './pages/Home';
import Search from './pages/Search';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Favorites from './pages/Favorites';
import Orders from './pages/Orders';
import Hotels from './pages/Hotels';
import HotelDetail from './pages/HotelDetail';
import NotFound from './pages/NotFound';
import { useAppNotifications } from './hooks/useAppNotifications';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'search', element: <Search /> },
      { path: 'product/:id', element: <ProductDetail /> },
      { path: 'cart', element: <Cart /> },
      { path: 'favorites', element: <Favorites /> },
      { path: 'orders', element: <Orders /> },
      { path: 'hotels', element: <Hotels /> },
      { path: 'hotel/:id', element: <HotelDetail /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

export default function App() {
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone] = useState(() => 
    window.matchMedia('(display-mode: standalone)').matches
  );
  const [isBannerClosed, setIsBannerClosed] = useState(() => {
    return localStorage.getItem('pwa-banner-closed') === 'true';
  });

  useAppNotifications();

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handler);
    
    window.addEventListener('appinstalled', () => {
      setInstallPrompt(null);
    });

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') {
      setInstallPrompt(null);
    }
  };

  const handleCloseBanner = () => {
    setIsBannerClosed(true);
    localStorage.setItem('pwa-banner-closed', 'true');
  };

  return (
    <>
      <RouterProvider router={router} />
      <Toaster position="top-center" />
      
      {installPrompt && !isStandalone && !isBannerClosed && (
        <div className="fixed bottom-20 right-4 z-[100] sm:bottom-6 sm:right-6">
          <div className="relative flex w-[260px] flex-col rounded-xl bg-white p-3.5 shadow-xl border border-gray-200">
            <button 
              onClick={() => setIsBannerClosed(true)}
              className="absolute right-2 top-2 rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition"
              aria-label="Закрыть"
            >
              <X size={14} />
            </button>

            <div className="flex items-center gap-2.5 mb-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-50 text-brand">
                <Download size={16} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900 leading-tight">Установить</h3>
                <p className="text-[11px] text-gray-500 leading-tight">Доступ с рабочего стола</p>
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <button 
                onClick={handleInstallClick}
                className="w-full rounded-lg bg-brand py-1.5 text-xs font-medium text-white transition hover:bg-red-600"
              >
                Установить
              </button>
              <button 
                onClick={handleCloseBanner}
                className="w-full rounded-lg border border-gray-300 bg-white py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50"
              >
                Больше не показывать
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}