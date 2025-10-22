import React, { useState, useEffect, useRef } from 'react';
import { ChatBubbleIcon, UsersIcon, SparklesIcon, CheckBadgeIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../lib/translations';

const reasonIcons = [CheckBadgeIcon, ChatBubbleIcon, UsersIcon, SparklesIcon];

const About: React.FC = () => {
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { language } = useLanguage();
  const t = translations[language].about;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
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
    <section ref={sectionRef} id="about" className="py-20">
      <h2 className={`text-4xl font-bold text-center mb-4 ${getAnimationClasses('delay-100')}`}>{t.title}</h2>
      <p className={`text-muted-foreground text-center max-w-2xl mx-auto mb-12 ${getAnimationClasses('delay-200')}`}>
        {t.description}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {t.reasons.map((reason, index) => {
          const Icon = reasonIcons[index];
          return (
            <div 
              key={index} 
              className={`text-center p-6 bg-card rounded-xl backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-500 ease-out ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
              style={{ transitionDelay: `${200 + index * 150}ms` }}
            >
              <div className="inline-block p-4 bg-secondary rounded-full mb-4">
                <Icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">{reason.title}</h3>
              <p className="text-muted-foreground text-sm">{reason.description}</p>
            </div>
          )
        })}
      </div>
    </section>
  );
};

export default About;