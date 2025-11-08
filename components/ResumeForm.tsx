import React, { useState, useEffect, useRef } from 'react';
import { ResumeData, Experience, Education, Language, Theme } from '../types';
import { generateSummary, generateExperienceDescription, suggestSkills } from '../services/geminiService';
import Section from './Section';
import AiAssistButton from './AiAssistButton';
import { PlusIcon, TrashIcon, UserCircleIcon, PencilSquareIcon, BriefcaseIcon, AcademicCapIcon, LanguageIcon, SparklesIcon, CameraIcon } from './icons';
import { useTranslations } from '../hooks/useTranslations';
import ThemeSelector from './ThemeSelector';
import LanguageSelector from './LanguageSelector';
import { MagicWandIcon } from './icons';

interface ResumeFormProps {
  resumeData: ResumeData;
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;
  language: string;
  setLanguage: (lang: string) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  activeSection: string;
  onPrint: () => void;
  onAutofill: () => void;
}

const ResumeForm: React.FC<ResumeFormProps> = ({ 
    resumeData, setResumeData, language, setLanguage, 
    theme, setTheme, activeSection, onPrint, onAutofill 
}) => {
  const t = useTranslations(language);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loadingStates, setLoadingStates] = useState({
    summary: false,
    experience: {} as Record<string, boolean>,
    skills: false,
  });
  const [countryCode, setCountryCode] = useState('+55');
  const [ddd, setDdd] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  useEffect(() => {
    const fullPhone = resumeData.personalInfo.phone || '';
    const match = fullPhone.match(/^\+(\d+)\s*(?:\((\d+)\))?\s*(.*)$/);
    let newCountryCode = '+55';
    let newDdd = '';
    let newPhoneNumber = '';

    if (match) {
        newCountryCode = `+${match[1]}`;
        newDdd = match[2] || '';
        newPhoneNumber = (match[3] || '').trim();
    } else {
        const oldMatch = fullPhone.match(/^\(?(\d{2,3})\)?\s*(.*)$/);
        if (oldMatch) {
            newDdd = oldMatch[1] || '';
            newPhoneNumber = (oldMatch[2] || '').trim();
        } else {
            newPhoneNumber = fullPhone;
        }
    }

    if (newCountryCode !== countryCode) setCountryCode(newCountryCode);
    if (newDdd !== ddd) setDdd(newDdd);
    if (newPhoneNumber !== phoneNumber) setPhoneNumber(newPhoneNumber);
  }, [resumeData.personalInfo.phone]);


  const handleChange = <T,>(section: keyof ResumeData, field: keyof T, value: string | null) => {
    setResumeData(prev => ({
      ...prev,
      [section]: {
        ...(prev[section] as object),
        [field]: value,
      },
    }));
  };
  
  const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleChange('personalInfo', 'photo', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    handleChange('personalInfo', 'photo', null);
    if(fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handlePhoneChange = (newCountryCode: string, newDdd: string, newPhoneNumber: string) => {
    const cleanedDdd = newDdd.replace(/\D/g, '').slice(0, 3);
    
    setCountryCode(newCountryCode);
    setDdd(cleanedDdd);
    setPhoneNumber(newPhoneNumber);

    let formattedPhone = '';
    if (newCountryCode) {
        formattedPhone += `${newCountryCode} `;
    }
    if (cleanedDdd) {
        formattedPhone += `(${cleanedDdd}) `;
    }
    formattedPhone += newPhoneNumber;

    const finalPhone = formattedPhone.trim();
    if (finalPhone !== resumeData.personalInfo.phone) {
        handleChange('personalInfo', 'phone', finalPhone);
    }
  };

  const handleDynamicChange = <T extends {id: string}>(
    section: 'experience' | 'education' | 'languages',
    id: string,
    field: keyof T,
    value: string
  ) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].map(item =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const addItem = (section: 'experience' | 'education' | 'languages') => {
    let newItem;
    if (section === 'experience') {
        newItem = { id: crypto.randomUUID(), jobTitle: '', company: '', startDate: '', endDate: '', description: '' };
    } else if (section === 'education') {
        newItem = { id: crypto.randomUUID(), degree: '', institution: '', startDate: '', endDate: '' };
    } else {
        newItem = { id: crypto.randomUUID(), language: '', proficiency: '' };
    }
    setResumeData(prev => ({ ...prev, [section]: [...prev[section], newItem] }));
  };

  const removeItem = (section: 'experience' | 'education' | 'languages', id: string) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].filter(item => item.id !== id),
    }));
  };

  const handleGenerateSummary = async () => {
    setLoadingStates(prev => ({ ...prev, summary: true }));
    const summary = await generateSummary(resumeData.personalInfo.title, resumeData.experience, language);
    setResumeData(prev => ({ ...prev, summary }));
    setLoadingStates(prev => ({ ...prev, summary: false }));
  };

  const handleGenerateDescription = async (exp: Experience) => {
    setLoadingStates(prev => ({ ...prev, experience: { ...prev.experience, [exp.id]: true } }));
    const description = await generateExperienceDescription(exp.jobTitle, exp.company, language);
    handleDynamicChange<Experience>('experience', exp.id, 'description', description);
    setLoadingStates(prev => ({ ...prev, experience: { ...prev.experience, [exp.id]: false } }));
  };
  
  const handleSuggestSkills = async () => {
    setLoadingStates(prev => ({ ...prev, skills: true }));
    const skills = await suggestSkills(resumeData.personalInfo.title, language);
    setResumeData(prev => ({ ...prev, skills }));
    setLoadingStates(prev => ({ ...prev, skills: false }));
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'personalInfo':
        return (
          <Section title={t.personalInfo} icon={<UserCircleIcon />}>
            <div className="flex items-center gap-4">
              <div className="w-24 h-24 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden">
                {resumeData.personalInfo.photo ? (
                  <img src={resumeData.personalInfo.photo} alt={t.photo} className="w-full h-full object-cover" />
                ) : (
                  <UserCircleIcon className="w-16 h-16 text-slate-400" />
                )}
              </div>
              <div className="space-y-2">
                 <input type="file" accept="image/*" ref={fileInputRef} onChange={handlePhotoChange} className="hidden" />
                 <button type="button" onClick={() => fileInputRef.current?.click()} className="flex items-center gap-2 text-sm font-medium text-white bg-slate-700 hover:bg-slate-800 px-4 py-2 rounded-md">
                    <CameraIcon/> {t.uploadPhoto}
                 </button>
                 {resumeData.personalInfo.photo && (
                    <button type="button" onClick={handleRemovePhoto} className="text-sm font-medium text-red-600 hover:text-red-800">
                        {t.removePhoto}
                    </button>
                 )}
              </div>
            </div>
            <Input label={t.fullName} value={resumeData.personalInfo.name} onChange={e => handleChange( 'personalInfo', 'name', e.target.value)} />
            <Input label={t.jobTitle} value={resumeData.personalInfo.title} onChange={e => handleChange('personalInfo', 'title', e.target.value)} placeholder={t.jobTitlePlaceholder} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium leading-6 text-gray-900">{t.phone}</label>
                  <div className="mt-1 flex gap-2">
                    <select
                      name="countryCode"
                      aria-label={t.countryCodeAriaLabel}
                      value={countryCode}
                      onChange={e => handlePhoneChange(e.target.value, ddd, phoneNumber)}
                      className="block rounded-md border-0 py-1.5 px-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 flex-shrink-0"
                    >
                      {t.countryCodes.map(c => <option key={c.code} value={c.code}>{`${c.name} (${c.code})`}</option>)}
                    </select>
                    <input
                      type="text"
                      name="ddd"
                      aria-label={t.areaCodeAriaLabel}
                      placeholder={t.areaCodePlaceholder}
                      value={ddd}
                      onChange={e => handlePhoneChange(countryCode, e.target.value, phoneNumber)}
                      maxLength={3}
                      className="block w-16 rounded-md border-0 py-1.5 px-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 text-center flex-shrink-0"
                    />
                    <input
                      type="text"
                      name="phoneNumber"
                      aria-label={t.phoneNumberAriaLabel}
                      placeholder="98765-4321"
                      value={phoneNumber}
                      onChange={e => handlePhoneChange(countryCode, ddd, e.target.value)}
                      className="block w-full rounded-md border-0 py-1.5 px-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                    />
                  </div>
                </div>
                <Input label={t.email} type="email" value={resumeData.personalInfo.email} onChange={e => handleChange('personalInfo', 'email', e.target.value)} />
                <Input label={t.linkedinUrl} value={resumeData.personalInfo.linkedin} onChange={e => handleChange('personalInfo', 'linkedin', e.target.value)} />
                <Input label={t.portfolioUrl} value={resumeData.personalInfo.portfolio} onChange={e => handleChange('personalInfo', 'portfolio', e.target.value)} />
                <div className="md:col-span-2">
                    <Input label={t.address} value={resumeData.personalInfo.address} onChange={e => handleChange('personalInfo', 'address', e.target.value)} />
                </div>
                <Input label={t.driversLicense} value={resumeData.personalInfo.driversLicense} onChange={e => handleChange('personalInfo', 'driversLicense', e.target.value)} />
            </div>
          </Section>
        );
      case 'summary':
        return (
          <Section title={t.professionalSummary} icon={<PencilSquareIcon />}>
            <TextArea label={t.summary} value={resumeData.summary} onChange={e => setResumeData(prev => ({ ...prev, summary: e.target.value }))} rows={5} placeholder={t.summaryPlaceholder}/>
            <AiAssistButton onClick={handleGenerateSummary} loading={loadingStates.summary} text={t.generateWithAI} loadingText={t.generating} />
          </Section>
        );
      case 'experience':
        return (
          <Section title={t.workExperience} icon={<BriefcaseIcon />}>
            {resumeData.experience.map((exp, index) => (
              <div key={exp.id} className="p-4 border rounded-md relative space-y-4 bg-gray-50/50">
                {resumeData.experience.length > 1 && (
                    <button type="button" onClick={() => removeItem('experience', exp.id)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500">
                        <TrashIcon />
                    </button>
                )}
                <Input label={t.jobTitle} value={exp.jobTitle} onChange={e => handleDynamicChange<Experience>('experience', exp.id, 'jobTitle', e.target.value)} />
                <Input label={t.company} value={exp.company} onChange={e => handleDynamicChange<Experience>('experience', exp.id, 'company', e.target.value)} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input type="date" min="1900-01-01" label={t.startDate} value={exp.startDate} onChange={e => handleDynamicChange<Experience>('experience', exp.id, 'startDate', e.target.value)} />
                    <Input label={t.endDate} value={exp.endDate} onChange={e => handleDynamicChange<Experience>('experience', exp.id, 'endDate', e.target.value)} placeholder={t.endDatePlaceholder} />
                </div>
                <TextArea label={t.description} value={exp.description} onChange={e => handleDynamicChange<Experience>('experience', exp.id, 'description', e.target.value)} rows={4} />
                <AiAssistButton onClick={() => handleGenerateDescription(exp)} loading={loadingStates.experience[exp.id]} text={t.generateWithAI} loadingText={t.generating} />
              </div>
            ))}
            <button type="button" onClick={() => addItem('experience')} className="flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-800">
                <PlusIcon /> {t.addExperience}
            </button>
          </Section>
        );
      case 'education':
        return (
          <Section title={t.education} icon={<AcademicCapIcon />}>
            {resumeData.education.map((edu) => (
                <div key={edu.id} className="p-4 border rounded-md relative space-y-4 bg-gray-50/50">
                {resumeData.education.length > 1 && (
                    <button type="button" onClick={() => removeItem('education', edu.id)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500">
                        <TrashIcon />
                    </button>
                )}
                <Input label={t.degree} value={edu.degree} onChange={e => handleDynamicChange<Education>('education', edu.id, 'degree', e.target.value)} />
                <Input label={t.institution} value={edu.institution} onChange={e => handleDynamicChange<Education>('education', edu.id, 'institution', e.target.value)} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input type="date" min="1900-01-01" label={t.startDate} value={edu.startDate} onChange={e => handleDynamicChange<Education>('education', edu.id, 'startDate', e.target.value)} />
                    <Input type="date" min="1900-01-01" label={t.endDate} value={edu.endDate} onChange={e => handleDynamicChange<Education>('education', edu.id, 'endDate', e.target.value)} />
                </div>
                </div>
            ))}
            <button type="button" onClick={() => addItem('education')} className="flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-800">
                <PlusIcon /> {t.addEducation}
            </button>
          </Section>
        );
      case 'skills':
        return (
          <Section title={t.skills} icon={<SparklesIcon className="w-6 h-6"/>}>
            <TextArea label={t.skills} value={resumeData.skills} onChange={e => setResumeData(prev => ({...prev, skills: e.target.value}))} rows={4} placeholder={t.skillsPlaceholder}/>
            <AiAssistButton onClick={handleSuggestSkills} loading={loadingStates.skills} text={t.suggestSkills} loadingText={t.generating} />
          </Section>
        );
      case 'languages':
        return (
          <Section title={t.languages} icon={<LanguageIcon />}>
            {resumeData.languages.map((lang) => (
                <div key={lang.id} className="p-4 border rounded-md relative space-y-4 bg-gray-50/50">
                {resumeData.languages.length > 1 && (
                    <button type="button" onClick={() => removeItem('languages', lang.id)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500">
                        <TrashIcon />
                    </button>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input label={t.language} value={lang.language} onChange={e => handleDynamicChange<Language>('languages', lang.id, 'language', e.target.value)} placeholder={t.languagePlaceholder}/>
                    <Input label={t.proficiencyLevel} value={lang.proficiency} onChange={e => handleDynamicChange<Language>('languages', lang.id, 'proficiency', e.target.value)} placeholder={t.proficiencyPlaceholder}/>
                </div>
                </div>
            ))}
            <button type="button" onClick={() => addItem('languages')} className="flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-800">
                <PlusIcon /> {t.addLanguage}
            </button>
          </Section>
        );
        case 'finalize':
            return (
                <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
                   <h3 className="text-lg font-bold text-gray-800 border-b border-gray-200 pb-3 mb-4">{t.settings}</h3>
                   <div className="space-y-6">
                       <div>
                           <h4 className="font-semibold text-gray-700 mb-2">{t.generationLanguage}</h4>
                           <LanguageSelector selectedLanguage={language} onLanguageChange={setLanguage} />
                       </div>
   
                       <div>
                           <h4 className="font-semibold text-gray-700 mb-2">{t.theme}</h4>
                           <ThemeSelector selectedTheme={theme} onThemeChange={setTheme} language={language} />
                       </div>
   
                       <div>
                           <h4 className="font-semibold text-gray-700 mb-2">{t.actions}</h4>
                            <div className="space-y-3">
                               <button
                               onClick={onAutofill}
                               title={t.autofillTooltip}
                               className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                               >
                               <MagicWandIcon className="w-4 h-4" />
                               {t.autofill}
                               </button>
                               <button
                               onClick={onPrint}
                               className="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                               >
                               {t.printOrSave}
                               </button>
                           </div>
                       </div>
                   </div>
                </div>
            )
      default:
        return null;
    }
  };

  return <form className="space-y-6">{renderContent()}</form>;
};

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label: string }> = ({ label, ...props }) => (
    <div>
      <label className="block text-sm font-medium leading-6 text-gray-900">{label}</label>
      <div className="mt-1">
        <input {...props} className="block w-full rounded-md border-0 py-1.5 px-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" />
      </div>
    </div>
);

const TextArea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }> = ({ label, ...props }) => (
    <div>
      <label className="block text-sm font-medium leading-6 text-gray-900">{label}</label>
      <div className="mt-1">
        <textarea {...props} className="block w-full rounded-md border-0 py-1.5 px-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" />
      </div>
    </div>
);

export default ResumeForm;