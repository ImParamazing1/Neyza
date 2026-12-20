import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Loader2 } from 'lucide-react';
import assistantAvatar from '../assets/images/neyza_assistant_avatar_1797803557929.jpg';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: 'Hello! I am Neyza AI. Ask me about websites, Meta Ads, creative content, or local growth.' },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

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

  return (
    <>
      <motion.button
        type="button"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 w-14 h-14 rounded-full p-[1.5px] bg-gradient-to-br from-[#3047FF] via-[#8247FF] to-[#38D9FF] shadow-[0_10px_30px_rgba(48,71,255,0.35)] z-50 transition-all cursor-pointer ${
          isOpen ? 'scale-0 opacity-0 pointer-events-none' : 'scale-100 opacity-100'
        }`}
        aria-label="Open Neyza Assistant"
      >
        <div className="w-full h-full rounded-full bg-[#070709] flex items-center justify-center overflow-hidden">
          <img
            src={assistantAvatar}
            alt="Neyza AI Assistant"
            className="w-full h-full object-cover scale-[1.32]"
          />
        </div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 w-[calc(100vw-2.5rem)] max-w-[380px] max-h-[580px] h-[75vh] bg-white/95 dark:bg-[#0D0D12]/95 backdrop-blur-2xl border border-zinc-200 dark:border-white/12 rounded-3xl shadow-[0_24px_64px_rgba(0,0,0,0.45)] z-50 flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-200 dark:border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#3047FF] to-[#8247FF] flex items-center justify-center">
                  <span className="text-xs font-display font-bold text-white">n.</span>
                </div>
                <div>
                  <h3 className="text-[#0B0B11] dark:text-[#F7F7FA] font-semibold text-sm">Neyza Assistant</h3>
                  <p className="text-zinc-500 dark:text-[#B2B2C0] text-[11px]">Ask about scope &amp; capabilities</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-zinc-500 hover:text-[#0B0B11] dark:text-[#B2B2C0] dark:hover:text-white transition-colors p-1.5 rounded-full cursor-pointer"
                aria-label="Close Chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div data-lenis-prevent className="flex-1 overflow-y-auto p-4 space-y-3.5">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-[#3047FF] to-[#8247FF] text-white rounded-br-none'
                        : 'bg-zinc-100 text-zinc-800 border border-zinc-200 dark:bg-[#14141D] dark:text-[#F7F7FA] dark:border-white/10 rounded-bl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-zinc-100 border border-zinc-200 text-zinc-600 dark:bg-[#14141D] dark:border-white/10 dark:text-[#B2B2C0] rounded-2xl rounded-bl-none px-4 py-2.5 flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span className="text-xs">Thinking...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSubmit} className="p-3.5 border-t border-zinc-200 dark:border-white/10">
              <div className="relative flex items-center">
                <input
                  type="text"
                  maxLength={800}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about services or timelines..."
                  className="w-full bg-zinc-100 dark:bg-[#14141D] border border-zinc-200 dark:border-white/10 rounded-full pl-4 pr-12 py-2.5 text-sm text-[#0B0B11] dark:text-[#F7F7FA] placeholder:text-zinc-500 focus:outline-none focus:border-[#3047FF] transition-colors"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-1.5 w-8 h-8 rounded-full bg-[#3047FF] text-white hover:bg-[#1914CC] flex items-center justify-center transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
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
