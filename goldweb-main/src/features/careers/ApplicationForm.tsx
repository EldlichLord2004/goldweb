import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Icon } from '@/components/common/Icon';
import { GOLD_BUTTON_CLASS } from '@/components/layout/Header';
import { APPLICATION_SECTIONS } from './careers.config';
import { careerService } from '@/services/careerService';
import type { ApplicationField, CareerSubmissionPayload } from '@/types/career.types';

const inputClass =
  'min-h-12 w-full min-w-0 rounded-lg border border-[#a8a196] bg-white px-3.5 text-sm text-ink placeholder:text-muted';

function FieldControl({ field }: { field: ApplicationField }) {
  const id = `application-${field.name}`;
  return (
    <div className={`min-w-0 ${field.type === 'textarea' ? 'sm:col-span-2' : ''}`}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {field.label}{' '}
        {field.optional ? (
          <span className="font-normal text-muted">(không bắt buộc)</span>
        ) : (
          <span aria-hidden="true" className="text-[#805b00]">
            *
          </span>
        )}
      </label>
      {field.options ? (
        <select id={id} name={field.name} required className={inputClass} defaultValue="">
          <option value="" disabled>
            Chọn một tùy chọn
          </option>
          {field.options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          name={field.name}
          type={field.type ?? 'text'}
          autoComplete={field.autoComplete}
          maxLength={254}
          required={!field.optional}
          className={inputClass}
          placeholder={field.placeholder}
        />
      )}
    </div>
  );
}

interface ApplicationFormProps {
  onSuccessReview: (data: CareerSubmissionPayload) => void;
}

export function ApplicationForm({ onSuccessReview }: ApplicationFormProps) {
  const [cv, setCv] = useState<File | null>(null);
  const [cvError, setCvError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!cv) {
      setCvError('Vui lòng đính kèm file CV trước khi xem lại hồ sơ.');
      fileInput.current?.focus();
      return;
    }

    const formData = new FormData(event.currentTarget);
    setSubmitting(true);
    try {
      const result = await careerService.submitApplication(formData);
      onSuccessReview(result.preview);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="border-b border-[#e9e3d8] px-5 py-6 sm:px-8">
        <p className="text-2xl font-semibold tracking-tight">Hồ sơ ứng tuyển</p>
        <p className="mt-1 text-sm text-muted">Các trường có dấu sao (*) là bắt buộc.</p>
      </div>

      {APPLICATION_SECTIONS.map(({ id, title, description, fields }, index) => (
        <section key={id} aria-labelledby={id} className="border-b border-[#e9e3d8] px-5 py-7 sm:px-8">
          <div className="mb-6 flex items-start gap-3 sm:gap-4">
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#faecc2] text-sm font-semibold text-[#6a4a00]"
            >
              0{index + 1}
            </span>
            <div>
              <h2 id={id} tabIndex={-1} className="scroll-mt-6 text-xl font-semibold tracking-tight">
                {title}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {fields.map((field) => (
              <FieldControl key={field.name} field={field} />
            ))}
          </div>
        </section>
      ))}

      <section aria-labelledby="applicant-cv" className="border-b border-[#e9e3d8] px-5 py-7 sm:px-8">
        <div className="mb-6 flex items-start gap-3 sm:gap-4">
          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#faecc2] text-sm font-semibold text-[#6a4a00]"
          >
            03
          </span>
          <div>
            <h2 id="applicant-cv" tabIndex={-1} className="scroll-mt-6 text-xl font-semibold tracking-tight">
              Đính kèm CV
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Chọn file CV bạn muốn gửi kèm trong hồ sơ ứng tuyển.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-dashed border-[#ad9b73] bg-[#fffcf3] p-4">
          <label htmlFor="application-cv" className="block text-sm font-medium">
            Tệp CV của bạn <span aria-hidden="true" className="text-[#805b00]">*</span>
          </label>
          <p id="cv-help" className="mt-1 text-sm text-muted">
            Định dạng PDF, DOC hoặc DOCX · Tối đa 5 MB
          </p>
          <input
            ref={fileInput}
            type="file"
            id="application-cv"
            name="cv"
            accept=".pdf,.doc,.docx"
            aria-required="true"
            aria-invalid={!!cvError}
            className="mt-3 min-h-11 w-full rounded-md text-sm text-muted file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-md file:border-0 file:bg-[#faecc2] file:px-3 file:font-medium file:text-ink hover:file:bg-[#f3dfa0]"
            onChange={(event) => {
              const file = event.currentTarget.files?.[0] ?? null;
              const error =
                file &&
                (!/\.(pdf|docx?)$/i.test(file.name)
                  ? 'Vui lòng chọn file PDF, DOC hoặc DOCX.'
                  : file.size > 5_000_000
                    ? 'Vui lòng chọn file có dung lượng tối đa 5 MB.'
                    : file.size === 0
                      ? 'File được chọn đang trống.'
                      : '');
              if (error) event.currentTarget.value = '';
              setCv(error ? null : file);
              setCvError(error || '');
            }}
          />
          {cvError && (
            <p role="alert" className="mt-2 text-sm text-[#8f281b]">
              {cvError}
            </p>
          )}
          {cv && (
            <div className="mt-3 flex flex-wrap items-center gap-x-3">
              <p className="min-w-0 text-sm break-all" role="status">
                Đã chọn: {cv.name}
              </p>
              <button
                type="button"
                className="min-h-11 px-2 text-sm font-medium underline underline-offset-4"
                onClick={() => {
                  if (fileInput.current) fileInput.current.value = '';
                  setCv(null);
                  setCvError('');
                }}
              >
                Xóa file
              </button>
            </div>
          )}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-6 sm:px-8">
        <p className="text-sm text-muted">Kiểm tra lại thông tin trước khi hoàn tất.</p>
        <button type="submit" disabled={submitting} className={GOLD_BUTTON_CLASS}>
          {submitting ? 'Đang xử lý...' : 'Xem trước hồ sơ'} <Icon name="arrow" />
        </button>
      </div>
    </form>
  );
}