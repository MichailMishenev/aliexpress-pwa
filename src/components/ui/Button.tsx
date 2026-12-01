import { cn } from '../../utils/cn';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost' | 'outline';
};

export function Button({ variant = 'primary', className, ...props }: Props) {
  const base =
    'inline-flex items-center justify-center rounded-xl px-4 py-2 font-medium transition disabled:opacity-50 whitespace-nowrap select-none';
  const variants = {
    primary: 'bg-brand text-white hover:bg-red-600',
    ghost: 'hover:bg-gray-100',
    outline: 'border border-gray-300 hover:bg-gray-50',
  };
  return (
    <button className={cn(base, variants[variant], className)} {...props} />
  );
}
