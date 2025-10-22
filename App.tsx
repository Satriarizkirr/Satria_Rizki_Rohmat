import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import About from './components/About';
import Skills from './components/Skills';
import Footer from './components/Footer';
import BackToTopButton from './components/BackToTopButton';
import CTA from './components/CTA';
import WhatsAppButton from './components/WhatsAppButton';

const App: React.FC = () => {
  return (
    <div className="bg-background min-h-screen overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-no-repeat bg-contain opacity-20 dark:opacity-100" style={{backgroundImage: "url('https://raw.githubusercontent.com/Firman-s-S/assett/main/portfolio/bg.png')"}}></div>
      <div className="relative z-10">
        <Header />
        <main className="container mx-auto px-4 md:px-8 lg:px-16">
          <Hero />
          <Services />
          <Projects />
          <About />
          <Skills />
        </main>
        <CTA />
        <Footer />
      </div>
      <WhatsAppButton />
      <BackToTopButton />
    </div>
  );
}

export default App;