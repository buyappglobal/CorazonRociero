import React from 'react';
import { Page } from '../types';
import HomeIcon from './icons/HomeIcon';
import BookOpenIcon from './icons/BookOpenIcon';
import UsersIcon from './icons/UsersIcon';
import NewspaperIcon from './icons/NewspaperIcon';
import LinkIcon from './icons/LinkIcon';
import { useI18n } from '../context/i18nContext';


interface NavbarProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
}

const NavItem: React.FC<{
  label: string;
  page: Page;
  activePage: Page;
  setActivePage: (page: Page) => void;
  children: React.ReactNode;
}> = ({ label, page, activePage, setActivePage, children }) => {
  const isActive = activePage === page;
  const activeClasses = 'text-emerald-700 scale-110';
  const inactiveClasses = 'text-stone-500 hover:text-emerald-600';

  return (
    <button
      onClick={() => setActivePage(page)}
      className={`flex flex-col items-center justify-center space-y-1 transition-all duration-200 ease-in-out ${isActive ? activeClasses : inactiveClasses}`}
    >
      {children}
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
};


const Navbar: React.FC<NavbarProps> = ({ activePage, setActivePage }) => {
  const { t } = useI18n();
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white/90 backdrop-blur-lg border-t border-stone-200 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
      <div className="container mx-auto h-full grid grid-cols-5 gap-2 items-center px-4">
        <NavItem label={t('navHistory')} page="historia" activePage={activePage} setActivePage={setActivePage}>
          <BookOpenIcon className="w-6 h-6" />
        </NavItem>
        <NavItem label={t('navBrotherhoods')} page="hermandades" activePage={activePage} setActivePage={setActivePage}>
          <UsersIcon className="w-6 h-6" />
        </NavItem>
        <NavItem label={t('navNews')} page="noticias" activePage={activePage} setActivePage={setActivePage}>
          <NewspaperIcon className="w-6 h-6" />
        </NavItem>
        <NavItem label={t('navCommunity')} page="comunidad" activePage={activePage} setActivePage={setActivePage}>
          <HomeIcon className="w-6 h-6" />
        </NavItem>
        <NavItem label={t('navLinks')} page="enlaces" activePage={activePage} setActivePage={setActivePage}>
          <LinkIcon className="w-6 h-6" />
        </NavItem>
      </div>
    </nav>
  );
};

export default Navbar;