
import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import FadeIn from './FadeIn';
// import HighlightBanner from './HighlightBanner';

const Menu: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'All' | 'Fuchkas' | 'Chotpotis' | 'Street Snacks'>('All');

  const filteredItems = activeTab === 'All'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeTab);

  const tabs: ('All' | 'Fuchkas' | 'Chotpotis' | 'Street Snacks')[] = ['All', 'Fuchkas', 'Chotpotis', 'Street Snacks'];

  return (
    <section id="menu" className="py-32 bg-stone-950">
      

      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h4 className="text-red-600 font-black tracking-[0.3em] uppercase mb-4 text-sm">Authentic Tastes</h4>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 uppercase tracking-tighter">The Menu</h2>
          <p className="text-stone-500 max-w-2xl mx-auto text-lg italic">"Exactly like the streets of Dhaka — crunchy, spicy, and purely nostalgic."</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-10 py-3 rounded-2xl font-bold transition-all border-2 text-sm uppercase tracking-widest ${activeTab === tab
                ? 'bg-red-600 border-red-600 text-white shadow-[0_10px_30px_rgba(220,38,38,0.3)] transform -translate-y-1'
                : 'border-stone-800 text-stone-500 hover:border-stone-600'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredItems.map((item, index) => (
            <FadeIn key={item.id} delay={index * 100}>
              <div className="group flex flex-col h-full">
                <div className="relative h-80 overflow-hidden rounded-[3.5rem] bg-stone-900 border border-stone-800/50 group-hover:border-red-500/30 transition-all duration-500 shadow-2xl">
                  {/* Full color image */}
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-90 group-hover:opacity-100"
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-90"></div>

                  {item.isSpicy && (
                    <div className="absolute top-8 right-8 bg-red-600 text-white text-[10px] font-black px-4 py-2 rounded-xl uppercase tracking-widest shadow-2xl backdrop-blur-md animate-pulse">
                      Spicy 🔥
                    </div>
                  )}

                  <div className="absolute bottom-10 left-8 right-8 flex justify-between items-end translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                    <div className="bg-white/10 backdrop-blur-2xl px-5 py-2 rounded-2xl border border-white/10 shadow-lg">
                      <span className="text-yellow-400 font-black text-2xl">{item.price}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-10 px-4 flex-grow">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-3xl font-black text-white group-hover:text-yellow-400 transition-colors uppercase tracking-tighter">{item.name}</h3>
                    <div className="h-px flex-grow bg-stone-800 opacity-30"></div>
                  </div>
                  <p className="text-red-500/80 bengali-font font-bold text-xl mb-5 tracking-wide">{item.bengaliName}</p>
                  <p className="text-stone-500 leading-relaxed text-sm font-medium">
                    {item.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
