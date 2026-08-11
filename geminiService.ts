import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "./types";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("Missing VITE_GEMINI_API_KEY. Add it to .env.local before running the app.");
}

const ai = new GoogleGenAI({ apiKey });

export const analyzeIngredients = async (base64Image: string): Promise<AnalysisResult> => {
  const model = 'gemini-3-flash-preview';
  
  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image.split(',')[1] || base64Image,
          },
        },
        {
          text: "Analyze the food ingredients label in this image. Extract the product name if visible. Provide a health rating from 0-100. Break down key ingredients and classify them as SAFE, CAUTION, or AVOID based on common nutritional standards (WHO, FDA, etc.). Highlight pros and cons of the product. Suggest general healthier alternatives.",
        },
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          productName: { type: Type.STRING },
          healthRating: { type: Type.NUMBER },
          ratingLabel: { type: Type.STRING },
          summary: { type: Type.STRING },
          ingredients: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                category: { type: Type.STRING },
                safety: { 
                  type: Type.STRING,
                  description: "Must be one of SAFE, CAUTION, AVOID"
                },
                description: { type: Type.STRING }
              },
              required: ["name", "category", "safety", "description"]
            }
          },
          pros: { type: Type.ARRAY, items: { type: Type.STRING } },
          cons: { type: Type.ARRAY, items: { type: Type.STRING } },
          alternatives: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["productName", "healthRating", "ratingLabel", "summary", "ingredients", "pros", "cons", "alternatives"]
      },
    },
  });

  const result = JSON.parse(response.text || '{}');
  return {
    ...result,
    id: crypto.randomUUID(),
    timestamp: Date.now(),
  };
};
