import { translations } from '../lib/translations';

export const useTranslations = (language: string) => {
  return translations[language as keyof typeof translations] || translations['pt-BR'];
};
