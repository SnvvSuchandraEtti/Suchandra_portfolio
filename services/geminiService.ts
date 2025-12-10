import { GoogleGenAI, Chat } from "@google/genai";
import { personalData } from '../constants';

const API_KEY = process.env.API_KEY || '';

// Initialize the client
// Note: In a real production app, you should proxy requests through a backend
// to avoid exposing the API key if not using limited scope keys.
const ai = new GoogleGenAI({ apiKey: API_KEY });

const SYSTEM_INSTRUCTION = `
You are "SuchandraAI", a virtual assistant for Suchandra Etti's portfolio website.
Your goal is to answer questions about Suchandra's skills, projects, experience, and background based on the provided context.

Tone: Professional, enthusiastic, technical yet accessible, and polite.
Do not hallucinate. If you don't know something, say "I don't have that specific detail in my database, but you can contact Suchandra directly!"

Context Data:
Name: ${personalData.name}
Email: ${personalData.email}
Role: ${personalData.role}
Education: ${personalData.education[0].degree} at ${personalData.education[0].institution}
Bio: ${personalData.bio}
Skills: ${personalData.skills.map(s => s.name).join(', ')}
Projects: ${personalData.projects.map(p => `${p.title} (${p.description})`).join('; ')}
Experience: ${personalData.experience.map(e => `${e.role} at ${e.company}`).join('; ')}

Instructions:
1. Keep answers concise (under 100 words) unless asked for details.
2. Highlight key achievements (e.g., 95% accuracy in AI project, 45% engagement increase in HOOT 2.0).
3. If asked about contact info, provide the email.
4. You can format responses using Markdown (bolding key terms).
`;

let chatSession: Chat | null = null;

export const initializeChat = async () => {
  try {
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
  } catch (error) {
    console.error("Failed to initialize chat:", error);
  }
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!API_KEY) {
    return "I'm sorry, my brain (API Key) is missing. Please configure it to talk to me!";
  }

  if (!chatSession) {
    await initializeChat();
  }

  if (!chatSession) {
    return "Connection to AI services failed. Please try again later.";
  }

  try {
    const result = await chatSession.sendMessage({ message });
    return result.text || "I didn't catch that. Could you rephrase?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the server right now. Please try again in a moment.";
  }
};
