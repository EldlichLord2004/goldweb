export interface ApplicationField {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'textarea';
  autoComplete?: string;
  placeholder?: string;
  optional?: boolean;
  options?: string[];
}

export interface ApplicationSectionConfig {
  id: string;
  title: string;
  description: string;
  fields: ApplicationField[];
}

export interface CareerSubmissionPayload {
  fullName: string;
  email: string;
  phone: string;
  role: string;
  availability: string;
  cvFileName: string;
}