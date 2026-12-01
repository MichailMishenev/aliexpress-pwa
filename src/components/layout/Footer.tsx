import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="mt-12 border-t bg-gray-100 py-10 pb-24 sm:pb-10">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <h3 className="mb-4 text-lg font-bold text-gray-900">
              AliExpress Clone
            </h3>
            <p className="text-sm text-gray-500">
              Огромный выбор товаров по всему миру. Быстрая доставка и
              безопасные платежи.
            </p>
          </div>

          <div>
            <h4 className="mb-3 font-semibold text-gray-900">Навигация</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link to="/" className="hover:text-brand">
                  Главная
                </Link>
              </li>
              <li>
                <Link to="/hotels" className="hover:text-brand">
                  Отели
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-semibold text-gray-900">Покупателям</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link to="/orders" className="hover:text-brand">
                  Мои заказы
                </Link>
              </li>
              <li>
                <Link to="/favorites" className="hover:text-brand">
                  Избранное
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-brand">
                  Корзина
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
