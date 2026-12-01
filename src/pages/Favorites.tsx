import { Link } from 'react-router-dom';
import { useFavStore } from '../store/useFavStore';
import { ProductGrid } from '../components/product/ProductGrid';
import { Button } from '../components/ui/Button';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';

export default function Favorites() {
  const items = useFavStore((s) => s.items);

  return (
    <div className="space-y-4">
      <Breadcrumbs paths={[{ name: 'Избранное' }]} />

      {items.length === 0 ? (
        <div className="py-16 text-center">
          <p className="mb-4 text-gray-500">В избранном пусто</p>
          <Link to="/">
            <Button>На главную</Button>
          </Link>
        </div>
      ) : (
        <>
          <h1 className="text-lg font-bold">Избранное ({items.length})</h1>
          <ProductGrid items={items} />
        </>
      )}
    </div>
  );
}
