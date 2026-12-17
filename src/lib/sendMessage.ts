import { profile } from '../content';

export interface Message {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/**
 * Sends to VITE_FORM_ENDPOINT when it is set (see .env.example). Without it, opens
 * the visitor's email app with the message filled in. Throws if sending fails.
 */
export async function sendMessage(data: Message): Promise<'sent' | 'drafted'> {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
  if (!endpoint) {
    const body = `${data.message}\n\n${data.name}\n${data.email}`;
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
    return 'drafted';
  }
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error(`The form service answered ${response.status}`);
  return 'sent';
}
