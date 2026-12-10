import { clsx } from '@/lib/clsx';
import { initials } from '@/lib/format';

interface AvatarProps {
  name: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizes = {
  sm: 'h-8 w-8 text-[11px]',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
};

const palette = [
  'bg-primary-100 text-primary-700',
  'bg-teal-100 text-teal-700',
  'bg-amber-100 text-amber-700',
  'bg-rose-100 text-rose-700',
  'bg-sky-100 text-sky-700',
];

export function Avatar({ name, src, size = 'md', className }: AvatarProps) {
  const colorIndex = name.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % palette.length;
  if (src) {
    return <img src={src} alt={name} className={clsx('rounded-full object-cover', sizes[size], className)} />;
  }
  return (
    <div
      className={clsx('flex shrink-0 items-center justify-center rounded-full font-semibold', sizes[size], palette[colorIndex], className)}
      aria-hidden
    >
      {initials(name)}
    </div>
  );
}
