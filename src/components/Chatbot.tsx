import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Loader2 } from 'lucide-react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([
    { role: 'model', text: 'Hello! I am Neyza AI. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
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

    // Add user message to UI immediately
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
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
      const data = contentType.includes('application/json')
        ? await response.json().catch(() => null)
        : null;

      if (response.ok && typeof data?.reply === 'string' && data.reply.trim()) {
        setMessages(prev => [...prev, { role: 'model', text: data.reply }]);
      } else if (response.status === 429) {
        setMessages(prev => [
          ...prev,
          { role: 'model', text: 'You are sending messages too quickly. Please wait a moment and try again.' }
        ]);
      } else {
        setMessages(prev => [
          ...prev,
          { role: 'model', text: 'Sorry, I could not complete that request right now. Please try again shortly.' }
        ]);
      }
    } catch (error) {
      const isTimeout = error instanceof DOMException && error.name === 'AbortError';
      setMessages(prev => [
        ...prev,
        {
          role: 'model',
          text: isTimeout
            ? 'The request timed out. Please try again.'
            : 'Sorry, unable to reach the chat service right now. Please try again later.'
        }
      ]);
    } finally {
      window.clearTimeout(timeoutId);
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 w-16 h-16 rounded-full p-[2px] bg-gradient-to-r from-[#0048ff] to-[#c479ff] shadow-[0_0_20px_rgba(158,61,255,0.4)] hover:shadow-[0_0_30px_rgba(158,61,255,0.6)] z-50 transition-all ${isOpen ? 'scale-0 opacity-0 pointer-events-none' : 'scale-100 opacity-100'}`}
        aria-label="Open Neyza Chat"
      >
        <div className="w-full h-full rounded-full overflow-hidden bg-[#0a0a0a]">
          <img src="https://i.ibb.co/6cRbSgd0/image-53.png" alt="Chat with Neyza AI" className="w-full h-full object-cover transition-transform duration-300 hover:scale-110" />
        </div>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 w-[350px] sm:w-[400px] max-h-[600px] h-[80vh] bg-white/95 dark:bg-[#090910]/90 backdrop-blur-xl border border-zinc-200 dark:border-white/10 rounded-3xl shadow-[0_16px_48px_rgba(15,23,42,0.18)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)] z-50 flex flex-col overflow-hidden"
          >
            {/* Chat Header */}
            <div className="flex items-center justify-between p-4 border-b border-zinc-200 dark:border-white/10 bg-transparent">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#0048ff] to-[#c479ff] flex items-center justify-center">
                  <span className="text-xs font-bold text-white">AI</span>
                </div>
                <div>
                  <h3 className="text-zinc-950 dark:text-white font-semibold text-sm">Neyza AI</h3>
                  <p className="text-zinc-500 dark:text-zinc-400 text-xs">Always here to help</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white transition-colors p-1 cursor-pointer"
                aria-label="Close Chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-gradient-to-r from-[#0048ff] to-[#c479ff] text-white rounded-br-none' 
                        : 'bg-zinc-100 text-zinc-800 border border-zinc-200 dark:bg-white/10 dark:text-zinc-200 dark:border-white/5 rounded-bl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-zinc-100 border border-zinc-200 text-zinc-600 dark:bg-white/5 dark:border-white/5 dark:text-zinc-400 rounded-2xl rounded-bl-none px-4 py-3 flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="text-xs">Typing...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSubmit} className="p-4 border-t border-zinc-200 dark:border-white/10 bg-transparent">
              <div className="relative flex items-center">
                <input
                  type="text"
                  maxLength={800}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything..."
                  className="w-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-full pl-4 pr-12 py-3 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#c479ff]/50 transition-colors"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 w-8 h-8 rounded-full bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white/10 dark:hover:bg-white/20 flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Send className="w-4 h-4 ml-1" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
