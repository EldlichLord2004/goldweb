import { useState } from 'react';
import { CONTAINER_WRAP } from '@/components/layout/Header';
import { CARD_TONES, PHOTO_URLS } from '@/data/products.mock';

const HIGHLIGHTS = [
  { title: 'Vòng tay thiết kế', tall: true, placement: 'sm:col-start-1 sm:row-start-1' },
  { title: 'Chế tác tinh xảo', tall: false, placement: 'sm:col-start-2 sm:row-start-1' },
  { title: 'Dây chuyền thanh lịch', tall: false, placement: 'sm:col-start-3 sm:row-start-1' },
  { title: 'Bông tai hiện đại', tall: true, placement: 'col-start-2 row-start-1 sm:col-start-3 sm:row-start-2' },
  { title: 'Nhẫn vàng tinh tế', tall: false, placement: 'sm:col-start-2 sm:row-start-2' },
  { title: 'Trang sức thanh lịch', tall: false, placement: 'sm:col-start-1 sm:row-start-3' },
  { title: 'Phụ kiện nổi bật', tall: false, placement: 'sm:col-start-2 sm:row-start-3' },
];

function CollectionHighlightImage({
  src,
  alt,
  toneClass,
}: {
  src: string;
  alt: string;
  toneClass: string;
}) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return <div className={`absolute inset-0 ${toneClass}`} role="img" aria-label={alt} />;
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setImgError(true)}
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

export function CollectionHighlights() {
  return (
    <section
      aria-label="Điểm nhấn bộ sưu tập"
      className={`${CONTAINER_WRAP} relative grid h-[62vh] min-h-[420px] max-h-[560px] grid-cols-2 grid-rows-3 gap-2 rounded-[20px] border border-[#eeeae4] bg-white p-3 shadow-[0_6px_24px_#2420181a] sm:grid-cols-3 sm:gap-5 sm:p-[1.6vw]`}
    >
      {HIGHLIGHTS.map((item, index) => (
        <div
          key={item.title}
          className={`relative isolate h-full overflow-hidden rounded-xl ${
            item.tall ? 'sm:row-span-2' : ''
          } ${item.placement}`}
        >
          <CollectionHighlightImage
            src={PHOTO_URLS[index % PHOTO_URLS.length]}
            alt={item.title}
            toneClass={CARD_TONES[index % CARD_TONES.length]}
          />
          {item.tall && (
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#272419] via-[#272419]/95 to-transparent px-2 pt-7 pb-2 text-white sm:px-5 sm:pb-4">
              <h2 className="text-sm font-medium sm:text-base">{item.title}</h2>
              <a
                href="/products"
                className="mt-1 inline-flex min-h-11 items-center rounded border border-[#c1b9a1] bg-[#272419] px-2 text-sm hover:border-gold"
              >
                Xem bộ sưu tập
              </a>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}