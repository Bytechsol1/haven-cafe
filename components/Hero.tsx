import React from 'react';

interface HeroProps {
  onMenuClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onMenuClick }) => {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/431/1920/1080" 
          alt="Cozy Cafe Interior" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto text-white">
        <h2 className="text-xl md:text-2xl font-light mb-4 uppercase tracking-widest text-cafe-cream/90">
          Est. 2001 • Skagway, Alaska
        </h2>
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight drop-shadow-lg">
          Welcome to Your <br/>
          <span className="text-amber-400">Haven</span>
        </h1>
        <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto text-stone-100 font-light">
          A cozy, family-style retreat serving gourmet coffee, hearty sandwiches, and warm memories in the heart of southeastern Alaska.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <button 
            onClick={onMenuClick}
            className="bg-cafe-accent hover:bg-orange-700 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
          >
            View Menu
          </button>
          <a 
            href="#events"
            className="border-2 border-white hover:bg-white hover:text-cafe-brown text-white px-8 py-3 rounded-full text-lg font-semibold transition-all"
          >
            Upcoming Events
          </a>
        </div>
      </div>
    </div>
  );
};
