export interface PersonalInfo {
  name: string;
  title: string;
  phone: string;
  email: string;
  linkedin: string;
  portfolio: string;
  address: string;
  driversLicense: string;
  photo: string | null;
}

export interface Experience {
  id: string;
  jobTitle: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  startDate: string;
  endDate: string;
}

export interface Language {
  id: string;
  language: string;
  proficiency: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: string;
  languages: Language[];
}

export type Theme = 'modern' | 'classic' | 'creative' | 'minimalist' | 'corporate';

export interface ThemeOption {
  value: Theme;
  label: string;
}

export type ThemeLabels = Record<Theme, string>;

export const themes: { value: Theme }[] = [
  { value: 'modern' },
  { value: 'classic' },
  { value: 'creative' },
  { value: 'minimalist' },
  { value: 'corporate' },
];

export interface LanguageOption {
  value: string;
  label: string;
  name: string;
}

export const languages: LanguageOption[] = [
  { value: 'pt-BR', label: 'Português (BR)', name: 'português do Brasil' },
  { value: 'en-US', label: 'English (US)', name: 'inglês americano' },
  { value: 'es-ES', label: 'Español (ES)', name: 'espanhol da Espanha' },
  { value: 'fr-FR', label: 'Français (FR)', name: 'français' },
  { value: 'de-DE', label: 'Deutsch (DE)', name: 'Deutsch' },
  { value: 'ja-JP', label: '日本語 (JP)', name: '日本語' },
];

export type SectionName = 'personalInfo' | 'summary' | 'experience' | 'education' | 'skills' | 'languages';