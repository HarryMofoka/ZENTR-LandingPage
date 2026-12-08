/**
 * Form submission service for ZENTR Contact and Newsletter flows.
 * Supports live endpoint delivery via `VITE_FORMS_ENDPOINT` with a validated
 * `localStorage` fallback for offline/static demo deployments.
 */

const FORMS_ENDPOINT = (import.meta.env?.VITE_FORMS_ENDPOINT || '').replace(/\/+$/, '');

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

function storeLocally(key, entry) {
  try {
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    const next = Array.isArray(existing) ? [entry, ...existing].slice(0, 50) : [entry];
    localStorage.setItem(key, JSON.stringify(next));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

async function deliver(channel, storageKey, payload) {
  const entry = {
    ...payload,
    channel,
    submittedAt: new Date().toISOString(),
  };

  if (FORMS_ENDPOINT) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const res = await fetch(`${FORMS_ENDPOINT}/${channel}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry),
        signal: controller.signal,
      });
      if (!res.ok) {
        throw new Error(`Submission failed (${res.status}). Please try again.`);
      }
      return { ok: true, mode: 'live' };
    } finally {
      clearTimeout(timer);
    }
  }

  storeLocally(storageKey, entry);
  return { ok: true, mode: 'local' };
}

export async function submitContactForm({ name, email, subject, message, honeypot }) {
  if (honeypot) {
    return { ok: true, mode: 'filtered' };
  }
  if (!name?.trim()) {
    throw new Error('Please enter your name.');
  }
  if (!isValidEmail(email)) {
    throw new Error('Please enter a valid email address.');
  }
  if (!subject?.trim()) {
    throw new Error('Please enter a subject.');
  }
  if (!message?.trim() || message.trim().length < 10) {
    throw new Error('Please enter a message of at least 10 characters.');
  }

  return deliver('contact', 'zentr_contact_messages', {
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
  });
}

export async function submitNewsletter({ email }) {
  if (!isValidEmail(email)) {
    throw new Error('Please enter a valid email address.');
  }
  return deliver('newsletter', 'zentr_newsletter_subscribers', {
    email: email.trim().toLowerCase(),
  });
}
