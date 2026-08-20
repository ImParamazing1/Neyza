import { GoogleGenAI } from "@google/genai";

export default {
  async fetch(request: Request, env: any, ctx: ExecutionContext) {
    const url = new URL(request.url);

    // Route: Chatbot API
    if (url.pathname === "/api/chat" && request.method === "POST") {
      try {
        const body = await request.json() as any;
        const { message, history } = body;

        const apiKey = env.GEMINI_API_KEY;
        if (!apiKey) {
          return new Response(JSON.stringify({ error: "GEMINI_API_KEY is not configured in Cloudflare." }), { 
            status: 500,
            headers: { 'Content-Type': 'application/json' }
          });
        }

        const ai = new GoogleGenAI({ 
          apiKey,
          httpOptions: {
            headers: { 'User-Agent': 'cloudflare-worker' }
          }
        });

        const systemInstruction = `You are Neyza AI, the official chatbot for Neyza Studio.
Neyza Studio is a premium strategy, design & growth agency.
Your goal is to answer queries about Neyza, its services, case studies, and mission.
Services include Brand Identity, Web Design, Performance Marketing, and SEO.
Case studies include Propify (Real Estate SaaS).
Adopt a premium, professional, helpful, and concise tone. You should be welcoming and direct.`;

        const formattedHistory = history ? history.map((msg: any) => ({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        })) : [];

        const chat = ai.chats.create({
          model: "gemini-2.5-flash",
          config: {
            systemInstruction,
            temperature: 0.5,
          },
          history: formattedHistory
        });

        const response = await chat.sendMessage({ message });
        
        return new Response(JSON.stringify({ reply: response.text }), {
          headers: { 'Content-Type': 'application/json' }
        });
      } catch (error) {
        console.error("Chat API Error:", error);
        return new Response(JSON.stringify({ error: "Failed to process chat message." }), { 
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        });
      }
    }

    // Default: Fallback to Cloudflare Static Assets if not an API route
    return env.ASSETS.fetch(request);
  }
};
