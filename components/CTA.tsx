import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../lib/translations';

const CTA: React.FC = () => {
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { language } = useLanguage();
  const t = translations[language].cta;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );
    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }
    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetId = e.currentTarget.getAttribute('href')?.substring(1);
    if (targetId) {
      const targetElement = document.getElementById(targetId);
      targetElement?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section ref={sectionRef} className="container mx-auto px-4 md:px-8 lg:px-16 py-10">
      <div
        className={`bg-gradient-to-r from-primary to-blue-500 dark:to-indigo-600 rounded-xl p-12 text-center transition-all duration-700 ease-out ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary-foreground">
          {t.title}
        </h2>
        <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
          {t.description}
        </p>
        <a
          href="#contact"
          onClick={handleNavClick}
          className="inline-block bg-background text-primary font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:opacity-90 shadow-xl"
        >
          {t.button}
        </a>
      </div>
    </section>
  );
};

export default CTA;