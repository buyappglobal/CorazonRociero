import React from 'react';
import { historiaContent } from '../services/mockData';
import Card from '../components/Card';
import { useI18n } from '../context/i18nContext';

const Historia: React.FC = () => {
  const { language } = useI18n();

  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-emerald-800 mb-2">{historiaContent.title[language]}</h2>
      <p className="text-lg text-stone-600 mb-8">{historiaContent.subtitle[language]}</p>
      
      <div className="space-y-8">
        {historiaContent.sections.map((section, index) => (
          <Card key={index} className="md:flex">
            <div className="md:flex-shrink-0">
              <img 
                src={section.imageUrl} 
                alt={section.title[language]} 
                className="w-full h-48 object-cover md:w-48"
              />
            </div>
            <div className="p-6 md:p-8">
              <h3 className="text-2xl font-semibold text-emerald-700 mb-3">{section.title[language]}</h3>
              <p className="text-stone-700 leading-relaxed">{section.content[language]}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Historia;