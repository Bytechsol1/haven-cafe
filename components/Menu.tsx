import React, { useState } from 'react';
import { MENU_ITEMS, MenuItem } from '../constants';

export const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  // Dynamically generate categories from items to ensure they match
  const categories = ['All', ...Array.from(new Set(MENU_ITEMS.map(item => item.category)))];

  return (
    <section className="py-20 bg-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-cafe-brown mb-4">Our Digital Menu</h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Explore our curated selection of family-style favorites, from hearty entrees to delicate pastries.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center mb-12 flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm sm:text-base font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-cafe-brown text-white shadow-lg transform scale-105'
                  : 'bg-white text-stone-600 hover:bg-stone-200 hover:text-cafe-brown'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <MenuCard key={index} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

const MenuCard: React.FC<{ item: MenuItem }> = ({ item }) => (
  <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group flex flex-col h-full">
    <div className="h-56 overflow-hidden relative">
      <img 
        src={item.image} 
        alt={item.name} 
        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
      />
      <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-cafe-brown font-bold text-lg shadow-sm">
        {item.price}
      </div>
    </div>
    <div className="p-6 flex flex-col flex-grow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-bold text-stone-800 font-serif">{item.name}</h3>
      </div>
      <p className="text-stone-600 text-sm leading-relaxed mb-4 flex-grow">{item.description}</p>
      <div className="pt-4 border-t border-stone-100 flex justify-between items-center mt-auto">
        <span className="text-xs font-semibold text-cafe-accent uppercase tracking-wider bg-cafe-accent/10 px-2 py-1 rounded">
          {item.category}
        </span>
      </div>
    </div>
  </div>
);
