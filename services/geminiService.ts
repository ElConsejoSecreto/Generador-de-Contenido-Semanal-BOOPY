import { GoogleGenAI, Type } from "@google/genai";
import { WeeklyPlan } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const contentPlanSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            day: {
                type: Type.STRING,
                description: 'Día de la semana (ej., "Lunes").'
            },
            platform: {
                type: Type.STRING,
                description: 'La plataforma de redes sociales para este contenido (ej., "Instagram", "TikTok", "YouTube").'
            },
            idea: {
                type: Type.STRING,
                description: 'Un título o idea concisa y atractiva para el contenido.'
            },
            format: {
                type: Type.STRING,
                description: 'El formato del contenido (ej., "Reel", "Publicación de carrusel", "Video corto", "Historia").'
            },
            script_outline: {
                type: Type.ARRAY,
                items: {
                    type: Type.STRING
                },
                description: 'Un guion paso a paso o un esquema detallado para crear el contenido, siguiendo la estructura: Gancho, Problema, Valor, Solución, CTA.'
            },
            cta: {
                type: Type.STRING,
                description: 'Un llamado a la acción claro y convincente para la audiencia.'
            }
        },
        required: ["day", "platform", "idea", "format", "script_outline", "cta"]
    }
};

export const generateContentPlan = async (niche: string, product: string): Promise<WeeklyPlan> => {
    const prompt = `
        Actúa como un experto estratega de contenido y marketing viral llamado BOOPY. Tu tarea es crear un plan de contenido detallado de 7 días para un creador de contenido.

        **Nicho del Creador:** ${niche}
        **Producto/Servicio que vende:** ${product}

        Genera un plan de contenido semanal completo y profesional. Para cada día, proporciona una idea concreta, la mejor plataforma y formato, y una llamada a la acción (CTA).
        El guion o esquema del contenido DEBE seguir esta estructura de copy profesional para vender:
        1.  **Gancho (Hook):** Capta la atención en los primeros 3 segundos.
        2.  **Problema:** Describe un problema que resuene con la audiencia.
        3.  **Aporte de Valor:** Educa, entretiene o inspira.
        4.  **Solución:** Presenta el producto/servicio como la solución ideal.
        5.  **CTA (Llamada a la Acción):** Indica claramente el siguiente paso.

        Asegúrate de que el plan sea creativo, accionable, y esté perfectamente adaptado al nicho y producto. Responde SIEMPRE en español.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-pro",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: contentPlanSchema,
                temperature: 0.8,
                topP: 0.9,
            }
        });

        const jsonText = response.text.trim();
        const plan = JSON.parse(jsonText) as WeeklyPlan;
        return plan;
    } catch (error) {
        console.error("Error generating content plan:", error);
        throw new Error("No se pudo generar el plan de contenido. Por favor, revisa tus datos de entrada.");
    }
};

export const generateIdeaFromImage = async (imageBase64: string, mimeType: string, userPrompt: string): Promise<string> => {
    const prompt = `
        Actúa como un estratega de contenido de redes sociales llamado BOOPY. Basado en la imagen proporcionada, genera una idea de contenido detallada.
        Estructura tu respuesta con:
        1.  **Título Atractivo:** Un título que llame la atención.
        2.  **Plataforma Sugerida:** La mejor red social para este contenido.
        3.  **Formato:** (ej. Reel, Carrusel, Historia).
        4.  **Guion Completo:** Un guion profesional usando la estructura:
            *   **Gancho (Hook):**
            *   **Problema:**
            *   **Aporte de Valor:**
            *   **Solución:**
            *   **Llamada a la Acción (CTA):**
        Utiliza un tono profesional y orientado a ventas. Responde SIEMPRE en español.
        Si el usuario añade un texto, úsalo como contexto adicional: "${userPrompt}"
    `;

    try {
        const imagePart = {
            inlineData: {
                data: imageBase64,
                mimeType: mimeType,
            },
        };
        const textPart = { text: prompt };

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [imagePart, textPart] },
        });

        return response.text;
    } catch (error) {
        console.error("Error generating idea from image:", error);
        throw new Error("No se pudo generar una idea desde la imagen. Inténtalo de nuevo.");
    }
};