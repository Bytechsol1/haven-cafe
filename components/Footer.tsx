import React from 'react';
import { CAFE_INFO } from '../constants';
import { Phone, MapPin, Clock, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-8 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-white">{CAFE_INFO.name}</h3>
            <p className="text-sm leading-relaxed">
              Serving southeastern Alaska since {CAFE_INFO.established}. Come for the coffee, stay for the company.
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-white mb-2">Contact Us</h4>
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-cafe-accent flex-shrink-0 mt-0.5" />
              <span>{CAFE_INFO.address}</span>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-cafe-accent flex-shrink-0" />
              <span>{CAFE_INFO.phone}</span>
            </div>
            <div className="flex items-center space-x-3">
              <Globe className="w-5 h-5 text-cafe-accent flex-shrink-0" />
              <a href={CAFE_INFO.website} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors truncate">
                havencafeak.localsearch.com
              </a>
            </div>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-white mb-2">Opening Hours</h4>
            <div className="flex items-center space-x-3">
              <Clock className="w-5 h-5 text-cafe-accent flex-shrink-0" />
              <div>
                <p className="flex justify-between w-40"><span>Weekdays:</span> <span>{CAFE_INFO.hours.weekdays}</span></p>
                <p className="flex justify-between w-40 mt-1"><span>Weekends:</span> <span>{CAFE_INFO.hours.weekends}</span></p>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="rounded-lg overflow-hidden h-48 bg-stone-800 relative group cursor-pointer">
             <img 
               src="https://picsum.photos/id/1015/400/300" 
               alt="Map Location" 
               className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
             />
             <div className="absolute inset-0 flex items-center justify-center">
               <span className="bg-stone-900/80 px-4 py-2 rounded-full text-sm font-semibold text-white border border-stone-700">Get Directions</span>
             </div>
          </div>

        </div>

        <div className="border-t border-stone-800 pt-8 text-center text-sm text-stone-500">
          <p>&copy; {new Date().getFullYear()} {CAFE_INFO.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
