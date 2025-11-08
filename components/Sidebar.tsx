import React from 'react';
import { useTranslations } from '../hooks/useTranslations';
import { UserCircleIcon, PencilSquareIcon, BriefcaseIcon, AcademicCapIcon, LanguageIcon, SparklesIcon } from './icons';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection }) => {
  const t = useTranslations('pt-BR'); // Translations can be dynamic if language is passed down

  const navItems = [
    { id: 'personalInfo', label: t.personalInfo, icon: <UserCircleIcon className="w-5 h-5" /> },
    { id: 'summary', label: t.summary, icon: <PencilSquareIcon className="w-5 h-5" /> },
    { id: 'experience', label: t.workExperience, icon: <BriefcaseIcon className="w-5 h-5" /> },
    { id: 'education', label: t.education, icon: <AcademicCapIcon className="w-5 h-5" /> },
    { id: 'skills', label: t.skills, icon: <SparklesIcon className="w-5 h-5" /> },
    { id: 'languages', label: t.languages, icon: <LanguageIcon className="w-5 h-5" /> },
    { id: 'finalize', label: t.finalize, icon: <SparklesIcon className="w-5 h-5 text-yellow-400" /> },
  ];

  return (
    <aside className="w-full lg:w-64 bg-slate-800 text-white flex-shrink-0 no-print">
      <div className="p-4">
        <h1 className="text-xl md:text-2xl font-bold text-white flex-shrink-0">
          <span className="text-indigo-400">AI</span> CV Builder
        </h1>
      </div>
      <nav>
        <ul>
          {navItems.map(item => (
            <li key={item.id}>
              <button
                onClick={() => setActiveSection(item.id)}
                className={`w-full text-left p-4 flex items-center gap-3 transition-colors duration-200 ${
                  activeSection === item.id
                    ? 'bg-slate-700 text-white'
                    : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
