import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { AddToCartButton } from '../AddToCartButton';
import { useCartStore } from '../../../store/useCartStore';
import { mockProduct } from './mocks/product';

vi.mock('../../../store/useCartStore', () => ({
  useCartStore: vi.fn()
}));

describe('AddToCartButton', () => {
  const mockSetQty = vi.fn();
  const mockRemove = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('должен отображать кнопку "В корзину", если товар отсутствует', () => {
    (useCartStore as any).mockReturnValue({ items: [] });
    
    render(<AddToCartButton product={mockProduct} />);
    
    expect(screen.getByText(/в корзину/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /плюс/i })).not.toBeInTheDocument();
  });

  it('должен показывать счетчик при наличии товара', () => {
    (useCartStore as any).mockReturnValue({
      items: [{ product: mockProduct, quantity: 2 }],
      setQty: mockSetQty,
      remove: mockRemove
    });
    
    render(<AddToCartButton product={mockProduct} />);
    
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('должен вызывать setQty при клике на плюс', () => {
    (useCartStore as any).mockReturnValue({
      items: [{ product: mockProduct, quantity: 1 }],
      setQty: mockSetQty,
      remove: mockRemove
    });
    
    render(<AddToCartButton product={mockProduct} />);
    
    const buttons = screen.getAllByRole('button');
    const plusButton = buttons[1];
    
    fireEvent.click(plusButton);
    expect(mockSetQty).toHaveBeenCalledWith(mockProduct.id, 2);
  });
});