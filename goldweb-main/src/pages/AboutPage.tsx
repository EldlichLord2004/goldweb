import { useLayoutEffect, useRef, useState } from 'react';
import { Placeholder } from '@/components/common/Placeholder';
import { Footer } from '@/components/layout/Footer';
import { CONTAINER_WRAP, Header } from '@/components/layout/Header';

const ABOUT_SECTIONS = [
  {
    eyebrow: 'CÂU CHUYỆN KIM THÀNH',
    title: 'Kim Thành – Trao giá trị, gửi niềm tin',
    imageLabel: 'Hình ảnh giới thiệu Kim Thành',
    paragraphs: [
      'Công ty TNHH Thương mại Dịch vụ Vàng Bạc Kim Thành là đơn vị hoạt động trong lĩnh vực kinh doanh, trao đổi, mua bán và gia công các loại vàng bạc, trang sức tại Việt Nam.',
      'Với định hướng phát triển lâu dài, Kim Thành không ngừng nâng cao chất lượng sản phẩm, hoàn thiện quy trình giao dịch và cải thiện dịch vụ nhằm mang đến cho khách hàng sự an tâm, thuận tiện và hài lòng trong mỗi lần mua sắm, giao dịch.',
      'Từ những bước phát triển ban đầu, Kim Thành từng bước xây dựng hệ thống cửa hàng, mở rộng quy mô hoạt động và khẳng định thương hiệu trên thị trường vàng bạc.',
    ],
  },
  {
    eyebrow: 'ĐIỀU KIM THÀNH THEO ĐUỔI',
    title: 'Giá trị cốt lõi',
    imageLabel: 'Hình ảnh giá trị cốt lõi của Kim Thành',
    values: [
      {
        title: 'Uy tín',
        description: 'Luôn đặt chữ tín lên hàng đầu, xây dựng niềm tin thông qua từng giao dịch.',
      },
      {
        title: 'Chất lượng',
        description:
          'Chú trọng chất lượng sản phẩm, tuổi vàng, trọng lượng và tính minh bạch trong kinh doanh.',
      },
      {
        title: 'Tận tâm',
        description: 'Lấy khách hàng làm trung tâm, phục vụ bằng sự nhiệt tình, chu đáo và chuyên nghiệp.',
      },
      {
        title: 'Phát triển',
        description:
          'Không ngừng đổi mới, nâng cao năng lực hoạt động và mở rộng hệ thống cửa hàng.',
      },
    ],
  },
  {
    eyebrow: 'SẢN PHẨM & DỊCH VỤ',
    title: 'Lĩnh vực hoạt động',
    imageLabel: 'Hình ảnh sản phẩm và dịch vụ vàng bạc',
    introduction:
      'Kim Thành cung cấp đa dạng các sản phẩm và dịch vụ trong ngành vàng bạc, đáp ứng nhiều nhu cầu của khách hàng:',
    values: [
      {
        title: 'Kinh doanh vàng',
        description: 'Vàng 9999, vàng 24K và các loại vàng trang sức.',
      },
      {
        title: 'Mua bán, trao đổi vàng',
        description: 'Tiếp nhận giao dịch nhiều loại vàng với quy trình minh bạch.',
      },
      {
        title: 'Gia công vàng bạc',
        description: 'Chế tác, gia công các sản phẩm vàng theo nhu cầu.',
      },
      {
        title: 'Trang sức vàng',
        description: 'Đa dạng sản phẩm với nhiều tuổi vàng như 18K, 14K và các dòng trang sức khác.',
      },
      {
        title: 'Dịch vụ cầm đồ',
        description: 'Hỗ trợ khách hàng với dịch vụ nhanh chóng và mức lãi suất phù hợp.',
      },
    ],
  },
  {
    eyebrow: 'MỞ RỘNG & PHÁT TRIỂN',
    title: 'Hệ thống cửa hàng',
    imageLabel: 'Hình ảnh hệ thống cửa hàng Kim Thành',
    paragraphs: [
      'Với định hướng phát triển thành hệ thống kinh doanh vàng bạc chuyên nghiệp, Kim Thành từng bước mở rộng mạng lưới hoạt động, mang các sản phẩm và dịch vụ đến gần hơn với khách hàng.',
      'Hiện nay, Kim Thành đang vận hành các cơ sở kinh doanh với mục tiêu thống nhất chất lượng sản phẩm, quy trình giao dịch và phong cách phục vụ trên toàn hệ thống.',
      'Trong thời gian tới, Kim Thành hướng đến việc tiếp tục mở rộng quy mô, phát triển thêm các chi nhánh tại những khu vực tiềm năng, từng bước xây dựng một thương hiệu vàng bạc uy tín, có hệ thống và phát triển bền vững.',
    ],
  },
] as const;

export function AboutPage() {
  const scrollAreaRef = useRef<HTMLElement>(null);
  const sectionRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeSection, setActiveSection] = useState(0);

  useLayoutEffect(() => {
    const scrollArea = scrollAreaRef.current;
    const header = document.querySelector('header');
    const footer = document.querySelector('#contact');
    if (!scrollArea) return;

    const updateAvailableHeight = () => {
      const headerHeight = header?.getBoundingClientRect().height ?? 0;
      const footerHeight = footer?.getBoundingClientRect().height ?? 0;
      scrollArea.style.height = `${Math.max(0, window.innerHeight - headerHeight - footerHeight)}px`;
    };

    updateAvailableHeight();
    const resizeObserver = new ResizeObserver(updateAvailableHeight);
    if (header) resizeObserver.observe(header);
    if (footer) resizeObserver.observe(footer);
    window.addEventListener('resize', updateAvailableHeight);

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];
        if (mostVisible) {
          setActiveSection(Number(mostVisible.target.getAttribute('data-about-index')));
        }
      },
      { root: scrollArea, threshold: [0.2, 0.4, 0.6] },
    );

    sectionRefs.current.forEach((section) => {
      if (section) sectionObserver.observe(section);
    });

    return () => {
      resizeObserver.disconnect();
      sectionObserver.disconnect();
      window.removeEventListener('resize', updateAvailableHeight);
    };
  }, []);

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-[#faf8f2] text-ink">
      <Header onSelectProduct={() => window.location.assign('/products')} showBanner={false} />

      <main
        ref={scrollAreaRef}
        aria-label="Giới thiệu về Kim Thành"
        className="min-h-0 snap-y snap-mandatory overflow-y-auto overscroll-contain scroll-smooth"
      >
        {ABOUT_SECTIONS.map((section, index) => {
          const reversed = index % 2 === 1;
          const isActive = activeSection === index;

          return (
            <section
              key={section.title}
              ref={(element) => {
                sectionRefs.current[index] = element;
              }}
              data-about-index={index}
              aria-labelledby={`about-section-${index}-title`}
              className={`grid min-h-full w-full snap-start snap-always items-center py-7 sm:py-9 ${
                index % 2 === 0 ? 'bg-[#faf8f2]' : 'bg-[#f2eee3]'
              }`}
            >
              <div
                className={`${CONTAINER_WRAP} grid items-center gap-6 md:grid-cols-2 md:gap-10 lg:gap-16`}
              >
                <div
                  className={`relative mx-auto w-full max-w-xl transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    reversed ? 'md:order-last' : ''
                  } ${isActive ? 'opacity-100' : 'opacity-0'}`}
                >
                  <div
                    aria-hidden="true"
                    className="absolute -inset-2 rounded-[2rem] border border-[#d8c99e]"
                  />
                  <Placeholder
                    label={section.imageLabel}
                    className="relative aspect-[4/3] w-full rounded-[1.5rem] border border-[#d8c99e] bg-gradient-to-br from-[#f4ecd7] to-[#e8dfc8] shadow-[0_16px_40px_#382e170f]"
                  />
                </div>

                <article
                  className={`min-w-0 transition-opacity delay-100 duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    reversed ? 'md:order-first' : ''
                  } ${isActive ? 'opacity-100' : 'opacity-0'}`}
                >
                  <p className="mb-3 text-xs font-semibold tracking-[.18em] text-[#886918] uppercase">
                    {String(index + 1).padStart(2, '0')} / 04 · {section.eyebrow}
                  </p>
                  <h1
                    id={`about-section-${index}-title`}
                    className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl lg:text-5xl"
                  >
                    {section.title}
                  </h1>

                  {'paragraphs' in section && (
                    <div className="mt-5 space-y-3 text-sm leading-relaxed text-muted sm:text-base">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  )}

                  {'introduction' in section && (
                    <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                      {section.introduction}
                    </p>
                  )}

                  {'values' in section && (
                    <ul className="mt-5 space-y-3">
                      {section.values.map((value) => (
                        <li key={value.title} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 size-2 shrink-0 rounded-full bg-[#b58a21]"
                          />
                          <p className="text-sm leading-relaxed text-muted sm:text-base">
                            <strong className="font-semibold text-ink">{value.title}: </strong>
                            {value.description}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </div>
            </section>
          );
        })}
      </main>

      <Footer />
    </div>
  );
}
