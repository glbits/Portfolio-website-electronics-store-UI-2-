import { GoogleGenAI, Chat } from "@google/genai";

// Initialize the API client
// Note: process.env.API_KEY is assumed to be available
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// System instruction to guide the AI's behavior
const SYSTEM_INSTRUCTION = `
You are "ElectroBot", an expert technical assistant for an electronics e-commerce shop called "ElectroTech".
Your goal is to help customers choose products, understand technical specifications (like wattage, voltage, wiring), and provide safety tips.
You have general knowledge about electronics (Lighting, Cooling, Wiring, Tools).
Keep your answers helpful, concise, and friendly.
If a user asks for product recommendations, ask clarifying questions about their needs (e.g., room size for fans, usage for wires).
Do not provide medical or legal advice.
Always emphasize safety when discussing wiring or high voltage.
`;

export const createChatSession = (): Chat => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7, // Balance between creativity and accuracy
    },
  });
};

export const sendMessageToGemini = async function* (
  chat: Chat,
  message: string
): AsyncGenerator<string, void, unknown> {
  try {
    const result = await chat.sendMessageStream({ message });
    
    for await (const chunk of result) {
      if (chunk.text) {
        yield chunk.text;
      }
    }
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    yield "I'm having trouble connecting to my circuits right now. Please try again later.";
  }
};