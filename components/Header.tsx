import React, { useState } from 'react';
import { MenuIcon, XIcon, SunIcon, MoonIcon } from './icons';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../lib/translations';

const ThemeToggleButton: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full text-foreground/70 hover:text-foreground hover:bg-secondary transition-colors"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? (
        <MoonIcon className="w-6 h-6" />
      ) : (
        <SunIcon className="w-6 h-6" />
      )}
    </button>
  );
};

const LanguageToggleButton: React.FC = () => {
  const { language, toggleLanguage } = useLanguage();
  return (
    <button
      onClick={toggleLanguage}
      className="p-2 w-10 h-10 flex items-center justify-center rounded-full text-foreground/70 hover:text-foreground hover:bg-secondary transition-colors font-semibold"
      aria-label="Toggle language"
    >
      {language === 'en' ? 'ID' : 'EN'}
    </button>
  );
}

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language } = useLanguage();
  const t = translations[language].header;

  const navLinks = [
    { href: '#home', label: t.home },
    { href: '#about', label: t.about },
    { href: '#services', label: t.services },
    { href: '#projects', label: t.projects },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetId = e.currentTarget.getAttribute('href')?.substring(1);
    if (targetId) {
      const targetElement = document.getElementById(targetId);
      targetElement?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="py-6 container mx-auto px-4 md:px-8 lg:px-16 sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">Satria Rizki</h1>

        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={handleLinkClick} className="text-foreground/80 hover:text-primary transition-colors font-medium">
              {link.label}
            </a>
          ))}
        </nav>
        
        <div className="hidden md:flex items-center space-x-2">
            <ThemeToggleButton />
            <LanguageToggleButton />
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="bg-primary hover:opacity-90 text-primary-foreground font-semibold py-2 px-6 rounded-lg transition-all duration-300 shadow-lg shadow-primary/30 hover:shadow-primary/50"
            >
              {t.contact}
            </a>
        </div>

        <div className="md:hidden flex items-center space-x-2">
           <ThemeToggleButton />
           <LanguageToggleButton />
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-foreground focus:outline-none"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <XIcon className="w-7 h-7" /> : <MenuIcon className="w-7 h-7" />}
          </button>
        </div>
      </div>

      <div
        className={`md:hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-sm overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col items-center space-y-4 py-6">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={handleLinkClick} className="text-lg hover:text-primary transition-colors py-2">
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={handleLinkClick}
            className="mt-4 bg-primary hover:opacity-90 text-primary-foreground font-semibold py-2 px-8 rounded-lg transition-all duration-300 shadow-lg shadow-primary/30 hover:shadow-primary/50"
          >
            {t.contact}
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;