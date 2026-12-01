import { Minus, Plus, ShoppingCart } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import type { Product } from '../../types';

export function AddToCartButton({ product }: { product: Product }) {
  const { items, add, setQty, remove } = useCartStore();
  const cartItem = items.find((i) => i.product.id === product.id);

  const handleMinus = () => {
    if (cartItem && cartItem.quantity === 1) {
      remove(product.id);
    } else if (cartItem) {
      setQty(product.id, cartItem.quantity - 1);
    }
  };

  if (cartItem) {
    return (
      <div className="flex w-full items-center justify-between rounded-xl bg-gray-100 px-2 py-1 text-gray-900">
        <button
          onClick={handleMinus}
          className="rounded-lg p-1.5 hover:bg-white transition"
        >
          <Minus size={18} />
        </button>
        <span className="font-bold">{cartItem.quantity}</span>
        <button
          onClick={() => setQty(product.id, cartItem.quantity + 1)}
          className="rounded-lg p-1.5 hover:bg-white transition"
        >
          <Plus size={18} />
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => add(product)}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-2.5 font-medium text-white transition hover:bg-red-600"
    >
      <ShoppingCart size={18} />В корзину
    </button>
  );
}
