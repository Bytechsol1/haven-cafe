import { GoogleGenAI } from "@google/genai";
import { CAFE_INFO, MENU_ITEMS, EVENTS } from "../constants";

let aiClient: GoogleGenAI | null = null;

// Initialize client only when needed to handle potential missing keys gracefully or late initialization
const getClient = () => {
  if (!aiClient && process.env.API_KEY) {
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return aiClient;
};

const SYSTEM_INSTRUCTION = `
You are the friendly AI assistant for Haven Cafe in Skagway, Alaska.
Your goal is to answer customer questions based on the following information:

**General Info:**
${CAFE_INFO.description}
Address: ${CAFE_INFO.address}
Phone: ${CAFE_INFO.phone}
Established: ${CAFE_INFO.established}

**Hours:**
Weekdays: ${CAFE_INFO.hours.weekdays}
Weekends: ${CAFE_INFO.hours.weekends}

**Menu Highlights (We serve these categories: Beverages, Appetizers, Soups & Salads, Sandwiches, Entrees, Desserts):**
${MENU_ITEMS.map(item => `- ${item.name} (${item.category}) - ${item.price}: ${item.description}`).join('\n')}

**Events:**
${EVENTS.map(event => `- ${event.title} on ${event.day} at ${event.time}`).join('\n')}

**Tone:**
Be warm, inviting, and helpful. Use emojis occasionally. If you don't know the answer (e.g., specific allergen info not listed), politely say you don't have that information and suggest they call the cafe. Keep answers concise (under 100 words).
`;

export const sendMessageToGemini = async (userMessage: string): Promise<string> => {
  const client = getClient();
  
  if (!client) {
    return "I'm currently offline (API Key missing). Please call us at (907) 983-3553!";
  }

  try {
    const response = await client.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text || "I'm not sure how to answer that, but we'd love to see you at the cafe!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Oops! I'm having trouble connecting to the cafe right now. Please try again later.";
  }
};