import { X, Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useQuickViewStore } from '../../store/useQuickViewStore';
import { useFavStore } from '../../store/useFavStore';
import { formatPrice } from '../../utils/formatPrice';
import { AddToCartButton } from '../ui/AddToCartButton';
import { RatingStars } from './RatingStars';
import { lockScroll, unlockScroll } from '../../utils/scrollLock';

const cssFilters = ['', 'grayscale', 'sepia', 'hue-rotate-90', 'invert'];

export function QuickViewModal() {
  const { product, close } = useQuickViewStore();
  const toggleFav = useFavStore((s) => s.toggle);
  const isFav = useFavStore((s) => (product ? s.has(product.id) : false));

  const [filterIndex, setFilterIndex] = useState(0);

    useEffect(() => {
  if (product) lockScroll();
  else unlockScroll();
  return () => unlockScroll();
}, [product]);

  if (!product) return null;

  const nextFilter = () =>
    setFilterIndex((prev) => (prev + 1) % cssFilters.length);
  const prevFilter = () =>
    setFilterIndex(
      (prev) => (prev - 1 + cssFilters.length) % cssFilters.length
    );

  return (
    <div className="fixed inset-0 z-[999] flex flex-col bg-white sm:items-center sm:justify-center sm:bg-black/60 sm:p-4 sm:backdrop-blur-sm">
      <div className="relative flex h-full w-full flex-col overflow-y-auto bg-white sm:h-auto sm:max-h-[90vh] sm:max-w-3xl sm:flex-row sm:overflow-hidden sm:rounded-2xl sm:shadow-2xl">
        <button
          onClick={close}
          className="absolute right-3 top-3 z-50 rounded-full bg-gray-100 p-2 shadow-sm hover:bg-gray-200"
        >
          <X size={20} />
        </button>

        <button
          onClick={() => toggleFav(product)}
          className="absolute left-3 top-3 z-50 rounded-full bg-white/80 p-2 shadow-sm hover:bg-white"
        >
          <Heart
            size={20}
            className={isFav ? 'fill-brand text-brand' : 'text-gray-600'}
          />
        </button>

        <div className="group relative aspect-square w-full bg-gray-50 sm:w-1/2 sm:aspect-auto sm:h-auto">
          <img
            src={product.image}
            alt={product.title}
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            className={`pointer-events-none h-full w-full object-cover transition-all duration-300 ${cssFilters[filterIndex]}`}
          />

          <div className="absolute inset-0 flex items-center justify-between px-2 opacity-100 sm:opacity-0 transition-opacity sm:group-hover:opacity-100">
            <button
              onClick={prevFilter}
              className="rounded-full bg-white/80 p-2 shadow hover:bg-white"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextFilter}
              className="rounded-full bg-white/80 p-2 shadow hover:bg-white"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:w-1/2 sm:overflow-y-auto">
          <h2 className="mb-2 pr-8 text-lg font-bold sm:text-xl">
            {product.title}
          </h2>
          <RatingStars value={product.rating} />

          <div className="my-4 flex flex-wrap items-end gap-3">
            <div className="text-2xl font-extrabold text-brand sm:text-3xl">
              {formatPrice(product.price)}
            </div>
            {product.oldPrice && (
              <div className="mb-1 text-sm text-gray-400 line-through">
                {formatPrice(product.oldPrice)}
              </div>
            )}
          </div>

          <p className="mb-6 text-sm text-gray-600 line-clamp-4">
            {product.description}
          </p>

          <div className="mt-auto space-y-3 pb-6 sm:pb-0">
            <AddToCartButton product={product} />
            <Link
              to={`/product/${product.id}`}
              onClick={close}
              className="block w-full rounded-xl border border-gray-300 py-2.5 text-center font-medium hover:bg-gray-50 transition"
            >
              Подробнее
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
