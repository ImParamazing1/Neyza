import { GoogleGenAI } from '@google/genai';
import {
  CHAT_TIMEOUT_MS,
  MAX_CHAT_BODY_BYTES,
  MAX_OUTPUT_TOKENS,
  NEYZA_SYSTEM_INSTRUCTION,
  SlidingWindowRateLimiter,
  getSecurityHeaders,
  isAllowedOrigin,
  validateChatPayload,
} from './lib/chatSecurity';

// Best-effort per-isolate rate limiter. Global multi-PoP rate limiting should also be
// configured via Cloudflare WAF Rate Limiting Rules on /api/chat.
const isolateRateLimiter = new SlidingWindowRateLimiter();

function jsonResponse(
  payload: Record<string, unknown>,
  status: number,
  extraHeaders: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      ...getSecurityHeaders({ isDev: false, isHttps: true }),
      ...extraHeaders,
    },
  });
}

export default {
  async fetch(request: Request, env: any) {
    const url = new URL(request.url);

    // Route: Chatbot API
    if (url.pathname === '/api/chat') {
      if (request.method !== 'POST') {
        return jsonResponse({ error: 'Method Not Allowed' }, 405, { Allow: 'POST' });
      }

      const contentType = request.headers.get('content-type') || '';
      if (!contentType.toLowerCase().includes('application/json')) {
        return jsonResponse({ error: 'Content-Type must be application/json.' }, 415);
      }

      if (!isAllowedOrigin(request.headers.get('origin'), request.headers.get('host'))) {
        return jsonResponse({ error: 'Origin not allowed.' }, 403);
      }

      const clientIp = request.headers.get('cf-connecting-ip') || 'unknown';
      const limit = isolateRateLimiter.check(clientIp);
      if (!limit.allowed) {
        return jsonResponse(
          { error: 'Too many requests. Please wait a moment before trying again.' },
          429,
          {
            'Retry-After': String(limit.retryAfterSeconds),
            'X-RateLimit-Remaining': '0',
          }
        );
      }

      const contentLength = Number(request.headers.get('content-length') || '0');
      if (Number.isFinite(contentLength) && contentLength > MAX_CHAT_BODY_BYTES) {
        return jsonResponse({ error: 'Request payload is too large.' }, 413);
      }

      let rawText: string;
      try {
        rawText = await request.text();
      } catch {
        return jsonResponse({ error: 'Unable to read request body.' }, 400);
      }

      if (new TextEncoder().encode(rawText).byteLength > MAX_CHAT_BODY_BYTES) {
        return jsonResponse({ error: 'Request payload is too large.' }, 413);
      }

      let parsedBody: unknown;
      try {
        parsedBody = JSON.parse(rawText);
      } catch {
        return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
      }

      const validation = validateChatPayload(parsedBody);
      if (!validation.ok) {
        return jsonResponse({ error: validation.error }, validation.status);
      }

      const apiKey = env?.GEMINI_API_KEY;
      if (!apiKey) {
        return jsonResponse({ error: 'Chat service is currently unavailable.' }, 503);
      }

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), CHAT_TIMEOUT_MS);

      try {
        const ai = new GoogleGenAI({
          apiKey,
          httpOptions: {
            headers: { 'User-Agent': 'cloudflare-worker' },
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
          return jsonResponse({ error: 'Unable to generate a response right now.' }, 502);
        }

        return jsonResponse({ reply }, 200, {
          'X-RateLimit-Remaining': String(limit.remaining),
        });
      } catch (error: any) {
        if (controller.signal.aborted || error?.name === 'AbortError') {
          return jsonResponse({ error: 'The chat request timed out. Please try again.' }, 504);
        }
        console.error('Chat API error:', error?.name || 'UnknownError');
        return jsonResponse({ error: 'Failed to process chat message.' }, 500);
      } finally {
        clearTimeout(timeoutId);
      }
    }

    // Default: Serve static assets with security headers attached
    const assetResponse = await env.ASSETS.fetch(request);
    const headers = new Headers(assetResponse.headers);
    for (const [key, value] of Object.entries(getSecurityHeaders({ isDev: false, isHttps: true }))) {
      headers.set(key, value);
    }
    return new Response(assetResponse.body, {
      status: assetResponse.status,
      statusText: assetResponse.statusText,
      headers,
    });
  },
};
