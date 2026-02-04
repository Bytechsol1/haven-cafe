import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Menu } from './components/Menu';
import { Gallery } from './components/Gallery';
import { Reviews } from './components/Reviews';
import { Events } from './components/Events';
import { Footer } from './components/Footer';
import { AIChat } from './components/AIChat';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />
      
      <main className="flex-grow">
        <div id="home">
          <Hero onMenuClick={() => scrollToSection('menu')} />
        </div>
        
        <div id="about">
          <About />
        </div>
        
        <div id="menu">
          <Menu />
        </div>

        <div id="gallery">
          <Gallery />
        </div>
        
        <div id="events">
          <Events />
        </div>
        
        <div id="reviews">
          <Reviews />
        </div>
      </main>

      <Footer />
      
      <AIChat />
    </div>
  );
};

export default App;