import { Icon } from './Icon';

interface PlaceholderProps {
  className?: string;
  label?: string;
  compact?: boolean;
}

export function Placeholder({
  className = '',
  label = 'Hình ảnh minh họa',
  compact = false,
}: PlaceholderProps) {
  return (
    <div
      className={`grid min-w-0 place-items-center overflow-hidden text-[#615c51] ${className}`}
      role="img"
      aria-label={label}
    >
      <div aria-hidden="true" className="flex flex-col items-center gap-2 px-2 text-center">
        <Icon name="image" className={compact ? 'size-6' : 'size-8 sm:size-10'} />
        {!compact && <span className="text-sm font-medium">{label}</span>}
      </div>
    </div>
  );
}