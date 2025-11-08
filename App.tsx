import React, { useState } from 'react';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import Sidebar from './components/Sidebar';
import { ResumeData, Theme } from './types';
import { useTranslations } from './hooks/useTranslations';
import { initialData, sampleData } from './lib/sampleData';

function App() {
  const [resumeData, setResumeData] = useState<ResumeData>(initialData);
  const [theme, setTheme] = useState<Theme>('modern');
  const [language, setLanguage] = useState<string>('pt-BR');
  const [activeSection, setActiveSection] = useState('personalInfo');
  const t = useTranslations(language);

  const handlePrint = () => {
    window.print();
  };

  const handleAutofill = () => {
    if (window.confirm(t.autofillConfirm)) {
      const currentSampleData = sampleData[language as keyof typeof sampleData] || sampleData['pt-BR'];
      
      const newSampleData = {
        ...currentSampleData,
        photo: null, // Don't include sample photo
        experience: currentSampleData.experience.map(item => ({ ...item, id: crypto.randomUUID() })),
        education: currentSampleData.education.map(item => ({ ...item, id: crypto.randomUUID() })),
        languages: currentSampleData.languages.map(item => ({ ...item, id: crypto.randomUUID() })),
      };
      setResumeData(newSampleData);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-slate-100 text-slate-800">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 h-full">
          
          {/* Form Column */}
          <div className="xl:h-[calc(100vh-4rem)] xl:overflow-y-auto pr-4 -mr-4">
            <ResumeForm 
              resumeData={resumeData} 
              setResumeData={setResumeData} 
              language={language}
              setLanguage={setLanguage}
              theme={theme}
              setTheme={setTheme}
              activeSection={activeSection}
              onPrint={handlePrint}
              onAutofill={handleAutofill}
            />
          </div>
          
          {/* Preview Column */}
          <div className="hidden xl:block">
            <div className="sticky top-6">
                <div className="w-full aspect-[210/297] mx-auto origin-top" style={{ transform: 'scale(0.85)' }}>
                    <ResumePreview resumeData={resumeData} theme={theme} language={language} />
                </div>
                 <p className="text-xs text-center text-slate-500 mt-4">
                    {t.previewDisclaimer}
                </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;