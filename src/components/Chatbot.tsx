import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Loader2, MessageSquare } from 'lucide-react';
import { useLocation } from 'react-router-dom';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isCtaVisibleOnMobile, setIsCtaVisibleOnMobile] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: 'Hello! Ask me about websites, Meta Ads, creative content, or local growth.' },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const location = useLocation();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Hide floating launcher on narrow viewports while the contact form is visible
  // so it never overlaps the "Send enquiry" button on mobile.
  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;

    const mql = window.matchMedia('(max-width: 1023px)');
    let observer: IntersectionObserver | null = null;
    let retryTimer: number | null = null;

    const attach = () => {
      observer?.disconnect();
      if (!mql.matches) {
        setIsCtaVisibleOnMobile(false);
        return;
      }

      const target = document.getElementById('cta-section');
      if (!target) {
        setIsCtaVisibleOnMobile(false);
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          setIsCtaVisibleOnMobile(Boolean(entry?.isIntersecting));
        },
        { threshold: 0.12 }
      );
      observer.observe(target);
    };

    attach();
    retryTimer = window.setTimeout(attach, 350);
    mql.addEventListener('change', attach);

    return () => {
      if (retryTimer !== null) window.clearTimeout(retryTimer);
      observer?.disconnect();
      mql.removeEventListener('change', attach);
    };
  }, [location.pathname]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const userMessage = input.trim();
    if (!userMessage || isLoading || userMessage.length > 800) return;

    setInput('');
    const recentHistory = messages.slice(1).slice(-10);

    setMessages((prev) => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 20_000);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage,
          history: recentHistory,
        }),
        signal: controller.signal,
      });

      const contentType = response.headers.get('content-type') || '';
      const data = contentType.includes('application/json') ? await response.json().catch(() => null) : null;

      if (response.ok && typeof data?.reply === 'string' && data.reply.trim()) {
        setMessages((prev) => [...prev, { role: 'model', text: data.reply }]);
      } else if (response.status === 429) {
        setMessages((prev) => [
          ...prev,
          { role: 'model', text: 'You are sending messages too quickly. Please wait a moment and try again.' },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: 'model', text: 'Sorry, I could not complete that request right now. Please try again shortly.' },
        ]);
      }
    } catch (error) {
      const isTimeout = error instanceof DOMException && error.name === 'AbortError';
      setMessages((prev) => [
        ...prev,
        {
          role: 'model',
          text: isTimeout
            ? 'The request timed out. Please try again.'
            : 'Sorry, unable to reach the chat service right now. Please try again later.',
        },
      ]);
    } finally {
      window.clearTimeout(timeoutId);
      setIsLoading(false);
    }
  };

  const shouldHideLauncher = isOpen || isCtaVisibleOnMobile;

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        tabIndex={shouldHideLauncher ? -1 : 0}
        aria-hidden={shouldHideLauncher ? true : undefined}
        className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#101010] hover:bg-[#244BFF] text-[#FFFFFF] border border-[#292929] hover:border-[#244BFF] shadow-[0_8px_24px_rgba(0,0,0,0.22)] z-40 flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] ${
          shouldHideLauncher
            ? 'scale-75 opacity-0 pointer-events-none'
            : 'scale-100 opacity-100'
        }`}
        aria-label="Open Neyza Assistant"
      >
        <MessageSquare className="w-5 h-5" strokeWidth={1.9} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 w-[calc(100vw-2.5rem)] max-w-[380px] max-h-[560px] h-[72vh] bg-[#FFFFFF] border border-[#DEDEDE] rounded-[10px] shadow-[0_24px_60px_rgba(16,16,16,0.18)] z-50 flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-4 bg-[#101010] text-[#FFFFFF]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-[6px] bg-[#244BFF] flex items-center justify-center">
                  <span className="text-xs font-display font-bold text-[#FFFFFF]">n.</span>
                </div>
                <div>
                  <h3 className="text-[#FFFFFF] font-semibold text-sm leading-tight">Neyza Assistant</h3>
                  <p className="text-[#A6A6A6] text-[11px] leading-tight mt-0.5">Ask about scope &amp; capabilities</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-[#A6A6A6] hover:text-[#FFFFFF] transition-colors p-1.5 rounded-[4px] cursor-pointer"
                aria-label="Close Chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div data-lenis-prevent className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#F5F5F3]">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[84%] rounded-[8px] px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#244BFF] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] text-[#101010] border border-[#DEDEDE]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-[#FFFFFF] border border-[#DEDEDE] text-[#626262] rounded-[8px] px-3.5 py-2.5 flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#244BFF]" />
                    <span className="text-xs">Thinking...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSubmit} className="p-3.5 bg-[#FFFFFF] border-t border-[#DEDEDE]">
              <div className="relative flex items-center">
                <input
                  type="text"
                  maxLength={800}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about services or timelines..."
                  className="w-full bg-[#F5F5F3] border border-[#DEDEDE] rounded-[6px] pl-3.5 pr-12 py-2.5 text-sm text-[#101010] placeholder:text-[#626262] focus:outline-none focus:border-[#244BFF] transition-colors"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-1.5 w-8 h-8 rounded-[4px] bg-[#101010] hover:bg-[#244BFF] text-[#FFFFFF] flex items-center justify-center transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  aria-label="Send message"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
