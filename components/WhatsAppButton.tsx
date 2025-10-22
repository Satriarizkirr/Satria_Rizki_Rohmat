import React, { useState, useEffect } from 'react';
import { WhatsAppIcon } from './icons';

const WhatsAppButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  // Ganti dengan nomor WhatsApp Anda, diawali dengan kode negara (62 untuk Indonesia)
  const phoneNumber = '6281313210847'; 
  const whatsappUrl = `https://wa.me/${phoneNumber}`;

  const toggleVisibility = () => {
    if (window.scrollY > 400) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-4 right-20 md:bottom-8 md:right-24 z-50 p-3 rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 ease-in-out hover:bg-[#128C7E] hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-[#25D366] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
      aria-label="Contact via WhatsApp"
    >
      <WhatsAppIcon className="w-6 h-6" />
    </a>
  );
};

export default WhatsAppButton;