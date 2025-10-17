import React from 'react';
import { Hermandad } from '../types';
import Card from '../components/Card';
import { useI18n } from '../context/i18nContext';

interface HermandadDetailProps {
  hermandad: Hermandad;
  onBack: () => void;
}

const HermandadDetail: React.FC<HermandadDetailProps> = ({ hermandad, onBack }) => {
  const { language, t } = useI18n();
  return (
    <div className="animate-fade-in">
      <button 
        onClick={onBack} 
        className="mb-6 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-full shadow-sm text-white bg-emerald-700 hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors"
      >
        &larr; {t('backToList')}
      </button>

      <Card className="mb-8 overflow-hidden">
        <div className="relative">
          <img src={hermandad.bannerImageUrl} alt={hermandad.name[language]} className="w-full h-48 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6">
            <h2 className="text-3xl font-bold text-white shadow-lg">{hermandad.name[language]}</h2>
            <p className="text-amber-200 font-semibold">{t('filialNumber', {id: hermandad.id})} &bull; {t('foundedIn', {year: hermandad.founded})}</p>
          </div>
        </div>
      </Card>

      <div className="space-y-6">
        <Card>
          <div className="p-6">
            <h3 className="text-2xl font-semibold text-emerald-800 mb-3 border-b-2 border-amber-200 pb-2">{t('fullHistoryTitle')}</h3>
            <p className="text-stone-700 leading-relaxed whitespace-pre-line">{hermandad.fullHistory[language]}</p>
          </div>
        </Card>

        {(hermandad.associationFounded || (hermandad.interestingFacts && hermandad.interestingFacts.length > 0)) && (
            <Card>
                <div className="p-6">
                    <h3 className="text-2xl font-semibold text-emerald-800 mb-3 border-b-2 border-amber-200 pb-2">{t('interestingFactsTitle')}</h3>
                    <ul className="space-y-3">
                        {hermandad.associationFounded && (
                            <li className="flex items-start">
                                <span className="text-emerald-600 font-bold mr-2">&#10003;</span>
                                <span className="text-stone-700"><strong>{t('associationFoundedLabel')}:</strong> {hermandad.associationFounded}</span>
                            </li>
                        )}
                        {hermandad.interestingFacts?.map((fact, index) => (
                            <li key={index} className="flex items-start">
                                <span className="text-emerald-600 font-bold mr-2">&#10003;</span>
                                <span className="text-stone-700">{fact[language]}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </Card>
        )}
      </div>
    </div>
  );
};

export default HermandadDetail;
