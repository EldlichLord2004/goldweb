import { useState } from 'react';
import { Icon } from '@/components/common/Icon';
import { Placeholder } from '@/components/common/Placeholder';
import { GOLD_BUTTON_CLASS } from '@/components/layout/Header';
import { HERO_SLIDES } from '@/data/showcase.mock';

export function HeroCarousel() {
  const [slide, setSlide] = useState(0);

  const moveSlide = (step: number) => {
    setSlide((current) => (current + step + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[slide];

  return (
    <section
      aria-label="Bộ sưu tập nổi bật"
      aria-roledescription="carousel"
      className="relative mx-auto w-[calc(100%-1.5rem)] pt-5 pb-28 text-center sm:w-[calc(100%-3rem)] sm:pt-8 sm:pb-[clamp(8rem,13vw,12rem)]"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          moveSlide(event.key === 'ArrowRight' ? 1 : -1);
        }
      }}
    >
      <div className="relative">
        <Placeholder
          label={`Ảnh banner ${slide + 1}`}
          className={`h-[clamp(15rem,43vw,39rem)] w-full rounded-[26px] border-[3px] border-gold sm:rounded-[36px] ${currentSlide.bgClass}`}
        />
        <div className="pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between sm:inset-x-6">
          <button
            type="button"
            aria-label="Slide trước"
            className="pointer-events-auto grid size-11 place-items-center rounded-full border border-[#a79959] bg-[#202a28] text-gold hover:bg-[#394038]"
            onClick={() => moveSlide(-1)}
          >
            <Icon name="left" />
          </button>
          <button
            type="button"
            aria-label="Slide tiếp theo"
            className="pointer-events-auto grid size-11 place-items-center rounded-full border border-[#a79959] bg-[#202a28] text-gold hover:bg-[#394038]"
            onClick={() => moveSlide(1)}
          >
            <Icon name="right" />
          </button>
        </div>
      </div>

      <div aria-live="polite" aria-atomic="true" className="mx-auto max-w-3xl px-2">
        <h1 className="mt-5 text-[clamp(1.65rem,3.32vw,3rem)] leading-tight font-medium">
          {currentSlide.title}
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#e5e9e6] sm:text-[clamp(1rem,1.65vw,1.45rem)]">
          {currentSlide.description}
        </p>
      </div>

      <a href="/products" className={`${GOLD_BUTTON_CLASS} mt-5 min-w-[150px] sm:min-w-[220px]`}>
        Mua ngay
      </a>

      <div className="mt-1 flex justify-center" aria-label="Chọn slide">
        {HERO_SLIDES.map((item, index) => (
          <button
            key={item.title}
            type="button"
            aria-label={`Hiển thị slide ${index + 1}`}
            aria-current={slide === index ? 'true' : undefined}
            className="grid size-11 place-items-center rounded-full text-gold"
            onClick={() => setSlide(index)}
          >
            <span
              className={`size-2.5 rounded-full border border-gold ${slide === index ? 'bg-gold' : ''}`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}