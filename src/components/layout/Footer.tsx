import { Brand } from '@/components/common/Brand';
import { CONTAINER_WRAP } from './Header';

export function Footer() {
  return (
    <footer id="contact" className="bg-[#05271f] py-10 text-white sm:py-12">
      <div className={CONTAINER_WRAP}>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-start md:gap-12">
          <div>
            <Brand />
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#dae5de] sm:text-base">
              Hệ thống trang sức vàng uy tín, cam kết chuẩn tuổi vàng và cập nhật giá vàng minh bạch
              mỗi ngày.
            </p>
          </div>

          <section aria-labelledby="footer-contact-title">
            <h2 id="footer-contact-title" className="text-base font-semibold">
              Thông tin liên hệ
            </h2>
            <p className="mt-1 text-sm text-[#dae5de]">Showroom & Chăm sóc khách hàng</p>
            <address className="mt-3 max-w-md text-sm not-italic text-[#dae5de]">
              <dl className="divide-y divide-[#587367]">
                <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-3">
                  <dt className="font-medium text-white">Email</dt>
                  <dd>
                    <a
                      href="mailto:lienhe@kimhoan.vn"
                      className="inline-flex min-h-11 max-w-full items-center underline underline-offset-4 hover:text-gold"
                    >
                      lienhe@kimhoan.vn
                    </a>
                  </dd>
                </div>
                <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-3 py-3">
                  <dt className="font-medium text-white">Địa chỉ</dt>
                  <dd>
                    123 Đường Lê Lợi, Quận 1
                    <br />
                    TP. Hồ Chí Minh
                  </dd>
                </div>
                <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-3">
                  <dt className="font-medium text-white">Hotline</dt>
                  <dd>
                    <a
                      href="tel:+84901234567"
                      className="inline-flex min-h-11 max-w-full items-center underline underline-offset-4 hover:text-gold"
                    >
                      0901 234 567
                    </a>
                  </dd>
                </div>
              </dl>
            </address>
          </section>
        </div>

        <p className="mt-8 border-t border-[#587367] pt-5 text-center text-sm text-[#dae5de]">
          © {new Date().getFullYear()} KimHoàn. Bản quyền thuộc về hệ thống trang sức vàng.
        </p>
      </div>
    </footer>
  );
}