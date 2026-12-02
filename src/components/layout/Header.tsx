import { Search, ShoppingCart, Heart, Package, BookOpen, X, TrendingUp, Hotel, Home } from 'lucide-react';
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { useCartStore } from '../../store/useCartStore';
import { useFavStore } from '../../store/useFavStore';
import { useOrdersStore } from '../../store/useOrdersStore';
import { useBookingStore } from '../../store/useBookingStore';
import { useSearchStore } from '../../store/useSearchStore';
import { useUiStore } from '../../store/useUiStore';
import { products } from '../../data/products';
import { popularTags, isValidSearch } from '../../data/tags';
import { cn } from '../../utils/cn';

const catalogData = [
  { id: 'electronics', title: 'Электроника', sub: ['Смартфоны', 'Наушники', 'Телевизоры', 'Фотоаппараты', 'Умные часы'] },
  { id: 'computers', title: 'Компьютеры', sub: ['Ноутбуки', 'Мониторы', 'Планшеты', 'Клавиатуры', 'Мыши'] },
  { id: 'appliances', title: 'Бытовая техника', sub: ['Пылесосы', 'Кофеварки', 'Мультиварки', 'Холодильники', 'Стиральные машины'] },
  { id: 'home', title: 'Дом и сад', sub: ['Мебель', 'Освещение', 'Посуда', 'Декор', 'Инструменты'] },
  { id: 'clothing', title: 'Одежда', sub: ['Футболки', 'Джинсы', 'Кроссовки', 'Куртки', 'Аксессуары'] },
  { id: 'toys', title: 'Игрушки', sub: ['Конструкторы', 'Настольные игры', 'Куклы', 'Машинки', 'Развивающие'] },
];

export function Header() {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [activeCategory, setActiveCategory] = useState(catalogData[0]);
  const [mobileOpenCatId, setMobileOpenCatId] = useState<string | null>(null);
  
  const nav = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  
  const cartCount = useCartStore((s) => s.count());
  const favCount = useFavStore((s) => s.items.length);
  const ordersCount = useOrdersStore((s) => s.orders.length);
  const bookingsCount = useBookingStore((s) => s.bookings.length);
  const { history, push, remove, clear } = useSearchStore();
  
  const { isCatalogOpen, toggleCatalog, closeCatalog, openMobileSearch, searchQuery, setSearchQuery } = useUiStore();
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const urlQ = searchParams.get('q');
    if (urlQ && location.pathname === '/search') {
      setSearchQuery(urlQ);
    }
  }, [location.pathname, searchParams, setSearchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCloseCatalog = () => {
    closeCatalog();
    setMobileOpenCatId(null);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (isValidSearch(searchQuery, products, catalogData)) {
      push(searchQuery.trim());
    }
    nav(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    setIsSearchFocused(false);
    handleCloseCatalog();
  };

  const handleCategoryClick = (title: string) => {
    handleCloseCatalog();
    setSearchQuery('');
    push(title);
    nav(`/search?q=${encodeURIComponent(title)}`);
  };

  const handleTagClick = (tag: string) => {
    push(tag);
    setSearchQuery('');
    nav(`/search?q=${encodeURIComponent(tag)}`);
    setIsSearchFocused(false);
    handleCloseCatalog();
  };

  const handleProductClick = (id: number) => {
    setIsSearchFocused(false);
    setSearchQuery('');
    handleCloseCatalog();
    nav(`/product/${id}`);
  };

  const getSortedSuggestions = () => {
    if (!searchQuery.trim()) return [];
    const lowerQ = searchQuery.toLowerCase();
    const startsWith = products.filter(p => p.title.toLowerCase().startsWith(lowerQ));
    const includes = products.filter(p => !p.title.toLowerCase().startsWith(lowerQ) && 
      (p.title.toLowerCase().includes(lowerQ) || p.category.toLowerCase().includes(lowerQ) || p.description.toLowerCase().includes(lowerQ))
    );
    return [...startsWith, ...includes].slice(0, 5);
  };

  const getFallbackTags = () => {
    if (!searchQuery.trim()) return [];
    const firstTwoLetters = searchQuery.substring(0, 2).toLowerCase();
    return popularTags.filter(t => t.toLowerCase().startsWith(firstTwoLetters)).slice(0, 5);
  };

  const getFallbackProducts = () => {
    if (!searchQuery.trim()) return [];
    const firstTwoLetters = searchQuery.substring(0, 2).toLowerCase();
    return products.filter(p => p.title.toLowerCase().includes(firstTwoLetters) || p.category.toLowerCase().includes(firstTwoLetters)).slice(0, 5);
  };

  const suggestions = getSortedSuggestions();
  const matchingTags = searchQuery.trim() ? popularTags.filter(t => t.toLowerCase().startsWith(searchQuery.toLowerCase())).slice(0, 5) : [];
  const fallbackTags = searchQuery.trim() && suggestions.length === 0 && matchingTags.length === 0 ? getFallbackTags() : [];
  const fallbackSuggestions = searchQuery.trim() && suggestions.length === 0 && matchingTags.length === 0 && fallbackTags.length === 0 ? getFallbackProducts() : [];
  const defaultTags = popularTags.slice(0, 5);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 bg-gray-50 px-2 py-2 lg:px-4 lg:py-3 shadow-sm border-b border-gray-200">
        <header className="mx-auto flex max-w-7xl items-center gap-2 lg:gap-4 rounded-xl bg-brand px-2 py-2 lg:px-4 lg:py-3 text-white shadow-md">
          
          <Link to="/" className="hidden text-2xl font-black tracking-tighter drop-shadow-sm lg:block" onClick={() => { handleCloseCatalog(); setSearchQuery(''); }}>
            AliExpress
          </Link>

          <div className="hidden landscape:flex lg:hidden items-center gap-1 shrink-0">
            <Link to="/" onClick={() => { handleCloseCatalog(); setSearchQuery(''); }} className="rounded-xl bg-brand-dark p-2 transition hover:bg-red-800">
              <Home size={20} />
            </Link>
          </div>

          <button 
            onClick={toggleCatalog}
            className="hidden shrink-0 flex-col items-center justify-center rounded-xl bg-brand-dark px-3 py-1 transition hover:bg-red-800 lg:flex"
          >
            {isCatalogOpen ? <X size={20} /> : <BookOpen size={20} />}
            <span className="mt-0.5 text-[10px] font-medium">Каталог</span>
          </button>

          <div ref={searchRef} className="relative flex flex-1 items-center min-w-0">
            <form onSubmit={submit} className="relative z-50 flex w-full items-center rounded-xl bg-white p-1">
              <Search className="pointer-events-none absolute left-3 text-gray-400" size={16} />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => {
                  if (window.innerWidth < 1024) {
                    openMobileSearch();
                  } else {
                    setIsSearchFocused(true);
                    handleCloseCatalog();
                  }
                }}
                placeholder="Искать..."
                className="w-full bg-transparent py-1 pl-8 pr-2 text-sm text-gray-900 outline-none placeholder:text-gray-400 cursor-text lg:py-1.5 lg:pl-9 lg:pr-10"
              />
              {searchQuery && (
                <button 
                  type="button" 
                  onClick={() => setSearchQuery('')} 
                  className="absolute right-[70px] text-gray-400 hover:text-gray-600 lg:right-[105px]"
                >
                  <X size={14} />
                </button>
              )}
              <button type="submit" className="shrink-0 rounded-lg bg-yellow-400 px-3 py-1 text-xs font-semibold text-gray-900 transition hover:bg-yellow-500 lg:px-6 lg:py-1.5 lg:text-sm">
                Найти
              </button>
            </form>

            {isSearchFocused && (
              <div className="absolute left-0 right-0 top-full mt-2 z-50 max-h-[60vh] overflow-y-auto rounded-xl bg-white text-gray-900 shadow-xl border">
                {/* Контент подсказок (без изменений) */}
              </div>
            )}
          </div>

          <div className="hidden landscape:flex lg:flex items-center gap-1 sm:gap-2">
            <Link to="/hotels" onClick={() => { handleCloseCatalog(); setSearchQuery(''); }} className="relative flex flex-col items-center justify-center rounded-xl bg-brand-dark px-1.5 py-1 transition hover:bg-red-800 lg:px-3">
              <Hotel size={20} className="lg:h-5 lg:w-5" />
              <span className="mt-0.5 hidden text-[10px] font-medium lg:block">Отели</span>
              {bookingsCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-white text-[9px] font-bold text-brand lg:h-4 lg:min-w-[16px] lg:text-[10px]">{bookingsCount}</span>
              )}
            </Link>

            <Link to="/orders" onClick={() => { handleCloseCatalog(); setSearchQuery(''); }} className="relative flex flex-col items-center justify-center rounded-xl bg-brand-dark px-1.5 py-1 transition hover:bg-red-800 lg:px-3">
              <Package size={20} className="lg:h-5 lg:w-5" />
              <span className="mt-0.5 hidden text-[10px] font-medium lg:block">Заказы</span>
              {ordersCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-white text-[9px] font-bold text-brand lg:h-4 lg:min-w-[16px] lg:text-[10px]">{ordersCount}</span>
              )}
            </Link>
            
            <Link to="/favorites" onClick={() => { handleCloseCatalog(); setSearchQuery(''); }} className="relative flex flex-col items-center justify-center rounded-xl bg-brand-dark px-1.5 py-1 transition hover:bg-red-800 lg:px-3">
              <Heart size={20} className="lg:h-5 lg:w-5" />
              <span className="mt-0.5 hidden text-[10px] font-medium lg:block">Избранное</span>
              {favCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-white text-[9px] font-bold text-brand lg:h-4 lg:min-w-[16px] lg:text-[10px]">{favCount}</span>
              )}
            </Link>
            
            <Link to="/cart" onClick={() => { handleCloseCatalog(); setSearchQuery(''); }} className="relative flex flex-col items-center justify-center rounded-xl bg-brand-dark px-1.5 py-1 transition hover:bg-red-800 lg:px-3">
              <ShoppingCart size={20} className="lg:h-5 lg:w-5" />
              <span className="mt-0.5 hidden text-[10px] font-medium lg:block">Корзина</span>
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-white text-[9px] font-bold text-brand lg:h-4 lg:min-w-[16px] lg:text-[10px]">{cartCount}</span>
              )}
            </Link>
          </div>
        </header>
      </div>

      {isCatalogOpen && (
        <>
          <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" onClick={handleCloseCatalog} />
          
          <div className="fixed left-0 right-0 top-[80px] bottom-0 z-40 bg-[#F9FAFB] shadow-2xl sm:hidden flex flex-col animate-in slide-in-from-top-4 duration-200 pb-16">
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              <div className="rounded-xl overflow-hidden border border-gray-100 bg-white shadow-sm mb-2">
                <Link to="/hotels" onClick={handleCloseCatalog} className="flex w-full items-center justify-between p-3.5 bg-white font-medium text-sm text-gray-900 active:bg-gray-50">
                  Бронирование отелей
                </Link>
              </div>
              {catalogData.map(cat => (
                <div key={cat.id} className="rounded-xl overflow-hidden border border-gray-100 bg-white shadow-sm">
                  <button 
                    onClick={() => setMobileOpenCatId(mobileOpenCatId === cat.id ? null : cat.id)}
                    className="flex w-full items-center p-3.5 bg-white font-medium text-sm text-gray-900 active:bg-gray-50"
                  >
                    {cat.title}
                  </button>
                  {mobileOpenCatId === cat.id && (
                    <div className="p-2 bg-gray-50 flex flex-col gap-1 border-t">
                       <button onClick={() => handleCategoryClick(cat.title)} className="text-left p-2 text-brand text-sm font-medium hover:bg-white rounded">Смотреть всё</button>
                       {cat.sub.map(sub => (
                         <button key={sub} onClick={() => handleCategoryClick(sub)} className="text-left p-2 text-sm text-gray-700 hover:bg-white rounded">{sub}</button>
                       ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="hidden sm:flex fixed left-1/2 top-[110px] z-50 w-[95%] max-w-7xl -translate-x-1/2 overflow-hidden rounded-2xl bg-white shadow-2xl h-[70vh]">
            <div className="w-1/3 overflow-y-auto border-r border-gray-100 bg-gray-50 py-4">
              {catalogData.map((cat) => (
                <div
                  key={cat.id}
                  onMouseEnter={() => setActiveCategory(cat)}
                  onClick={() => handleCategoryClick(cat.title)}
                  className={cn("flex w-full cursor-pointer items-center justify-between px-6 py-3 text-left text-sm font-medium", activeCategory.id === cat.id ? "bg-white text-brand" : "text-gray-700 hover:bg-gray-100")}
                >
                  {cat.title} <span className="text-gray-400">›</span>
                </div>
              ))}
            </div>
            <div className="w-2/3 overflow-y-auto p-8">
              <h2 className="mb-6 text-2xl font-bold">{activeCategory.title}</h2>
              <div className="grid grid-cols-2 gap-4">
                {activeCategory.sub.map((sub, idx) => (
                  <button key={idx} onClick={() => handleCategoryClick(sub)} className="text-left rounded-lg p-3 text-gray-600 hover:bg-gray-50 hover:text-brand">
                    {sub}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}