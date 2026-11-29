/** Shared by the contact form (client) and /api/contact (server) so both apply identical rules. */
export interface ContactInput { name: string; email: string; subject: string; message: string }
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(v: ContactInput): ContactErrors {
  const e: ContactErrors = {};
  const name = v.name.trim(), email = v.email.trim(), subject = v.subject.trim(), message = v.message.trim();
  if (name.length < 2) e.name = 'Please enter your name.';
  else if (name.length > 80) e.name = 'Name is too long (80 characters maximum).';
  if (!EMAIL.test(email) || email.length > 254) e.email = 'Please enter a valid email address.';
  if (subject.length < 3) e.subject = 'Please add a short subject.';
  else if (subject.length > 120) e.subject = 'Subject is too long (120 characters maximum).';
  if (message.length < 20) e.message = 'Please write at least 20 characters so I understand your request.';
  else if (message.length > 4000) e.message = 'Message is too long (4000 characters maximum).';
  return e;
}
