import { describe, it, expect } from 'vitest';
import { formatPrice } from '../formatPrice';

describe('formatPrice', () => {
  it('должен форматировать целое число в рубли', () => {
    const result = formatPrice(1000);
    expect(result).toMatch(/\d[\s\u00A0]*\d/);
    expect(result).toContain('₽');
  });

  it('должен округлять дробные значения', () => {
    const result = formatPrice(1999.9);
    expect(result).toMatch(/2[\s\u00A0]*000/);
  });

  it('должен обрабатывать нулевое значение', () => {
    const result = formatPrice(0);
    expect(result).toContain('0');
    expect(result).toContain('₽');
  });

  it('должен работать с большими числами', () => {
    const result = formatPrice(1000000);
    expect(result).toMatch(/1[\s\u00A0]*000[\s\u00A0]*000/);
  });
});