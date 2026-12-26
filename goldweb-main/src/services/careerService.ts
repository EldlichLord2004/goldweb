import type { CareerSubmissionPayload } from '@/types/career.types';

const USE_MOCK = !import.meta.env.VITE_API_BASE_URL;

export const careerService = {
  async submitApplication(formData: FormData): Promise<{ ok: boolean; preview: CareerSubmissionPayload }> {
    const cv = formData.get('cv') as File | null;

    if (USE_MOCK) {
      return {
        ok: true,
        preview: {
          fullName: String(formData.get('fullName') ?? ''),
          email: String(formData.get('email') ?? ''),
          phone: String(formData.get('phone') ?? ''),
          role: String(formData.get('role') ?? ''),
          availability: String(formData.get('availability') ?? ''),
          cvFileName: cv?.name ?? 'Not attached',
        },
      };
    }

    const baseUrl = import.meta.env.VITE_API_BASE_URL ?? '';
    const response = await fetch(`${baseUrl}/api/careers/apply`, {
      method: 'POST',
      body: formData,
    });
    if (!response.ok) {
      throw new Error('Failed to submit application');
    }
    return response.json();
  },
};