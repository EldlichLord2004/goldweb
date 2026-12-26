import type { CareerSubmissionPayload } from '@/types/career.types';

const WEBHOOK_URL = import.meta.env.VITE_CAREER_WEBHOOK_URL;

export interface JobItem {
  id: string;
  title: string;
  description: string;
  availability: string[];
}

export interface SubmitCareerInput extends CareerSubmissionPayload {
  cvFile: File | null;
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result ?? '');
      const base64 = result.split(',')[1] ?? '';
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('Không thể đọc tệp CV.'));
    reader.readAsDataURL(file);
  });
}

export const careerService = {
  async getJobs(): Promise<JobItem[]> {
    if (!WEBHOOK_URL) {
      throw new Error('Chưa cấu hình VITE_CAREER_WEBHOOK_URL trong file .env.local');
    }

    const separator = WEBHOOK_URL.includes('?') ? '&' : '?';
    const response = await fetch(`${WEBHOOK_URL}${separator}t=${Date.now()}`);

    if (!response.ok) {
      throw new Error('Không thể tải danh sách tuyển dụng.');
    }

    const result = (await response.json()) as {
      ok: boolean;
      jobs?: JobItem[];
      error?: string;
    };

    if (!result.ok) {
      throw new Error(result.error || 'Lỗi khi đọc danh sách việc làm từ Google Sheet.');
    }

    return result.jobs ?? [];
  },

  async submitApplication(input: SubmitCareerInput): Promise<{ ok: boolean; cvUrl?: string }> {
    if (!WEBHOOK_URL) {
      throw new Error('Chưa cấu hình VITE_CAREER_WEBHOOK_URL trong file .env.local');
    }

    const cvBase64 =
      input.cvFile && input.cvFile.size > 0 ? await fileToBase64(input.cvFile) : '';

    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        fullName: input.fullName,
        phone: input.phone,
        email: input.email,
        role: input.role,
        availability: input.availability,
        cvFileName: input.cvFile?.name ?? '',
        cvMimeType: input.cvFile?.type || 'application/octet-stream',
        cvBase64,
      }),
    });

    if (!response.ok) {
      throw new Error('Không thể kết nối tới máy chủ lưu hồ sơ.');
    }

    const result = (await response.json()) as { ok: boolean; cvUrl?: string; error?: string };
    if (!result.ok) {
      throw new Error(result.error || 'Lưu hồ sơ vào Google Sheet thất bại.');
    }

    return result;
  },
};