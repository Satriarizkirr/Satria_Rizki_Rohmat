import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowLeftIcon, ArrowRightIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../lib/translations';

const originalProjectsData = {
  web: [
    {
      tags: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
      image: 'https://raw.githubusercontent.com/Firman-s-S/assett/main/portfolio/project1.jpg',
      url: 'https://github.com/Satriarizkirr/Sistem-Informasi-Apotek-Tania-Mei-2024'
    },
    {
      tags: ['CodeIgniter', 'PHP', 'JavaScript'],
      image: 'https://raw.githubusercontent.com/Firman-s-S/assett/main/portfolio/project2.jpg',
      url: 'https://github.com/Satriarizkirr/Sistem-Informasi-Klinik'
    },
    {
      tags: ['Laravel', 'Vue.js', 'PostgreSQL'],
      image: 'https://raw.githubusercontent.com/Firman-s-S/assett/main/portfolio/project3.jpg',
      url: 'https://github.com/Satriarizkirr/sistem-informasi-kearsipan-surat-menyurat'
    },
    {
      tags: ['React', 'API', 'TailwindCSS'],
      image: 'https://raw.githubusercontent.com/Firman-s-S/assett/main/portfolio/project1.jpg',
      url: 'https://github.com/Satriarizkirr/Al-Qur-an-Digital'
    },
    {
      tags: ['PHP', 'Web', 'Database'],
      image: 'https://raw.githubusercontent.com/Firman-s-S/assett/main/portfolio/project2.jpg',
      url: 'https://github.com/Satriarizkirr/ebook-machine-learning'
    }
  ],
  ml: [
    {
      tags: ['Python', 'YOLOv8', 'Computer Vision', 'Deep Learning'],
      image: 'https://raw.githubusercontent.com/Firman-s-S/assett/main/portfolio/project3.jpg',
      url: 'https://github.com/Satriarizkirr/YOLOv8models'
    }
  ]
};

type Category = keyof typeof originalProjectsData;

const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('web');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { language } = useLanguage();
  const t = translations[language].projects;

  const projectsToDisplay = originalProjectsData[activeCategory].map((project, index) => ({
    ...project,
    ...t.items[activeCategory][index],
  }));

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
  
  useEffect(() => {
    setCurrentIndex(0);
  }, [activeCategory]);

  const prevSlide = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? projectsToDisplay.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => 
        prevIndex === projectsToDisplay.length - 1 ? 0 : prevIndex + 1
    );
  }, [projectsToDisplay.length]);

  useEffect(() => {
    if (isPaused || projectsToDisplay.length <= 1) {
      return;
    }
    const timerId = setInterval(nextSlide, 5000);
    return () => clearInterval(timerId);
  }, [isPaused, nextSlide, projectsToDisplay.length]);

  const getAnimationClasses = (delay: string) => {
    return `transition-all duration-700 ease-out ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'} ${delay}`;
  };

  return (
    <section ref={sectionRef} id="projects" className="py-20">
      <div className="text-center">
        <h2 className={`text-4xl font-bold mb-4 ${getAnimationClasses('delay-100')}`}>{t.title}</h2>
        <p className={`text-muted-foreground max-w-2xl mx-auto mb-8 ${getAnimationClasses('delay-200')}`}>
          {t.description}
        </p>
      </div>

      <div className={`flex justify-center space-x-4 mb-12 ${getAnimationClasses('delay-300')}`}>
        <button
          onClick={() => setActiveCategory('web')}
          className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${activeCategory === 'web' ? 'bg-primary text-primary-foreground shadow-md shadow-primary/30' : 'bg-secondary text-secondary-foreground hover:bg-muted'}`}
        >
          {t.webButton}
        </button>
        <button
          onClick={() => setActiveCategory('ml')}
          className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${activeCategory === 'ml' ? 'bg-primary text-primary-foreground shadow-md shadow-primary/30' : 'bg-secondary text-secondary-foreground hover:bg-muted'}`}
        >
          {t.mlButton}
        </button>
      </div>

      <div 
        className="relative max-w-4xl mx-auto"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="overflow-hidden relative rounded-xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {projectsToDisplay.map((project) => (
                <div key={`${activeCategory}-${project.name}`} className="w-full flex-shrink-0 px-2">
                  <div
                    className={`bg-card rounded-xl overflow-hidden flex flex-col backdrop-blur-sm border border-border h-full`}
                  >
                    <img src={project.image} alt={project.name} className="w-full h-56 object-cover" />
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex-grow">
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.tags.map((tag) => (
                            <span key={tag} className="bg-primary/20 text-primary dark:text-primary-foreground/80 text-xs font-semibold px-2.5 py-1 rounded-full">{tag}</span>
                          ))}
                        </div>
                        <h3 className="text-xl font-bold mb-2 text-card-foreground">{project.name}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
                      </div>
                      <a 
                        href={project.url} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="mt-6 block w-full text-center bg-secondary hover:bg-primary hover:text-primary-foreground text-secondary-foreground font-semibold py-3 px-6 rounded-lg transition-colors duration-300"
                      >
                        {t.githubButton}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
        </div>
        
        {projectsToDisplay.length > 1 && (
            <>
                <button 
                    onClick={prevSlide}
                    className="absolute top-1/2 -translate-y-1/2 left-0 md:-left-12 transform p-2 bg-secondary hover:bg-primary hover:text-primary-foreground rounded-full transition-all duration-300 focus:outline-none z-10"
                    aria-label="Previous Project"
                >
                    <ArrowLeftIcon className="w-6 h-6"/>
                </button>
                <button 
                    onClick={nextSlide}
                    className="absolute top-1/2 -translate-y-1/2 right-0 md:-right-12 transform p-2 bg-secondary hover:bg-primary hover:text-primary-foreground rounded-full transition-all duration-300 focus:outline-none z-10"
                    aria-label="Next Project"
                >
                    <ArrowRightIcon className="w-6 h-6"/>
                </button>
            </>
        )}
      </div>
    </section>
  );
};

export default Projects;