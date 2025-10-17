import React from 'react';
import { useI18n } from '../context/i18nContext';

const Footer: React.FC = () => {
  const { t } = useI18n();
  return (
    <footer className="w-full bg-emerald-800 text-white mt-auto py-4">
      <div className="container mx-auto text-center text-sm">
        <p>&copy; {new Date().getFullYear()} {t('appTitle')}. {t('footerRights')}</p>
        <p className="text-emerald-200">{t('footerSlogan')}</p>
      </div>
    </footer>
  );
};

export default Footer;