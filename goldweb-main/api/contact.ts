// import { handleContactRequest } from '../src/server/contactHandler';

// export async function POST(request: Request): Promise<Response> {
//   return handleContactRequest(request, {
//     RESEND_API_KEY: process.env.RESEND_API_KEY,
//     RESEND_FROM_EMAIL: process.env.RESEND_FROM_EMAIL,
//     CONTACT_RECIPIENT_EMAIL: process.env.CONTACT_RECIPIENT_EMAIL,
//   });
// }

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

export async function POST(request: Request): Promise<Response> {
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

  if (!isRecord(payload)) {
    return jsonResponse({ ok: false, message: 'Vui lòng kiểm tra lại thông tin đã nhập.' }, 400);
  }

  const { name, phone, email, subject, message, website, formLoadedAt } = payload;
  if (
    typeof name !== 'string' ||
    typeof phone !== 'string' ||
    typeof email !== 'string' ||
    typeof subject !== 'string' ||
    typeof message !== 'string' ||
    typeof website !== 'string' ||
    typeof formLoadedAt !== 'number'
  ) {
    return jsonResponse({ ok: false, message: 'Vui lòng kiểm tra lại thông tin đã nhập.' }, 400);
  }

  const cleanName = name.replace(/[\r\n]+/g, ' ').trim();
  const cleanPhone = phone.replace(/[\r\n]+/g, ' ').trim();
  const cleanEmail = email.trim();
  const cleanSubject =
    typeof subject === 'string' && subject.trim()
      ? subject.replace(/[\r\n]+/g, ' ').trim().slice(0, 120)
      : 'Liên hệ chung';
  const cleanMessage = message.trim();

  if (website.trim()) {
    return jsonResponse({ ok: true }, 202);
  }

  if (Date.now() - formLoadedAt < 1_500) {
    return jsonResponse({ ok: false, message: 'Vui lòng chờ một chút rồi gửi lại.' }, 400);
  }

  const phoneDigits = cleanPhone.replace(/\D/g, '').length;
  const validPhone =
    /^[+\d\s().-]+$/.test(cleanPhone) && phoneDigits >= 7 && phoneDigits <= 15;
  const validEmail =
    !cleanEmail ||
    (cleanEmail.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail));

  if (
    !cleanName ||
    cleanName.length > 120 ||
    !cleanMessage ||
    cleanMessage.length > 5_000 ||
    !cleanPhone ||
    !validPhone ||
    !validEmail
  ) {
    return jsonResponse(
      { ok: false, message: 'Vui lòng kiểm tra tên, số điện thoại và nội dung liên hệ.' },
      400,
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL;
  const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL;

  if (!apiKey || !fromEmail || !recipientEmail) {
    console.error('Thiếu cấu hình Resend trên Vercel.');
    return jsonResponse({ ok: false, message: 'Dịch vụ gửi thư chưa được cấu hình.' }, 500);
  }

  const emailSubject = `[Kim Thành 1] ${cleanSubject} — ${cleanName} (${cleanPhone})`;

  const text = [
    'Khách hàng gửi lời nhắn từ website Kim Thành 1',
    '',
    `Chủ đề: ${cleanSubject}`,
    `Họ và tên: ${cleanName}`,
    `Số điện thoại: ${cleanPhone}`,
    `Email: ${cleanEmail || 'Không cung cấp'}`,
    '',
    'Nội dung:',
    cleanMessage,
  ].join('\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipientEmail],
        reply_to: cleanEmail || undefined,
        subject: emailSubject,
        text,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Resend error:', response.status, errorText);
      return jsonResponse({ ok: false, message: 'Chưa thể gửi lời nhắn. Vui lòng thử lại sau.' }, 502);
    }
  } catch (error) {
    console.error('Resend fetch error:', error);
    return jsonResponse({ ok: false, message: 'Chưa thể gửi lời nhắn. Vui lòng thử lại sau.' }, 502);
  }

  return jsonResponse({ ok: true });
}