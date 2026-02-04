import React from 'react';
import { EVENTS } from '../constants';

export const Events: React.FC = () => {
  return (
    <section className="py-20 bg-cafe-brown text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
           <defs>
             <pattern id="dotPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
               <circle cx="2" cy="2" r="1" fill="currentColor"/>
             </pattern>
           </defs>
           <rect width="100%" height="100%" fill="url(#dotPattern)"/>
         </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-stone-500 pb-6">
          <div>
            <h2 className="text-cafe-accent font-semibold tracking-wider uppercase mb-2">Community</h2>
            <h3 className="text-4xl font-serif font-bold">Weekly Happenings</h3>
          </div>
          <p className="text-stone-300 max-w-md mt-4 md:mt-0 text-right md:text-left">
            Join us for evenings of culture, fun, and entertainment. Check our bulletin board in-store for special one-off events!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EVENTS.map((event, index) => (
            <div 
              key={index}
              className="bg-stone-800/50 backdrop-blur-sm border border-stone-700 rounded-xl p-8 hover:bg-stone-700/50 transition-colors duration-300"
            >
              <div className="w-12 h-12 bg-cafe-accent rounded-full flex items-center justify-center mb-6">
                <event.icon className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-xl font-bold mb-2">{event.title}</h4>
              <p className="text-cafe-accent font-medium mb-3">{event.day} @ {event.time}</p>
              <p className="text-stone-300 text-sm leading-relaxed">{event.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
