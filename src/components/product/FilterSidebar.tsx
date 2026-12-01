import { useState } from 'react';

interface FilterSidebarProps {
  minPrice: number;
  maxPrice: number;
  currentMin: number;
  currentMax: number;
  onPriceChange: (min: number, max: number) => void;
  sort: string;
  onSortChange: (sort: string) => void;
}

export function FilterSidebar({
  minPrice,
  maxPrice,
  currentMin,
  currentMax,
  onPriceChange,
  sort,
  onSortChange,
}: FilterSidebarProps) {
  const [minVal, setMinVal] = useState(currentMin.toString());
  const [maxVal, setMaxVal] = useState(currentMax.toString());

  if (currentMin !== Number(minVal) && document.activeElement?.tagName !== 'INPUT') {
    setMinVal(currentMin.toString());
  }
  if (currentMax !== Number(maxVal) && document.activeElement?.tagName !== 'INPUT') {
    setMaxVal(currentMax.toString());
  }

  const handleApply = () => {
    let min = Number(minVal) || minPrice;
    let max = Number(maxVal) || maxPrice;
    
    if (min < 0) min = 0;
    if (max > maxPrice) max = maxPrice;
    if (min > max) min = max;

    setMinVal(min.toString());
    setMaxVal(max.toString());
    onPriceChange(min, max);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleApply();
      e.currentTarget.blur();
    }
    if (e.key === '-') {
      e.preventDefault();
    }
  };

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val.includes('-')) return;
    setMinVal(val);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val.includes('-')) return;
    setMaxVal(val);
  };

  return (
    <div className="space-y-8 pb-6">
      <div>
        <h3 className="mb-3 font-semibold text-gray-900">Сортировка</h3>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'popular', label: 'По популярности' },
            { id: 'price_asc', label: 'Сначала дешевые' },
            { id: 'price_desc', label: 'Сначала дорогие' },
            { id: 'rating', label: 'По рейтингу' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onSortChange(item.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                sort === item.id 
                  ? "bg-brand text-white shadow-sm" 
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 font-semibold text-gray-900">Цена</h3>
        <div className="flex flex-col gap-3">
          <div className="relative w-full">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">от</span>
            <input
              type="text"
              value={minVal}
              onChange={handleMinChange}
              onBlur={handleApply}
              onKeyDown={handleKeyDown}
              className="w-full rounded-lg border py-2 pl-10 pr-3 text-sm outline-none focus:border-brand focus:ring-1 focus:ring-brand"
            />
          </div>
          <div className="relative w-full">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">до</span>
            <input
              type="text"
              value={maxVal}
              onChange={handleMaxChange}
              onBlur={handleApply}
              onKeyDown={handleKeyDown}
              className="w-full rounded-lg border py-2 pl-10 pr-3 text-sm outline-none focus:border-brand focus:ring-1 focus:ring-brand"
            />
          </div>
        </div>
        <button 
          onClick={handleApply}
          className="mt-4 w-full rounded-lg bg-gray-100 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-200"
        >
          Применить
        </button>
      </div>
    </div>
  );
}