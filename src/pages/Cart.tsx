import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, X } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useOrdersStore } from '../store/useOrdersStore';
import { formatPrice } from '../utils/formatPrice';
import { lockScroll, unlockScroll } from '../utils/scrollLock';
import { Button } from '../components/ui/Button';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import toast from 'react-hot-toast';

export default function Cart() {
  const { items, setQty, remove, clear, total } = useCartStore();
  const createOrder = useOrdersStore((s) => s.create);
  const nav = useNavigate();
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  useEffect(() => {
    if (isConfirmOpen) {
      lockScroll();
    } else {
      unlockScroll();
    }
    return () => {
      unlockScroll();
    };
  }, [isConfirmOpen]);

  const sum = total();

  const checkout = () => {
    if (items.length === 0) return;
    createOrder(items, sum);
    clear();
    
    toast.success('Заказ оформлен');

    if ('Notification' in window && Notification.permission === 'granted') {
      if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({
          type: 'SHOW_NOTIFICATION',
          title: 'Заказ оформлен',
          body: 'Спасибо за заказ!'
        });
      } else {
        new Notification('Заказ оформлен', {
          body: 'Спасибо за заказ!',
          icon: '/icon-192x192.png'
        });
      }
    }

    nav('/orders');
  };

  const handleClear = () => {
    clear();
    setIsConfirmOpen(false);
    toast.success('Корзина очищена');
  };

  return (
    <div className="space-y-4">
      <Breadcrumbs paths={[{ name: 'Корзина' }]} />

      {items.length === 0 ? (
        <div className="py-16 text-center">
          <p className="mb-4 text-gray-500">Корзина пуста</p>
          <Link to="/">
            <Button>На главную</Button>
          </Link>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-bold">Корзина</h1>
            <button
              onClick={() => setIsConfirmOpen(true)}
              className="flex items-center gap-1 text-sm text-gray-500 transition hover:text-brand"
            >
              <Trash2 size={16} />
              Очистить корзину
            </button>
          </div>

          <div className="space-y-3">
            {items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex gap-3 rounded-2xl bg-white p-3 shadow-sm"
              >
                <img
                  src={product.image}
                  alt=""
                  className="h-20 w-20 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <Link
                    to={`/product/${product.id}`}
                    className="line-clamp-2 text-sm font-medium"
                  >
                    {product.title}
                  </Link>
                  <div className="mt-1 font-bold text-brand">
                    {formatPrice(product.price)}
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <Button
                      variant="outline"
                      className="h-8 w-8 p-0"
                      onClick={() => setQty(product.id, quantity - 1)}
                    >
                      −
                    </Button>
                    <span className="w-8 text-center">{quantity}</span>
                    <Button
                      variant="outline"
                      className="h-8 w-8 p-0"
                      onClick={() => setQty(product.id, quantity + 1)}
                    >
                      +
                    </Button>
                    <button
                      onClick={() => remove(product.id)}
                      className="ml-auto text-gray-400 hover:text-brand"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm">
            <span className="font-medium">Итого:</span>
            <span className="text-xl font-extrabold text-brand">
              {formatPrice(sum)}
            </span>
          </div>
          <Button className="w-full" onClick={checkout}>
            Оформить заказ
          </Button>
        </>
      )}

      {isConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setIsConfirmOpen(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>
            <h2 className="mb-2 text-lg font-bold text-gray-900">
              Очистить корзину?
            </h2>
            <p className="mb-6 text-sm text-gray-500">
              Все товары будут удалены. Вы уверены, что хотите продолжить?
            </p>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setIsConfirmOpen(false)}
              >
                Отмена
              </Button>
              <Button
                className="flex-1 bg-red-500 hover:bg-red-600"
                onClick={handleClear}
              >
                Очистить
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}