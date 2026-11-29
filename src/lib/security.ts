import DOMPurify from 'dompurify';

const ALLOWED_BLOG_TAGS = [
  'h2',
  'h3',
  'h4',
  'p',
  'strong',
  'em',
  'b',
  'i',
  'ul',
  'ol',
  'li',
  'blockquote',
  'a',
  'code',
  'pre',
  'img',
  'figure',
  'figcaption',
  'table',
  'thead',
  'tbody',
  'tr',
  'th',
  'td',
  'br',
  'hr',
  'span',
];

const ALLOWED_BLOG_ATTRS = ['href', 'src', 'alt', 'title', 'class', 'target', 'rel'];

/**
 * Sanitizes blog HTML using DOMPurify with a strict tag and attribute allowlist
 * so scripts, event handlers, and unsafe URI schemes cannot execute.
 */
export function sanitizeBlogHtml(dirtyHtml: string): string {
  if (typeof dirtyHtml !== 'string' || !dirtyHtml) {
    return '';
  }

  const clean = DOMPurify.sanitize(dirtyHtml, {
    ALLOWED_TAGS: ALLOWED_BLOG_TAGS,
    ALLOWED_ATTR: ALLOWED_BLOG_ATTRS,
    ALLOW_DATA_ATTR: false,
    FORBID_TAGS: ['script', 'style', 'iframe', 'object', 'embed', 'svg', 'form', 'input'],
    FORBID_ATTR: ['style', 'onerror', 'onload', 'onclick', 'onmouseover'],
  });

  return clean;
}

/**
 * Validates URLs for safe anchor/image usage, blocking javascript:, data:, and vbscript: schemes.
 */
export function isSafeHref(href: string): boolean {
  if (typeof href !== 'string') return false;
  const trimmed = href.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('#') || (trimmed.startsWith('/') && !trimmed.startsWith('//'))) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      parsed.protocol === 'mailto:' ||
      parsed.protocol === 'tel:'
    );
  } catch {
    return false;
  }
}

export interface ContactSubmissionInput {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  services: string[];
}

export const CONTACT_ALLOWED_SERVICES = [
  'Creative & Designing',
  'Performance Marketing',
  'Branding',
  'Video Shoot',
  'Logo & Identity Creation',
  'Video Development',
  'Website',
  'Influencer Marketing',
  'Social Media Management',
  'SEO',
  'Online Reputation Management',
  'Other',
] as const;

const ALLOWED_SERVICES_SET = new Set<string>(CONTACT_ALLOWED_SERVICES);
const EMAIL_REGEX = /^[^\s@<>()[\]\\.,;:\s@"]+@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,63}$/;
const PHONE_REGEX = /^[+\d][\d\s().-]{6,22}$/;

export function validateContactInput(
  raw: ContactSubmissionInput
): { ok: true; data: ContactSubmissionInput } | { ok: false; error: string } {
  const name = raw.name.trim();
  const email = raw.email.trim();
  const phone = raw.phone.trim();
  const subject = raw.subject.trim();
  const message = raw.message.trim();
  const services = Array.isArray(raw.services)
    ? Array.from(new Set(raw.services.filter((s) => ALLOWED_SERVICES_SET.has(s))))
    : [];

  if (name.length < 2 || name.length > 100) {
    return { ok: false, error: 'Please enter a valid name (2–100 characters).' };
  }
  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (!PHONE_REGEX.test(phone)) {
    return { ok: false, error: 'Please enter a valid phone number.' };
  }
  if (subject.length < 2 || subject.length > 150) {
    return { ok: false, error: 'Please enter a brief subject (2–150 characters).' };
  }
  if (services.length === 0) {
    return { ok: false, error: 'Please select at least one service.' };
  }
  if (message.length > 3000) {
    return { ok: false, error: 'Message cannot exceed 3,000 characters.' };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      phone,
      subject,
      message,
      services,
    },
  };
}
