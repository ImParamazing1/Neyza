import { GoogleGenAI } from "@google/genai";

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { message, history } = req.body;
    
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: "GEMINI_API_KEY is not configured." });
    }

    const ai = new GoogleGenAI({ 
      apiKey,
      httpOptions: {
        headers: { 'User-Agent': 'vercel-function' }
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
    
    return res.status(200).json({ reply: response.text });
  } catch (error) {
    console.error("Chat API Error:", error);
    return res.status(500).json({ error: "Failed to process chat message." });
  }
}
