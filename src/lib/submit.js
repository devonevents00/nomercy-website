import { event } from '../data.js';

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;

// POSTs JSON to VITE_FORM_ENDPOINT when set (Formspree, Worker, …).
// Otherwise opens the visitor's e-mail app with the details filled in.
export async function sendForm(kind, data) {
  if (ENDPOINT) {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ form: kind, ...data }),
    });
    if (!res.ok) throw new Error('Request failed');
    return 'sent';
  }
  const subject = kind === 'ticket' ? 'Ticket order – No Mercy Open Air' : 'Newsletter sign-up – No Mercy Open Air';
  const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join('\n');
  window.location.href = `mailto:${event.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return 'mailto';
}
