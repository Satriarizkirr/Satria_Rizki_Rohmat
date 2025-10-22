import React from 'react';
import { GithubIcon, LinkedInIcon, WhatsAppIcon, MailIcon, MapPinIcon, FacebookIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../lib/translations';

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/Satriarizkirr', icon: GithubIcon },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/satriarizki26/', icon: LinkedInIcon },
  { name: 'Facebook', href: 'https://web.facebook.com/satriarizkirr', icon: FacebookIcon },
];

const phoneNumber = '6281313210847';
const email = 'Rizkirsatria5@gmail.com';
const location = 'Sukabumi, Indonesia';
const locationUrl = 'https://maps.app.goo.gl/95a51s2z5R5P4FzX8';

const Footer: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].footer;
  const [isInView, setIsInView] = React.useState(false);
  const ref = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  const animation = (delay = 'delay-100') => `transition-all duration-700 ease-out ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'} ${delay}`;

  return (
    <footer ref={ref} id="contact" className="bg-background/80 backdrop-blur-sm mt-16">
      <div className="container mx-auto px-4 md:px-8 lg:px-16 py-12">
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left ${animation('delay-100')}`}>
          
          <div className={`md:col-span-1 space-y-2 ${animation('delay-200')}`}>
            <h3 className="text-2xl font-bold">Satria Rizki Rohmat</h3>
            <p className="text-muted-foreground max-w-sm mx-auto md:mx-0">
              {t.description}
            </p>
          </div>
          
          <div className={`md:col-span-1 flex flex-col items-center md:items-start space-y-4 ${animation('delay-300')}`}>
            <h3 className="text-xl font-bold">{t.touchTitle}</h3>
            <div className="space-y-3">
              <a href={`https://wa.me/${phoneNumber}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-3 text-muted-foreground hover:text-primary transition-colors duration-200">
                <WhatsAppIcon className="w-5 h-5"/>
                <span>+{phoneNumber.slice(0, 2)} {phoneNumber.slice(2, 5)}-{phoneNumber.slice(5, 9)}-{phoneNumber.slice(9)}</span>
              </a>
              <a href={`mailto:${email}`} className="inline-flex items-center space-x-3 text-muted-foreground hover:text-primary transition-colors duration-200">
                <MailIcon className="w-5 h-5"/>
                <span>{email}</span>
              </a>
              <a href={locationUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-3 text-muted-foreground hover:text-primary transition-colors duration-200">
                <MapPinIcon className="w-5 h-5"/>
                <span>{location}</span>
              </a>
            </div>
          </div>

          <div className={`md:col-span-1 flex flex-col items-center md:items-start space-y-4 ${animation('delay-400')}`}>
            <h3 className="text-xl font-bold">{t.findTitle}</h3>
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={link.name}
                >
                  <link.icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>
        </div>
        
        <div className={`mt-12 pt-8 border-t border-border text-center text-muted-foreground text-sm ${animation('delay-500')}`}>
          <p>&copy; {new Date().getFullYear()} Satria Rizki Rohmat. {t.copyright}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;