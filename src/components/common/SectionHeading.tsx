import type { ReactNode } from 'react';

export function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex min-h-11 flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-6">
      <h2 className="text-lg font-medium text-ink sm:text-xl">{title}</h2>
      <span aria-hidden="true" className="min-w-5 flex-1 border-t border-[#dedbd5]" />
      {children}
    </div>
  );
}