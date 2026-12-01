import { Star } from 'lucide-react';

export function RatingStars({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-0.5 text-yellow-500">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          fill={i < Math.round(value) ? 'currentColor' : 'none'}
        />
      ))}
      <span className="ml-1 text-xs text-gray-500">{value}</span>
    </div>
  );
}
