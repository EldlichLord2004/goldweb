import { useState } from 'react';
import styles from './JewelryShowcase.module.scss';
import { Icon } from '@/components/common/Icon';
import { Placeholder } from '@/components/common/Placeholder';
import { CONTAINER_WRAP, GOLD_BUTTON_CLASS } from '@/components/layout/Header';
import { SHOWCASE_ITEMS } from '@/data/showcase.mock';
import { formatVND } from '@/utils/format';
import type { ProductCategorySlug } from '@/types/product.types';

interface JewelryShowcaseProps {
  onBrowseCategory: (category: ProductCategorySlug) => void;
}

export function JewelryShowcase({ onBrowseCategory }: JewelryShowcaseProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [focusedAction, setFocusedAction] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<string[]>([]);

  const active = focusedAction ?? hovered ?? selected;

  return (
    <section
      id="showcase"
      aria-labelledby="showcase-title"
      className={`${CONTAINER_WRAP} mt-14 scroll-mt-6 sm:mt-[7vw]`}
    >
      <div className="mb-5 flex items-center gap-4 sm:mb-7">
        <h2 id="showcase-title" className="text-2xl font-medium tracking-tight sm:text-3xl">
          Bộ sưu tập trưng bày
        </h2>
        <span aria-hidden="true" className="flex-1 border-t border-[#dedbd5]" />
      </div>

      <div
        className="flex flex-col gap-2.5 md:h-[clamp(25rem,42vw,34rem)] md:flex-row md:gap-3"
        onPointerLeave={() => setHovered(null)}
      >
        {SHOWCASE_ITEMS.map((item, index) => {
          const expanded = active === index;
          return (
            <article
              key={item.id}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setHovered(index);
              }}
              onKeyDown={(event) => {
                if (event.key !== 'Escape' || !expanded) return;
                event.preventDefault();
                setHovered(null);
                setSelected(null);
                event.currentTarget.querySelector('button')?.focus();
              }}
              className={`${styles.panel} ${expanded ? styles.expanded : ''}`}
            >
              {failedImages.includes(item.imageKey) ? (
                <Placeholder
                  className="absolute inset-0 bg-[#e6ddc7]"
                  label={`Không tải được ảnh ${item.name}`}
                />
              ) : (
                <img
                  src={`/showcase/${item.imageKey}.webp`}
                  alt=""
                  width={406}
                  height={750}
                  loading="lazy"
                  className="pointer-events-none absolute inset-0 size-full object-cover object-[50%_45%]"
                  onError={() => setFailedImages((prev) => [...prev, item.imageKey])}
                />
              )}

              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/15" />

              <button
                type="button"
                aria-label={item.name}
                aria-expanded={expanded}
                aria-controls={`showcase-${item.imageKey}`}
                onClick={(event) => {
                  if (event.detail === 0) setHovered(null);
                  setSelected((current) => (current === index ? null : index));
                }}
                className="absolute inset-0 z-10 rounded-[18px] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold"
              />

              <div className="relative bg-gradient-to-t from-[#12110e] via-[#12110e]/95 to-transparent px-5 pt-12 pb-4 sm:px-6 sm:pb-5">
                <h3 className="text-lg leading-tight font-medium tracking-tight lg:text-2xl">
                  {item.name}
                </h3>

                <div
                  id={`showcase-${item.imageKey}`}
                  inert={!expanded}
                  aria-hidden={!expanded}
                  className={styles.detailsWrap}
                >
                  <div className={styles.detailsInner}>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#f1ede4] sm:text-base">
                      {item.description}
                    </p>
                    <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm">
                      <p className="text-[#f1ede4]">{item.features}</p>
                      <p className="font-medium tabular-nums text-gold">
                        Từ {formatVND(item.startingPrice)}
                      </p>
                    </div>
                    <a
                      href="#products"
                      onFocus={() => setFocusedAction(index)}
                      onBlur={() => setFocusedAction(null)}
                      onClick={() => onBrowseCategory(item.category)}
                      className={`${GOLD_BUTTON_CLASS} relative z-20 mt-4 focus-visible:-outline-offset-4`}
                    >
                      Khám phá ngay <Icon name="arrow" className="size-4" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}