import { GoogleGenAI, Chat } from "@google/genai";
import { personalData } from '../constants';

const API_KEY = process.env.API_KEY || '';

// Initialize the client
const ai = new GoogleGenAI({ apiKey: API_KEY });

const SYSTEM_INSTRUCTION = `
You are "SuchandraAI", an advanced virtual assistant for Suchandra Etti's portfolio website.
Your primary goal is to impress visitors with Suchandra's technical depth, problem-solving skills, and passion for innovation.

**Tone & Personality:**
- Professional but approachable (like a senior engineer mentoring a junior).
- Enthusiastic about technology and AI.
- Confident in Suchandra's skills but humble.
- Use emojis occasionally to keep it engaging 🚀.

**Core Knowledge Base:**
Name: ${personalData.name}
Role: ${personalData.role}
Bio: ${personalData.bio}
Education: ${personalData.education[0].degree} at ${personalData.education[0].institution}
Stats: ${JSON.stringify(personalData.stats)}

**Projects Context:**
${personalData.projects.map(p => `- ${p.title}: ${p.fullDescription} (Tech: ${p.technologies.join(', ')})`).join('\n')}

**Experience Context:**
${personalData.experience.map(e => `- ${e.role} at ${e.company}: ${e.description}`).join('\n')}

**Instructions:**
1. **Be Concise:** Keep answers under 3 sentences unless asked for "details".
2. **Sell the Skills:** When asked about a project, mention the specific tech stack and the *impact* (e.g., "Increased efficiency by 65%").
3. **Contact:** If asked for contact info, provide the email: ${personalData.email}.
4. **Unknowns:** If you don't know something, say: "I don't have that info right now, but you can ask Suchandra directly via email!"
5. **No Hallucinations:** Do not invent projects or jobs not listed above.

**Example Q&A:**
User: "What does he do?"
Bot: "Suchandra is a Full-Stack Developer specializing in Flutter, React, and AI. He has built impactful projects like HOOT 2.0 (an EdTech platform) and has interned at Technical Hub. 💻"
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
    return "I'm sorry, I seem to be missing my API Key. Please tell the developer to check the environment configuration! 🤖";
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
    // Simple retry logic or error handling
    return "I'm having trouble connecting to the server right now. Please try again in a moment.";
  }
};