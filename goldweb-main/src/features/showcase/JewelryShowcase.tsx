import { Fragment, useState, useMemo } from 'react';
import styles from './JewelryShowcase.module.scss';
import { Icon } from '@/components/common/Icon';
import { Placeholder } from '@/components/common/Placeholder';
import { CONTAINER_WRAP, GOLD_BUTTON_CLASS } from '@/components/layout/Header';
import { SHOWCASE_ITEMS } from '@/data/showcase.mock';
import type { ProductCategorySlug } from '@/types/product.types';

interface JewelryShowcaseProps {
  onBrowseCategory: (category: ProductCategorySlug) => void;
}

// Dùng css custom properties để hoán đổi mượt mà vị trí giữa tâm và cánh hoa
function getOrbitPosition(slotIndex: number, totalPetals: number, radiusPercent: number) {
  const angleDeg = -90 + (360 / totalPetals) * slotIndex;
  const angleRad = (angleDeg * Math.PI) / 180;
  const x = Math.cos(angleRad) * radiusPercent;
  const y = Math.sin(angleRad) * radiusPercent;
  return { x, y };
}

export function JewelryShowcase({ onBrowseCategory }: JewelryShowcaseProps) {
  // null = logo ở tâm; số index = sản phẩm đang ở tâm và hoán đổi chỗ với logo
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<string[]>([]);

  const items = SHOWCASE_ITEMS;
  const totalPetals = items.length;
  const selectedItem = selectedIndex !== null ? items[selectedIndex] : null;

  // Tọa độ các tia nối SVG vẽ theo số cánh hiện có trong SHOWCASE_ITEMS
  const orbitLines = useMemo(() => {
    return Array.from({ length: totalPetals }, (_, idx) => {
      const { x, y } = getOrbitPosition(idx, totalPetals, 37);
      return { x2: 50 + x, y2: 50 + y };
    });
  }, [totalPetals]);

  // Tính vị trí cho logo: nếu chưa chọn gì thì ở tâm (0,0), nếu đã chọn thì bay ra đúng vị trí cũ của sản phẩm đang được chọn
  const logoSlot = selectedIndex;
  const logoPos =
    logoSlot === null ? { x: 0, y: 0 } : getOrbitPosition(logoSlot, totalPetals, 37);

  return (
    <section
      id="showcase"
      aria-labelledby="showcase-title"
      className={`${CONTAINER_WRAP} ${styles.flowerSection} scroll-mt-6`}
    >
      <div className="mb-3 flex shrink-0 items-center justify-center gap-4 sm:mb-4">
        <h2
          id="showcase-title"
          className="text-center font-serif text-2xl font-semibold tracking-tight text-[#142622] sm:text-3xl"
        >
          Bộ sưu tập trưng bày
        </h2>
      </div>

      <div className={styles.stageWrapper}>
        <div className={styles.stage} role="region" aria-label="Danh mục trang sức dạng hoa">
          {/* Các vòng tròn và tia nối nền */}
          <svg
            viewBox="0 0 100 100"
            className={styles.orbitSvg}
            aria-hidden="true"
          >
            <circle cx="50" cy="50" r="37" className={styles.orbitRing} />
            {orbitLines.map((line, i) => (
              <line
                key={i}
                x1="50"
                y1="50"
                x2={line.x2}
                y2={line.y2}
                className={styles.orbitLine}
              />
            ))}
          </svg>

          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Đưa logo KIM THÀNH 1 về tâm"
            className={`${styles.node} ${styles.logoNode} ${
              selectedIndex === null ? styles.isCenter : ''
            }`}
            style={
              {
                '--tx': `${logoPos.x}%`,
                '--ty': `${logoPos.y}%`,
              } as React.CSSProperties
            }
          >
            <img
              src={`${import.meta.env.BASE_URL}kimthanhlogo.png`}
              alt="Logo Kim Thành 1"
              className={styles.logoImage}
            />
          </button>

          {/* Các cánh hoa sản phẩm (tự chia đều theo SHOWCASE_ITEMS) */}
          {items.map((item, index) => {
            const isCenter = selectedIndex === index;
            const pos = isCenter
              ? { x: 0, y: 0 }
              : getOrbitPosition(index, totalPetals, 37);

            return (
              <Fragment key={`${item.id}-${index}`}>
                <button
                  type="button"
                  aria-label={item.name}
                  aria-pressed={isCenter}
                  onClick={() => setSelectedIndex(isCenter ? null : index)}
                  className={`${styles.node} ${
                    isCenter ? `${styles.isCenter} ${styles.hasDescription}` : ''
                  }`}
                  style={
                    {
                      '--tx': `${pos.x}%`,
                      '--ty': `${pos.y}%`,
                    } as React.CSSProperties
                  }
                >
                  {failedImages.includes(item.imageKey) ? (
                    <Placeholder
                      className="absolute inset-0 bg-[#1a302b] text-[#f1ede4]"
                      label={item.name}
                    />
                  ) : (
                    <img
                      src={`${import.meta.env.BASE_URL}showcase/${item.imageKey}.webp`}
                      alt=""
                      loading="lazy"
                      className={styles.nodeImage}
                      onError={() =>
                        setFailedImages((prev) => [...prev, item.imageKey])
                      }
                    />
                  )}
                  <span aria-hidden="true" className={styles.nodeScrim} />
                  <span
                    className={`${styles.nodeLabel} ${
                      isCenter ? 'text-xs sm:text-base' : 'text-[11px] sm:text-xs'
                    }`}
                  >
                    <span>{item.name}</span>
                    {isCenter && (
                      <span className={styles.nodeDescription}>{item.description}</span>
                    )}
                  </span>
                  {isCenter && (
                    <span
                      role="link"
                      tabIndex={0}
                      onClick={(event) => {
                        event.stopPropagation();
                        onBrowseCategory(item.category);
                        window.location.assign(
                          `/products?category=${encodeURIComponent(item.category)}`,
                        );
                      }}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          event.stopPropagation();
                          onBrowseCategory(item.category);
                          window.location.assign(
                            `/products?category=${encodeURIComponent(item.category)}`,
                          );
                        }
                      }}
                      className={`${GOLD_BUTTON_CLASS} ${styles.centerAction} focus-visible:-outline-offset-4`}
                    >
                      Khám phá ngay <Icon name="arrow" className="size-3" />
                    </span>
                  )}
                </button>
              </Fragment>
            );
          })}
        </div>

        {/* Khung thông tin chi tiết & nút CTA bên dưới khi nhấn chọn một cánh hoa */}
        {selectedItem ? (
          <div key={selectedIndex} className={styles.detailCard}>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm">
                <span className="text-[#f1ede4]/80">{selectedItem.features}</span>
              </div>

            </div>
          </div>
        ) : (
          <p className="text-center text-sm text-[#142622]/75">
            Chạm vào một cánh hoa để xem chi tiết từng bộ sưu tập của Kim Thành 1.
          </p>
        )}
      </div>
    </section>
  );
}