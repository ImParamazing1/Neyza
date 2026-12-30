import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, MessageCircle, ArrowUpRight } from 'lucide-react';
import BluePeriod from './BluePeriod';
import { CONTACT_ALLOWED_SERVICES, isSafeHref, validateContactInput } from '../lib/security';
import { useScrollLock } from '../providers/SmoothScrollProvider';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServices?: string[];
  initialMessage?: string;
  initialSubject?: string;
  initialPlanLabel?: string;
  initialWhatsAppHref?: string;
}

const servicesList = [...CONTACT_ALLOWED_SERVICES];

export default function ContactModal({
  isOpen,
  onClose,
  initialServices,
  initialMessage,
  initialSubject,
  initialPlanLabel,
  initialWhatsAppHref,
}: ContactModalProps) {
  useScrollLock(isOpen);
  const wasOpenRef = useRef(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    services: [] as string[],
  });
  const [loading, setLoading] = useState(false);
  const [statusFeedback, setStatusFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    const wasOpen = wasOpenRef.current;
    wasOpenRef.current = isOpen;
    if (!isOpen || wasOpen) return;
    if (
      initialServices === undefined &&
      initialMessage === undefined &&
      initialSubject === undefined
    ) {
      return;
    }
    const validServices = (initialServices ?? []).filter((s) =>
      (CONTACT_ALLOWED_SERVICES as readonly string[]).includes(s)
    );
    setFormData((prev) => ({
      ...prev,
      subject: initialSubject ?? prev.subject,
      message: initialMessage ?? prev.message,
      services: validServices.length > 0 ? validServices : prev.services,
    }));
  }, [isOpen, initialServices, initialMessage, initialSubject]);

  const handleServiceToggle = (service: string) => {
    setFormData((prev) => {
      if (prev.services.includes(service)) {
        return { ...prev, services: prev.services.filter((s) => s !== service) };
      }
      return { ...prev, services: [...prev.services, service] };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    setStatusFeedback(null);
    const validation = validateContactInput(formData);
    if ('error' in validation) {
      setStatusFeedback({ type: 'error', message: validation.error });
      return;
    }

    setLoading(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15_000);

    try {
      const response = await fetch(
        import.meta.env.DEV ? '/api/contact' : 'https://neyza-contact.imparamazing1.workers.dev/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(validation.data),
          signal: controller.signal,
        }
      );

      const contentType = response.headers.get('content-type') || '';
      const result = contentType.includes('application/json')
        ? await response.json().catch(() => null)
        : null;

      if (response.ok && result?.success === true) {
        setStatusFeedback({
          type: 'success',
          message: "Thank you! Your enquiry has been received and we'll contact you shortly.",
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          services: [],
        });
        window.setTimeout(() => {
          setStatusFeedback(null);
          onClose();
        }, 1400);
      } else {
        const safeMessage =
          typeof result?.message === 'string' && result.message.trim().length > 0 && result.message.length <= 200
            ? result.message
            : 'Unable to submit your enquiry right now. Please try again.';
        setStatusFeedback({ type: 'error', message: safeMessage });
      }
    } catch (err) {
      const isTimeout = err instanceof DOMException && err.name === 'AbortError';
      setStatusFeedback({
        type: 'error',
        message: isTimeout
          ? 'The request timed out. Please try again.'
          : 'Unable to reach the contact service right now. Please try again later.',
      });
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-[#080808]/75 backdrop-blur-[2px]"
            onClick={onClose}
            aria-label="Close modal"
          />

          <div
            data-lenis-prevent
            className="fixed inset-0 z-[101] flex items-center justify-center p-4 sm:p-6 overflow-y-auto pointer-events-none"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              data-lenis-prevent
              className="w-full max-w-3xl bg-[#FFFFFF] border border-[#DEDEDE] rounded-[10px] shadow-[0_24px_70px_rgba(0,0,0,0.32)] relative pointer-events-auto my-auto max-h-full overflow-y-auto"
            >
              <div className="h-[3px] w-full bg-[#244BFF]" />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="absolute top-5 right-5 p-2 rounded-[6px] bg-[#F5F5F3] hover:bg-[#101010] text-[#101010] hover:text-[#FFFFFF] transition-colors cursor-pointer z-[60]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-7 sm:p-10">
                <div className="mb-8 pr-10">
                  <span className="block font-mono text-[12px] uppercase tracking-[0.18em] text-[#244BFF] mb-2">
                    Project Enquiry
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#101010] tracking-[-0.035em]">
                    Let&apos;s{' '}
                    <span className="whitespace-nowrap inline-block">
                      connect
                      <BluePeriod />
                    </span>
                  </h2>
                  <p className="mt-2.5 text-[#626262] text-[15px]">
                    Fill out the details below and we&apos;ll reply with a practical next step.
                  </p>
                  {initialPlanLabel && (
                    <div
                      role="note"
                      className="mt-4 inline-flex items-center gap-2 rounded-[4px] border border-[#0047FF]/25 bg-[#EDF1FF] px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#0047FF]"
                    >
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#0047FF]" aria-hidden="true" />
                      <span>{initialPlanLabel}</span>
                    </div>
                  )}
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#626262]">Your Name*</label>
                      <input
                        required
                        type="text"
                        maxLength={100}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-[#F5F5F3] border border-[#DEDEDE] rounded-[6px] px-4 py-3 text-[15px] text-[#101010] placeholder-[#8A8A8A] focus:outline-none focus:bg-[#FFFFFF] focus:border-[#244BFF] transition-colors"
                        placeholder="Your name"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#626262]">Your Email*</label>
                      <input
                        required
                        type="email"
                        maxLength={254}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[#F5F5F3] border border-[#DEDEDE] rounded-[6px] px-4 py-3 text-[15px] text-[#101010] placeholder-[#8A8A8A] focus:outline-none focus:bg-[#FFFFFF] focus:border-[#244BFF] transition-colors"
                        placeholder="you@company.com"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#626262]">Your Phone*</label>
                      <input
                        required
                        type="tel"
                        maxLength={24}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-[#F5F5F3] border border-[#DEDEDE] rounded-[6px] px-4 py-3 text-[15px] text-[#101010] placeholder-[#8A8A8A] focus:outline-none focus:bg-[#FFFFFF] focus:border-[#244BFF] transition-colors"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#626262]">Your Subject*</label>
                      <input
                        required
                        type="text"
                        maxLength={150}
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full bg-[#F5F5F3] border border-[#DEDEDE] rounded-[6px] px-4 py-3 text-[15px] text-[#101010] placeholder-[#8A8A8A] focus:outline-none focus:bg-[#FFFFFF] focus:border-[#244BFF] transition-colors"
                        placeholder="How can we help?"
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#626262] mb-3 block">Select Services*</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {servicesList.map((service) => {
                        const selected = formData.services.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            onClick={() => handleServiceToggle(service)}
                            className={`flex items-center gap-2.5 p-3 rounded-[6px] border cursor-pointer transition-colors select-none text-left ${
                              selected
                                ? 'bg-[#EDF1FF] border-[#244BFF] text-[#101010]'
                                : 'bg-[#FFFFFF] border-[#DEDEDE] text-[#626262] hover:border-[#101010] hover:text-[#101010]'
                            }`}
                          >
                            <div
                              className={`w-4 h-4 rounded-[3px] flex items-center justify-center border shrink-0 transition-colors ${
                                selected
                                  ? 'bg-[#244BFF] border-[#244BFF]'
                                  : 'bg-transparent border-[#B8B8B8]'
                              }`}
                            >
                              {selected && (
                                <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="20 6 9 17 4 12" />
                                </svg>
                              )}
                            </div>
                            <span className="text-sm font-medium leading-tight">{service}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#626262]">Your Message</label>
                    <textarea
                      rows={4}
                      maxLength={3000}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#F5F5F3] border border-[#DEDEDE] rounded-[6px] px-4 py-3 text-[15px] text-[#101010] placeholder-[#8A8A8A] focus:outline-none focus:bg-[#FFFFFF] focus:border-[#244BFF] transition-colors resize-none"
                      placeholder="Tell us more about your project..."
                    />
                  </div>

                  {statusFeedback && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`rounded-[6px] border px-4 py-3 text-sm font-medium ${
                        statusFeedback.type === 'success'
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                          : 'bg-rose-50 border-rose-200 text-rose-800'
                      }`}
                    >
                      {statusFeedback.message}
                    </div>
                  )}

                  <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                    {initialWhatsAppHref && isSafeHref(initialWhatsAppHref) ? (
                      <a
                        href={initialWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-[6px] border border-[#DEDEDE] hover:border-[#101010] bg-[#FFFFFF] text-[#101010] text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF]"
                      >
                        <MessageCircle className="w-4 h-4 text-[#1E9E52]" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="hidden sm:block" aria-hidden="true" />
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center justify-center gap-2 h-12 px-7 bg-[#101010] hover:bg-[#244BFF] rounded-[6px] text-[#FFFFFF] text-sm font-semibold transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <span>{loading ? 'Sending...' : 'Send Message'}</span>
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

  return typeof document !== 'undefined'
    ? createPortal(modalContent, document.body)
    : null;
}
