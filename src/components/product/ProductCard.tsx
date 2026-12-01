import { Heart, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import type { Product } from '../../types';
import { formatPrice } from '../../utils/formatPrice';
import { useFavStore } from '../../store/useFavStore';
import { useQuickViewStore } from '../../store/useQuickViewStore';
import { AddToCartButton } from '../ui/AddToCartButton';
import { RatingStars } from './RatingStars';

const cssFilters = ['', 'grayscale', 'sepia', 'hue-rotate-90', 'invert'];

export function ProductCard({ product }: { product: Product }) {
  const toggleFav = useFavStore((s) => s.toggle);
  const isFav = useFavStore((s) => s.has(product.id));
  const openQuickView = useQuickViewStore((s) => s.open);
  const [filterIndex, setFilterIndex] = useState(0);

  const nextFilter = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFilterIndex((prev) => (prev + 1) % cssFilters.length);
  };

  const prevFilter = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFilterIndex(
      (prev) => (prev - 1 + cssFilters.length) % cssFilters.length
    );
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-md">
      <button
        onClick={() => toggleFav(product)}
        className="absolute right-2 top-2 z-20 rounded-full bg-white/90 p-1.5 shadow"
      >
        <Heart
          size={18}
          className={isFav ? 'fill-brand text-brand' : 'text-gray-500'}
        />
      </button>

      <div className="relative aspect-square w-full overflow-hidden bg-gray-100">
        <Link to={`/product/${product.id}`} className="block h-full w-full">
          <img
            src={product.image}
            alt={product.title}
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            className={`pointer-events-none h-full w-full object-cover transition-all duration-300 ${cssFilters[filterIndex]}`}
            loading="lazy"
          />
        </Link>

        <div className="absolute inset-0 flex items-center justify-between px-2 opacity-0 transition-opacity group-hover:opacity-100 z-10 pointer-events-none">
          <button
            onClick={prevFilter}
            className="pointer-events-auto rounded-full bg-white/80 p-1.5 shadow hover:bg-white"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextFilter}
            className="pointer-events-auto rounded-full bg-white/80 p-1.5 shadow hover:bg-white"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            openQuickView(product);
          }}
          className="absolute bottom-2 right-2 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-brand shadow-md transition hover:bg-white sm:hidden"
        >
          <Play size={16} fill="currentColor" />
        </button>

        <div className="absolute inset-x-0 bottom-0 z-10 p-1.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 hidden sm:block">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              openQuickView(product);
            }}
            className="w-full rounded-md bg-white/90 py-1 text-center text-xs font-medium shadow-sm hover:bg-white"
          >
            Быстрый просмотр
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-3">
        <Link to={`/product/${product.id}`}>
          <h3 className="line-clamp-2 text-sm font-medium hover:text-brand">
            {product.title}
          </h3>
        </Link>

        <div className="mt-1">
          <RatingStars value={product.rating} />
        </div>

        <div className="mt-2 flex items-end gap-2">
          <div className="font-bold text-brand">
            {formatPrice(product.price)}
          </div>
          {product.oldPrice && (
            <div className="text-xs text-gray-400 line-through">
              {formatPrice(product.oldPrice)}
            </div>
          )}
        </div>

        <div className="mt-auto pt-3">
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}
