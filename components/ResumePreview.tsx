import React from 'react';
import { ResumeData, Theme } from '../types';
import { PhoneIcon, EmailIcon, LinkedinIcon, PortfolioIcon, CarIcon, LocationMarkerIcon, UserCircleIcon } from './icons';
import { useTranslations } from '../hooks/useTranslations';

interface ResumePreviewProps {
  resumeData: ResumeData;
  theme: Theme;
  language: string;
}

const themeStyles: Record<Theme, {
    fontClass: string;
    titleFontClass: string;
    primaryColor: string;
    hoverPrimaryColor: string;
    secondaryColor: string;
    borderColor: string;
    sectionHeaderColor: string;
    sectionBorderColor: string;
    tagBg: string;
    tagText: string;
    italicColor: string;
}> = {
    modern: {
        fontClass: 'font-inter',
        titleFontClass: 'font-bold',
        primaryColor: 'text-indigo-600',
        hoverPrimaryColor: 'hover:text-indigo-600',
        secondaryColor: 'text-gray-900',
        borderColor: 'border-gray-300',
        sectionHeaderColor: 'text-gray-800',
        sectionBorderColor: 'border-gray-200',
        tagBg: 'bg-indigo-100',
        tagText: 'text-indigo-800',
        italicColor: 'text-gray-600'
    },
    classic: {
        fontClass: 'font-lora',
        titleFontClass: 'font-bold',
        primaryColor: 'text-gray-800',
        hoverPrimaryColor: 'hover:text-black',
        secondaryColor: 'text-black',
        borderColor: 'border-gray-500',
        sectionHeaderColor: 'text-black',
        sectionBorderColor: 'border-gray-400',
        tagBg: 'bg-gray-200',
        tagText: 'text-gray-800',
        italicColor: 'text-gray-700'
    },
    creative: {
        fontClass: 'font-lato',
        titleFontClass: 'font-bold',
        primaryColor: 'text-teal-600',
        hoverPrimaryColor: 'hover:text-teal-500',
        secondaryColor: 'text-gray-800',
        borderColor: 'border-teal-300',
        sectionHeaderColor: 'text-teal-700',
        sectionBorderColor: 'border-teal-200',
        tagBg: 'bg-teal-100',
        tagText: 'text-teal-800',
        italicColor: 'text-gray-600'
    },
    minimalist: {
        fontClass: 'font-lato',
        titleFontClass: 'font-semibold tracking-wider',
        primaryColor: 'text-gray-600',
        hoverPrimaryColor: 'hover:text-black',
        secondaryColor: 'text-black',
        borderColor: 'border-gray-300',
        sectionHeaderColor: 'text-gray-500 font-normal tracking-widest',
        sectionBorderColor: 'border-gray-200',
        tagBg: 'bg-gray-100',
        tagText: 'text-gray-700',
        italicColor: 'text-gray-500'
    },
    corporate: {
        fontClass: 'font-inter',
        titleFontClass: 'font-playfair font-bold',
        primaryColor: 'text-blue-800',
        hoverPrimaryColor: 'hover:text-blue-600',
        secondaryColor: 'text-gray-900',
        borderColor: 'border-blue-800',
        sectionHeaderColor: 'text-blue-900 font-bold',
        sectionBorderColor: 'border-gray-300',
        tagBg: 'bg-blue-100',
        tagText: 'text-blue-900',
        italicColor: 'text-gray-600'
    },
};

const ResumePreview: React.FC<ResumePreviewProps> = ({ resumeData, theme, language }) => {
  const { personalInfo, summary, experience, education, skills, languages } = resumeData;
  const currentTheme = themeStyles[theme];
  const t = useTranslations(language);

  const formatDate = (dateString: string) => {
    if (!dateString) return '';

    // Handle "Present" and its translations
    const presentTerms = [t.present.toLowerCase(), 'present', 'actual', 'heute', 'actuel', '現在'];
    if (presentTerms.includes(dateString.toLowerCase())) {
        return t.present;
    }

    // Check for YYYY-MM-DD format
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
        const [year, month, day] = dateString.split('-');
        const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
        return date.toLocaleDateString(language, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'utc' });
    }

    // Check for YYYY-MM format (for backward compatibility if user enters it manually)
    if (/^\d{4}-\d{2}$/.test(dateString)) {
        const [year, month] = dateString.split('-');
        const date = new Date(Date.UTC(Number(year), Number(month) - 1, 1));
        return date.toLocaleDateString(language, { year: 'numeric', month: 'long', timeZone: 'utc' });
    }
    
    return dateString; // Return as is if format is not recognized
  };

  const formatDescription = (text: string) => {
    return text.split('\n').map((line, index) => {
        const trimmedLine = line.trim();
        if (trimmedLine.startsWith('- ') || trimmedLine.startsWith('* ')) {
            return <li key={index} className="text-sm text-gray-600 mb-1">{trimmedLine.substring(2)}</li>;
        }
        return <p key={index} className="text-sm text-gray-600 mb-2">{trimmedLine}</p>;
    });
};

  return (
    <div id="resume-preview" className={`bg-white text-gray-800 p-6 sm:p-8 shadow-lg w-full h-full overflow-y-auto ${currentTheme.fontClass}`}>
      <header className={`flex flex-col items-center border-b-2 pb-4 mb-6 transition-colors duration-300 ease-in-out ${currentTheme.borderColor}`}>
        <div className="flex items-center w-full gap-6">
            {personalInfo.photo && (
                <div className="w-24 h-24 rounded-full overflow-hidden flex-shrink-0">
                    <img src={personalInfo.photo} alt={personalInfo.name} className="w-full h-full object-cover"/>
                </div>
            )}
            <div className={`text-center flex-grow ${personalInfo.photo ? 'text-left' : 'text-center'}`}>
                <h1 className={`text-2xl sm:text-3xl md:text-4xl tracking-tight transition-colors duration-300 ease-in-out ${currentTheme.secondaryColor} ${currentTheme.titleFontClass}`}>{personalInfo.name || t.yourName}</h1>
                <h2 className={`text-lg sm:text-xl font-medium mt-1 transition-colors duration-300 ease-in-out ${currentTheme.primaryColor}`}>{personalInfo.title || t.yourTitle}</h2>
            </div>
        </div>
        <div className="flex justify-center items-center gap-x-4 gap-y-2 mt-4 text-xs sm:text-sm text-gray-600 flex-wrap">
          {personalInfo.address && <span className={`flex items-center gap-1.5`}><LocationMarkerIcon /> {personalInfo.address}</span>}
          {personalInfo.phone && <a href={`tel:${personalInfo.phone}`} className={`flex items-center gap-1.5 ${currentTheme.hoverPrimaryColor}`}><PhoneIcon /> {personalInfo.phone}</a>}
          {personalInfo.email && <a href={`mailto:${personalInfo.email}`} className={`flex items-center gap-1.5 ${currentTheme.hoverPrimaryColor}`}><EmailIcon /> {personalInfo.email}</a>}
          {personalInfo.linkedin && <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-1.5 ${currentTheme.hoverPrimaryColor}`}><LinkedinIcon /> LinkedIn</a>}
          {personalInfo.portfolio && <a href={personalInfo.portfolio} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-1.5 ${currentTheme.hoverPrimaryColor}`}><PortfolioIcon /> {t.portfolio}</a>}
          {personalInfo.driversLicense && <span className={`flex items-center gap-1.5`}><CarIcon /> {personalInfo.driversLicense}</span>}
        </div>
      </header>

      <main className="space-y-6">
        {summary && (
          <section>
            <h3 className={`text-base sm:text-lg border-b pb-1 mb-2 uppercase tracking-wider transition-colors duration-300 ease-in-out ${currentTheme.sectionHeaderColor} ${currentTheme.sectionBorderColor}`}>{t.summary}</h3>
            <p className="text-sm text-gray-600">{summary}</p>
          </section>
        )}
        
        {experience.length > 0 && experience[0].jobTitle && (
            <section>
                <h3 className={`text-base sm:text-lg border-b pb-1 mb-2 uppercase tracking-wider transition-colors duration-300 ease-in-out ${currentTheme.sectionHeaderColor} ${currentTheme.sectionBorderColor}`}>{t.workExperience}</h3>
                {experience.map(exp => (
                    <div key={exp.id} className="mb-4 last:mb-0">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                            <h4 className={`text-md font-semibold transition-colors duration-300 ease-in-out ${currentTheme.secondaryColor}`}>{exp.jobTitle || t.jobTitle}</h4>
                            <p className="text-xs text-gray-500 capitalize">{formatDate(exp.startDate)} - {formatDate(exp.endDate)}</p>
                        </div>
                        <p className={`text-sm font-medium italic ${currentTheme.italicColor}`}>{exp.company || t.company}</p>
                        <ul className="mt-2 list-disc list-inside space-y-1">
                          {formatDescription(exp.description)}
                        </ul>
                    </div>
                ))}
            </section>
        )}

        {education.length > 0 && education[0].degree && (
            <section>
                <h3 className={`text-base sm:text-lg border-b pb-1 mb-2 uppercase tracking-wider transition-colors duration-300 ease-in-out ${currentTheme.sectionHeaderColor} ${currentTheme.sectionBorderColor}`}>{t.education}</h3>
                 {education.map(edu => (
                    <div key={edu.id} className="mb-4 last:mb-0">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                            <h4 className={`text-md font-semibold transition-colors duration-300 ease-in-out ${currentTheme.secondaryColor}`}>{edu.degree || t.degree}</h4>
                            <p className="text-xs text-gray-500 capitalize">{formatDate(edu.startDate)} - {formatDate(edu.endDate)}</p>
                        </div>
                        <p className={`text-sm font-medium italic ${currentTheme.italicColor}`}>{edu.institution || t.institution}</p>
                    </div>
                ))}
            </section>
        )}

        {skills && (
          <section>
            <h3 className={`text-base sm:text-lg border-b pb-1 mb-2 uppercase tracking-wider transition-colors duration-300 ease-in-out ${currentTheme.sectionHeaderColor} ${currentTheme.sectionBorderColor}`}>{t.skills}</h3>
            <div className="flex flex-wrap gap-2 mt-2">
              {skills.split(',').map((skill, index) => (
                skill.trim() && <span key={index} className={`text-xs font-medium px-2.5 py-1 rounded-full transition-colors duration-300 ease-in-out ${currentTheme.tagBg} ${currentTheme.tagText}`}>{skill.trim()}</span>
              ))}
            </div>
          </section>
        )}

        {languages.length > 0 && languages[0].language && (
          <section>
            <h3 className={`text-base sm:text-lg border-b pb-1 mb-2 uppercase tracking-wider transition-colors duration-300 ease-in-out ${currentTheme.sectionHeaderColor} ${currentTheme.sectionBorderColor}`}>{t.languages}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 mt-2">
              {languages.map(lang => (
                lang.language && <div key={lang.id} className="text-sm">
                  <span className={`font-semibold ${currentTheme.secondaryColor}`}>{lang.language}: </span>
                  <span className="text-gray-600">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default ResumePreview;