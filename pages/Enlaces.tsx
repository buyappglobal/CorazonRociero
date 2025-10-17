import React from 'react';
import Card from '../components/Card';
import { Link, MultilingualString } from '../types';
import { useI18n } from '../context/i18nContext';

const GlobeAltIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A11.953 11.953 0 0112 13.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 003 12c0 .778.099 1.533.284 2.253m18.148-4.5A11.953 11.953 0 0012 6c-2.998 0-5.74 1.1-7.843 2.918m15.686 0A8.959 8.959 0 0121 12v.003" />
    </svg>
);

const RadioIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5a6 6 0 00-6-6v-1.5a6 6 0 00-6 6v1.5a6 6 0 006 6zM12 18.75a6 6 0 00-6-6v-1.5a6 6 0 006-6v-1.5a6 6 0 00-6 6v1.5a6 6 0 006 6z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 12.75a.75.75 0 100-1.5.75.75 0 000 1.5z" />
    </svg>
);


const links: Link[] = [
    { id: 1, title: { es: 'Hermandad Matriz de Almonte', en: 'Matriz Brotherhood of Almonte' }, description: { es: 'Web oficial de la Hermandad Matriz, organizadora de la Romería.', en: 'Official website of the Matriz Brotherhood, organizer of the Pilgrimage.' }, url: '#', icon: <GlobeAltIcon className="w-8 h-8 text-emerald-600"/> },
    { id: 2, title: { es: 'Turismo de Almonte', en: 'Almonte Tourism' }, description: { es: 'Información turística sobre Almonte, El Rocío y Matalascañas.', en: 'Tourist information about Almonte, El Rocío, and Matalascañas.' }, url: '#', icon: <GlobeAltIcon className="w-8 h-8 text-emerald-600"/> },
    { id: 3, title: { es: 'Radio Sevillanas', en: 'Sevillanas Radio' }, description: { es: 'Escucha las mejores sevillanas y música rociera en directo.', en: 'Listen to the best sevillanas and Rocío music live.' }, url: '#', icon: <RadioIcon className="w-8 h-8 text-emerald-600"/> },
    { id: 4, title: { es: 'Parque Nacional de Doñana', en: 'Doñana National Park' }, description: { es: 'Descubre el entorno natural único que rodea a la aldea.', en: 'Discover the unique natural environment surrounding the village.' }, url: '#', icon: <GlobeAltIcon className="w-8 h-8 text-emerald-600"/> },
];

const Enlaces: React.FC = () => {
  const { t, language } = useI18n();
  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-emerald-800 mb-2">{t('linksTitle')}</h2>
      <p className="text-lg text-stone-600 mb-8">{t('linksSubtitle')}</p>
      
      <div className="space-y-4">
        {links.map(link => (
          <a href={link.url} target="_blank" rel="noopener noreferrer" key={link.id} className="block">
            <Card className="p-4 flex items-center space-x-4 hover:bg-emerald-50 transition-colors">
              <div className="flex-shrink-0">{link.icon}</div>
              <div>
                <h3 className="text-lg font-semibold text-emerald-800">{link.title[language]}</h3>
                <p className="text-stone-600">{link.description[language]}</p>
              </div>
            </Card>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Enlaces;