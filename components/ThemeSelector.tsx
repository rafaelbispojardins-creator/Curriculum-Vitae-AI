import React from 'react';
import { Theme, themes } from '../types';
import { useTranslations } from '../hooks/useTranslations';

interface ThemeSelectorProps {
  selectedTheme: Theme;
  onThemeChange: (theme: Theme) => void;
  language: string;
}

const themeColors: Record<Theme, string> = {
    modern: 'bg-indigo-500',
    classic: 'bg-gray-800',
    creative: 'bg-teal-500',
    minimalist: 'bg-gray-400',
    corporate: 'bg-blue-800',
};

const ThemeSelector: React.FC<ThemeSelectorProps> = ({ selectedTheme, onThemeChange, language }) => {
  const t = useTranslations(language);
  
  return (
    <div className="grid grid-cols-2 gap-3">
        {themes.map(theme => (
          <button
            key={theme.value}
            type="button"
            onClick={() => onThemeChange(theme.value)}
            className={`block rounded-lg border-2 p-3 text-left transition-all duration-200 ${
              selectedTheme === theme.value
                ? 'border-indigo-600 ring-2 ring-indigo-500'
                : 'border-gray-200 hover:border-indigo-400'
            }`}
          >
            <div className="flex items-center gap-2">
                <span className={`w-5 h-5 rounded-full ${themeColors[theme.value]}`}></span>
                <span className="text-sm font-medium text-gray-800">{t.themes[theme.value]}</span>
            </div>
          </button>
        ))}
    </div>
  );
};

export default ThemeSelector;
