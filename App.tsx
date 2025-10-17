import React, { useState } from 'react';
import { Page } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Historia from './pages/Historia';
import Hermandades from './pages/Hermandades';
import Noticias from './pages/Noticias';
import Comunidad from './pages/Comunidad';
import Enlaces from './pages/Enlaces';
import { useI18n } from './context/i18nContext';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>('historia');
  const { setLanguage, language, t } = useI18n();

  const renderPage = () => {
    switch (activePage) {
      case 'historia':
        return <Historia />;
      case 'hermandades':
        return <Hermandades />;
      case 'noticias':
        return <Noticias />;
      case 'comunidad':
        return <Comunidad />;
      case 'enlaces':
        return <Enlaces />;
      default:
        return <Historia />;
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'es' ? 'en' : 'es');
  };

  return (
    <div className="flex flex-col min-h-screen bg-amber-50 font-sans text-stone-800">
      <header className="sticky top-0 z-20 w-full bg-white/80 backdrop-blur-lg shadow-sm">
        <div className="container mx-auto flex justify-between items-center p-4">
          <div className="flex items-center gap-3">
            <img src="https://solonet.es/wp-content/uploads/2025/10/Gemini_Generated_Image_wmtxofwmtxofwmtx.png" alt={t('appTitle')} className="h-10 w-auto" />
            <h1 className="text-2xl font-bold text-emerald-800 tracking-tight sr-only sm:not-sr-only">{t('appTitle')}</h1>
          </div>
          <button
            onClick={toggleLanguage}
            className="px-3 py-1.5 text-sm font-semibold border-2 border-emerald-700 text-emerald-700 rounded-full hover:bg-emerald-700 hover:text-white transition-colors"
          >
            {language === 'es' ? 'EN' : 'ES'}
          </button>
        </div>
      </header>

      <main className="container mx-auto p-4 flex-grow">
        {renderPage()}
      </main>

      <Footer />
      {/* Spacer for the fixed navbar */}
      <div className="h-16" />

      <Navbar activePage={activePage} setActivePage={setActivePage} />
    </div>
  );
};

export default App;