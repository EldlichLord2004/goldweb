import { useEffect, useRef, useState } from 'react';
import { CONTAINER_WRAP } from '@/components/layout/Header';
import { CARD_TONES } from '@/data/products.mock';
import { productService } from '@/services/productService';
import type { Product } from '@/types/product.types';
import { CountdownTimer } from './CountdownTimer';
import { ProductCard } from './ProductCard';

const SWIPE_THRESHOLD = 45; // Ngưỡng kéo (px) để chuyển slide

export function DiscountSection() {
  const [deals, setDeals] = useState<Product[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Theo dõi trạng thái kéo chuột / vuốt cảm ứng
  const dragStartX = useRef<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    productService.getDiscountedDeals().then((data) => {
      setDeals(data);
      setActiveIndex(0);
    });
  }, []);

  const total = deals.length;

  const goNext = () => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const goPrev = () => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  // Tính khoảng cách vòng tròn (-2, -1, 0, +1, +2...) so với thẻ chính giữa
  const getOffset = (index: number) => {
    if (total === 0) return 0;
    let offset = (index - activeIndex + total) % total;
    if (offset > Math.floor(total / 2)) {
      offset -= total;
    }
    return offset;
  };

  // Pointer Events hỗ trợ mượt cả kéo chuột (desktop) lẫn vuốt tay (mobile)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Không bắt sự kiện kéo nếu người dùng bấm vào nút bên trong card (VD: Thêm vào giỏ)
    if ((e.target as HTMLElement).closest('button, a')) return;
    dragStartX.current = e.clientX;
    setIsDragging(true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const diff = e.clientX - dragStartX.current;
    if (diff < -SWIPE_THRESHOLD) {
      goNext();
    } else if (diff > SWIPE_THRESHOLD) {
      goPrev();
    }
    dragStartX.current = null;
    setIsDragging(false);
  };

  const handlePointerCancel = () => {
    dragStartX.current = null;
    setIsDragging(false);
  };

  // Tính toán vị trí, kích thước, độ mờ cho từng thẻ theo offset (5 thẻ hiển thị: -2..+2)
  const getCardStyle = (offset: number): React.CSSProperties => {
    const abs = Math.abs(offset);

    if (abs > 2) {
      return {
        transform: `translateX(${offset > 0 ? 185 : -185}%) scale(0.55)`,
        opacity: 0,
        zIndex: 0,
        pointerEvents: 'none',
      };
    }

    // Mảng thông số phẳng (muốn bật lại độ cong sau này chỉ cần thêm translateY & rotate tại đây)
    const scaleMap: Record<number, number> = {
      0: 1,     // Thẻ giữa lớn nhất
      1: 0.86,  // 2 thẻ kế cận
      2: 0.72,  // 2 thẻ ngoài cùng
    };

    const translateXMap: Record<number, number> = {
      0: 0,
      1: 86,    // % khoảng cách so với chiều rộng 1 thẻ
      2: 158,
    };

    const opacityMap: Record<number, number> = {
      0: 1,
      1: 0.9,
      2: 0.6,
    };

    const zIndexMap: Record<number, number> = {
      0: 30,
      1: 20,
      2: 10,
    };

    return {
      transform: `translateX(${Math.sign(offset) * translateXMap[abs]}%) scale(${scaleMap[abs]})`,
      opacity: opacityMap[abs],
      zIndex: zIndexMap[abs],
    };
  };

  if (total === 0) return null;

  return (
    <section aria-labelledby="discount-title" className={`${CONTAINER_WRAP} mt-12 sm:mt-[5.3vw]`}>
      <div className="mb-5 flex flex-wrap items-center gap-3 sm:mb-9 sm:gap-5">
        <h2 id="discount-title" className="text-lg font-medium sm:text-xl">
          Ưu đãi hôm nay
        </h2>
        <span className="flex-1 border-t border-[#dedbd5]" aria-hidden="true" />
        <CountdownTimer />
        <span className="flex-1 border-t border-[#dedbd5]" aria-hidden="true" />
      </div>

      {/* Khung Carousel phẳng 5 sản phẩm */}
      <div className="relative select-none">
        {/* Nút mũi tên trái */}
        {total > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Sản phẩm trước"
            className="absolute left-1 top-1/2 z-40 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#dedbd5] bg-white/90 text-neutral-700 shadow-sm backdrop-blur transition hover:bg-white sm:left-3 sm:h-11 sm:w-11"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}

        {/* Vùng trượt / kéo */}
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onPointerLeave={handlePointerCancel}
          className={`relative flex h-[390px] w-full items-center justify-center overflow-hidden sm:h-[430px] lg:h-[460px] ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {deals.map((product, index) => {
            const offset = getOffset(index);
            const isCenter = offset === 0;
            const isSide = Math.abs(offset) <= 2;

            return (
              <div
                key={product.id}
                style={getCardStyle(offset)}
                onClick={() => {
                  if (!isCenter && isSide) setActiveIndex(index);
                }}
                className={`absolute w-[240px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[270px] lg:w-[295px] ${
                  isCenter ? '' : 'cursor-pointer hover:opacity-100'
                }`}
              >
                {/* Chặn click nút Thêm vào giỏ trên các thẻ phụ ở 2 bên để ưu tiên hành vi xoay vào giữa */}
                <div className={isCenter ? '' : 'pointer-events-none'}>
                  <ProductCard
                    product={product}
                    toneClass={CARD_TONES[index % CARD_TONES.length]}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Nút mũi tên phải */}
        {total > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Sản phẩm tiếp theo"
            className="absolute right-1 top-1/2 z-40 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#dedbd5] bg-white/90 text-neutral-700 shadow-sm backdrop-blur transition hover:bg-white sm:right-3 sm:h-11 sm:w-11"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}

        {/* Chấm chỉ mục (Dots) bên dưới */}
        {total > 1 && (
          <div className="mt-4 flex items-center justify-center gap-2">
            {deals.map((product, index) => (
              <button
                key={product.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Chuyển tới ${product.title}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? 'w-6 bg-amber-500'
                    : 'w-1.5 bg-[#dedbd5] hover:bg-neutral-400'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}