import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search as SearchIcon, SlidersHorizontal, X } from 'lucide-react';
import { products } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { FilterSidebar } from '../components/product/FilterSidebar';
import { AdBannerList } from '../components/ui/AdBanner';
import { formatPrice } from '../utils/formatPrice';
import { cn } from '../utils/cn';

const catalogData = [
  { id: 'electronics', title: 'Электроника', sub: ['Смартфоны', 'Наушники', 'Телевизоры', 'Фотоаппараты', 'Умные часы'] },
  { id: 'computers', title: 'Компьютеры', sub: ['Ноутбуки', 'Мониторы', 'Планшеты', 'Клавиатуры', 'Мыши'] },
  { id: 'appliances', title: 'Бытовая техника', sub: ['Пылесосы', 'Кофеварки', 'Мультиварки', 'Холодильники', 'Стиральные машины'] },
  { id: 'home', title: 'Дом и сад', sub: ['Мебель', 'Освещение', 'Посуда', 'Растения', 'Техника для дома'] },
  { id: 'clothing', title: 'Одежда', sub: ['Футболки', 'Джинсы', 'Кроссовки', 'Куртки', 'Аксессуары'] },
  { id: 'toys', title: 'Игрушки', sub: ['Конструкторы', 'Настольные игры', 'Куклы', 'Машинки', 'Развивающие'] },
];

const Grid4Icon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7"></rect>
    <rect x="14" y="3" width="7" height="7"></rect>
    <rect x="14" y="14" width="7" height="7"></rect>
    <rect x="3" y="14" width="7" height="7"></rect>
  </svg>
);

const Grid5Icon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="4" height="16"></rect>
    <rect x="8" y="4" width="4" height="16"></rect>
    <rect x="14" y="4" width="4" height="16"></rect>
    <rect x="20" y="4" width="2" height="16"></rect>
  </svg>
);

export default function Search() {
  const [params] = useSearchParams();
  const q = (params.get('q') || '').toLowerCase().trim();

  const [sort, setSort] = useState('popular');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  
  const [viewMode, setViewMode] = useState<'grid' | 'list'>(() => {
    const saved = localStorage.getItem('search_view_mode');
    return (saved === 'grid' || saved === 'list') ? saved : 'grid';
  });

  useEffect(() => {
    localStorage.setItem('search_view_mode', viewMode);
  }, [viewMode]);

  const category = catalogData.find(c => c.title.toLowerCase() === q);
  const subcategories = category ? category.sub : [];

  const baseFiltered = (() => {
    if (!q) return [];
    
    let searchQ = q;
    if (q === 'телефон' || q === 'телефоны') {
      searchQ = 'смартфон';
    }

    if (category) {
      return products.filter(p => p.category.toLowerCase() === searchQ);
    }

    const subCategoryMatch = catalogData.some(c => c.sub.some(s => s.toLowerCase() === searchQ));
    if (subCategoryMatch) {
      const singularQ = searchQ.endsWith('и') ? searchQ.slice(0, -1) : searchQ; 
      return products.filter(p => 
        p.title.toLowerCase().includes(singularQ) || 
        p.title.toLowerCase().includes(searchQ)
      );
    }

    const exactTitleMatch = products.filter(p => p.title.toLowerCase() === searchQ);
    if (exactTitleMatch.length > 0) {
      return exactTitleMatch;
    }

    const startsWith = products.filter(p => p.title.toLowerCase().startsWith(searchQ));
    const includes = products.filter(p => !p.title.toLowerCase().startsWith(searchQ) && 
      (p.title.toLowerCase().includes(searchQ) || 
       p.category.toLowerCase().includes(searchQ) ||
       p.description.toLowerCase().includes(searchQ))
    );
    
    return [...startsWith, ...includes];
  })();

  const minPrice = baseFiltered.length > 0 ? Math.min(...baseFiltered.map(p => p.price)) : 0;
  const maxPrice = baseFiltered.length > 0 ? Math.max(...baseFiltered.map(p => p.price)) : 100000;

  const [priceRange, setPriceRange] = useState<[number, number]>([minPrice, maxPrice]);

  const filtered = baseFiltered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

  const infiniteResults = (() => {
    if (filtered.length === 0) return [];
    const arr = [];
    for (let i = 0; i < 10; i++) {
      arr.push(...filtered.map(p => ({ ...p, id: p.id + i * 1000 })));
    }
    return arr;
  })();

  const sortedResults = (() => {
    const result = [...infiniteResults];
    if (sort === 'price_asc') result.sort((a, b) => a.price - b.price);
    else if (sort === 'price_desc') result.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);
    return result;
  })();

  const { visible, ref, isLoading } = useInfiniteScroll(sortedResults, 20, `search_${q}`);

  const filtersContent = (
    <FilterSidebar
      minPrice={minPrice}
      maxPrice={maxPrice}
      currentMin={priceRange[0]}
      currentMax={priceRange[1]}
      onPriceChange={(min, max) => setPriceRange([min, max])}
      sort={sort}
      onSortChange={setSort}
    />
  );

  const adsCount = Math.floor(sortedResults.length / 6) + 1;
  const recommendations = products.slice(0, 10);

  return (
    <div className="space-y-6">
      <Breadcrumbs paths={[{ name: `Поиск: «${q}»` }]} />
      
      <div>
        <h1 className="text-xl font-bold mb-4">
          {category ? `Результаты поиска по категории: «${category.title}»` : `Результаты поиска: «${q}»`}
        </h1>

        {subcategories.length > 0 && (
          <div className="mb-6 flex flex-wrap gap-2">
            {subcategories.map(sub => (
              <Link 
                key={sub} 
                to={`/search?q=${encodeURIComponent(sub)}`}
                className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 hover:text-brand"
              >
                <SearchIcon size={14} className="text-gray-400" />
                {sub}
              </Link>
            ))}
          </div>
        )}

        <div className="flex flex-col lg:flex-row lg:gap-8">
          <aside className="hidden w-64 shrink-0 lg:block">
            <div className="rounded-lg border bg-white p-5 shadow-sm z-10 mb-6">
              {filtersContent}
            </div>
            <AdBannerList count={adsCount} />
          </aside>

          <div className="flex-1">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white px-3 py-2 shadow-sm z-20 relative">
              <div className="flex items-center gap-2 lg:hidden">
                <button 
                  onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
                  className="flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm font-medium"
                >
                  {isMobileFiltersOpen ? <X size={16} /> : <SlidersHorizontal size={16} />}
                  Фильтры
                </button>
              </div>

              <div className="flex items-center gap-4 ml-auto">
                <div className="hidden text-sm text-gray-500 sm:block">
                  Найдено: <span className="font-bold text-gray-900">{sortedResults.length}</span>
                </div>
                <div className="hidden gap-1 rounded-md bg-gray-100 p-1 lg:flex">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={cn("rounded p-1.5 transition", viewMode === 'grid' ? 'bg-yellow-400 text-gray-900 shadow-sm' : 'text-gray-500 hover:bg-gray-200')}
                  >
                    <Grid4Icon />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={cn("rounded p-1.5 transition", viewMode === 'list' ? 'bg-yellow-400 text-gray-900 shadow-sm' : 'text-gray-500 hover:bg-gray-200')}
                  >
                    <Grid5Icon />
                  </button>
                </div>
              </div>
            </div>

            {isMobileFiltersOpen && (
              <div className="mb-4 rounded-lg border bg-white p-4 shadow-md relative z-50 lg:hidden">
                {filtersContent}
              </div>
            )}

            {filtered.length === 0 ? (
              <div className="py-16 text-center rounded-lg bg-white shadow-sm">
                <p className="mb-4 text-gray-500">По вашему запросу ничего не найдено</p>
                <Link to="/" className="text-brand hover:underline">Вернуться на главную</Link>
              </div>
            ) : (
              <>
                <div className="lg:hidden">
                  <div className="grid grid-cols-1 gap-4">
                    {visible.map(p => <ProductCard key={p.id} product={p} />)}
                  </div>
                </div>

                <div className="hidden lg:block">
                  {viewMode === 'grid' ? (
                    <div className="grid grid-cols-4 gap-4">
                      {visible.map(p => <ProductCard key={p.id} product={p} />)}
                    </div>
                  ) : (
                    <div className="grid grid-cols-5 gap-4">
                      {visible.map(p => <ProductCard key={p.id} product={p} />)}
                    </div>
                  )}
                </div>
                
                <div ref={ref} className="flex h-20 items-center justify-center">
                  {isLoading && (
                    <div className="flex items-center gap-1.5">
                      <div className="h-3 w-3 animate-bounce rounded-full bg-brand" style={{ animationDelay: '0ms' }} />
                      <div className="h-3 w-3 animate-bounce rounded-full bg-brand" style={{ animationDelay: '150ms' }} />
                      <div className="h-3 w-3 animate-bounce rounded-full bg-brand" style={{ animationDelay: '300ms' }} />
                    </div>
                  )}
                </div>
              </>
            )}

            <div className="mt-12 border-t pt-8 pb-10">
              <h2 className="mb-6 text-xl font-bold text-gray-900">Возможно, вам понравится</h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {recommendations.map(p => (
                  <Link 
                    key={p.id} 
                    to={`/product/${p.id}`}
                    className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-md border"
                  >
                    <div className="aspect-square w-full overflow-hidden bg-gray-100">
                      <img src={p.image} alt={p.title} className="h-full w-full object-cover transition group-hover:scale-105" />
                    </div>
                    <div className="p-3">
                      <h3 className="line-clamp-2 text-sm font-medium">{p.title}</h3>
                      <div className="mt-2 font-bold text-brand">{formatPrice(p.price)}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}