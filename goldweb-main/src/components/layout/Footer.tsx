import { useState } from 'react';
import { Modal } from '@/components/common/Modal';
import { GOLD_BUTTON_CLASS } from './Header';

const ADDRESSES = [
  {
    id: 'main-store',
    value: '485 Đường Tỉnh Lộ 10, Phường An Lạc, TP.HCM',
    mapUrl: 'https://maps.app.goo.gl/mU8CShPaE4Jzmxzn7',
  },
];
const HOTLINES = [{ id: 'main-hotline', value: '0901 234 567' }];
const EMAILS = [{ id: 'customer-care', value: 'lienhe@kimhoan.vn' }];

type FooterNotice = 'map' | 'copied' | 'copy-error' | null;

export function Footer() {
  const [notice, setNotice] = useState<FooterNotice>(null);
  const [selectedMapUrl, setSelectedMapUrl] = useState('');

  const copyHotline = async (phoneNumber: string) => {
    if (window.isSecureContext && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(phoneNumber);
        setNotice('copied');
        return;
      } catch (error) {
        console.warn('Clipboard API không khả dụng, thử phương án sao chép dự phòng:', error);
      }
    }

    try {
      const input = document.createElement('textarea');
      input.value = phoneNumber;
      input.setAttribute('readonly', '');
      input.style.position = 'fixed';
      input.style.left = '-9999px';
      document.body.appendChild(input);
      let copied = false;
      try {
        input.focus();
        input.select();
        input.setSelectionRange(0, phoneNumber.length);
        copied = document.execCommand('copy');
      } finally {
        input.remove();
      }

      if (!copied) {
        throw new Error('Clipboard copy command returned false');
      }

      setNotice('copied');
    } catch (error) {
      console.error('Không thể sao chép số hotline:', error);
      setNotice('copy-error');
    }
  };

  return (
    <>
      <footer
        id="contact"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#587367] bg-[#05271f] px-3 py-1.5 text-white shadow-[0_-4px_16px_#0000001a] sm:px-5"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-0.5 text-xs leading-4 sm:grid-cols-[1fr_auto_1fr] sm:gap-4 sm:text-sm sm:leading-5">
          <div className="min-w-0 text-center sm:text-left">
            <span className="font-semibold">Hotline: </span>
            {HOTLINES.map((hotline, index) => (
              <span key={hotline.id}>
                {index > 0 && <span aria-hidden="true"> · </span>}
                <button
                  type="button"
                  aria-label={`Sao chép số điện thoại: ${hotline.value}`}
                  className="cursor-pointer underline-offset-2 hover:text-gold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
                  onClick={() => void copyHotline(hotline.value)}
                >
                  {hotline.value}
                </button>
              </span>
            ))}
          </div>

          <div className="min-w-0 text-center">
            <span className="font-semibold">Địa Chỉ: </span>
            <span>
              {ADDRESSES.map((address, index) => (
                <span key={address.id}>
                  {index > 0 && <span aria-hidden="true"> · </span>}
                  <button
                    type="button"
                    aria-label={`Thông báo: ${address.value}`}
                    className="cursor-pointer underline-offset-2 hover:text-gold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
                    onClick={() => {
                      setSelectedMapUrl(address.mapUrl);
                      setNotice('map');
                    }}
                  >
                    {address.value}
                  </button>
                </span>
              ))}
            </span>
          </div>

          <div className="min-w-0 text-center sm:text-right">
            <span className="font-semibold">Email: </span>
            <span>
              {EMAILS.map((email, index) => (
                <span key={email.id}>
                  {index > 0 && <span aria-hidden="true"> · </span>}
                  <a
                    href="/contact"
                    aria-label={`Mở trang liên hệ: ${email.value}`}
                    className="underline-offset-2 hover:text-gold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    {email.value}
                  </a>
                </span>
              ))}
            </span>
          </div>
        </div>
      </footer>

      <Modal
        open={notice !== null}
        title={notice === 'map' ? 'Mở bản đồ' : 'Thông báo'}
        onClose={() => setNotice(null)}
      >
        {notice === 'map' ? (
          <div className="space-y-5">
            <p className="text-base leading-relaxed text-muted">Quý khách có muốn mở bản đồ?</p>
            <div className="flex flex-wrap justify-end gap-3">
              <button
                type="button"
                className="inline-flex min-h-11 items-center rounded-md border border-[#a8a196] px-4 text-sm font-medium hover:bg-[#faf5e6]"
                onClick={() => setNotice(null)}
              >
                Không
              </button>
              <a
                href={selectedMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={GOLD_BUTTON_CLASS}
                onClick={() => setNotice(null)}
              >
                Có
              </a>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <p className="text-base leading-relaxed text-muted">
              {notice === 'copied'
                ? 'Đã sao chép số điện thoại'
                : 'Không thể sao chép số điện thoại. Vui lòng thử lại.'}
            </p>
            <button
              type="button"
              className={`${GOLD_BUTTON_CLASS} w-full`}
              onClick={() => setNotice(null)}
            >
              Đóng
            </button>
          </div>
        )}
      </Modal>
    </>
  );
}
