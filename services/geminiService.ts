
import { GoogleGenAI } from "@google/genai";
import { Experience, languages } from "../types";

// FIX: The API key must be obtained exclusively from `process.env.API_KEY`
// and used directly during client initialization, as per coding guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const model = "gemini-2.5-flash";

const getLanguageName = (code: string): string => {
    const lang = languages.find(l => l.value === code);
    return lang ? lang.name : 'português do Brasil'; // Padrão para português
};

export const generateSummary = async (jobTitle: string, experience: Experience[], languageCode: string): Promise<string> => {
  try {
    const languageName = getLanguageName(languageCode);
    const experienceText = experience.map(exp => `- ${exp.jobTitle} na ${exp.company}: ${exp.description}`).join('\n');
    const prompt = `Gere um resumo profissional conciso e impactante para um currículo de um(a) ${jobTitle}, no idioma ${languageName}. A experiência profissional relevante é:\n${experienceText}\n\nO resumo deve ter no máximo 4 frases e destacar as principais qualificações e conquistas.`;
    
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    
    return response.text.trim();
  } catch (error) {
    console.error("Error generating summary:", error);
    return "Falha ao gerar resumo. Tente novamente.";
  }
};

export const generateExperienceDescription = async (jobTitle: string, company: string, languageCode: string): Promise<string> => {
  try {
    const languageName = getLanguageName(languageCode);
    const prompt = `Liste 3 a 4 responsabilidades e conquistas chave em formato de bullet points para um(a) ${jobTitle} na empresa ${company}, no idioma ${languageName}. Comece cada ponto com um verbo de ação. Por exemplo: "- Gerenciei projetos... resultando em...".`;
    
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text.trim();
// FIX: Added a missing opening curly brace for the catch block, which caused a syntax error.
  } catch (error) {
    console.error("Error generating experience description:", error);
    return "Falha ao gerar descrição. Tente novamente.";
  }
};

export const suggestSkills = async (jobTitle: string, languageCode: string): Promise<string> => {
    try {
      const languageName = getLanguageName(languageCode);
      const prompt = `Liste 10-12 habilidades técnicas e interpessoais relevantes para um(a) ${jobTitle}, no idioma ${languageName}. Formate como uma lista separada por vírgulas.`;
      
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
      });
  
      return response.text.trim();
    } catch (error) {
      console.error("Error suggesting skills:", error);
      return "Falha ao sugerir habilidades. Tente novamente.";
    }
  };