import { Link } from 'react-router-dom';
import { useOrdersStore } from '../store/useOrdersStore';
import { formatPrice } from '../utils/formatPrice';
import { Button } from '../components/ui/Button';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';

const statusLabel = {
  processing: 'В обработке',
  shipped: 'Отправлен',
  delivered: 'Доставлен',
};

export default function Orders() {
  const orders = useOrdersStore((s) => s.orders);

  return (
    <div className="space-y-4">
      <Breadcrumbs paths={[{ name: 'Мои заказы' }]} />

      {orders.length === 0 ? (
        <div className="py-16 text-center">
          <p className="mb-4 text-gray-500">Заказов пока нет</p>
          <Link to="/">
            <Button>На главную</Button>
          </Link>
        </div>
      ) : (
        <>
          <h1 className="text-lg font-bold">Мои заказы</h1>
          {orders.map((o) => (
            <div key={o.id} className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-medium">{o.id}</span>
                <span className="rounded-full bg-orange-100 px-2 py-0.5 text-xs text-orange-600">
                  {statusLabel[o.status]}
                </span>
              </div>
              <div className="text-xs text-gray-500">
                {new Date(o.createdAt).toLocaleString('ru-RU')}
              </div>
              <div className="mt-3 space-y-3">
                {o.items.map(({ product, quantity }) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id % 1000 === 0 ? 1 : product.id % 1000}`}
                    className="flex items-center gap-3 hover:bg-gray-50 p-1 -m-1 rounded transition"
                  >
                    <img
                      src={product.image}
                      alt=""
                      className="h-12 w-12 rounded-lg object-cover"
                    />
                    <span className="line-clamp-2 flex-1 text-sm font-medium">
                      {product.title}
                    </span>
                    <span className="text-xs text-gray-500 font-medium bg-gray-100 px-2 py-1 rounded">
                      ×{quantity}
                    </span>
                  </Link>
                ))}
              </div>
              <div className="mt-4 flex justify-between items-center pt-3">
                <span className="text-sm text-gray-500">Итого:</span>
                <span className="font-bold text-brand text-lg">
                  {formatPrice(o.total)}
                </span>
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
