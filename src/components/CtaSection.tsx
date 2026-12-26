import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useInRouterContext, useLocation } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone, MessageCircle, Send } from 'lucide-react';
import BluePeriod from './BluePeriod';
import {
  EnquiryContactMethod,
  extractFirstName,
  GYM_PILOT_TOPIC,
  normalizeEnquiryTopic,
  SimplifiedEnquiryFieldErrors,
  submitSimplifiedEnquiry,
  validateSimplifiedEnquiry,
} from '../lib/security';

export interface CtaSectionProps {
  initialTopic?: string;
  submitEnquiryFn?: typeof submitSimplifiedEnquiry;
}

export default function CtaSection(props: CtaSectionProps) {
  const inRouter = useInRouterContext();
  if (inRouter) {
    return <RouterCtaSection {...props} />;
  }
  const urlTopic =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('topic')
      : null;
  const resolvedTopic =
    normalizeEnquiryTopic(props.initialTopic) ?? normalizeEnquiryTopic(urlTopic);

  return <CtaSectionContent {...props} activeTopic={resolvedTopic} />;
}

function RouterCtaSection(props: CtaSectionProps) {
  const location = useLocation();
  const searchTopic = new URLSearchParams(location.search).get('topic');
  const stateTopic =
    location.state && typeof location.state === 'object' && 'topic' in location.state
      ? (location.state as { topic?: unknown }).topic
      : undefined;

  const resolvedTopic =
    normalizeEnquiryTopic(typeof stateTopic === 'string' ? stateTopic : undefined) ??
    normalizeEnquiryTopic(searchTopic) ??
    normalizeEnquiryTopic(props.initialTopic);

  return <CtaSectionContent {...props} activeTopic={resolvedTopic} />;
}

function CtaSectionContent({
  activeTopic,
  submitEnquiryFn = submitSimplifiedEnquiry,
}: CtaSectionProps & { activeTopic?: string }) {
  const nameInputRef = useRef<HTMLInputElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const lastClientCoordsRef = useRef<{ x: number; y: number } | null>(null);
  const isHoveringRef = useRef(false);

  const syncSpotlightFromScroll = useCallback(() => {
    const card = cardRef.current;
    const coords = lastClientCoordsRef.current;
    if (!isHoveringRef.current || !card || !coords) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${coords.x - rect.left}px`);
    card.style.setProperty('--mouse-y', `${coords.y - rect.top}px`);
  }, []);

  const updateSpotlight = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;

    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    lastClientCoordsRef.current = { x: event.clientX, y: event.clientY };

    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
    card.style.setProperty('--spotlight-opacity', '1');
    card.setAttribute('data-spotlight-active', 'true');

    if (!isHoveringRef.current && typeof window !== 'undefined') {
      isHoveringRef.current = true;
      window.addEventListener('scroll', syncSpotlightFromScroll, { passive: true });
    }
  };

  const hideSpotlight = () => {
    isHoveringRef.current = false;
    if (typeof window !== 'undefined') {
      window.removeEventListener('scroll', syncSpotlightFromScroll);
    }
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty('--spotlight-opacity', '0');
    card.removeAttribute('data-spotlight-active');
  };

  useEffect(() => {
    return () => {
      isHoveringRef.current = false;
      if (typeof window !== 'undefined') {
        window.removeEventListener('scroll', syncSpotlightFromScroll);
      }
    };
  }, [syncSpotlightFromScroll]);

  const [name, setName] = useState('');
  const [contactMethod, setContactMethod] = useState<EnquiryContactMethod>('email');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [message, setMessage] = useState('');

  const [fieldErrors, setFieldErrors] = useState<SimplifiedEnquiryFieldErrors>({});
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleContactMethodChange = (nextMethod: EnquiryContactMethod) => {
    setContactMethod(nextMethod);
    setFieldErrors((prev) => ({
      ...prev,
      contactMethod: undefined,
      contactValue: undefined,
    }));
    setFeedback(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    setFeedback(null);

    const validation = validateSimplifiedEnquiry({
      name,
      contactMethod,
      email,
      whatsapp,
      message,
      topic: activeTopic,
    });

    if ('errors' in validation) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    setLoading(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15_000);

    try {
      const result = await submitEnquiryFn(validation.data, {
        signal: controller.signal,
      });

      if (result.ok) {
        const firstName = extractFirstName(validation.data.name);
        const replyChannel = validation.data.contactMethod === 'whatsapp' ? 'WhatsApp' : 'email';

        setFeedback({
          type: 'success',
          text: `Thanks, ${firstName}. We’ve received your enquiry and will reply by ${replyChannel}.`,
        });
        setName('');
        setEmail('');
        setWhatsapp('');
        setMessage('');
      } else {
        setFeedback({
          type: 'error',
          text: 'Your enquiry wasn’t sent. Please try again or contact us at contact@neyza.xyz.',
        });
      }
    } catch {
      setFeedback({
        type: 'error',
        text: 'Your enquiry wasn’t sent. Please try again or contact us at contact@neyza.xyz.',
      });
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  return (
    <section
      id="cta-section"
      className="relative w-full py-24 sm:py-32 lg:py-36 bg-[#080808] text-[#FFFFFF] border-t border-[#292929]"
    >
      <div className="neyza-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Statement & Direct Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <span className="block font-mono text-[12px] font-medium uppercase tracking-[0.2em] text-[#A6A6A6] mb-5">
                Start a project
              </span>

              <h2 className="font-display text-[clamp(48px,5.8vw,84px)] font-bold tracking-[-0.045em] leading-[0.94] text-[#FFFFFF] mb-6">
                Let&apos;s work
                <br />
                <span className="whitespace-nowrap inline-block">
                  together
                  <BluePeriod />
                </span>
              </h2>

              <p className="text-[17px] sm:text-[18px] leading-[1.6] text-[#B8B8B8] max-w-md mb-9">
                Tell us what you&apos;re building and where your growth feels blocked. We respond with thoughtful clarity—never generic sales scripts.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-12">
                <button
                  type="button"
                  onClick={() => nameInputRef.current?.focus()}
                  className="inline-flex items-center gap-2 h-12 px-6 rounded-[6px] bg-[#244BFF] hover:bg-[#173ADC] text-[#FFFFFF] text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  href="https://wa.me/917857990713?text=Hello%20Neyza%2C%20I%27d%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 h-12 px-6 rounded-[6px] bg-[#101010] border border-[#292929] text-[#FFFFFF] text-sm font-semibold hover:border-[#244BFF] hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            {/* Verified Agency Contact Details */}
            <div className="pt-8 border-t border-[#292929] space-y-4 text-[15px] text-[#C4C4C4]">
              <a
                href="mailto:contact@neyza.xyz"
                className="flex items-center gap-3 hover:text-[#FFFFFF] transition-colors w-fit"
              >
                <Mail className="w-4 h-4 text-[#244BFF] shrink-0" />
                <span>contact@neyza.xyz</span>
              </a>
              <a
                href="tel:+917857990713"
                className="flex items-center gap-3 hover:text-[#FFFFFF] transition-colors w-fit"
              >
                <Phone className="w-4 h-4 text-[#244BFF] shrink-0" />
                <span>+91 78579 90713</span>
              </a>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#244BFF] shrink-0" />
                <span>Hauz Khas, New Delhi · Mon–Sat, 10AM–7PM</span>
              </div>
            </div>
          </motion.div>

          {/* Right Simplified Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div
              ref={cardRef}
              className="neyza-magic-card rounded-[10px] border border-[#292929] bg-[#101010] p-6 sm:p-9 lg:p-10"
              onPointerEnter={updateSpotlight}
              onPointerMove={updateSpotlight}
              onPointerLeave={hideSpotlight}
              onPointerCancel={hideSpotlight}
            >
              <div className="neyza-spotlight" aria-hidden="true" />
              <div className="neyza-magic-border" aria-hidden="true" />
              <div className="neyza-form-content">
                {activeTopic === GYM_PILOT_TOPIC && (
                  <div
                    role="note"
                    className="mb-6 rounded-[6px] border border-[#244BFF] bg-[#244BFF]/15 px-4 py-2.5 text-sm font-medium text-[#EDF1FF]"
                  >
                    You’re enquiring about the 7-day gym pilot
                  </div>
                )}

                <div className="mb-7 space-y-1.5">
                  <h3 className="font-display text-2xl sm:text-[28px] font-bold tracking-[-0.025em] leading-snug text-[#FFFFFF]">
                    Tell us what you need help with
                  </h3>
                  <p className="text-[15px] text-[#A6A6A6] leading-relaxed">
                    A few lines are enough. We’ll reply with a practical next step.
                  </p>
                </div>

                <form noValidate onSubmit={handleSubmit} className="space-y-5">
                  {/* Your name */}
                  <div>
                    <label
                      htmlFor="cta-name"
                      className="block font-mono text-[12px] uppercase tracking-[0.14em] text-[#A6A6A6] mb-2"
                    >
                      Your name <span className="text-[#244BFF]" aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="cta-name"
                      name="name"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? 'cta-name-error' : undefined}
                      type="text"
                      autoComplete="name"
                      maxLength={100}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (fieldErrors.name) {
                          setFieldErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      placeholder="Your name"
                      className={`w-full rounded-[6px] bg-[#080808] border px-4 py-3 text-[15px] text-[#FFFFFF] placeholder:text-[#6E6E6E] focus:outline-none transition-colors ${
                        fieldErrors.name
                          ? 'border-rose-400 focus:border-rose-400'
                          : 'border-[#292929] focus:border-[#244BFF]'
                      }`}
                    />
                    {fieldErrors.name && (
                      <p id="cta-name-error" role="alert" className="mt-1.5 text-xs text-rose-300">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  {/* How should we reply? */}
                  <fieldset
                    aria-describedby={fieldErrors.contactMethod ? 'cta-method-error' : undefined}
                  >
                    <legend className="block font-mono text-[12px] uppercase tracking-[0.14em] text-[#A6A6A6] mb-2">
                      How should we reply? <span className="text-[#244BFF]" aria-hidden="true">*</span>
                    </legend>
                    <div className="grid grid-cols-2 gap-3">
                      <label
                        className={`flex items-center justify-center gap-2 rounded-[6px] border px-4 py-3 text-sm font-semibold cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-[#244BFF] ${
                          contactMethod === 'email'
                            ? 'bg-[#244BFF] border-[#244BFF] text-[#FFFFFF]'
                            : 'bg-[#080808] border-[#292929] text-[#A6A6A6] hover:border-[#4A4A4A] hover:text-[#FFFFFF]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="contactMethod"
                          value="email"
                          checked={contactMethod === 'email'}
                          onChange={() => handleContactMethodChange('email')}
                          className="sr-only"
                        />
                        <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Email</span>
                      </label>

                      <label
                        className={`flex items-center justify-center gap-2 rounded-[6px] border px-4 py-3 text-sm font-semibold cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-[#244BFF] ${
                          contactMethod === 'whatsapp'
                            ? 'bg-[#244BFF] border-[#244BFF] text-[#FFFFFF]'
                            : 'bg-[#080808] border-[#292929] text-[#A6A6A6] hover:border-[#4A4A4A] hover:text-[#FFFFFF]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="contactMethod"
                          value="whatsapp"
                          checked={contactMethod === 'whatsapp'}
                          onChange={() => handleContactMethodChange('whatsapp')}
                          className="sr-only"
                        />
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </label>
                    </div>
                    {fieldErrors.contactMethod && (
                      <p id="cta-method-error" role="alert" className="mt-1.5 text-xs text-rose-300">
                        {fieldErrors.contactMethod}
                      </p>
                    )}
                  </fieldset>

                  {/* Single Conditional Contact Input */}
                  {contactMethod === 'email' ? (
                    <div>
                      <label
                        htmlFor="cta-contact-email"
                        className="block font-mono text-[12px] uppercase tracking-[0.14em] text-[#A6A6A6] mb-2"
                      >
                        Email address <span className="text-[#244BFF]" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="cta-contact-email"
                        name="email"
                        required
                        aria-required="true"
                        aria-invalid={Boolean(fieldErrors.contactValue)}
                        aria-describedby={fieldErrors.contactValue ? 'cta-contact-error' : undefined}
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        maxLength={254}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (fieldErrors.contactValue) {
                            setFieldErrors((prev) => ({ ...prev, contactValue: undefined }));
                          }
                        }}
                        placeholder="you@company.com"
                        className={`w-full rounded-[6px] bg-[#080808] border px-4 py-3 text-[15px] text-[#FFFFFF] placeholder:text-[#6E6E6E] focus:outline-none transition-colors ${
                          fieldErrors.contactValue
                            ? 'border-rose-400 focus:border-rose-400'
                            : 'border-[#292929] focus:border-[#244BFF]'
                        }`}
                      />
                      {fieldErrors.contactValue && (
                        <p id="cta-contact-error" role="alert" className="mt-1.5 text-xs text-rose-300">
                          {fieldErrors.contactValue}
                        </p>
                      )}
                    </div>
                  ) : (
                    <div>
                      <label
                        htmlFor="cta-contact-whatsapp"
                        className="block font-mono text-[12px] uppercase tracking-[0.14em] text-[#A6A6A6] mb-2"
                      >
                        WhatsApp number <span className="text-[#244BFF]" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="cta-contact-whatsapp"
                        name="whatsapp"
                        required
                        aria-required="true"
                        aria-invalid={Boolean(fieldErrors.contactValue)}
                        aria-describedby={fieldErrors.contactValue ? 'cta-contact-error' : undefined}
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        maxLength={30}
                        value={whatsapp}
                        onChange={(e) => {
                          setWhatsapp(e.target.value);
                          if (fieldErrors.contactValue) {
                            setFieldErrors((prev) => ({ ...prev, contactValue: undefined }));
                          }
                        }}
                        placeholder="+91 98765 43210 or +1 415 555 0199"
                        className={`w-full rounded-[6px] bg-[#080808] border px-4 py-3 text-[15px] text-[#FFFFFF] placeholder:text-[#6E6E6E] focus:outline-none transition-colors ${
                          fieldErrors.contactValue
                            ? 'border-rose-400 focus:border-rose-400'
                            : 'border-[#292929] focus:border-[#244BFF]'
                        }`}
                      />
                      {fieldErrors.contactValue && (
                        <p id="cta-contact-error" role="alert" className="mt-1.5 text-xs text-rose-300">
                          {fieldErrors.contactValue}
                        </p>
                      )}
                    </div>
                  )}

                  {/* What would you like help with? */}
                  <div>
                    <label
                      htmlFor="cta-message"
                      className="block font-mono text-[12px] uppercase tracking-[0.14em] text-[#A6A6A6] mb-2"
                    >
                      What would you like help with? <span className="text-[#244BFF]" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="cta-message"
                      name="message"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(fieldErrors.message)}
                      aria-describedby={fieldErrors.message ? 'cta-message-error' : undefined}
                      rows={4}
                      maxLength={2500}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (fieldErrors.message) {
                          setFieldErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      placeholder="Share a few lines about what you want to build or improve..."
                      className={`w-full rounded-[6px] bg-[#080808] border px-4 py-3 text-[15px] text-[#FFFFFF] placeholder:text-[#6E6E6E] focus:outline-none transition-colors resize-none ${
                        fieldErrors.message
                          ? 'border-rose-400 focus:border-rose-400'
                          : 'border-[#292929] focus:border-[#244BFF]'
                      }`}
                    />
                    {fieldErrors.message && (
                      <p id="cta-message-error" role="alert" className="mt-1.5 text-xs text-rose-300">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  {feedback && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`rounded-[6px] border px-4 py-3 text-sm ${
                        feedback.type === 'success'
                          ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'
                          : 'bg-rose-950/60 border-rose-500/40 text-rose-200'
                      }`}
                    >
                      {feedback.text}
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-[#9E9E9E]">
                      No automated spam. Direct human reply.
                    </p>

                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-[6px] bg-[#FFFFFF] hover:bg-[#244BFF] text-[#101010] hover:text-[#FFFFFF] text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shrink-0"
                    >
                      <span>{loading ? 'Sending…' : 'Send enquiry'}</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
