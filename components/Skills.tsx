import React, { useState, useEffect, useRef } from 'react';
import { 
  LaravelIcon, PHPIcon, VueIcon, NodeIcon, 
  ReactIcon, PythonIcon, MySQLIcon, PostgreSQLIcon 
} from './icons'; // Pastikan ini './icons'
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../lib/translations';

// === INI KODE YANG BENAR ===
const originalSkills = [
  { name: 'Laravel', icon: <LaravelIcon />, levelKey: 'expert' },
  { name: 'PHP', icon: <PHPIcon />, levelKey: 'expert' },
  { name: 'Vue.js', icon: <VueIcon />, levelKey: 'proficient' },
  { name: 'Node.js', icon: <NodeIcon />, levelKey: 'familiar' },
  { name: 'React.js', icon: <ReactIcon />, levelKey: 'proficient' },
  { name: 'Python', icon: <PythonIcon />, levelKey: 'proficient' },
  { name: 'MySQL', icon: <MySQLIcon />, levelKey: 'expert' },
  { name: 'PostgreSQL', icon: <PostgreSQLIcon className="postgres-icon" />, levelKey: 'familiar' }
];
// === BATAS KODE BENAR ===

const Skills: React.FC = () => {
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { language } = useLanguage();
  const t = translations[language].skills;
  
  const skills = originalSkills.map(skill => ({
    ...skill,
    level: t.levels[skill.levelKey as keyof typeof t.levels]
  }));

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

  const getAnimationClasses = (delay: string) => {
    return `transition-all duration-700 ease-out ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'} ${delay}`;
  };

  return (
    <section ref={sectionRef} className="py-20">
      <h2 className={`text-4xl font-bold text-center mb-4 ${getAnimationClasses('delay-100')}`}>{t.title}</h2>
      <p className={`text-muted-foreground text-center mb-12 max-w-2xl mx-auto ${getAnimationClasses('delay-200')}`}>
        {t.description}
      </p>
      <div className={`bg-card p-8 rounded-xl backdrop-blur-sm border border-border ${getAnimationClasses('delay-300')}`}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {skills.map((skill) => (
            <div key={skill.name} className="flex flex-col items-center justify-center text-center p-4 bg-secondary rounded-lg space-y-2 transition-all duration-300 hover:bg-muted hover:shadow-lg hover:shadow-primary/20 transform hover:-translate-y-2 min-h-[160px]">
              {/* Icon wrapper: apply .skill-icon for consistent sizing. PostgreSQL keeps its .postgres-icon class. */}
              <div className="flex items-center justify-center mb-2">
                <div className={`${skill.name === 'PostgreSQL' ? 'postgres-icon' : 'skill-icon'}`}>{skill.icon}</div>
              </div>
              <p className="text-lg font-semibold text-secondary-foreground">{skill.name}</p>
              <p className="text-sm font-medium text-primary">{skill.level}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;