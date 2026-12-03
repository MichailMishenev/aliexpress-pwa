import { Home, Heart, ShoppingCart, BookOpen, Hotel, Package } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { cn } from '../../utils/cn';
import { useCartStore } from '../../store/useCartStore';
import { useFavStore } from '../../store/useFavStore';
import { useBookingStore } from '../../store/useBookingStore';
import { useOrdersStore } from '../../store/useOrdersStore';
import { useUiStore } from '../../store/useUiStore';

export function MobileNav() {
  const cartCount = useCartStore((s) => s.count());
  const favCount = useFavStore((s) => s.items.length);
  const bookingsCount = useBookingStore((s) => s.bookings.length);
  const ordersCount = useOrdersStore((s) => s.orders.length);
  const { isCatalogOpen, toggleCatalog, closeCatalog } = useUiStore();
  const location = useLocation();

  useEffect(() => {
    closeCatalog();
  }, [location.pathname, closeCatalog]);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t bg-white pb-safe sm:hidden">
      <div className="grid grid-cols-6">
        <NavLink
          to="/"
          onClick={closeCatalog}
          className={({ isActive }) =>
            cn(
              'flex flex-col items-center gap-0.5 py-2 text-[9px]',
              isActive && !isCatalogOpen ? 'text-brand' : 'text-gray-500'
            )
          }
        >
          <Home size={18} />
          Главная
        </NavLink>

        <button
          onClick={toggleCatalog}
          className={cn(
            'flex flex-col items-center justify-center gap-0.5 py-2 text-[9px]',
            isCatalogOpen ? 'text-brand' : 'text-gray-500'
          )}
        >
          <BookOpen size={18} />
          Каталог
        </button>

        <NavLink
          to="/hotels"
          onClick={closeCatalog}
          className={({ isActive }) =>
            cn(
              'flex flex-col items-center gap-0.5 py-2 text-[9px]',
              isActive && !isCatalogOpen ? 'text-brand' : 'text-gray-500'
            )
          }
        >
          <div className="relative">
            <Hotel size={18} />
            {bookingsCount > 0 && (
              <span className="absolute -right-1.5 -top-1 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-brand px-0.5 text-[8px] text-white">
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
              'flex flex-col items-center gap-0.5 py-2 text-[9px]',
              isActive && !isCatalogOpen ? 'text-brand' : 'text-gray-500'
            )
          }
        >
          <div className="relative">
            <Heart size={18} />
            {favCount > 0 && (
              <span className="absolute -right-1.5 -top-1 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-brand px-0.5 text-[8px] text-white">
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
              'flex flex-col items-center gap-0.5 py-2 text-[9px]',
              isActive && !isCatalogOpen ? 'text-brand' : 'text-gray-500'
            )
          }
        >
          <div className="relative">
            <ShoppingCart size={18} />
            {cartCount > 0 && (
              <span className="absolute -right-1.5 -top-1 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-brand px-0.5 text-[8px] text-white">
                {cartCount}
              </span>
            )}
          </div>
          Корзина
        </NavLink>

        <NavLink
          to="/orders"
          onClick={closeCatalog}
          className={({ isActive }) =>
            cn(
              'flex flex-col items-center gap-0.5 py-2 text-[9px]',
              isActive && !isCatalogOpen ? 'text-brand' : 'text-gray-500'
            )
          }
        >
          <div className="relative">
            <Package size={18} />
            {ordersCount > 0 && (
              <span className="absolute -right-1.5 -top-1 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-brand px-0.5 text-[8px] text-white">
                {ordersCount}
              </span>
            )}
          </div>
          Заказы
        </NavLink>
      </div>
    </nav>
  );
}