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
  'Website Development',
  'Meta Ads',
  'Creative Content',
  'Google Business Profile',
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

export type EnquiryContactMethod = 'email' | 'whatsapp';

export const GYM_PILOT_TOPIC = '7-day gym pilot' as const;

export interface SimplifiedEnquiryRawInput {
  name: string;
  contactMethod: EnquiryContactMethod;
  email: string;
  whatsapp: string;
  message: string;
  topic?: string | null;
}

export interface SimplifiedEnquiryPayload {
  name: string;
  contactMethod: EnquiryContactMethod;
  contactValue: string;
  email?: string;
  phone?: string;
  message: string;
  topic?: string;
}

export interface SimplifiedEnquiryFieldErrors {
  name?: string;
  contactMethod?: string;
  contactValue?: string;
  message?: string;
}

const INTERNATIONAL_PHONE_CHARS_REGEX = /^\+?[0-9\s().-]{7,30}$/;

export function normalizeEnquiryTopic(rawTopic?: string | null): string | undefined {
  if (typeof rawTopic !== 'string') return undefined;
  const normalized = rawTopic.trim().toLowerCase().replace(/\s+/g, ' ');
  if (normalized === '7-day gym pilot' || normalized === '7-day-gym-pilot') {
    return GYM_PILOT_TOPIC;
  }
  return undefined;
}

export function isValidInternationalPhone(rawPhone: string): boolean {
  if (typeof rawPhone !== 'string') return false;
  const trimmed = rawPhone.trim();
  if (!INTERNATIONAL_PHONE_CHARS_REGEX.test(trimmed)) return false;
  const digitCount = trimmed.replace(/\D/g, '').length;
  return digitCount >= 7 && digitCount <= 15;
}

export function extractFirstName(fullName: string): string {
  const trimmed = fullName.trim();
  if (!trimmed) return '';
  return trimmed.split(/\s+/)[0] || trimmed;
}

export function validateSimplifiedEnquiry(
  raw: SimplifiedEnquiryRawInput
): { ok: true; data: SimplifiedEnquiryPayload } | { ok: false; errors: SimplifiedEnquiryFieldErrors } {
  const errors: SimplifiedEnquiryFieldErrors = {};

  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  const message = typeof raw.message === 'string' ? raw.message.trim() : '';
  const contactMethod = raw.contactMethod;
  const topic = normalizeEnquiryTopic(raw.topic);

  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (name.length < 2 || name.length > 100) {
    errors.name = 'Please enter a valid name (2–100 characters).';
  }

  let contactValue = '';
  if (contactMethod !== 'email' && contactMethod !== 'whatsapp') {
    errors.contactMethod = 'Please choose how we should reply.';
  } else if (contactMethod === 'email') {
    contactValue = typeof raw.email === 'string' ? raw.email.trim() : '';
    if (!contactValue) {
      errors.contactValue = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(contactValue) || contactValue.length > 254) {
      errors.contactValue = 'Please enter a valid email address.';
    }
  } else {
    contactValue = typeof raw.whatsapp === 'string' ? raw.whatsapp.trim() : '';
    if (!contactValue) {
      errors.contactValue = 'Please enter your WhatsApp number.';
    } else if (!isValidInternationalPhone(contactValue)) {
      errors.contactValue = 'Please enter a valid WhatsApp number (include country code for international numbers).';
    }
  }

  if (!message) {
    errors.message = 'Please tell us what you would like help with.';
  } else if (message.length < 5) {
    errors.message = 'Please share a few more words (at least 5 characters).';
  } else if (message.length > 2500) {
    errors.message = 'Please keep your message under 2,500 characters.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  const payload: SimplifiedEnquiryPayload = {
    name,
    contactMethod,
    contactValue,
    ...(contactMethod === 'email' ? { email: contactValue } : { phone: contactValue }),
    message,
    ...(topic ? { topic } : {}),
  };

  return { ok: true, data: payload };
}

export const PRODUCTION_CONTACT_ENDPOINT = 'https://neyza-contact.imparamazing1.workers.dev/';
export const DEV_CONTACT_ENDPOINT = '/api/contact';

export function getEnquiryEndpoint(isDev: boolean = Boolean(import.meta.env?.DEV)): string {
  return isDev ? DEV_CONTACT_ENDPOINT : PRODUCTION_CONTACT_ENDPOINT;
}

export async function submitSimplifiedEnquiry(
  payload: SimplifiedEnquiryPayload,
  options?: {
    endpoint?: string;
    fetchImpl?: typeof fetch;
    signal?: AbortSignal;
  }
): Promise<{ ok: true } | { ok: false }> {
  const fetchFn = options?.fetchImpl ?? fetch;
  const endpoint = options?.endpoint ?? getEnquiryEndpoint();

  try {
    const response = await fetchFn(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: options?.signal,
    });

    const contentType = response.headers.get('content-type') || '';
    const result = contentType.includes('application/json')
      ? await response.json().catch(() => null)
      : null;

    if (response.ok && result?.success === true) {
      return { ok: true };
    }
    return { ok: false };
  } catch {
    return { ok: false };
  }
}

