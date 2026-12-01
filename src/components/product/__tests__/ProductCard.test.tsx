import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ProductCard } from '../ProductCard';
import { useFavStore } from '../../../store/useFavStore';
import { mockProduct } from '../../ui/__tests__/mocks/product';

vi.mock('../../../store/useFavStore');
vi.mock('react-router-dom', () => ({
  Link: ({ children, to }: any) => <a href={to}>{children}</a>
}));

describe('ProductCard', () => {
  const mockToggle = vi.fn();
  const mockHas = vi.fn().mockReturnValue(false);

  beforeEach(() => {
    vi.clearAllMocks();
    (useFavStore as any).mockImplementation((selector: any) => {
      if (typeof selector === 'function') {
        return selector({ toggle: mockToggle, has: mockHas, items: [] });
      }
      return { toggle: mockToggle, has: mockHas, items: [] };
    });
  });

  it('должен отображать серое сердце, если товар не в избранном', () => {
    render(<ProductCard product={mockProduct} />);
    
    const heartSvg = document.querySelector('.lucide-heart');
    expect(heartSvg).toHaveClass('text-gray-500');
  });

  it('должен вызывать toggle при клике на сердце', () => {
    render(<ProductCard product={mockProduct} />);
    
    const heartButton = document.querySelector('.lucide-heart')?.closest('button');
    fireEvent.click(heartButton!);
    
    expect(mockToggle).toHaveBeenCalledWith(mockProduct);
  });

  it('должен отображать название товара и цену', () => {
    render(<ProductCard product={mockProduct} />);
    
    expect(screen.getByText(mockProduct.title)).toBeInTheDocument();
    expect(screen.getByText(/1 000/)).toBeInTheDocument();
  });
});