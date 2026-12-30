import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { Modal } from '@/components/common/Modal';
import { Footer } from '@/components/layout/Footer';
import { CONTAINER_WRAP, GOLD_BUTTON_CLASS, Header } from '@/components/layout/Header';
import { careerService, type JobItem } from '@/services/careerService';
import type { CareerSubmissionPayload } from '@/types/career.types';

const AUTO_SYNC_INTERVAL_MS = 10_000;
const INITIAL_SYNC_DELAY_MS = 1_000;
const AVAILABILITIES = ['Toàn thời gian', 'Bán thời gian', 'Linh hoạt theo ca'] as const;
type Availability = (typeof AVAILABILITIES)[number];

interface Job {
  id: string;
  title: string;
  description: string;
  availability: Availability[];
}

const JOBS: Job[] = [
  {
    id: 'sales-consultant',
    title: 'Nhân viên bán hàng',
    description:
      'Tư vấn sản phẩm, hỗ trợ khách hàng lựa chọn trang sức phù hợp và chăm sóc khách hàng tại cửa hàng.',
    availability: ['Toàn thời gian', 'Bán thời gian'],
  },
  {
    id: 'accountant',
    title: 'Kế toán tổng hợp',
    description:
      'Quản lý sổ sách, báo cáo tài chính và hỗ trợ các vấn đề liên quan đến thuế, đảm bảo tuân thủ quy định pháp luật',
    availability: ['Toàn thời gian', 'Linh hoạt theo ca'],
  },
  // {
  //   id: 'customer-care',
  //   title: 'Chăm sóc khách hàng',
  //   description:
  //     'Tiếp nhận câu hỏi, hỗ trợ khách hàng về sản phẩm và dịch vụ, đồng thời duy trì trải nghiệm mua sắm chu đáo.',
  //   availability: ['Toàn thời gian', 'Linh hoạt theo ca'],
  // },
  // {
  //   id: 'jewelry-crafts',
  //   title: 'Thiết kế & Chế tác kim hoàn',
  //   description:
  //     'Tham gia thiết kế, gia công và hoàn thiện sản phẩm trang sức với sự tỉ mỉ và tinh thần trách nhiệm.',
  //   availability: ['Toàn thời gian', 'Linh hoạt theo ca'],
  // },
  // {
  //   id: 'store-manager',
  //   title: 'Quản lý cửa hàng',
  //   description:
  //     'Điều phối hoạt động cửa hàng, hỗ trợ đội ngũ và đảm bảo chất lượng phục vụ khách hàng mỗi ngày.',
  //   availability: ['Toàn thời gian'],
  // },
];

const FILE_ACCEPT =
  '.jpg,.jpeg,.doc,.docx,.pdf,image/jpeg,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/pdf';

interface ApplicationReview extends CareerSubmissionPayload {
  jobId: string;
  cvFile: File | null;
}

export function CareersPage() {
  const [jobs, setJobs] = useState<JobItem[]>(() =>
    JOBS.map((job) => ({
      id: job.id,
      title: job.title,
      description: job.description,
      availability: [...job.availability],
    })),
  );
  const [jobsError, setJobsError] = useState('');

  const [selectedRole, setSelectedRole] = useState('all');
  const [selectedAvailability, setSelectedAvailability] = useState<string[]>([]);
  const [expandedJobId, setExpandedJobId] = useState<string | null>(null);
  const [review, setReview] = useState<ApplicationReview | null>(null);
  const [fileError, setFileError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const loadJobs = useCallback(async () => {
    try {
      const data = await careerService.getJobs();
      const jobsByTitle = new Map(
        data.map((job) => [job.title.trim().toLocaleLowerCase(), job]),
      );
      const syncedJobs = JOBS.map((job) => {
        const syncedJob = jobsByTitle.get(job.title.trim().toLocaleLowerCase());
        return syncedJob
          ? { ...syncedJob, id: job.id, title: job.title }
          : {
              id: job.id,
              title: job.title,
              description: job.description,
              availability: [...job.availability],
            };
      });

      setJobs((prev) =>
        JSON.stringify(prev) === JSON.stringify(syncedJobs) ? prev : syncedJobs,
      );
      setJobsError('');
    } catch (err) {
      setJobsError(
        err instanceof Error ? err.message : 'Không thể tải danh sách công việc từ Google Sheet.',
      );
    }
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    let initialSyncStarted = false;
    const initialSyncTimeout = window.setTimeout(() => {
      initialSyncStarted = true;
      void loadJobs();
    }, INITIAL_SYNC_DELAY_MS);

    const intervalId = window.setInterval(() => {
      if (initialSyncStarted && document.visibilityState === 'visible') {
        void loadJobs();
      }
    }, AUTO_SYNC_INTERVAL_MS);

    const handleFocusOrVisible = () => {
      if (initialSyncStarted && document.visibilityState === 'visible') {
        void loadJobs();
      }
    };

    window.addEventListener('focus', handleFocusOrVisible);
    document.addEventListener('visibilitychange', handleFocusOrVisible);

    return () => {
      window.clearTimeout(initialSyncTimeout);
      window.clearInterval(intervalId);
      window.removeEventListener('focus', handleFocusOrVisible);
      document.removeEventListener('visibilitychange', handleFocusOrVisible);
    };
  }, [loadJobs]);

  useEffect(() => {
    if (!expandedJobId) return;

    const card = document.getElementById(`job-card-${expandedJobId}`);
    if (!card) return;

    const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 0;
    const targetScrollTop = Math.max(
      0,
      card.getBoundingClientRect().top + window.scrollY - headerHeight,
    );
    window.scrollTo({ top: targetScrollTop, behavior: 'smooth' });
  }, [expandedJobId]);

  const availableShifts = useMemo(() => {
    const set = new Set<string>();
    jobs.forEach((job) => job.availability.forEach((item) => set.add(item)));
    return Array.from(set);
  }, [jobs]);

  const filteredJobs = jobs.filter((job) => {
    const matchesRole = selectedRole === 'all' || job.title === selectedRole;
    const matchesAvailability =
      selectedAvailability.length === 0 ||
      selectedAvailability.some((availability) => job.availability.includes(availability));
    return matchesRole && matchesAvailability;
  });

  const toggleAvailability = (availability: string) => {
    setSelectedAvailability((current) =>
      current.includes(availability)
        ? current.filter((item) => item !== availability)
        : [...current, availability],
    );
  };

  const handleReview = (event: FormEvent<HTMLFormElement>, job: JobItem) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const cv = data.get('cv');
    const cvFile = cv instanceof File && cv.size > 0 ? cv : null;

    setSubmitError('');
    setReview({
      jobId: job.id,
      fullName: String(data.get('fullName') ?? '').trim(),
      phone: String(data.get('phone') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      role: job.title,
      availability: String(data.get('availability') ?? ''),
      cvFileName: cvFile ? cvFile.name : 'Không đính kèm',
      cvFile,
    });
  };

  const handleConfirmSubmit = async () => {
    if (!review || submitting) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      await careerService.submitApplication({
        fullName: review.fullName,
        phone: review.phone,
        email: review.email,
        role: review.role,
        availability: review.availability,
        cvFileName: review.cvFileName,
        cvFile: review.cvFile,
      });

      setExpandedJobId(null);
      setReview(null);
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Có lỗi xảy ra khi gửi hồ sơ. Vui lòng thử lại.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const visibleJobs = filteredJobs.map((job) => (
    <article
      key={job.id}
      id={`job-card-${job.id}`}
      className="overflow-hidden rounded-2xl border border-[#e5dccb] bg-white shadow-[0_6px_24px_#2420180c]"
    >
      <div className="p-3 sm:p-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{job.title}</h2>
          </div>
          <button
            type="button"
            aria-expanded={expandedJobId === job.id}
            aria-controls={`application-form-${job.id}`}
            className={GOLD_BUTTON_CLASS}
            onClick={() => {
              setFileError('');
              setExpandedJobId((current) => (current === job.id ? null : job.id));
            }}
          >
            {expandedJobId === job.id ? 'Đóng biểu mẫu' : 'Ứng tuyển'}
          </button>
        </div>
        <p className="mt-1 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
          {job.description}
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {job.availability.map((availability) => (
            <span
              key={availability}
              className="rounded-full border border-[#e5dccb] bg-[#faf8f2] px-3 py-0.5 text-xs font-medium text-[#5c5548]"
            >
              {availability}
            </span>
          ))}
        </div>
      </div>

      {expandedJobId === job.id && (
        <form
          id={`application-form-${job.id}`}
          className="border-t border-[#e9e3d8] bg-[#fffdf8] p-4 sm:p-5"
          onSubmit={(event) => handleReview(event, job)}
        >
          <h3 className="text-lg font-semibold">Thông tin ứng tuyển</h3>
          <p className="mt-1 text-sm text-muted">
            Họ tên và số điện thoại là thông tin bắt buộc. CV có thể đính kèm nếu có.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${job.id}-name`} className="mb-1.5 block text-sm font-medium">
                Họ và tên <span aria-hidden="true" className="text-[#805b00]">*</span>
              </label>
              <input
                id={`${job.id}-name`}
                name="fullName"
                type="text"
                autoComplete="name"
                required
                maxLength={120}
                className="min-h-11 w-full rounded-lg border border-[#c9c1b2] bg-white px-3.5 text-sm outline-none focus:border-[#b88b19] focus:ring-2 focus:ring-[#b88b19]/20"
              />
            </div>
            <div>
              <label htmlFor={`${job.id}-phone`} className="mb-1.5 block text-sm font-medium">
                Số điện thoại <span aria-hidden="true" className="text-[#805b00]">*</span>
              </label>
              <input
                id={`${job.id}-phone`}
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                maxLength={30}
                className="min-h-11 w-full rounded-lg border border-[#c9c1b2] bg-white px-3.5 text-sm outline-none focus:border-[#b88b19] focus:ring-2 focus:ring-[#b88b19]/20"
              />
            </div>
            <div>
              <label htmlFor={`${job.id}-email`} className="mb-1.5 block text-sm font-medium">
                Gmail <span className="font-normal text-muted">(không bắt buộc)</span>
              </label>
              <input
                id={`${job.id}-email`}
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                className="min-h-11 w-full rounded-lg border border-[#c9c1b2] bg-white px-3.5 text-sm outline-none focus:border-[#b88b19] focus:ring-2 focus:ring-[#b88b19]/20"
              />
            </div>
            <div>
              <label htmlFor={`${job.id}-availability`} className="mb-1.5 block text-sm font-medium">
                Thời gian làm việc <span aria-hidden="true" className="text-[#805b00]">*</span>
              </label>
              <select
                id={`${job.id}-availability`}
                name="availability"
                required
                defaultValue=""
                className="min-h-11 w-full rounded-lg border border-[#c9c1b2] bg-white px-3.5 text-sm outline-none focus:border-[#b88b19] focus:ring-2 focus:ring-[#b88b19]/20"
              >
                <option value="" disabled>
                  Chọn thời gian làm việc
                </option>
                {job.availability.map((availability) => (
                  <option key={availability} value={availability}>
                    {availability}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={`${job.id}-cv`} className="mb-1.5 block text-sm font-medium">
                Đính kèm CV <span className="font-normal text-muted">(không bắt buộc)</span>
              </label>
              <input
                id={`${job.id}-cv`}
                name="cv"
                type="file"
                accept={FILE_ACCEPT}
                aria-describedby={`${job.id}-cv-help`}
                aria-invalid={!!fileError}
                className="min-h-11 w-full rounded-lg border border-[#c9c1b2] bg-white text-sm text-muted file:mr-3 file:min-h-11 file:cursor-pointer file:border-0 file:bg-[#faecc2] file:px-3 file:font-medium file:text-ink hover:file:bg-[#f3dfa0]"
                onChange={(event) => {
                  const file = event.currentTarget.files?.[0];
                  const validExtension = file && /\.(jpe?g|docx?|pdf)$/i.test(file.name);
                  const error = file
                    ? !validExtension
                      ? 'Vui lòng chọn file JPG, Word hoặc PDF.'
                      : file.size > 5_000_000
                        ? 'Vui lòng chọn file có dung lượng tối đa 5 MB.'
                        : file.size === 0
                          ? 'File được chọn đang trống.'
                          : ''
                    : '';
                  if (error) event.currentTarget.value = '';
                  setFileError(error);
                }}
              />
              <p id={`${job.id}-cv-help`} className="mt-1 text-xs text-muted">
                Hỗ trợ JPG, DOC, DOCX, PDF · Tối đa 5 MB
              </p>
              {fileError && (
                <p role="alert" className="mt-1 text-sm text-[#8f281b]">
                  {fileError}
                </p>
              )}
            </div>
          </div>

          <div className="mt-5 flex justify-end">
            <button type="submit" className={GOLD_BUTTON_CLASS}>
              Gửi hồ sơ
            </button>
          </div>
        </form>
      )}
    </article>
  ));

  return (
    <div className="flex min-h-screen flex-col bg-[#faf8f2] text-ink">
      <Header onSelectProduct={() => window.location.assign('/products')} showBanner={false} />

      <main
        className={`${CONTAINER_WRAP} grid items-start gap-6 py-7 flex-1 pb-12 sm:py-9 sm:pb-16 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-8`}
      >
        <aside className="rounded-2xl border border-[#e5dccb] bg-[#f4efe2] p-5 lg:sticky lg:top-20 lg:self-start">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">Bộ lọc công việc</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Chọn vị trí và thời gian làm việc mong muốn.
            </p>
          </div>

          <div className="mt-5">
            <label htmlFor="job-role-filter" className="mb-2 block text-sm font-medium">
              Vị Trí Ứng Tuyển
            </label>
            <select
              id="job-role-filter"
              value={selectedRole}
              onChange={(event) => setSelectedRole(event.target.value)}
              className="min-h-11 w-full rounded-lg border border-[#c9c1b2] bg-white px-3 text-sm outline-none focus:border-[#b88b19] focus:ring-2 focus:ring-[#b88b19]/20"
            >
              <option value="all">Tất cả vị trí</option>
              {jobs.map((job) => (
                <option key={job.id} value={job.title}>
                  {job.title}
                </option>
              ))}
            </select>
          </div>

          {availableShifts.length > 0 && (
            <fieldset className="mt-5">
              <legend className="mb-2 text-sm font-medium">Thời Gian Làm Việc</legend>
              <div className="grid gap-2">
                {availableShifts.map((availability) => (
                  <label
                    key={availability}
                    className="flex min-h-10 cursor-pointer items-center gap-2 rounded-lg px-2 text-sm hover:bg-[#e9dfc9]"
                  >
                    <input
                      type="checkbox"
                      checked={selectedAvailability.includes(availability)}
                      onChange={() => toggleAvailability(availability)}
                      className="size-4 accent-[#8a6500]"
                    />
                    {availability}
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          <p className="mt-5 border-t border-[#d7cbb4] pt-4 text-sm text-muted">
            Tìm thấy {filteredJobs.length} vị trí phù hợp
          </p>
        </aside>

        <section aria-label="Danh sách công việc" className="min-w-0 space-y-5">
          {jobsError && (
            <div
              role="alert"
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e8c6c2] bg-white px-4 py-3 text-sm"
            >
              <p className="text-[#8f281b]">
                Chưa thể cập nhật danh sách trực tuyến. Đang hiển thị danh sách hiện có.
              </p>
              <button
                type="button"
                onClick={() => void loadJobs()}
                className="min-h-10 rounded-md border border-[#c9c1b2] px-3 font-medium hover:bg-[#faf5e6]"
              >
                Thử lại
              </button>
            </div>
          )}
          {filteredJobs.length > 0 ? (
            visibleJobs
          ) : (
            <div className="rounded-2xl border border-dashed border-[#c9c1b2] bg-white p-8 text-center">
              <h2 className="text-lg font-semibold">Chưa tìm thấy công việc phù hợp</h2>
              <p className="mt-2 text-sm text-muted">
                {jobs.length === 0
                  ? 'Hiện tại cửa hàng chưa có vị trí nào đang mở tuyển.'
                  : 'Hãy thử thay đổi bộ lọc vị trí hoặc thời gian làm việc.'}
              </p>
            </div>
          )}
        </section>
      </main>

      <Footer />

      <Modal
        open={review !== null}
        title="Xác nhận hồ sơ ứng tuyển"
        onClose={() => {
          if (!submitting) setReview(null);
        }}
      >
        {review && (
          <div>
            <p className="text-sm leading-relaxed text-muted">
              Vui lòng kiểm tra lại thông tin trước khi gửi hồ sơ.
            </p>
            <dl className="mt-4 divide-y divide-[#e9e3d8] border-y border-[#e9e3d8] text-sm">
              {[
                ['Vị trí', review.role],
                ['Thời gian làm việc', review.availability],
                ['Họ và tên', review.fullName],
                ['Số điện thoại', review.phone],
                ['Gmail', review.email || 'Không cung cấp'],
                ['CV', review.cvFileName],
              ].map(([label, value]) => (
                <div key={label} className="grid gap-1 py-2 sm:grid-cols-[9rem_minmax(0,1fr)]">
                  <dt className="font-medium">{label}</dt>
                  <dd className="min-w-0 break-words text-muted">{value}</dd>
                </div>
              ))}
            </dl>

            {submitError && (
              <p role="alert" className="mt-3 rounded-lg bg-[#fdf2f2] p-3 text-sm text-[#8f281b]">
                {submitError}
              </p>
            )}

            <div className="mt-5 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                disabled={submitting}
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-[#a8a196] px-4 text-sm font-medium hover:bg-[#faf5e6] disabled:opacity-50"
                onClick={() => setReview(null)}
              >
                Sửa lại hồ sơ
              </button>
              <button
                type="button"
                disabled={submitting}
                className={`${GOLD_BUTTON_CLASS} disabled:opacity-60`}
                onClick={() => void handleConfirmSubmit()}
              >
                {submitting ? 'Đang gửi...' : 'Gửi'}
              </button>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={submitted} title="Đã gửi hồ sơ thành công" onClose={() => setSubmitted(false)}>
        <div className="space-y-5">
          <p role="status" className="text-sm leading-relaxed text-muted">
            Cảm ơn bạn đã ứng tuyển tại Kim Thành 1. Hồ sơ của bạn đã được lưu lại và bộ phận nhân sự
            sẽ liên hệ với bạn sớm nhất.
          </p>
          <button
            type="button"
            className={`${GOLD_BUTTON_CLASS} w-full`}
            onClick={() => setSubmitted(false)}
          >
            Đóng
          </button>
        </div>
      </Modal>
    </div>
  );
}