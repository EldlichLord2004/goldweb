import type { ReactNode } from 'react';
import { Placeholder } from '@/components/common/Placeholder';
import { CONTAINER_WRAP } from '@/components/layout/Header';

interface EditorialSectionProps {
  id: string;
  title: ReactNode;
  reverse?: boolean;
  spacing: string;
  children: ReactNode;
}

export function EditorialSection({
  id,
  title,
  reverse = false,
  spacing,
  children,
}: EditorialSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`${CONTAINER_WRAP} ${spacing} grid items-center gap-7 sm:gap-12 ${
        reverse ? 'md:grid-cols-[1fr_.83fr]' : 'md:grid-cols-[.68fr_1fr]'
      }`}
    >
      <div className={reverse ? 'md:order-2 md:pl-[10%]' : ''}>
        <h2
          id={`${id}-title`}
          className="text-2xl leading-tight font-medium sm:text-[clamp(1.45rem,2.55vw,2.3rem)]"
        >
          {title}
        </h2>
        {children}
      </div>
      <Placeholder
        className={`aspect-[1.49] w-full border-[3px] border-gold bg-[#e9e2d2] ${
          reverse
            ? 'order-first rounded-[19%_79%_63%_30%/37%_47%_62%_40%]'
            : 'rounded-tl-[29%] rounded-br-[29%]'
        }`}
      />
    </section>
  );
}