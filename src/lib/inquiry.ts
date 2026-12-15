export interface Inquiry {
  name: string;
  /** Field name "email": Netlify uses it as the Reply-To of the notification email */
  email: string;
  mobile: string;
  interest: string;
  message: string;
  consent: string;
  /** Honeypot: real visitors leave this empty */
  'bot-field': string;
}

/**
 * Sends the Contact form to Netlify Forms (form name "inquiry").
 * Submissions appear in Netlify under Forms, and can be emailed to the company
 * via Forms → Form notifications. Only works on the deployed site, not in `npm run dev`.
 */
export async function submitInquiry(data: Inquiry): Promise<void> {
  const body = new URLSearchParams({ 'form-name': 'inquiry', ...data }).toString();
  const res = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });
  if (!res.ok) throw new Error(`Form submission failed (${res.status})`);
}
