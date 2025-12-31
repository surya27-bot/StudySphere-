
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const askTutor = async (question: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: [
      ...history.map(h => ({ role: h.role, parts: h.parts })),
      { role: 'user', parts: [{ text: question }] }
    ],
    config: {
      systemInstruction: "You are Navel Guru, a helpful tutor for rural students. Explain things simply with local examples.",
    }
  });

  return response.text;
};

export const translateText = async (text: string, targetLang: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Translate the following text into ${targetLang}. Only return the translated text, nothing else: "${text}"`,
  });

  return response.text;
};

export const generateQuiz = async (topic: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate 5 multiple-choice questions on the topic "${topic}". Format the output as a JSON object with a 'questions' array. Each item should have fields: 'question', 'options' (array of 4), and 'correct_answer' (index of the correct option). Do not add any extra text.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          questions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                options: { type: Type.ARRAY, items: { type: Type.STRING } },
                correct_answer: { type: Type.INTEGER }
              },
              required: ["question", "options", "correct_answer"]
            }
          }
        },
        required: ["questions"]
      }
    }
  });

  try {
    return JSON.parse(response.text || '{"questions": []}');
  } catch (e) {
    return { questions: [] };
  }
};

export const summarizeText = async (text: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `You are an expert tutor. Summarize the following text into clear, easy-to-read bullet points for a student to study for exams. Highlight the key terms by wrapping them in double asterisks (e.g., **Key Term**). \n\nText: ${text}`,
  });
  return response.text;
};
