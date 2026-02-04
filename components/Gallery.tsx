import React from 'react';
import { GALLERY_IMAGES } from '../constants';

export const Gallery: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-cafe-brown mb-4">Gallery</h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            A glimpse into the warm atmosphere, delicious food, and happy moments at Haven Cafe.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
           {GALLERY_IMAGES.map((img, idx) => (
             <div key={idx} className="relative group overflow-hidden rounded-lg shadow-md aspect-square cursor-pointer">
               <img 
                 src={img} 
                 alt={`Haven Cafe Gallery ${idx + 1}`} 
                 className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out" 
               />
               <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};
