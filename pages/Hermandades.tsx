import React, { useState, useMemo } from 'react';
import { hermandades } from '../services/mockData';
import Card from '../components/Card';
import { Hermandad } from '../types';
import HermandadDetail from './HermandadDetail';
import { useI18n } from '../context/i18nContext';

const HermandadCard: React.FC<{ hermandad: Hermandad, onSelect: () => void }> = ({ hermandad, onSelect }) => {
    const { language } = useI18n();
    return (
        <button onClick={onSelect} className="w-full text-left transition-transform duration-200 hover:scale-[1.02]">
            <Card className="flex items-start space-x-4 p-4 hover:bg-amber-50/60 cursor-pointer">
                <img src={hermandad.imageUrl} alt={hermandad.name[language]} className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-4 border-amber-200" />
                <div className="flex-1">
                <h3 className="text-xl font-bold text-emerald-800">{hermandad.name[language]}</h3>
                <p className="text-sm font-semibold text-stone-500 mb-2">Filial Nº{hermandad.id} - Founded: {hermandad.founded}</p>
                <p className="text-stone-600 text-sm">{hermandad.history[language]}</p>
                </div>
            </Card>
        </button>
    );
};

const Hermandades: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedHermandad, setSelectedHermandad] = useState<Hermandad | null>(null);
  const { t, language } = useI18n();

  const filteredHermandades = useMemo(() => {
    if (!hermandades) return [];
    return hermandades.filter(h =>
      h.name[language].toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, language]);

  if (selectedHermandad) {
    return <HermandadDetail hermandad={selectedHermandad} onBack={() => setSelectedHermandad(null)} />;
  }

  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-emerald-800 mb-2">{t('brotherhoodsTitle')}</h2>
      <p className="text-lg text-stone-600 mb-6">{t('brotherhoodsSubtitle')}</p>

      <div className="sticky top-[70px] z-10 py-2 bg-amber-50/80 backdrop-blur-sm -mx-4 px-4 mb-6">
        <input
          type="text"
          placeholder={t('brotherhoodsSearchPlaceholder')}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-3 border-2 border-stone-200 rounded-full focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition shadow-sm"
        />
      </div>

      <div className="space-y-6">
        {filteredHermandades.map(hermandad => (
          <HermandadCard key={hermandad.id} hermandad={hermandad} onSelect={() => setSelectedHermandad(hermandad)} />
        ))}
      </div>
    </div>
  );
};

export default Hermandades;