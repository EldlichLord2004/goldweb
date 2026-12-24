import { useEffect, useState } from 'react';
import { Brand } from '@/components/common/Brand';
import { Icon } from '@/components/common/Icon';
import { GeometricBg } from '@/components/layout/GeometricBg';
import { CONTAINER_WRAP, GOLD_BUTTON_CLASS } from '@/components/layout/Header';
import { ApplicationForm } from '@/features/careers/ApplicationForm';
import { APPLICATION_STEPS } from '@/features/careers/careers.config';
import type { CareerSubmissionPayload } from '@/types/career.types';

export function CareersPage() {
  const [review, setReview] = useState<CareerSubmissionPayload | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#faf8f2] text-ink">
      <div className="relative isolate overflow-hidden bg-[#17201f] text-white">
        <GeometricBg />
        <header
          className={`${CONTAINER_WRAP} relative flex flex-wrap items-center justify-between gap-2 border-b border-[#94845c]/50 py-3`}
        >
          <Brand />
          <a
            href="#top"
            className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-medium text-[#f5df99] hover:text-white"
          >
            <Icon name="left" className="size-4" /> Quay lại cửa hàng
          </a>
        </header>

        <div className={`${CONTAINER_WRAP} relative pt-10 pb-12 sm:pt-14 sm:pb-16`}>
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#a59667] px-3.5 py-1.5 text-xs font-semibold tracking-[.17em] text-[#ffe697] uppercase">
              <span className="size-1.5 rounded-full bg-gold" /> Tuyển dụng
            </p>
            <h1 className="text-[clamp(2.5rem,6vw,5.25rem)] leading-[1.03] font-medium tracking-tight">
              Gia nhập <span className="text-gold">đội ngũ.</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#e0e9e3] sm:text-lg">
              Ứng tuyển làm việc cùng chúng tôi. Điền thông tin cá nhân, chọn vị trí phù hợp và đính
              kèm CV của bạn.
            </p>
          </div>
        </div>
      </div>

      <main
        className={`${CONTAINER_WRAP} grid items-start gap-6 py-8 sm:py-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10`}
      >
        <aside className="rounded-2xl border border-[#e5dccb] bg-[#f4efe2] p-5 lg:sticky lg:top-6">
          <h2 className="text-lg font-semibold tracking-tight">Hồ sơ của bạn</h2>
          {!review && (
            <nav aria-label="Các mục trong hồ sơ" className="mt-3">
              <ol className="grid gap-1 sm:grid-cols-3 lg:grid-cols-1">
                {APPLICATION_STEPS.map(({ id, title }, index) => (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => document.getElementById(id)?.focus()}
                      className="flex min-h-11 w-full items-center gap-3 rounded-lg px-2 text-left text-sm font-medium hover:bg-[#e9dfc9]"
                    >
                      <span aria-hidden="true" className="text-[#795700]">
                        0{index + 1}
                      </span>
                      {title}
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <p className="mt-4 border-t border-[#d7cbb4] pt-4 text-sm leading-relaxed text-muted">
            Bản xem trước giao diện. Sẵn sàng kết nối API Backend khi triển khai thực tế.
          </p>
        </aside>

        <div className="min-w-0 rounded-2xl border border-[#e5dccb] bg-white shadow-[0_6px_24px_#2420180c]">
          {!review ? (
            <ApplicationForm onSuccessReview={setReview} />
          ) : (
            <section className="p-5 sm:p-8" aria-labelledby="application-review">
              <p className="mb-2 text-sm font-medium text-[#795700]">Xem trước hồ sơ</p>
              <h2 id="application-review" className="text-2xl font-semibold tracking-tight">
                Kiểm tra lại thông tin ứng tuyển
              </h2>
              <dl className="mt-5 divide-y divide-[#e9e3d8] border-y border-[#e9e3d8]">
                {[
                  ['Họ và tên', review.fullName],
                  ['Email', review.email],
                  ['Số điện thoại', review.phone],
                  ['Vị trí', review.role],
                  ['Hình thức', review.availability],
                  ['Tệp CV', review.cvFileName],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="grid gap-1 py-3 text-sm sm:grid-cols-[.9fr_1.2fr] sm:gap-4"
                  >
                    <dt className="font-medium">{label}</dt>
                    <dd className="min-w-0 break-words text-muted">{value || 'Chưa cung cấp'}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" className={GOLD_BUTTON_CLASS} onClick={() => setReview(null)}>
                  Chỉnh sửa thông tin
                </button>
                <a
                  href="#top"
                  className="inline-flex min-h-11 items-center rounded-md border border-[#a8a196] px-4 text-sm font-medium hover:bg-[#faf5e6]"
                >
                  Quay lại cửa hàng
                </a>
              </div>
            </section>
          )}
        </div>
      </main>

      <footer className="bg-[#05271f] text-white">
        <div className={`${CONTAINER_WRAP} flex flex-wrap items-center justify-between gap-3 py-5`}>
          <Brand />
          <p className="text-sm text-[#dae5de]">Tuyển dụng · Xem trước hồ sơ</p>
        </div>
      </footer>
    </div>
  );
}