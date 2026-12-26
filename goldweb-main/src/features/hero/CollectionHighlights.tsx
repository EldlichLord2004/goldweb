import { Placeholder } from '@/components/common/Placeholder';
import { CONTAINER_WRAP } from '@/components/layout/Header';
import { CARD_TONES } from '@/data/products.mock';

const HIGHLIGHTS = [
  { title: 'Vòng tay thiết kế', tall: true },
  { title: 'Chế tác tinh xảo', tall: false },
  { title: 'Dây chuyền thanh lịch', tall: false },
  { title: 'Bông tai hiện đại', tall: true },
];

export function CollectionHighlights() {
  return (
    <section
      aria-label="Điểm nhấn bộ sưu tập"
      className={`${CONTAINER_WRAP} relative -mt-20 grid grid-cols-2 gap-2 rounded-[20px] border border-[#eeeae4] bg-white p-3 shadow-[0_6px_24px_#2420181a] sm:-mt-[9.25vw] sm:grid-cols-3 sm:gap-5 sm:p-[2.15vw]`}
    >
      {HIGHLIGHTS.map((item, index) => (
        <div
          key={item.title}
          className={`relative isolate overflow-hidden rounded-xl ${
            item.tall ? 'min-h-40 sm:row-span-2 sm:aspect-[1.10]' : 'aspect-[2.29]'
          } ${index === 3 ? 'col-start-2 row-start-1 sm:col-start-3' : ''}`}
        >
          <Placeholder
            label={`Ảnh ${item.title}`}
            compact
            className={`absolute inset-0 ${CARD_TONES[index % CARD_TONES.length]}`}
          />
          {item.tall && (
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#272419] via-[#272419]/95 to-transparent px-2 pt-7 pb-2 text-white sm:px-5 sm:pb-4">
              <h2 className="text-sm font-medium sm:text-base">{item.title}</h2>
              <a
                href="#products"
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