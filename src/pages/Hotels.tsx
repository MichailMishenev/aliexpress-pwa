import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  MapPin,
  SlidersHorizontal,
  X,
  Trash2,
  Calendar,
  CheckCircle2,
} from 'lucide-react';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { formatPrice } from '../utils/formatPrice';
import { lockScroll, unlockScroll } from '../utils/scrollLock';
import { hotelsData } from '../data/hotels';
import { useBookingStore } from '../store/useBookingStore';
import { cn } from '../utils/cn';
import toast from 'react-hot-toast';

export default function Hotels() {
  const minAvailable = Math.min(...hotelsData.map((h) => h.price));
  const maxAvailable = Math.max(...hotelsData.map((h) => h.price));

  const [priceRange, setPriceRange] = useState<[number, number]>([
    minAvailable,
    maxAvailable,
  ]);
  const [sort, setSort] = useState<
    'popular' | 'price_asc' | 'price_desc' | 'rating'
  >('popular');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const { bookings, removeBooking } = useBookingStore();

  useEffect(() => {
    if (isMobileFiltersOpen) {
      lockScroll();
    } else {
      unlockScroll();
    }
    return () => {
      unlockScroll();
    };
  }, [isMobileFiltersOpen]);

  let filteredHotels = hotelsData.filter(
    (h) => h.price >= priceRange[0] && h.price <= priceRange[1]
  );

  filteredHotels = filteredHotels.sort((a, b) => {
    if (sort === 'price_asc') return a.price - b.price;
    if (sort === 'price_desc') return b.price - a.price;
    if (sort === 'rating') return b.stars - a.stars;
    return 0;
  });

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(Number(e.target.value), priceRange[1] - 500);
    setPriceRange([value, priceRange[1]]);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(Number(e.target.value), priceRange[0] + 500);
    setPriceRange([priceRange[0], value]);
  };

  const filtersContent = (
    <div className="space-y-6">
      <div>
        <h3 className="mb-3 font-semibold text-gray-900">Цена за сутки</h3>
        <div className="mb-4 flex items-center justify-between text-sm text-gray-600">
          <span>{formatPrice(priceRange[0])}</span>
          <span>{formatPrice(priceRange[1])}</span>
        </div>

        <div className="relative flex h-6 w-full items-center">
          <div className="absolute h-1 w-full rounded bg-gray-200"></div>
          <div
            className="absolute h-1 rounded bg-brand"
            style={{
              left: `${((priceRange[0] - minAvailable) / (maxAvailable - minAvailable)) * 100}%`,
              right: `${100 - ((priceRange[1] - minAvailable) / (maxAvailable - minAvailable)) * 100}%`,
            }}
          ></div>
          <input
            type="range"
            min={minAvailable}
            max={maxAvailable}
            step="100"
            value={priceRange[0]}
            onChange={handleMinChange}
            className="pointer-events-none absolute h-6 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-brand [&::-webkit-slider-thumb]:shadow-md"
          />
          <input
            type="range"
            min={minAvailable}
            max={maxAvailable}
            step="100"
            value={priceRange[1]}
            onChange={handleMaxChange}
            className="pointer-events-none absolute h-6 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-brand [&::-webkit-slider-thumb]:shadow-md"
          />
        </div>
      </div>
      <div>
        <h3 className="mb-3 font-semibold text-gray-900">Сортировка</h3>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'popular', label: 'По популярности' },
            { id: 'price_asc', label: 'Сначала дешевые' },
            { id: 'price_desc', label: 'Сначала дорогие' },
            { id: 'rating', label: 'По звездам' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setSort(item.id as 'popular' | 'price_asc' | 'price_desc' | 'rating')}
              className={cn(
                'rounded-full px-3 py-1.5 text-sm font-medium transition',
                sort === item.id
                  ? 'bg-brand text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 w-full max-w-full overflow-x-hidden">
      <Breadcrumbs paths={[{ name: 'Бронирование отелей' }]} />

      {bookings.length > 0 && (
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 w-full">
          <h2 className="text-xl font-bold mb-4 text-gray-900">
            Мои бронирования
          </h2>
          <div className="space-y-3 w-full">
            {bookings.map((b) => (
              <div
                key={b.id}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-xl border p-3 bg-gray-50 hover:bg-gray-100 transition w-full"
              >
                <Link
                  to={`/hotel/${b.hotelId}`}
                  className="flex flex-1 items-center gap-4 w-full min-w-0"
                >
                  <img
                    src={b.hotelImage}
                    alt={b.hotelTitle}
                    className="w-16 h-16 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold truncate">
                      {b.hotelTitle}{' '}
                      <span className="font-normal text-gray-500">
                        ({b.roomTitle})
                      </span>
                    </h3>
                    <p className="text-sm text-gray-600 flex flex-wrap items-center gap-1 mt-1">
                      <Calendar size={14} className="shrink-0" />
                      <span className="break-words">
                        {b.checkIn} в {b.checkInTime} - {b.checkOut} (до 12:00)
                      </span>
                    </p>
                  </div>
                </Link>
                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end flex-wrap shrink-0">
                  <span className="font-bold text-brand">
                    {formatPrice(b.price)}
                  </span>
                  <button
                    onClick={() => {
                      removeBooking(b.id);
                      toast.success('Бронь отменена');
                    }}
                    className="flex items-center gap-1 rounded-lg bg-red-100 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-200 transition whitespace-nowrap"
                  >
                    <Trash2 size={16} />
                    Отменить
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-8 w-full">
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-24 rounded-lg border bg-white p-5 shadow-sm">
            {filtersContent}
          </div>
        </aside>

        <div className="flex-1 space-y-4 w-full min-w-0">
          <div className="flex items-center justify-between">
            <h1 className="text-xl sm:text-2xl font-bold">
              Найдено {filteredHotels.length} отелей
            </h1>
            <button
              onClick={() => setIsMobileFiltersOpen(true)}
              className="flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm font-medium lg:hidden"
            >
              <SlidersHorizontal size={16} />
              Фильтры
            </button>
          </div>

          <div className="space-y-4 w-full">
            {filteredHotels.map((hotel) => {
              const hotelBookingsCount = bookings.filter(
                (b) => b.hotelId === hotel.id
              ).length;

              return (
                <Link
                  key={hotel.id}
                  to={`/hotel/${hotel.id}`}
                  className="relative flex flex-col sm:flex-row gap-4 rounded-2xl bg-white p-4 shadow-sm transition hover:shadow-md border w-full min-w-0"
                >
                  {hotelBookingsCount > 0 && (
                    <div className="absolute top-2 right-2 z-10 flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-1 text-[10px] sm:text-xs font-bold text-green-700 border border-green-200">
                      <CheckCircle2 size={14} />
                      Забронировано: {hotelBookingsCount}
                    </div>
                  )}

                  <img
                    src={hotel.image}
                    alt={hotel.title}
                    className="w-full sm:w-48 h-48 sm:h-32 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-center gap-2 pr-24 flex-wrap">
                        <h3 className="text-lg font-bold">{hotel.title}</h3>
                        <div className="flex text-yellow-400">
                          {Array.from({ length: hotel.stars }).map((_, i) => (
                            <Star key={i} size={14} fill="currentColor" />
                          ))}
                        </div>
                      </div>
                      <p className="mt-1 text-sm text-gray-500 flex items-center gap-1">
                        <MapPin size={14} className="shrink-0" />{' '}
                        <span className="truncate">{hotel.address}</span>
                      </p>
                      <p className="mt-2 text-sm text-gray-500 line-clamp-2">
                        {hotel.desc}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap items-end justify-between gap-2 w-full">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-lg sm:text-xl font-bold text-brand">
                          {formatPrice(hotel.price)}{' '}
                          <span className="text-xs sm:text-sm font-normal text-gray-500">
                            / сутки
                          </span>
                        </span>
                        {hotel.oldPrice && (
                          <span className="text-xs sm:text-sm text-gray-400 line-through">
                            {formatPrice(hotel.oldPrice)}
                          </span>
                        )}
                        <span className="rounded bg-red-100 px-1.5 py-0.5 text-[10px] sm:text-xs font-bold text-red-600">
                          -
                          {Math.round(
                            (1 -
                              hotel.price / (hotel.oldPrice || hotel.price)) *
                              100
                          )}
                          %
                        </span>
                      </div>
                      <span className="hidden sm:inline-block rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 shrink-0">
                        Выбрать
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-black/50 lg:hidden w-full">
          <div className="mt-auto rounded-t-2xl bg-white p-4 pb-8 max-h-[85vh] flex flex-col w-full">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold">Фильтры</h2>
              <button
                onClick={() => setIsMobileFiltersOpen(false)}
                className="rounded-full bg-gray-100 p-2"
              >
                <X size={20} />
              </button>
            </div>
            <div className="overflow-y-auto flex-1 px-1">{filtersContent}</div>
            <button
              onClick={() => setIsMobileFiltersOpen(false)}
              className="mt-4 w-full rounded-xl bg-brand py-3 font-medium text-white"
            >
              Применить
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
