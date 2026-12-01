import { Search, ArrowLeft, X, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useSearchStore } from '../../store/useSearchStore';
import { useUiStore } from '../../store/useUiStore';
import { products } from '../../data/products';
import { popularTags, isValidSearch } from '../../data/tags';
import { lockScroll, unlockScroll } from '../../utils/scrollLock';

const catalogData = [
  {
    id: 'electronics',
    title: 'Электроника',
    sub: ['Смартфоны', 'Наушники', 'Телевизоры', 'Фотоаппараты', 'Умные часы'],
  },
  {
    id: 'computers',
    title: 'Компьютеры',
    sub: ['Ноутбуки', 'Мониторы', 'Планшеты', 'Клавиатуры', 'Мыши'],
  },
  {
    id: 'appliances',
    title: 'Бытовая техника',
    sub: [
      'Пылесосы',
      'Кофеварки',
      'Мультиварки',
      'Холодильники',
      'Стиральные машины',
    ],
  },
];

export function MobileSearch() {
  const nav = useNavigate();
  const { isMobileSearchOpen, closeMobileSearch, searchQuery, setSearchQuery } =
    useUiStore();
  const { history, push, remove, clear } = useSearchStore();

  useEffect(() => {
    if (isMobileSearchOpen) {
      lockScroll();
    } else {
      unlockScroll();
    }
    return () => {
      unlockScroll();
    };
  }, [isMobileSearchOpen]);

  if (!isMobileSearchOpen) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (isValidSearch(searchQuery, products, catalogData)) {
      push(searchQuery.trim());
    }
    nav(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    closeMobileSearch();
  };

  const handleTagClick = (tag: string) => {
    push(tag);
    setSearchQuery(tag);
    nav(`/search?q=${encodeURIComponent(tag)}`);
    closeMobileSearch();
  };

  const handleProductClick = (id: number) => {
    closeMobileSearch();
    nav(`/product/${id}`);
  };

  const getSortedSuggestions = () => {
    if (!searchQuery.trim()) return [];
    const lowerQ = searchQuery.toLowerCase();

    const startsWith = products.filter((p) =>
      p.title.toLowerCase().startsWith(lowerQ)
    );
    const includes = products.filter(
      (p) =>
        !p.title.toLowerCase().startsWith(lowerQ) &&
        (p.title.toLowerCase().includes(lowerQ) ||
          p.category.toLowerCase().includes(lowerQ) ||
          p.description.toLowerCase().includes(lowerQ))
    );

    return [...startsWith, ...includes].slice(0, 10);
  };

  const getFallbackTags = () => {
    if (!searchQuery.trim()) return [];
    const firstTwoLetters = searchQuery.substring(0, 2).toLowerCase();
    return popularTags
      .filter((t) => t.toLowerCase().startsWith(firstTwoLetters))
      .slice(0, 5);
  };

  const getFallbackProducts = () => {
    if (!searchQuery.trim()) return [];
    const firstTwoLetters = searchQuery.substring(0, 2).toLowerCase();
    return products
      .filter(
        (p) =>
          p.title.toLowerCase().includes(firstTwoLetters) ||
          p.category.toLowerCase().includes(firstTwoLetters)
      )
      .slice(0, 10);
  };

  const suggestions = getSortedSuggestions();

  const matchingTags = searchQuery.trim()
    ? popularTags
        .filter((t) => t.toLowerCase().startsWith(searchQuery.toLowerCase()))
        .slice(0, 5)
    : [];

  const fallbackTags =
    searchQuery.trim() && suggestions.length === 0 && matchingTags.length === 0
      ? getFallbackTags()
      : [];

  const fallbackSuggestions =
    searchQuery.trim() &&
    suggestions.length === 0 &&
    matchingTags.length === 0 &&
    fallbackTags.length === 0
      ? getFallbackProducts()
      : [];

  const defaultTags = popularTags.slice(0, 7);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-white sm:hidden">
      <div className="flex items-center gap-3 border-b p-3 bg-gray-50">
        <button onClick={closeMobileSearch} className="p-1 text-gray-600">
          <ArrowLeft size={24} />
        </button>
        <form
          onSubmit={submit}
          className="relative flex flex-1 items-center rounded-xl bg-gray-200 px-3 py-2"
        >
          <Search className="text-gray-500 mr-2" size={18} />
          <input
            autoFocus
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Найти товары"
            className="w-full bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-gray-400"
            >
              <X size={18} />
            </button>
          )}
        </form>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {searchQuery.trim() === '' ? (
          <>
            {history.length > 0 && (
              <div className="mb-6">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-gray-900">
                    История поиска
                  </h3>
                  <button onClick={clear} className="text-xs text-brand">
                    Очистить
                  </button>
                </div>
                <ul className="space-y-3">
                  {history.map((h) => (
                    <li
                      key={h}
                      className="flex items-center justify-between group"
                    >
                      <button
                        onClick={() => {
                          setSearchQuery(h);
                          nav(`/search?q=${encodeURIComponent(h)}`);
                          closeMobileSearch();
                        }}
                        className="flex-1 text-left text-sm text-gray-700"
                      >
                        {h}
                      </button>
                      <button
                        onClick={() => remove(h)}
                        className="p-1 text-gray-400"
                      >
                        <X size={16} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <h3 className="mb-3 text-sm font-bold text-gray-900">
                Рекомендации
              </h3>
              <div className="space-y-2">
                {defaultTags.map((tag) => (
                  <div
                    key={tag}
                    onClick={() => handleTagClick(tag)}
                    className="flex cursor-pointer items-center gap-3 rounded-lg p-2 hover:bg-gray-50 transition"
                  >
                    <TrendingUp size={18} className="text-gray-400" />
                    <span className="text-sm font-medium">{tag}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="space-y-4">
            {matchingTags.length > 0 && (
              <div>
                <h3 className="mb-2 text-xs font-semibold text-gray-400 uppercase">
                  Возможно, вы искали
                </h3>
                <div className="space-y-2">
                  {matchingTags.map((tag) => (
                    <div
                      key={tag}
                      onClick={() => handleTagClick(tag)}
                      className="flex cursor-pointer items-center gap-3 rounded-lg p-2 hover:bg-gray-50 transition"
                    >
                      <Search size={18} className="text-gray-400" />
                      <span className="text-sm font-medium">{tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {suggestions.length > 0 && (
              <div>
                <h3 className="mb-2 text-xs font-semibold text-gray-400 uppercase">
                  Товары
                </h3>
                <div className="space-y-3">
                  {suggestions.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => handleProductClick(p.id)}
                      className="flex cursor-pointer items-center gap-3"
                    >
                      <img
                        src={p.image}
                        className="h-12 w-12 rounded-lg object-cover"
                        alt=""
                      />
                      <span className="text-sm font-medium line-clamp-1">
                        {p.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {fallbackTags.length > 0 && (
              <div>
                <h3 className="mb-2 text-xs font-semibold text-gray-400 uppercase">
                  Возможно, вы искали
                </h3>
                <div className="space-y-2">
                  {fallbackTags.map((tag) => (
                    <div
                      key={tag}
                      onClick={() => handleTagClick(tag)}
                      className="flex cursor-pointer items-center gap-3 rounded-lg p-2 hover:bg-gray-50 transition"
                    >
                      <Search size={18} className="text-gray-400" />
                      <span className="text-sm font-medium">{tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {fallbackSuggestions.length > 0 && (
              <div>
                <h3 className="mb-2 text-xs font-semibold text-gray-400 uppercase">
                  Товары (по первым буквам)
                </h3>
                <div className="space-y-3">
                  {fallbackSuggestions.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => handleProductClick(p.id)}
                      className="flex cursor-pointer items-center gap-3"
                    >
                      <img
                        src={p.image}
                        className="h-12 w-12 rounded-lg object-cover"
                        alt=""
                      />
                      <span className="text-sm font-medium line-clamp-1">
                        {p.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {suggestions.length === 0 &&
              matchingTags.length === 0 &&
              fallbackTags.length === 0 &&
              fallbackSuggestions.length === 0 && (
                <div className="text-center text-sm text-gray-500 mt-10">
                  Ничего не найдено
                </div>
              )}
          </div>
        )}
      </div>
    </div>
  );
}
