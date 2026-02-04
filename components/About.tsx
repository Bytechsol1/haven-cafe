import React from 'react';
import { CAFE_INFO } from '../constants';
import { Library, Users, UtensilsCrossed } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section className="py-20 bg-cafe-cream text-cafe-brown">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          <div className="order-2 md:order-1 relative">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://picsum.photos/id/225/300/400" 
                alt="Coffee pouring" 
                className="rounded-lg shadow-xl w-full h-full object-cover transform translate-y-8"
              />
              <img 
                src="https://picsum.photos/id/1060/300/400" 
                alt="Barista at work" 
                className="rounded-lg shadow-xl w-full h-full object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[110%] h-[90%] border-4 border-cafe-accent/20 rounded-xl"></div>
          </div>

          <div className="order-1 md:order-2">
            <h2 className="text-cafe-accent font-semibold tracking-wider uppercase mb-2">Our Story</h2>
            <h3 className="text-4xl font-serif font-bold mb-6 text-stone-800">More Than Just a Cafe</h3>
            <p className="text-lg text-stone-600 mb-6 leading-relaxed">
              {CAFE_INFO.description}
            </p>
            <p className="text-lg text-stone-600 mb-8 leading-relaxed">
              Whether you're looking for a quiet corner to read a book from our collection, play a board game with friends, or enjoy a gourmet dinner, Haven Cafe is your home away from home.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm border border-stone-100">
                <UtensilsCrossed className="w-8 h-8 text-cafe-accent mb-2" />
                <span className="font-semibold text-stone-800">Fresh Food</span>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm border border-stone-100">
                <Library className="w-8 h-8 text-cafe-accent mb-2" />
                <span className="font-semibold text-stone-800">Books & Games</span>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm border border-stone-100">
                <Users className="w-8 h-8 text-cafe-accent mb-2" />
                <span className="font-semibold text-stone-800">Community</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
