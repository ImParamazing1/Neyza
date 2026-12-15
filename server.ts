import { createServer, type Server } from 'node:http';
import express, { type NextFunction, type Request, type Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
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
import { isSpaNavigationRequest } from './lib/spaFallback';

export interface CreateAppOptions {
  enableVite?: boolean;
  httpServer?: Server;
  rateLimiter?: SlidingWindowRateLimiter;
  generateChatReply?: (params: {
    message: string;
    history: Array<{ role: 'user' | 'model'; text: string }>;
    signal: AbortSignal;
  }) => Promise<string>;
}

export async function createApp(options: CreateAppOptions = {}) {
  const app = express();
  const isProd = process.env.NODE_ENV === 'production';
  const enableVite = options.enableVite ?? !isProd;
  const rateLimiter = options.rateLimiter ?? new SlidingWindowRateLimiter();

  app.disable('x-powered-by');
  if (process.env.K_SERVICE || process.env.TRUST_PROXY === 'true') {
    app.set('trust proxy', 1);
  }

  // Apply security headers to all responses
  app.use((req: Request, res: Response, next: NextFunction) => {
    const isHttps = req.secure || req.headers['x-forwarded-proto'] === 'https';
    const secHeaders = getSecurityHeaders({
      isDev: !isProd,
      isHttps,
    });
    for (const [key, value] of Object.entries(secHeaders)) {
      res.setHeader(key, value);
    }
    next();
  });

  // Never cache API responses
  app.use('/api', (_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('Cache-Control', 'no-store');
    next();
  });

  // Strict JSON body limit for API routes
  app.use(
    '/api',
    express.json({
      limit: MAX_CHAT_BODY_BYTES,
      strict: true,
    })
  );

  // Friendly JSON errors for malformed or oversized API payloads without leaking internals
  app.use('/api', (err: any, _req: Request, res: Response, next: NextFunction) => {
    if (err?.type === 'entity.too.large' || err?.status === 413) {
      return res.status(413).json({ error: 'Request payload is too large.' });
    }
    if (err instanceof SyntaxError && 'body' in err) {
      return res.status(400).json({ error: 'Invalid JSON request body.' });
    }
    if (err) {
      return res.status(400).json({ error: 'Invalid request.' });
    }
    next();
  });

  app.all('/api/chat', async (req: Request, res: Response) => {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return res.status(405).json({ error: 'Method Not Allowed' });
    }

    if (!req.is('application/json')) {
      return res.status(415).json({ error: 'Content-Type must be application/json.' });
    }

    const hostHeader = req.get('x-forwarded-host') || req.get('host');
    if (!isAllowedOrigin(req.get('origin'), hostHeader)) {
      return res.status(403).json({ error: 'Origin not allowed.' });
    }

    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = rateLimiter.check(clientIp);
    res.setHeader('X-RateLimit-Remaining', String(limit.remaining));
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      return res.status(429).json({
        error: 'Too many requests. Please wait a moment before trying again.',
      });
    }

    const validation = validateChatPayload(req.body);
    if (!validation.ok) {
      return res.status(validation.status).json({ error: validation.error });
    }

    const { message, history } = validation.data;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), CHAT_TIMEOUT_MS);

    try {
      let replyText = '';

      if (options.generateChatReply) {
        replyText = await options.generateChatReply({
          message,
          history,
          signal: controller.signal,
        });
      } else {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
          return res.status(503).json({ error: 'Chat service is currently unavailable.' });
        }

        const ai = new GoogleGenAI({
          apiKey,
          httpOptions: {
            headers: { 'User-Agent': 'aistudio-build' },
          },
        });

        const formattedHistory = history.map((msg) => ({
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

        const response = await chat.sendMessage({ message });
        replyText = typeof response.text === 'string' ? response.text : '';
      }

      if (!replyText.trim()) {
        return res.status(502).json({ error: 'Unable to generate a response right now.' });
      }

      return res.status(200).json({ reply: replyText });
    } catch (error: any) {
      if (controller.signal.aborted || error?.name === 'AbortError') {
        return res.status(504).json({ error: 'The chat request timed out. Please try again.' });
      }
      console.error('Chat API error:', error?.name || 'UnknownError');
      return res.status(500).json({ error: 'Failed to process chat message.' });
    } finally {
      clearTimeout(timeoutId);
    }
  });

  // Return JSON 404 for unknown API paths instead of falling through to SPA HTML
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'Not Found' });
  });

  // Vite middleware for development
  if (enableVite) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: options.httpServer ? { server: options.httpServer } : undefined,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (options.enableVite === undefined) {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      if (
        !isSpaNavigationRequest({
          method: req.method,
          pathname: req.path,
          acceptHeader: req.get('accept'),
          secFetchDest: req.get('sec-fetch-dest'),
          secFetchMode: req.get('sec-fetch-mode'),
        })
      ) {
        return res.status(404).type('text/plain').send('Not Found');
      }
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  return app;
}

async function startServer() {
  const server = createServer();
  const app = await createApp({ httpServer: server });
  server.on('request', app);
  const PORT = Number(process.env.PORT || 3000);
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

if (process.env.NEYZA_SKIP_SERVER_START !== '1') {
  startServer();
}
