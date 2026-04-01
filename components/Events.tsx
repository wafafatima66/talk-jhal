
import React from 'react';
import { UPCOMING_EVENTS } from '../constants';

const Events: React.FC = () => {
  return (
    <section id="events" className="py-32 bg-stone-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-400 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div className="max-w-xl">
            <h4 className="text-red-500 font-black tracking-[0.3em] uppercase mb-4 text-sm">Community & Culture</h4>
            <h2 className="text-5xl md:text-7xl font-black text-white leading-tight">
              FESTIVALS <span className="text-stone-700">&</span> <br />
              <span className="text-yellow-400 italic font-light">URBAN VIBES</span>
            </h2>
          </div>
          <div className="mt-8 md:mt-0">
            <button className="text-white hover:text-yellow-400 transition-colors font-bold flex items-center gap-2 group">
              VIEW FULL CALENDAR 
              <span className="group-hover:translate-x-2 transition-transform">→</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {UPCOMING_EVENTS.map((event) => (
            <div key={event.id} className="group relative bg-stone-900/50 backdrop-blur-sm rounded-[3rem] p-4 border border-stone-800 transition-all hover:bg-stone-900 hover:border-red-500/30 overflow-hidden">
              <div className="relative h-80 overflow-hidden rounded-[2.5rem]">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent"></div>
                
                <div className="absolute top-6 left-6">
                  <div className="bg-red-600 text-white font-black px-5 py-2 rounded-2xl shadow-xl transform group-hover:-rotate-3 transition-transform">
                    {event.date}
                  </div>
                </div>
              </div>

              <div className="p-8 pt-10">
                <div className="flex items-center gap-4 text-stone-500 text-xs font-bold uppercase tracking-widest mb-4">
                  <span className="flex items-center gap-1.5"><span className="text-red-500 text-base">📍</span> {event.location}</span>
                  <span className="w-1 h-1 bg-stone-700 rounded-full"></span>
                  <span className="flex items-center gap-1.5"><span className="text-yellow-500 text-base">🕒</span> {event.time}</span>
                </div>
                
                <h3 className="text-3xl font-black text-white mb-4 group-hover:text-yellow-400 transition-colors">
                  {event.title}
                </h3>
                
                <p className="text-stone-400 leading-relaxed mb-8 max-w-lg">
                  {event.description}
                </p>

                <div className="flex items-center justify-between">
                  <button className="px-8 py-3 bg-white text-stone-950 rounded-2xl font-black text-sm hover:bg-yellow-400 transition-all active:scale-95">
                    GET TICKETS
                  </button>
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-stone-900 bg-stone-800 flex items-center justify-center overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?u=${i + event.id}`} alt="Attending" />
                      </div>
                    ))}
                    <div className="w-10 h-10 rounded-full border-2 border-stone-900 bg-red-600 flex items-center justify-center text-[10px] font-bold text-white">
                      +120
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Street Vibe Gallery Small */}
        <div className="mt-20 flex flex-wrap justify-center gap-6 opacity-40 hover:opacity-100 transition-opacity">
          {[
            "https://images.unsplash.com/photo-1544333346-64e4fe694944",
            "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46",
            "https://images.unsplash.com/photo-1511919884226-fd3cad34687c",
            "https://images.unsplash.com/photo-1555126634-323283e090fa"
          ].map((url, idx) => (
            <div key={idx} className="w-24 h-24 rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all cursor-crosshair">
              <img src={`${url}?q=40&w=200&auto=format&fit=crop`} className="w-full h-full object-cover" alt="Gallery" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
