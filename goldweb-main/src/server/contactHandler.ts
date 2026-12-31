export interface ContactEnvironment {
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  CONTACT_RECIPIENT_EMAIL?: string;
}

interface ContactMessage {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  website: string;
  formLoadedAt: number;
}

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function parseContactMessage(value: unknown): ContactMessage | null {
  if (!isRecord(value)) return null;

  const { name, phone, email, message, website, formLoadedAt } = value;
  if (
    typeof name !== 'string' ||
    typeof phone !== 'string' ||
    typeof email !== 'string' ||
    typeof message !== 'string' ||
    typeof website !== 'string' ||
    typeof formLoadedAt !== 'number'
  ) {
    return null;
  }

  const cleanSubject =
  typeof value.subject === 'string' && value.subject.trim()
    ? value.subject.replace(/[\r\n]+/g, ' ').trim().slice(0, 120)
    : 'Liên hệ chung';


  return {
    name: name.replace(/[\r\n]+/g, ' ').trim(),
    phone: phone.replace(/[\r\n]+/g, ' ').trim(),
    email: email.trim(),
    subject: cleanSubject,
    message: message.trim(),
    website: website.trim(),
    formLoadedAt,
  };
}

export async function handleContactRequest(
  request: Request,
  env: ContactEnvironment,
): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, message: 'Phương thức gửi không hợp lệ.' }, 405);
  }

  if (!request.headers.get('content-type')?.includes('application/json')) {
    return jsonResponse({ ok: false, message: 'Định dạng dữ liệu gửi không hợp lệ.' }, 415);
  }

  const contentLength = Number(request.headers.get('content-length') ?? 0);
  if (contentLength > 16_384) {
    return jsonResponse({ ok: false, message: 'Nội dung gửi vượt quá dung lượng cho phép.' }, 413);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ ok: false, message: 'Dữ liệu gửi không hợp lệ.' }, 400);
  }

  const contact = parseContactMessage(payload);
  if (!contact) {
    return jsonResponse({ ok: false, message: 'Vui lòng kiểm tra lại thông tin đã nhập.' }, 400);
  }

  if (contact.website) {
    return jsonResponse({ ok: true }, 202);
  }

  if (Date.now() - contact.formLoadedAt < 1_500) {
    return jsonResponse({ ok: false, message: 'Vui lòng chờ một chút rồi gửi lại.' }, 400);
  }

  const phoneDigits = contact.phone.replace(/\D/g, '').length;
  const validPhone =
    !contact.phone || (/^[+\d\s().-]+$/.test(contact.phone) && phoneDigits >= 7 && phoneDigits <= 15);
  const validEmail =
    !contact.email ||
    (contact.email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email));

  if (
    !contact.name ||
    contact.name.length > 120 ||
    !contact.message ||
    contact.message.length > 5_000 ||
    !contact.phone ||
    !validPhone ||
    !validEmail
  ) {
    return jsonResponse(
      { ok: false, message: 'Vui lòng kiểm tra tên, số điện thoại và nội dung liên hệ.' },
      400,
    );
  }

  if (!env.RESEND_API_KEY || !env.RESEND_FROM_EMAIL || !env.CONTACT_RECIPIENT_EMAIL) {
    console.error('Thiếu cấu hình Resend cho biểu mẫu liên hệ.');
    return jsonResponse({ ok: false, message: 'Dịch vụ gửi thư chưa được cấu hình.' }, 500);
  }

  const emailSubject = `[Kim Thành 1] ${contact.subject} — ${contact.name} (${contact.phone})`;

  const text = [
    'Khách hàng gửi lời nhắn từ website Kim Thành 1',
    '',
    `Chủ đề: ${contact.subject}`,
    `Họ và tên: ${contact.name}`,
    `Số điện thoại: ${contact.phone || 'Không cung cấp'}`,
    `Email: ${contact.email || 'Không cung cấp'}`,
    '',
    'Nội dung:',
    contact.message,
  ].join('\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.RESEND_FROM_EMAIL,
        to: [env.CONTACT_RECIPIENT_EMAIL],
        reply_to: contact.email || undefined,
        subject: 'Liên hệ từ website Kim Thành 1',
        text,
      }),
    });

    if (!response.ok) {
      console.error('Resend từ chối gửi email liên hệ:', response.status);
      return jsonResponse({ ok: false, message: 'Chưa thể gửi lời nhắn. Vui lòng thử lại sau.' }, 502);
    }
  } catch (error) {
    console.error('Không thể kết nối dịch vụ gửi email liên hệ:', error);
    return jsonResponse({ ok: false, message: 'Chưa thể gửi lời nhắn. Vui lòng thử lại sau.' }, 502);
  }

  return jsonResponse({ ok: true });
}
