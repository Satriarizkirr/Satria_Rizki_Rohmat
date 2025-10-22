import React, { useState, useEffect, useRef } from 'react';
import { SparklesIcon, BriefcaseIcon, ShoppingCartIcon, CodeBracketIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../lib/translations';

const serviceIcons = [SparklesIcon, BriefcaseIcon, ShoppingCartIcon, CodeBracketIcon];

const Services: React.FC = () => {
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { language } = useLanguage();
  const t = translations[language].services;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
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

  const getAnimationClasses = (delay: string) => {
    return `transition-all duration-700 ease-out ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'} ${delay}`;
  };

  return (
    <section ref={sectionRef} id="services" className="py-20 text-center">
      <p className={`text-primary font-semibold ${getAnimationClasses('delay-100')}`}>{t.sectionTitle}</p>
      <h2 className={`text-3xl md:text-4xl font-bold mt-2 mb-12 ${getAnimationClasses('delay-200')}`}>
        {t.title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {t.items.map((service, index) => {
           const Icon = serviceIcons[index];
           return (
           <div 
            key={index} 
            className={`bg-card rounded-xl backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-500 ease-out transform hover:-translate-y-2 overflow-hidden ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            style={{ transitionDelay: `${200 + index * 150}ms` }}
          >
            <img src={service.image} alt={service.title} className="w-full h-40 object-cover" />
            <div className="p-6 text-center">
                 <div className="inline-block p-4 bg-secondary rounded-full mb-4 -mt-16 relative border-4 border-background dark:border-card">
                    <Icon className="w-8 h-8 text-primary" />
                 </div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
            </div>
          </div>
        )})}
      </div>
    </section>
  );
};

export default Services;