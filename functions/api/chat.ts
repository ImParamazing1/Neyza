import { GoogleGenAI } from "@google/genai";

export const onRequestPost: PagesFunction<{ GEMINI_API_KEY: string }> = async (context) => {
  try {
    const { request, env } = context;
    const body = await request.json();
    const { message, history } = body as any;

    const apiKey = env.GEMINI_API_KEY;
    if (!apiKey) {
      return new Response(JSON.stringify({ error: "GEMINI_API_KEY is not configured." }), { 
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const ai = new GoogleGenAI({ 
      apiKey,
      httpOptions: {
        headers: { 'User-Agent': 'cloudflare-pages' }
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
};
