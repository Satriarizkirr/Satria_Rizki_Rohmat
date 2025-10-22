import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../lib/translations';

const Hero: React.FC = () => {
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { language } = useLanguage();
  const t = translations[language].hero;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      {
        threshold: 0.2,
      }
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
    return `transition-all duration-700 ease-out ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'} ${delay}`;
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetId = e.currentTarget.getAttribute('href')?.substring(1);
    if (targetId) {
      const targetElement = document.getElementById(targetId);
      targetElement?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section ref={sectionRef} id="home" className="py-20 md:py-32">
      <div className="grid md:grid-cols-2 gap-16 items-center">
  {/* Header block: greeting + title (mobile: order-1) */}
  <div className={`space-y-6 order-1 md:self-center`}>
          <p className={`text-primary font-semibold ${getAnimationClasses('delay-100')}`}>{t.greeting}</p>
          <h1 className={`text-4xl md:text-5xl font-bold leading-tight ${getAnimationClasses('delay-200')}`}>{t.title}</h1>
        </div>

  {/* Image block: appears after header on mobile (order-2), on md stays column 2 */}
  <div className="relative flex justify-center items-center order-2 md:row-span-2">
      <div className={`absolute inset-0 bg-primary/20 dark:bg-primary/50 rounded-full blur-3xl transition-opacity duration-1000 ${isInView ? 'opacity-100' : 'opacity-0'}`}></div>
      <div className={`relative w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden transition-all duration-500 ease-out transform shadow-2xl ${isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-90'} hover:scale-105`}>
              {/* blended circular profile — soft ring, gradient overlay and subtle shadow for better integration */}
              <div className="absolute inset-0 rounded-full ring-4 ring-white/70 dark:ring-black/40 pointer-events-none"></div>
              {/* subtle gradient overlay to blend image with background */}
              <div className={`absolute inset-0 pointer-events-none rounded-full bg-gradient-to-b from-transparent via-white/10 to-transparent dark:via-black/10 mix-blend-overlay transition-opacity duration-500 ${isInView ? 'opacity-100' : 'opacity-0'}`}></div>
              <img
                src="/assets/profile.jpg"
                alt="Satria Rizki Rohmat"
                className="w-full h-full object-cover"
              />
            </div>
        </div>

  {/* Footer block: subtitle + description + CTA (mobile: order-3, on md placed in column1) */}
  <div className={`space-y-6 order-3 md:self-center`}>
          <h2 className={`text-2xl text-muted-foreground ${getAnimationClasses('delay-300')}`}>{t.subtitle}</h2>
          <p className={`text-muted-foreground leading-relaxed ${getAnimationClasses('delay-400')}`}>
            {t.description}
          </p>
          <div className={`flex space-x-4 pt-4 ${getAnimationClasses('delay-500')}`}>
            <a 
              href="#about" 
              onClick={handleNavClick}
              className="bg-secondary hover:bg-muted text-secondary-foreground font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              {t.moreButton}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;