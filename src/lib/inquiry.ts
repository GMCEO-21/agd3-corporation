export interface Inquiry {
  name: string;
  mobile: string;
  interest: string;
  message: string;
}

/**
 * Sends an inquiry from the Contact form.
 * TODO before launch: connect this to a form service (e.g. Netlify Forms,
 * Formspree or your own API). Right now it only shows the thank-you message.
 */
export async function submitInquiry(data: Inquiry): Promise<void> {
  void data;
}
