import { handleContactRequest } from '../src/server/contactHandler';

export async function POST(request: Request): Promise<Response> {
  return handleContactRequest(request, {
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    RESEND_FROM_EMAIL: process.env.RESEND_FROM_EMAIL,
    CONTACT_RECIPIENT_EMAIL: process.env.CONTACT_RECIPIENT_EMAIL,
  });
}