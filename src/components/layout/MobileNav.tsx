import { Home, Heart, ShoppingCart, BookOpen, Hotel } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { cn } from '../../utils/cn';
import { useCartStore } from '../../store/useCartStore';
import { useFavStore } from '../../store/useFavStore';
import { useBookingStore } from '../../store/useBookingStore';
import { useUiStore } from '../../store/useUiStore';

export function MobileNav() {
  const cartCount = useCartStore((s) => s.count());
  const favCount = useFavStore((s) => s.items.length);
  const bookingsCount = useBookingStore((s) => s.bookings.length);
  const { isCatalogOpen, toggleCatalog, closeCatalog } = useUiStore();
  const location = useLocation();

  useEffect(() => {
    closeCatalog();
  }, [location.pathname, closeCatalog]);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t bg-white pb-safe sm:hidden">
      <div className="grid grid-cols-5">
        <NavLink
          to="/"
          onClick={closeCatalog}
          className={({ isActive }) =>
            cn(
              'flex flex-col items-center gap-0.5 py-2.5 text-[11px]',
              isActive && !isCatalogOpen ? 'text-brand' : 'text-gray-500'
            )
          }
        >
          <Home size={20} />
          Главная
        </NavLink>

        <button
          onClick={toggleCatalog}
          className={cn(
            'flex flex-col items-center justify-center gap-0.5 py-2.5 text-[11px]',
            isCatalogOpen ? 'text-brand' : 'text-gray-500'
          )}
        >
          <BookOpen size={20} />
          Каталог
        </button>

        <NavLink
          to="/hotels"
          onClick={closeCatalog}
          className={({ isActive }) =>
            cn(
              'flex flex-col items-center gap-0.5 py-2.5 text-[11px]',
              isActive && !isCatalogOpen ? 'text-brand' : 'text-gray-500'
            )
          }
        >
          <div className="relative">
            <Hotel size={20} />
            {bookingsCount > 0 && (
              <span className="absolute -right-2 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-brand px-1 text-[9px] text-white">
                {bookingsCount}
              </span>
            )}
          </div>
          Отели
        </NavLink>

        <NavLink
          to="/favorites"
          onClick={closeCatalog}
          className={({ isActive }) =>
            cn(
              'flex flex-col items-center gap-0.5 py-2.5 text-[11px]',
              isActive && !isCatalogOpen ? 'text-brand' : 'text-gray-500'
            )
          }
        >
          <div className="relative">
            <Heart size={20} />
            {favCount > 0 && (
              <span className="absolute -right-2 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-brand px-1 text-[9px] text-white">
                {favCount}
              </span>
            )}
          </div>
          Избранное
        </NavLink>

        <NavLink
          to="/cart"
          onClick={closeCatalog}
          className={({ isActive }) =>
            cn(
              'flex flex-col items-center gap-0.5 py-2.5 text-[11px]',
              isActive && !isCatalogOpen ? 'text-brand' : 'text-gray-500'
            )
          }
        >
          <div className="relative">
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-brand px-1 text-[9px] text-white">
                {cartCount}
              </span>
            )}
          </div>
          Корзина
        </NavLink>
      </div>
    </nav>
  );
}
