import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send } from 'lucide-react';
import { CONTACT_ALLOWED_SERVICES, validateContactInput } from '../lib/security';
import { useScrollLock } from '../providers/SmoothScrollProvider';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServices?: string[];
  initialMessage?: string;
  initialSubject?: string;
}

const servicesList = [...CONTACT_ALLOWED_SERVICES];

export default function ContactModal({
  isOpen,
  onClose,
  initialServices,
  initialMessage,
  initialSubject,
}: ContactModalProps) {
  useScrollLock(isOpen);
  const wasOpenRef = useRef(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    services: [] as string[]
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
    setFormData(prev => {
      if (prev.services.includes(service)) {
        return { ...prev, services: prev.services.filter(s => s !== service) };
      } else {
        return { ...prev, services: [...prev.services, service] };
      }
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
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
            onClick={onClose} aria-label="Close modal"
          />

          {/* Modal Container */}
          <div
            data-lenis-prevent
            className="fixed inset-0 z-[101] flex items-center justify-center p-4 sm:p-6 overflow-y-auto pointer-events-none"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              data-lenis-prevent
              className="w-full max-w-4xl bg-white/95 dark:bg-[#0B0B14]/90 backdrop-blur-xl border border-zinc-200 dark:border-white/10 rounded-[28px] shadow-[0_30px_100px_rgba(15,23,42,0.22)] dark:shadow-[0_30px_100px_rgba(0,0,0,0.8)] relative pointer-events-auto my-auto max-h-full overflow-y-auto custom-scrollbar"
            >
              {/* Decorative Background Elements */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#0048ff] via-[#9e3dff] to-[#c479ff]" />
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#c479ff]/10 rounded-full blur-[80px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#0048ff]/10 rounded-full blur-[80px] pointer-events-none" />

              {/* Close Button */}
              <button
                type="button"
                onClick={onClose} aria-label="Close modal"
                className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2.5 rounded-full bg-zinc-100 hover:bg-zinc-200 data-[active=true]:bg-zinc-200 dark:bg-white/10 dark:hover:bg-white/20 dark:data-[active=true]:bg-white/20 border border-zinc-200 dark:border-white/20 transition-all duration-200 z-[60]"
              >
                <X className="w-5 h-5 text-zinc-700 dark:text-white" />
              </button>

              <div className="p-8 sm:p-10 lg:p-12 relative z-10">
                <div className="mb-10 text-center">
                  <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-zinc-950 dark:text-white tracking-tight">
                    Let's <span className="bg-gradient-to-r from-[#0048ff] to-[#c479ff] bg-clip-text animate-aurora-text bg-[length:250%_250%] text-transparent">Connect</span>
                  </h2>
                  <p className="mt-3 text-zinc-600 dark:text-zinc-400 text-sm sm:text-base">
                    Fill out the information below and we'll get back to you shortly.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Grid for basic inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 ml-1">Your Name*</label>
                      <input
                        required
                        type="text"
                        maxLength={100}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10 rounded-xl px-4 py-3.5 text-zinc-950 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:border-[#c479ff]/60 focus:bg-white dark:focus:bg-white/[0.05] transition-all duration-300"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 ml-1">Your Email*</label>
                      <input
                        required
                        type="email"
                        maxLength={254}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10 rounded-xl px-4 py-3.5 text-zinc-950 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:border-[#c479ff]/60 focus:bg-white dark:focus:bg-white/[0.05] transition-all duration-300"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 ml-1">Your Phone*</label>
                      <input
                        required
                        type="tel"
                        maxLength={24}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10 rounded-xl px-4 py-3.5 text-zinc-950 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:border-[#c479ff]/60 focus:bg-white dark:focus:bg-white/[0.05] transition-all duration-300"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 ml-1">Your Subject*</label>
                      <input
                        required
                        type="text"
                        maxLength={150}
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10 rounded-xl px-4 py-3.5 text-zinc-950 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:border-[#c479ff]/60 focus:bg-white dark:focus:bg-white/[0.05] transition-all duration-300"
                        placeholder="How can we help?"
                      />
                    </div>
                  </div>

                  {/* Services Checkboxes */}
                  <div className="pt-4 pb-2">
                    <label className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 mb-4 block">Select Services*</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {servicesList.map((service) => (
                        <button
                          key={service}
                          type="button"
                          onClick={() => handleServiceToggle(service)}
                          className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all duration-300 select-none text-left ${
                            formData.services.includes(service)
                              ? 'bg-[#c479ff]/10 border-[#c479ff]/50 text-zinc-950 dark:text-white'
                              : 'bg-zinc-50 dark:bg-white/[0.02] border-zinc-200 dark:border-white/5 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/[0.04] data-[active=true]:bg-zinc-100 dark:data-[active=true]:bg-white/[0.04] hover:border-zinc-300 dark:hover:border-white/10 data-[active=true]:border-zinc-300 dark:data-[active=true]:border-white/10'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-sm flex items-center justify-center border transition-colors shrink-0 ${
                            formData.services.includes(service)
                              ? 'bg-[#c479ff] border-[#c479ff]'
                              : 'bg-transparent border-zinc-400 dark:border-zinc-600'
                          }`}>
                            {formData.services.includes(service) && (
                              <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                            )}
                          </div>
                          <span className="text-sm font-medium leading-tight">{service}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 ml-1">Your Message</label>
                    <textarea
                      rows={4}
                      maxLength={3000}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10 rounded-xl px-4 py-3.5 text-zinc-950 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:border-[#c479ff]/60 focus:bg-white dark:focus:bg-white/[0.05] transition-all duration-300 resize-none"
                      placeholder="Tell us more about your project..."
                    />
                  </div>

                  {statusFeedback && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`rounded-xl border px-4 py-3 text-sm font-medium ${
                        statusFeedback.type === 'success'
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                          : 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {statusFeedback.message}
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="pt-4 flex justify-end">
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#0048ff] to-[#c479ff] rounded-xl text-white font-bold tracking-wide shadow-[0_0_20px_rgba(158,61,255,0.4)] hover:shadow-[0_0_30px_rgba(158,61,255,0.6)] data-[active=true]:shadow-[0_0_30px_rgba(158,61,255,0.6)] hover:scale-[1.02] data-[active=true]:scale-[1.02] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {loading ? "Sending..." : "Send Message"}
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
