import type { CSSProperties } from 'react';
import { useEffect, useRef } from 'react';
import { Footer } from '@/components/layout/Footer';
import { CONTAINER_WRAP, Header } from '@/components/layout/Header';

const ABOUT_SECTIONS = [
  {
    eyebrow: 'CÂU CHUYỆN KIM THÀNH',
    title: 'Kim Thành – Trao giá trị, gửi niềm tin',
    paragraphs: [
      'Công ty TNHH Thương mại Dịch vụ Vàng Bạc Kim Thành hoạt động trong lĩnh vực kinh doanh, mua bán và gia công vàng bạc, trang sức tại Việt Nam.',
      'Với định hướng phát triển bền vững, Kim Thành luôn chú trọng chất lượng sản phẩm, nâng cao dịch vụ và hoàn thiện quy trình giao dịch nhằm mang đến sự an tâm, hài lòng cho khách hàng.',
    ],
  },
  {
    eyebrow: 'ĐIỀU KIM THÀNH THEO ĐUỔI',
    title: 'Giá trị cốt lõi',
    values: [
      ['Uy tín', 'Luôn đặt chữ tín lên hàng đầu, xây dựng niềm tin thông qua từng giao dịch.'],
      ['Chất lượng', 'Chú trọng chất lượng sản phẩm, tuổi vàng, trọng lượng và tính minh bạch trong kinh doanh.'],
      ['Tận tâm', 'Lấy khách hàng làm trung tâm, phục vụ bằng sự nhiệt tình, chu đáo và chuyên nghiệp.'],
      ['Phát triển', 'Không ngừng đổi mới, nâng cao năng lực hoạt động và mở rộng hệ thống cửa hàng.'],
    ],
  },
  {
    eyebrow: 'SẢN PHẨM & DỊCH VỤ',
    title: 'Lĩnh vực hoạt động',
    introduction:
      'Kim Thành cung cấp đa dạng các sản phẩm và dịch vụ trong ngành vàng bạc, đáp ứng nhiều nhu cầu của khách hàng:',
    values: [
      [
        'Kinh doanh trang sức',
        'Cung cấp đa dạng trang sức vàng với nhiều kiểu dáng và tuổi vàng, đáp ứng nhu cầu đeo hằng ngày lẫn các dịp đặc biệt.',
      ],
      [
        'Gia công sản phẩm',
        'Gia công, chế tác vàng bạc theo yêu cầu, chú trọng độ tinh xảo, đúng mẫu và an tâm về chất lượng.',
      ],
      [
        'Dịch vụ cầm đồ',
        'Hỗ trợ giao dịch cầm cố nhanh chóng, minh bạch và bảo mật, với mức lãi suất phù hợp.',
      ],
    ],
  },
  {
    eyebrow: 'MỞ RỘNG & PHÁT TRIỂN',
    title: 'Hệ thống cửa hàng',
    paragraphs: [
      'Với định hướng phát triển thành hệ thống kinh doanh vàng bạc chuyên nghiệp, Kim Thành từng bước mở rộng mạng lưới hoạt động, mang các sản phẩm và dịch vụ đến gần hơn với khách hàng.',
      'Hiện nay, Kim Thành đang vận hành các cơ sở kinh doanh với mục tiêu thống nhất chất lượng sản phẩm, quy trình giao dịch và phong cách phục vụ trên toàn hệ thống.',
      'Trong thời gian tới, Kim Thành hướng đến việc tiếp tục mở rộng quy mô, phát triển thêm các chi nhánh tại những khu vực tiềm năng, từng bước xây dựng một thương hiệu vàng bạc uy tín, có hệ thống và phát triển bền vững.',
    ],
  },
] as const;

export function AboutPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('about-visible', entry.isIntersecting);
        });
      },
      { threshold: 0.22 },
    );

    root.querySelectorAll<HTMLElement>('[data-about-animate]').forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let locked = false;
    let resetTimer: number | undefined;

    const handleWheel = (event: WheelEvent) => {
      if (locked || Math.abs(event.deltaY) < 10) return;

      const sections = sectionRefs.current.filter((section): section is HTMLElement => !!section);
      if (!sections.length) return;

      const currentIndex = sections.reduce(
        (closest, section, index) =>
          Math.abs(section.getBoundingClientRect().top) <
          Math.abs(sections[closest].getBoundingClientRect().top)
            ? index
            : closest,
        0,
      );
      const nextIndex =
        event.deltaY > 0
          ? Math.min(currentIndex + 1, sections.length - 1)
          : Math.max(currentIndex - 1, 0);

      if (nextIndex === currentIndex) return;

      event.preventDefault();
      locked = true;
      sections[nextIndex].scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        locked = false;
      }, 900);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.clearTimeout(resetTimer);
    };
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#faf8f2] text-ink">
      <Header onSelectProduct={() => window.location.assign('/products')} showBanner={false} />

      <main>
        <div className={CONTAINER_WRAP}>
          {ABOUT_SECTIONS.map((section, index) => (
            <section
              key={section.title}
              ref={(element) => {
                sectionRefs.current[index] = element;
              }}
              data-about-animate
              className="about-reveal flex min-h-[calc(100dvh-80px)] items-center justify-center py-3 text-center sm:min-h-[calc(100dvh-80px)] sm:py-4"
              aria-labelledby={`about-section-${index}`}
            >
              <div className={`mx-auto ${index === 1 ? 'max-w-5xl' : 'max-w-4xl'} ${index === 0 ? 'scale-[.94] sm:scale-100' : ''}`}>
                <div
                  aria-hidden="true"
                  className="mx-auto mb-3 grid w-full max-w-xl grid-cols-[1fr_auto_1fr] items-center gap-3"
                >
                  <span className="h-px bg-gradient-to-r from-transparent via-[#c7ad67] to-[#c7ad67]" />
                  <span className="grid size-7 place-items-center rounded-full border border-[#c7ad67] bg-[#fffaf0] text-[9px] font-semibold text-[#886918]">
                    KT
                  </span>
                  <span className="h-px bg-gradient-to-l from-transparent via-[#c7ad67] to-[#c7ad67]" />
                </div>
                {index === 0 && (
                  <div className="about-item relative mx-auto mb-4 grid size-28 place-items-center sm:size-36">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border-2 border-[#f2d77f] bg-[#10251f] shadow-[0_0_0_8px_#c69b3224,0_16px_40px_#74540f55]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-3 rounded-full border border-dashed border-[#f2d77f]/80"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-5 rounded-full bg-[#fff8e6]/12 ring-1 ring-inset ring-[#f2d77f]/35"
                    />
                    <img
                      src="/kimthanhlogo.png"
                      alt="Logo Kim Thành 1"
                      className="relative size-24 object-contain contrast-125 drop-shadow-[0_3px_8px_#000000aa] sm:size-28"
                    />
                  </div>
                )}
                <p
                  className="about-item text-xs font-semibold tracking-[.18em] text-[#886918] uppercase"
                  style={{ fontFamily: "'Manrope', sans-serif" }}
                >
                  {String(index + 1).padStart(2, '0')} / 04 · {section.eyebrow}
                </p>
                <h1
                  id={`about-section-${index}`}
                  className={`about-item mt-2 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl lg:text-5xl ${
                    index === 1 ? 'mx-auto max-w-5xl' : 'mx-auto max-w-5xl'
                  }`}
                  style={{ fontFamily: "'Noto Serif', serif" }}
                >
                  {section.title}
                </h1>

                {'paragraphs' in section && (
                  <div
                    className={`about-item mt-3 text-[15px] leading-7 text-muted sm:text-lg sm:leading-8 ${
                      index === 1 ? 'grid max-w-5xl gap-4' : 'mx-auto max-w-5xl space-y-5'
                    }`}
                  >
                    {section.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className={
                          index === 1
                            ? 'rounded-xl border border-[#e5dcc2] bg-white/70 px-5 py-4'
                            : 'mx-auto w-full'
                        }
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}

                {'introduction' in section && (
                  <p className="about-item mx-auto mt-3 max-w-3xl text-[15px] leading-7 text-muted sm:text-lg sm:leading-8">
                    {section.introduction}
                  </p>
                )}

                {'values' in section && (
                  <div
                    className={`about-item mx-auto mt-4 grid gap-3 ${
                      index === 1
                        ? 'max-w-5xl sm:grid-cols-2'
                        : index === 2
                          ? 'max-w-5xl grid-cols-1 sm:grid-cols-3'
                          : 'max-w-5xl grid-cols-1'
                    }`}
                  >
                    {section.values.map(([title, description], valueIndex) => (
                      <article
                        key={title}
                        className={`about-card rounded-xl border border-[#dfd5bd] bg-[#fffdfa] p-4 shadow-[0_8px_24px_#342a160b] sm:p-5 ${
                          index === 1
                            ? 'text-left'
                            : index === 2
                              ? 'h-full text-left'
                              : 'mx-auto w-full max-w-3xl text-center'
                        }`}
                        style={{ '--about-delay': `${valueIndex * 90}ms` } as CSSProperties}
                      >
                        <span
                          className={`mb-3 block h-0.5 w-8 bg-[#c69b32] ${
                            index === 1 ? '' : 'mx-auto'
                          }`}
                        />
                        <h2 className="font-semibold text-[#74540f]">{title}</h2>
                        <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </section>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
