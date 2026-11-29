import { GoogleGenAI } from '@google/genai';
import {
  CHAT_TIMEOUT_MS,
  MAX_CHAT_BODY_BYTES,
  MAX_OUTPUT_TOKENS,
  NEYZA_SYSTEM_INSTRUCTION,
  SlidingWindowRateLimiter,
  isAllowedOrigin,
  validateChatPayload,
} from '../lib/chatSecurity';

// Best-effort per-instance rate limiter; configure Vercel Firewall / Edge rate limiting for global enforcement.
const instanceRateLimiter = new SlidingWindowRateLimiter();

export default async function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const contentType = String(req.headers?.['content-type'] || '');
  if (!contentType.toLowerCase().includes('application/json')) {
    return res.status(415).json({ error: 'Content-Type must be application/json.' });
  }

  const hostHeader = req.headers?.['x-forwarded-host'] || req.headers?.host;
  if (!isAllowedOrigin(req.headers?.origin, hostHeader)) {
    return res.status(403).json({ error: 'Origin not allowed.' });
  }

  const forwarded = req.headers?.['x-forwarded-for'];
  const clientIp =
    typeof forwarded === 'string' && forwarded.length > 0
      ? forwarded.split(',')[0].trim()
      : req.socket?.remoteAddress || 'unknown';

  const limit = instanceRateLimiter.check(clientIp);
  res.setHeader('X-RateLimit-Remaining', String(limit.remaining));
  if (!limit.allowed) {
    res.setHeader('Retry-After', String(limit.retryAfterSeconds));
    return res.status(429).json({
      error: 'Too many requests. Please wait a moment before trying again.',
    });
  }

  let bodyObj: unknown = req.body;
  if (typeof bodyObj === 'string') {
    if (Buffer.byteLength(bodyObj, 'utf8') > MAX_CHAT_BODY_BYTES) {
      return res.status(413).json({ error: 'Request payload is too large.' });
    }
    try {
      bodyObj = JSON.parse(bodyObj);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON request body.' });
    }
  } else if (bodyObj !== undefined) {
    const approxSize = Buffer.byteLength(JSON.stringify(bodyObj) || '', 'utf8');
    if (approxSize > MAX_CHAT_BODY_BYTES) {
      return res.status(413).json({ error: 'Request payload is too large.' });
    }
  }

  const validation = validateChatPayload(bodyObj);
  if (!validation.ok) {
    return res.status(validation.status).json({ error: validation.error });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'Chat service is currently unavailable.' });
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), CHAT_TIMEOUT_MS);

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: { 'User-Agent': 'vercel-function' },
      },
    });

    const formattedHistory = validation.data.history.map((msg) => ({
      role: msg.role,
      parts: [{ text: msg.text }],
    }));

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: NEYZA_SYSTEM_INSTRUCTION,
        temperature: 0.5,
        maxOutputTokens: MAX_OUTPUT_TOKENS,
        abortSignal: controller.signal,
      },
      history: formattedHistory,
    });

    const response = await chat.sendMessage({ message: validation.data.message });
    const reply = typeof response.text === 'string' ? response.text : '';
    if (!reply.trim()) {
      return res.status(502).json({ error: 'Unable to generate a response right now.' });
    }

    return res.status(200).json({ reply });
  } catch (error: any) {
    if (controller.signal.aborted || error?.name === 'AbortError') {
      return res.status(504).json({ error: 'The chat request timed out. Please try again.' });
    }
    console.error('Chat API error:', error?.name || 'UnknownError');
    return res.status(500).json({ error: 'Failed to process chat message.' });
  } finally {
    clearTimeout(timeoutId);
  }
}
