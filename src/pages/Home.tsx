import { useMemo } from 'react';
import { products } from '../data/products';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import { BannerSlider } from '../components/ui/BannerSlider';
import { ProductCard } from '../components/product/ProductCard';

export default function Home() {
  const infiniteProducts = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 20; i++) {
      arr.push(...products.map((p) => ({ ...p, id: p.id + i * 1000 })));
    }
    return arr;
  }, []);

  const { visible, ref, isLoading } = useInfiniteScroll(
    infiniteProducts,
    20,
    'home_scroll'
  );

  return (
    <div className="space-y-8">
      <BannerSlider />

      <div>
        <h2 className="mb-4 text-2xl font-bold text-gray-900">Хиты продаж</h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div ref={ref} className="flex h-20 items-center justify-center">
          {isLoading && (
            <div className="flex items-center gap-1.5">
              <div
                className="h-3 w-3 animate-bounce rounded-full bg-brand"
                style={{ animationDelay: '0ms' }}
              />
              <div
                className="h-3 w-3 animate-bounce rounded-full bg-brand"
                style={{ animationDelay: '150ms' }}
              />
              <div
                className="h-3 w-3 animate-bounce rounded-full bg-brand"
                style={{ animationDelay: '300ms' }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
