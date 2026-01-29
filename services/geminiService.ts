
import { GoogleGenAI, Type } from "@google/genai";
import { DayData } from "../types";

export const generateCustomWeek = async (userConcept: string): Promise<DayData[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Genera una semana completa de prompts maestros para IA literaria y visual basada en el concepto: "${userConcept}".
    
    FILOSOFÍA LITERARIA: Estilo Vargas Vila, Baudelaire, Anaïs Nin. Tono intenso, trágico, erotismo sugerido.
    
    FILOSOFÍA VISUAL: Cinematográfico, realista, paleta sobria.
    
    SECCIÓN OBLIGATORIA (6 - Transformación de Foto Personal):
    - FRASE ÉPICA: Máximo 12 palabras. Profunda, atemporal, sobre propósito, resiliencia o visión. Espíritu de sabios universales sin citar nombres.
    - PROMPT MAESTRO DE IMAGEN:
      1. REGLA DE IDENTIDAD: Instrucciones para MANTENER LA ESTRUCTURA FACIAL EXACTA (ojos, nariz, proporciones) del usuario.
      2. MODIFICACIÓN REALISTA: Instrucciones para cambiar la EXPRESIÓN (mirada firme, serenidad, introspección) y el ESTILO DE CABELLO según el mensaje.
      3. TRANSFORMACIÓN TOTAL: Vestuario simbólico nuevo, fondo cinematográfico/artístico y atmósfera emocional.
      4. TIPOGRAFÍA: Describir tipografía elegante (serif o sans-serif moderna) integrada armónicamente con la frase.
      5. FORMATO: Vertical (4:5 o 9:16), calidad editorial premium. NO caricaturas ni filtros exagerados.
    
    Debes retornar un JSON que sea un array de 7 objetos. Cada objeto representa un día.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            day: { type: Type.STRING },
            theme: { type: Type.STRING },
            prompts: {
              type: Type.OBJECT,
              properties: {
                shortText: { type: Type.STRING },
                shortTextImage: { type: Type.STRING },
                longText: { type: Type.STRING },
                longTextImage: { type: Type.STRING },
                sharpPhrases: { type: Type.STRING },
                sharpPhrasesImage: { type: Type.STRING },
                copyWithCta: { type: Type.STRING },
                copyWithCtaImage: { type: Type.STRING },
                toneVariation: { type: Type.STRING },
                toneVariationImages: { type: Type.STRING },
                photoTransformPhrase: { type: Type.STRING, description: "Frase épica de máx 12 palabras" },
                photoTransformPrompt: { type: Type.STRING, description: "Prompt: Identidad facial preservada + Expresión y Entorno transformados" }
              },
              required: [
                "shortText", "shortTextImage", "longText", "longTextImage", 
                "sharpPhrases", "sharpPhrasesImage", "copyWithCta", "copyWithCtaImage", 
                "toneVariation", "toneVariationImages", "photoTransformPhrase", "photoTransformPrompt"
              ]
            }
          },
          required: ["day", "theme", "prompts"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Error parsing Gemini response", e);
    throw e;
  }
};
