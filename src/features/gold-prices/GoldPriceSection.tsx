import { useEffect, useState } from 'react';
import { Icon } from '@/components/common/Icon';
import { GOLD_BUTTON_CLASS } from '@/components/layout/Header';
import { EditorialSection } from '@/features/editorial/EditorialSection';
import { goldPriceService } from '@/services/goldPriceService';
import { formatVND } from '@/utils/format';
import type { GoldPriceQuote } from '@/types/goldPrice.types';

export function GoldPriceSection() {
  const [quotes, setQuotes] = useState<GoldPriceQuote[]>([]);

  useEffect(() => {
    goldPriceService.getTodayPrices().then(setQuotes);
  }, []);

  const formattedDate = new Intl.DateTimeFormat('vi-VN', { dateStyle: 'long' }).format(
    new Date(),
  );

  return (
    <EditorialSection
      id="jewelry-prices"
      title="Bảng giá vàng hôm nay"
      spacing="mt-14 sm:mt-[7vw]"
    >
      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
        Cập nhật ngày {formattedDate} · Giá tham khảo (sẵn sàng đồng bộ API trực tiếp)
      </p>

      <div className="mt-4 max-w-[28rem] overflow-hidden rounded-lg border border-[#dedbd5]">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#faf5e6] text-xs font-semibold text-ink uppercase">
            <tr>
              <th className="px-3 py-2.5">Loại vàng</th>
              <th className="px-3 py-2.5 text-right">Mua vào</th>
              <th className="px-3 py-2.5 text-right">Bán ra</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#dedbd5] bg-white">
            {quotes.map((quote) => (
              <tr key={quote.id}>
                <td className="px-3 py-2.5 font-medium">{quote.categoryLabel}</td>
                <td className="px-3 py-2.5 text-right tabular-nums text-muted">
                  {formatVND(quote.buyPrice)}
                </td>
                <td className="px-3 py-2.5 text-right font-semibold tabular-nums text-[#795700]">
                  {formatVND(quote.sellPrice)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <a href="#products" className={`${GOLD_BUTTON_CLASS} mt-5`}>
        Xem trang sức <Icon name="arrow" />
      </a>
    </EditorialSection>
  );
}