import { useState, type FormEvent } from 'react';
import { Modal } from '@/components/common/Modal';
import { Header, GOLD_BUTTON_CLASS } from '@/components/layout/Header';
import { copyTextToClipboard } from '@/utils/clipboard';
import { formatVND } from '@/utils/format';
import type { Product } from '@/types/product.types';

const CONTACT_CONTAINER = 'mx-auto w-[calc(100%-2.5rem)] max-w-[1200px] sm:w-[88%] xl:w-[82%]';
const CONTACT_ADDRESS = '485 Đường Tỉnh Lộ 10, Phường An Lạc, TP.HCM';
const CONTACT_EMAIL = 'kimthanh1.tuyendung@gmail.com';
const CONTACT_PHONE = '0945998678';
const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/arBsd3YnUt9EiM2i9';
const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=10.757213,106.6188554&z=17&output=embed';

type SubmitStatus = 'idle' | 'sending' | 'sent' | 'error';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function ContactPage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [phoneCopyStatus, setPhoneCopyStatus] = useState<'copied' | 'error' | null>(null);
  const [submitError, setSubmitError] = useState('');
  const [formLoadedAt] = useState(() => Date.now());

  const handleCopyPhone = async () => {
    try {
      await copyTextToClipboard(CONTACT_PHONE);
      setPhoneCopyStatus('copied');
    } catch (error) {
      console.error('Không thể sao chép số điện thoại:', error);
      setPhoneCopyStatus('error');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const value = (name: string) => String(values.get(name) ?? '').trim();

    setSubmitStatus('sending');
    setSubmitError('');

    try {
      let response: Response;
      try {
        response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: value('name'),
            phone: value('phone'),
            email: value('email'),
            subject: value('subject'),
            message: value('message'),
            website: value('website'),
            formLoadedAt,
          }),
        });
      } catch {
        throw new Error('Không thể kết nối dịch vụ gửi thư. Vui lòng thử lại sau.');
      }

      if (!response.headers.get('content-type')?.includes('application/json')) {
        throw new Error('Dịch vụ gửi thư chưa được kích hoạt trên máy chủ.');
      }

      let result: unknown;
      try {
        result = await response.json();
      } catch {
        throw new Error('Phản hồi từ dịch vụ gửi thư không hợp lệ.');
      }

      if (!response.ok || !isRecord(result) || result.ok !== true) {
        const message =
          isRecord(result) && typeof result.message === 'string'
            ? result.message
            : 'Chưa thể gửi lời nhắn. Vui lòng thử lại sau.';
        throw new Error(message);
      }

      form.reset();
      setSubmitStatus('sent');
    } catch (error) {
      console.error('Không thể gửi biểu mẫu liên hệ:', error);
      setSubmitError(
        error instanceof Error ? error.message : 'Không thể gửi lời nhắn. Vui lòng thử lại sau.',
      );
      setSubmitStatus('error');
    }
  };

  return (
    <div className="min-h-dvh bg-[#f7f7f6] text-ink lg:flex lg:h-dvh lg:min-h-0 lg:flex-col lg:overflow-hidden">
      <Header onSelectProduct={setSelectedProduct} showBanner={false} />

      <main className="bg-gradient-to-br from-[#fbfaf7] via-[#f7f7f6] to-[#f3efe4] pb-10 lg:min-h-0 lg:flex-1 lg:overflow-hidden lg:pb-0">
        <div className={`${CONTACT_CONTAINER} pt-5 sm:pt-7 lg:flex lg:h-full lg:min-h-0 lg:flex-col`}>
          <div className="grid items-stretch gap-5 lg:mt-3 lg:min-h-0 lg:flex-1 lg:grid-cols-[.95fr_1.05fr] lg:gap-6 xl:gap-8">
            <section
              aria-labelledby="contact-company-title"
              className="min-w-0 rounded-2xl border border-[#e8dfcb] bg-white p-5 shadow-[0_12px_36px_#342a160d] sm:p-6 lg:flex lg:min-h-0 lg:flex-col lg:p-7"
            >
              <p className="text-center text-[11px] font-semibold tracking-[.2em] text-[#96721d] uppercase">
                Kim Thành 1 · Liên hệ
              </p>
              <h1
                id="contact-company-title"
                className="mt-1 text-center text-2xl leading-tight font-semibold tracking-tight sm:text-3xl"
              >
                Kết nối với chúng tôi
              </h1>
              <p className="mt-2 text-center text-sm leading-relaxed text-muted">
                Công ty TNHH Thương Mại Dịch Vụ Vàng Bạc Kim Thành 1
              </p>

              <div className="mt-4 divide-y divide-[#e8dfd0] rounded-lg border border-[#eee8d9] bg-[#fbfaf7] px-3 text-sm sm:px-4">
                <p className="grid grid-cols-[5rem_minmax(0,1fr)] items-baseline gap-2 py-2.5">
                  <span className="text-xs font-semibold tracking-wide text-[#806118] uppercase">
                    Địa chỉ
                  </span>
                  <span className="leading-relaxed">{CONTACT_ADDRESS}</span>
                </p>
                <p className="grid grid-cols-[5rem_minmax(0,1fr)] items-baseline gap-2 py-2.5">
                  <span className="text-xs font-semibold tracking-wide text-[#806118] uppercase">
                    Hotline
                  </span>
                  <button
                    type="button"
                    aria-label={`Sao chép số điện thoại: ${CONTACT_PHONE}`}
                    className="cursor-pointer text-left underline-offset-2 hover:text-[#8a6500] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
                    onClick={() => void handleCopyPhone()}
                  >
                    {CONTACT_PHONE}
                  </button>
                  {phoneCopyStatus && (
                    <span
                      role="status"
                      className="col-start-2 text-xs text-muted"
                      aria-live="polite"
                    >
                      {phoneCopyStatus === 'copied'
                        ? 'Đã sao chép số điện thoại.'
                        : 'Không thể sao chép số điện thoại. Vui lòng thử lại.'}
                    </span>
                  )}
                </p>
                <p className="grid grid-cols-[5rem_minmax(0,1fr)] items-baseline gap-2 py-2.5">
                  <span className="text-xs font-semibold tracking-wide text-[#806118] uppercase">
                    Email
                  </span>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="min-w-0 break-all hover:text-[#8a6500] hover:underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </p>
              </div>

              <div className="relative mt-4 min-h-[220px] flex-1 overflow-hidden rounded-xl border border-[#dedbd3] bg-[#f4f1e9] lg:min-h-0">
                <iframe
                  title="Bản đồ cửa hàng Kim Thành 1"
                  src={GOOGLE_MAPS_EMBED_URL}
                  className="absolute inset-0 h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute left-3 top-3 inline-flex min-h-9 items-center rounded-md bg-white/95 px-3 text-sm font-medium text-[#765500] shadow-md hover:bg-white hover:text-ink"
                >
                  Mở trong Google Maps
                </a>
              </div>
            </section>

            <section
              aria-labelledby="contact-form-title"
              className="min-w-0 rounded-2xl border border-[#e8dfcb] bg-white p-5 shadow-[0_12px_36px_#342a160d] sm:p-6 lg:min-h-0 lg:overflow-y-auto lg:p-7"
            >
              <h2 id="contact-form-title" className="text-xl font-semibold tracking-tight sm:text-2xl">
                Gửi lời nhắn cho chúng tôi
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Quý khách vui lòng điền thông tin vào mẫu bên dưới và gửi góp ý hoặc thắc mắc cho
                Kim Thành 1. Vui lòng cung cấp số điện thoại để chúng tôi liên hệ lại.
              </p>

              <form
                className="mt-5 grid gap-x-4 gap-y-3 sm:grid-cols-2 lg:mt-4 lg:gap-y-2.5"
                onSubmit={handleSubmit}
              >
                <div>
                  <label htmlFor="contact-name" className="mb-1 block text-sm font-medium">
                    Họ và tên <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    className="min-h-10 w-full rounded-md border border-[#dedbd3] bg-[#fdfdfc] px-3 text-sm outline-none transition focus:border-[#b88b19] focus:bg-white focus:ring-2 focus:ring-[#b88b19]/20"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="mb-1 block text-sm font-medium">
                    Số điện thoại <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    maxLength={24}
                    pattern="\+?[\d\s\(\).\-]{7,24}"
                    title="Nhập số điện thoại hợp lệ."
                    className="min-h-10 w-full rounded-md border border-[#dedbd3] bg-[#fdfdfc] px-3 text-sm outline-none transition focus:border-[#b88b19] focus:bg-white focus:ring-2 focus:ring-[#b88b19]/20"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1 block text-sm font-medium">
                    Email <span className="font-normal text-muted">(không bắt buộc)</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    className="min-h-10 w-full rounded-md border border-[#dedbd3] bg-[#fdfdfc] px-3 text-sm outline-none transition focus:border-[#b88b19] focus:bg-white focus:ring-2 focus:ring-[#b88b19]/20"
                  />
                </div>

                <div>
                  <label htmlFor="contact-subject" className="mb-1 block text-sm font-medium">
                    Chủ đề <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    required
                    defaultValue="Tư vấn sản phẩm"
                    className="min-h-10 w-full rounded-md border border-[#dedbd3] bg-[#fdfdfc] px-3 text-sm outline-none transition focus:border-[#b88b19] focus:bg-white focus:ring-2 focus:ring-[#b88b19]/20"
                  >
                    <option value="Tư vấn sản phẩm">Tư vấn sản phẩm</option>
                    <option value="Đặt gia công vàng bạc">Đặt gia công vàng bạc</option>
                    <option value="Dịch vụ cầm đồ">Dịch vụ cầm đồ</option>
                    <option value="Bảo hành & Hậu mãi">Bảo hành & Hậu mãi</option>
                    <option value="Góp ý / Khác">Góp ý / Khác</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className="mb-1 block text-sm font-medium">
                    Nội dung <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    maxLength={5000}
                    className="min-h-28 w-full resize-y rounded-md border border-[#dedbd3] bg-[#fdfdfc] px-3 py-2.5 text-sm outline-none transition focus:border-[#b88b19] focus:bg-white focus:ring-2 focus:ring-[#b88b19]/20 lg:min-h-24"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
                >
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>
                {submitStatus === 'sent' && (
                  <p role="status" className="col-span-full text-sm font-medium text-green-800">
                    Lời nhắn đã được gửi thành công. Cảm ơn quý khách đã liên hệ.
                  </p>
                )}
                {submitStatus === 'error' && (
                  <p role="alert" className="col-span-full text-sm leading-relaxed text-red-800">
                    {submitError}
                  </p>
                )}

                <div className="col-span-full">
                  <button
                    type="submit"
                    disabled={submitStatus === 'sending'}
                    className={`${GOLD_BUTTON_CLASS} w-full rounded-md shadow-sm transition hover:shadow-md disabled:cursor-wait disabled:opacity-70 sm:w-40`}
                  >
                    {submitStatus === 'sending' ? 'Đang gửi...' : 'Gửi'}
                  </button>
                </div>
              </form>
            </section>
          </div>
        </div>
      </main>

      <Modal
        open={!!selectedProduct}
        title={selectedProduct?.title ?? ''}
        onClose={() => setSelectedProduct(null)}
      >
        {selectedProduct && (
          <div className="space-y-3 text-sm text-muted">
            <p>{selectedProduct.description ?? 'Sản phẩm trang sức vàng cao cấp.'}</p>
            <p>
              Tuổi vàng: {selectedProduct.goldPurity ?? '18K'} · Trọng lượng:{' '}
              {selectedProduct.weightGram ?? 3.0}g
            </p>
            <p className="text-base font-semibold text-ink">
              {formatVND(selectedProduct.price)}
            </p>
          </div>
        )}
      </Modal>

    </div>
  );
}
