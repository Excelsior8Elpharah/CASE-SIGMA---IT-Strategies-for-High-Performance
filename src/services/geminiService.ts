import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export interface AIInsight {
  title: string;
  description: string;
  action: string;
  priority: 'low' | 'medium' | 'high';
}

export const geminiService = {
  async getDashboardInsights(dashboardData: any): Promise<AIInsight[]> {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Analise os seguintes dados de um Dashboard de Governança de TI e forneça 3 insights estratégicos.
        Dados: ${JSON.stringify(dashboardData)}
        
        Retorne um JSON seguindo este esquema:
        Array<{
          title: string,
          description: string,
          action: string,
          priority: 'low' | 'medium' | 'high'
        }>`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                action: { type: Type.STRING },
                priority: { type: Type.STRING, enum: ['low', 'medium', 'high'] }
              },
              required: ['title', 'description', 'action', 'priority']
            }
          }
        }
      });

      return JSON.parse(response.text || '[]');
    } catch (error) {
      console.error('Error getting AI insights:', error);
      return [];
    }
  },

  async suggestWhys(problem: string): Promise<{ whys: string[], rootCause: string, actionPlan: string }> {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Com base no problema: "${problem}", realize uma Análise de Causa Raiz (RCA) completa.
        1. Sugira os "5 Porquês" sequenciais.
        2. Identifique a Causa Raiz fundamental.
        3. Sugira um Plano de Ação imediato.

        Retorne um JSON seguindo este esquema:
        {
          "whys": ["string", "string", "string", "string", "string"],
          "rootCause": "string",
          "actionPlan": "string"
        }`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              whys: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              rootCause: { type: Type.STRING },
              actionPlan: { type: Type.STRING }
            },
            required: ['whys', 'rootCause', 'actionPlan']
          }
        }
      });

      return JSON.parse(response.text || '{"whys":[], "rootCause":"", "actionPlan":""}');
    } catch (error) {
      console.error('Error suggesting whys:', error);
      return { whys: [], rootCause: "", actionPlan: "" };
    }
  },

  async suggestKPIs(goals: string): Promise<any[]> {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Com base nos objetivos: "${goals}", sugira 4 KPIs (Indicadores Chave de Desempenho) relevantes para Governança de TI.
        Retorne um JSON seguindo este esquema:
        Array<{
          name: string,
          target: number,
          description: string
        }>`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                target: { type: Type.NUMBER },
                description: { type: Type.STRING }
              },
              required: ['name', 'target', 'description']
            }
          }
        }
      });

      return JSON.parse(response.text || '[]');
    } catch (error) {
      console.error('Error suggesting KPIs:', error);
      return [];
    }
  }
};
