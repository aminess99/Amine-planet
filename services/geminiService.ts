import { GoogleGenAI, Type, SchemaType } from "@google/genai";
import { PlantDiagnosis } from "../types";

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzePlantImage = async (base64Image: string): Promise<PlantDiagnosis> => {
  try {
    // Remove header if present (data:image/jpeg;base64,)
    const cleanBase64 = base64Image.split(',')[1] || base64Image;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: cleanBase64
            }
          },
          {
            text: `You are an expert botanist and plant pathologist. Analyze this image. 
            Identify the plant. Diagnose if it has any disease or pests. 
            If it is healthy, state that. 
            Provide the output in Arabic.
            
            Risk levels translated:
            High -> "خطر مرتفع"
            Medium -> "متوسط"
            Low -> "منخفض"
            Healthy -> "سليم"
            `
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            plantName: { type: Type.STRING, description: "The name of the plant in Arabic" },
            diseaseName: { type: Type.STRING, description: "The name of the disease in Arabic, or 'نبات سليم' if healthy" },
            isHealthy: { type: Type.BOOLEAN, description: "True if the plant is healthy" },
            riskLevel: { type: Type.STRING, enum: ["خطر مرتفع", "متوسط", "منخفض", "سليم"] },
            description: { type: Type.STRING, description: "A short description of the condition in Arabic (approx 50 words)" },
            treatment: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "List of 3 recommended cultural/physical treatments in Arabic" 
            },
            recommendedMedicine: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "List of 2-3 specific recommended chemical or organic medicines/active ingredients (fungicides, pesticides) in Arabic. If healthy, return empty array." 
            },
            prevention: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "List of 3 prevention tips in Arabic" 
            }
          },
          required: ["plantName", "diseaseName", "isHealthy", "riskLevel", "description", "treatment", "recommendedMedicine", "prevention"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
        throw new Error("No response from AI");
    }

    const diagnosis: PlantDiagnosis = JSON.parse(resultText);
    return diagnosis;

  } catch (error) {
    console.error("Error analyzing plant:", error);
    throw error;
  }
};