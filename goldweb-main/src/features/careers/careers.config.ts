import type { ApplicationSectionConfig } from '@/types/career.types';

export const APPLICATION_SECTIONS: ApplicationSectionConfig[] = [
  {
    id: 'applicant-details',
    title: 'Thông tin cá nhân',
    description: 'Cho chúng tôi biết cách liên hệ với bạn.',
    fields: [
      {
        name: 'fullName',
        label: 'Họ và tên',
        autoComplete: 'name',
        placeholder: 'VD: Nguyễn Minh Anh',
      },
      {
        name: 'email',
        label: 'Địa chỉ email',
        type: 'email',
        autoComplete: 'email',
        placeholder: 'minhanh@example.com',
      },
      {
        name: 'phone',
        label: 'Số điện thoại',
        type: 'tel',
        autoComplete: 'tel',
        placeholder: 'VD: 0901 234 567',
      },
    ],
  },
  {
    id: 'applicant-role',
    title: 'Vị trí & thời gian làm việc',
    description: 'Chọn vị trí bạn mong muốn và hình thức làm việc phù hợp.',
    fields: [
      {
        name: 'role',
        label: 'Vị trí ứng tuyển',
        options: [
          'Tư vấn bán hàng trang sức',
          'Chăm sóc khách hàng',
          'Thiết kế & Chế tác kim hoàn',
          'Quản lý cửa hàng',
          'Khác',
        ],
      },
      {
        name: 'availability',
        label: 'Hình thức làm việc',
        options: ['Toàn thời gian (Full-time)', 'Bán thời gian (Part-time)', 'Linh hoạt theo ca'],
      },
    ],
  },
];

export const APPLICATION_STEPS = [
  ...APPLICATION_SECTIONS.map(({ id, title }) => ({ id, title })),
  { id: 'applicant-cv', title: 'Đính kèm CV' },
];