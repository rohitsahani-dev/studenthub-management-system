import { getAvatarPalette, getInitials } from '../../utils/studentHelpers';

interface AvatarProps {
  name: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_MAP = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-9 h-9 text-xs',
  lg: 'w-11 h-11 text-sm',
  xl: 'w-28 h-28 text-3xl',
};

export function Avatar({ name, src, size = 'md', className = '' }: AvatarProps) {
  const palette = getAvatarPalette(name);
  const initials = getInitials(name);

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        referrerPolicy="no-referrer"
        className={`rounded-full object-cover shrink-0 border border-white/80 dark:border-[#2A3459] ${SIZE_MAP[size]} ${className}`}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`rounded-full shrink-0 inline-flex items-center justify-center font-semibold select-none ${palette} ${SIZE_MAP[size]} ${className}`}
    >
      {initials}
    </div>
  );
}
