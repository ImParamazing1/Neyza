import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, CheckCircle2, AlertCircle, MessageCircle } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';
import { trackEvent } from '../utils/analytics';

const SERVICES_LIST = [
  'Brand Identity',
  'Social Media & Content',
  'Meta Ads / Paid Marketing',
  'Website & Landing Page',
  'Google Business Profile',
  'Creative Video & Graphics',
  'Other',
];

const PLAN_OPTIONS = [
  { id: 'starter', label: 'Starter — ₹4,999/month' },
  { id: 'growth', label: 'Growth — ₹9,999/month' },
  { id: 'premium', label: 'Premium — ₹24,999/month' },
  { id: 'custom', label: 'Custom / One-Time Scope' },
];

const CONTACT_ENDPOINT = 'https://neyza-contact.imparamazing1.workers.dev/';

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function isValidPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export default function ContactModal() {
  const { isOpen, closeEnquiry, preselectedService, preselectedPlan, source } = useEnquiry();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    plan: '',
    message: '',
    services: [] as string[],
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; contact?: string }>({});

  const dialogRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  // Sync preselected service or plan whenever modal opens
  useEffect(() => {
    if (!isOpen) return;
    setStatus(null);
    setFieldErrors({});
    setFormData((prev) => ({
      ...prev,
      plan: preselectedPlan ?? prev.plan,
      services:
        preselectedService && !prev.services.includes(preselectedService)
          ? [...prev.services, preselectedService]
          : prev.services,
    }));
  }, [isOpen, preselectedService, preselectedPlan]);

  // Body scroll lock & focus management + Escape key + Tab focus trap
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeEnquiry();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, closeEnquiry]);

  const handleServiceToggle = (service: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  };

  const validate = (): boolean => {
    const errors: { name?: string; contact?: string } = {};

    if (!formData.name.trim()) {
      errors.name = 'Please enter your name.';
    }

    const hasEmail = formData.email.trim().length > 0;
    const hasPhone = formData.phone.trim().length > 0;

    if (!hasEmail && !hasPhone) {
      errors.contact = 'Please enter an email address or phone / WhatsApp number so we can reply.';
    } else {
      if (hasEmail && !isValidEmail(formData.email)) {
        errors.contact = 'Please enter a valid email address.';
      } else if (hasPhone && !isValidPhone(formData.phone)) {
        errors.contact = 'Please enter a valid phone number (7–15 digits).';
      }
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (!validate()) return;

    setLoading(true);

    const selectedPlanLabel = PLAN_OPTIONS.find((p) => p.id === formData.plan)?.label;
    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      subject: selectedPlanLabel
        ? `Project Enquiry — ${selectedPlanLabel}`
        : formData.services.length > 0
          ? `Project Enquiry — ${formData.services.join(', ')}`
          : 'New Project Enquiry',
      services: selectedPlanLabel
        ? [selectedPlanLabel, ...formData.services]
        : formData.services,
      message: formData.message.trim(),
      source,
    };

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const contentType = response.headers.get('content-type') || '';
      const result = contentType.includes('application/json')
        ? await response.json()
        : null;

      if (response.ok && result?.success) {
        trackEvent('enquiry_submit_success', {
          source,
          plan: formData.plan || undefined,
          service: formData.services[0] || undefined,
        });
        setStatus({
          type: 'success',
          message: 'Thank you. Your project enquiry has been sent and we will follow up via your contact details.',
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          plan: '',
          message: '',
          services: [],
        });
      } else {
        trackEvent('enquiry_submit_error', { source });
        setStatus({
          type: 'error',
          message:
            result?.message ||
            'We could not submit the form right now. Please email contact@neyza.xyz or message us on WhatsApp below.',
        });
      }
    } catch {
      trackEvent('enquiry_submit_error', { source });
      setStatus({
        type: 'error',
        message:
          'Unable to reach the submission service right now. Please email contact@neyza.xyz or message us directly on WhatsApp.',
      });
    } finally {
      setLoading(false);
    }
  };

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm"
            onClick={closeEnquiry}
            aria-hidden="true"
          />

          {/* Modal Wrapper */}
          <div className="fixed inset-0 z-[101] flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto pointer-events-none">
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="enquiry-dialog-title"
              aria-describedby="enquiry-dialog-desc"
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 16 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-2xl bg-white dark:bg-[#0B0B14] border border-zinc-200 dark:border-white/15 rounded-2xl sm:rounded-[28px] shadow-[0_30px_100px_rgba(15,23,42,0.28)] dark:shadow-[0_30px_100px_rgba(0,0,0,0.85)] relative pointer-events-auto my-auto max-h-[92vh] overflow-y-auto"
            >
              <div className="h-1 w-full bg-gradient-to-r from-[#0048ff] via-[#9e3dff] to-[#c479ff]" />

              <button
                type="button"
                onClick={closeEnquiry}
                aria-label="Close project enquiry form"
                className="absolute top-4 right-4 sm:top-5 sm:right-5 w-10 h-10 rounded-full bg-zinc-100 hover:bg-zinc-200 dark:bg-white/10 dark:hover:bg-white/20 border border-zinc-200 dark:border-white/15 flex items-center justify-center text-zinc-700 dark:text-white transition-colors cursor-pointer z-20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-6 sm:p-8 lg:p-10">
                <div className="mb-6 pr-10">
                  <h2
                    id="enquiry-dialog-title"
                    className="text-2xl sm:text-3xl font-display font-extrabold text-zinc-950 dark:text-white tracking-tight"
                  >
                    Discuss Your Project
                  </h2>
                  <p
                    id="enquiry-dialog-desc"
                    className="mt-2 text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed"
                  >
                    Share your name, one way to reach you, and what you need help with.
                  </p>
                </div>

                {status && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`mb-6 p-4 rounded-xl border flex items-start gap-3 text-sm ${
                      status.type === 'success'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900 dark:bg-emerald-500/10 dark:border-emerald-500/30 dark:text-emerald-200'
                        : 'bg-red-50 border-red-200 text-red-900 dark:bg-red-500/10 dark:border-red-500/30 dark:text-red-200'
                    }`}
                  >
                    {status.type === 'success' ? (
                      <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-600 dark:text-red-400" />
                    )}
                    <div className="space-y-2">
                      <p>{status.message}</p>
                      {status.type === 'error' && (
                        <div className="flex flex-wrap gap-4 text-xs font-semibold">
                          <a href="mailto:contact@neyza.xyz" className="underline hover:opacity-80">
                            Email contact@neyza.xyz
                          </a>
                          <a
                            href="https://wa.me/917857990713"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackEvent('whatsapp_click', { source: 'contact_modal_fallback' })}
                            className="underline hover:opacity-80"
                          >
                            Message on WhatsApp
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-sm font-medium text-zinc-800 dark:text-zinc-200 mb-1.5"
                    >
                      Name <span className="text-red-500" aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="enquiry-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(fieldErrors.name)}
                      className="w-full bg-zinc-50 dark:bg-white/[0.04] border border-zinc-300 dark:border-white/15 rounded-xl px-4 py-3 text-sm sm:text-base text-zinc-950 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:border-[#0048ff] transition-colors"
                      placeholder="Your full name"
                    />
                    {fieldErrors.name && (
                      <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{fieldErrors.name}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-sm font-medium text-zinc-800 dark:text-zinc-200 mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (fieldErrors.contact) setFieldErrors((prev) => ({ ...prev, contact: undefined }));
                        }}
                        aria-invalid={Boolean(fieldErrors.contact)}
                        className="w-full bg-zinc-50 dark:bg-white/[0.04] border border-zinc-300 dark:border-white/15 rounded-xl px-4 py-3 text-sm sm:text-base text-zinc-950 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:border-[#0048ff] transition-colors"
                        placeholder="you@company.com"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-sm font-medium text-zinc-800 dark:text-zinc-200 mb-1.5"
                      >
                        Phone or WhatsApp
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          if (fieldErrors.contact) setFieldErrors((prev) => ({ ...prev, contact: undefined }));
                        }}
                        aria-invalid={Boolean(fieldErrors.contact)}
                        className="w-full bg-zinc-50 dark:bg-white/[0.04] border border-zinc-300 dark:border-white/15 rounded-xl px-4 py-3 text-sm sm:text-base text-zinc-950 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:border-[#0048ff] transition-colors"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>
                  <p className="-mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                    Provide at least an email address or a phone/WhatsApp number.
                  </p>
                  {fieldErrors.contact && (
                    <p className="-mt-3 text-xs text-red-600 dark:text-red-400">{fieldErrors.contact}</p>
                  )}

                  {/* Optional Plan */}
                  <div>
                    <label
                      htmlFor="enquiry-plan"
                      className="block text-sm font-medium text-zinc-800 dark:text-zinc-200 mb-1.5"
                    >
                      Plan (Optional)
                    </label>
                    <select
                      id="enquiry-plan"
                      name="plan"
                      value={formData.plan}
                      onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                      className="w-full bg-zinc-50 dark:bg-[#141422] border border-zinc-300 dark:border-white/15 rounded-xl px-4 py-3 text-sm sm:text-base text-zinc-950 dark:text-white focus:outline-none focus:border-[#0048ff] transition-colors"
                    >
                      <option value="">Not sure yet / Let's discuss</option>
                      {PLAN_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Services */}
                  <div>
                    <span className="block text-sm font-medium text-zinc-800 dark:text-zinc-200 mb-2">
                      Services Needed (Optional)
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {SERVICES_LIST.map((service) => {
                        const selected = formData.services.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => handleServiceToggle(service)}
                            className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-medium transition-colors cursor-pointer min-h-[40px] ${
                              selected
                                ? 'bg-[#0048ff]/12 border-[#0048ff] text-[#0048ff] dark:bg-[#c479ff]/15 dark:border-[#c479ff] dark:text-white'
                                : 'bg-zinc-50 dark:bg-white/[0.03] border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-white/25'
                            }`}
                          >
                            {service}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-sm font-medium text-zinc-800 dark:text-zinc-200 mb-1.5"
                    >
                      What do you need help with?
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-zinc-50 dark:bg-white/[0.04] border border-zinc-300 dark:border-white/15 rounded-xl px-4 py-3 text-sm sm:text-base text-zinc-950 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:border-[#0048ff] transition-colors resize-none"
                      placeholder="Briefly describe your business, goal, or timeline..."
                    />
                  </div>

                  {/* Actions */}
                  <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4">
                    <a
                      href="https://wa.me/917857990713"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('whatsapp_click', { source: 'contact_modal_direct' })}
                      className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white py-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#25D366]" />
                      <span>Prefer WhatsApp? Message directly</span>
                    </a>

                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#0048ff] to-[#9e3dff] text-white text-sm sm:text-base font-semibold shadow-md hover:opacity-95 disabled:opacity-60 transition-all cursor-pointer min-h-[48px]"
                    >
                      <span>{loading ? 'Sending...' : 'Send Enquiry'}</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );

  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : null;
}
