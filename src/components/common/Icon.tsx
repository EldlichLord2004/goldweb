import type { ReactNode } from 'react';

export type IconName =
  | 'image'
  | 'left'
  | 'right'
  | 'arrow'
  | 'search'
  | 'bag'
  | 'close'
  | 'mark';

export function Icon({ name, className = 'size-5' }: { name: IconName; className?: string }) {
  const paths: Record<IconName, ReactNode> = {
    image: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="8.5" cy="9" r="1.5" />
        <path d="m3.5 17 5-4 3 2 4.5-5 4.5 5" />
      </>
    ),
    left: <path d="m15 18-6-6 6-6" />,
    right: <path d="m9 18 6-6-6-6" />,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    search: (
      <>
        <circle cx="10" cy="10" r="6" />
        <path d="m14.5 14.5 5 5" />
      </>
    ),
    bag: (
      <>
        <path d="M5 8h14l1 12H4L5 8Z" />
        <path d="M9 10V7a3 3 0 0 1 6 0v3" />
      </>
    ),
    close: <path d="m6 6 12 12M18 6 6 18" />,
    mark: (
      <path d="m2 15 5-3 4 6-5 2-4-5ZM7 9l5-3 7 11-5 3L7 9ZM14 5l5-2 5 8-5 3-5-9Z" />
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}