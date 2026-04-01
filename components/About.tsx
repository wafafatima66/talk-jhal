
import React from 'react';
import FadeIn from './FadeIn';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-stone-950 relative overflow-hidden">
      {/* Decorative Metro Line Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M 100 0 L 0 0 0 100" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-20">

          {/* Image Side - Dhaka Metro Rickshaw Art */}
          <div className="lg:w-1/2 relative group">
            <FadeIn direction="from-left">
              <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-[0_20px_60px_-15px_rgba(37,99,235,0.4)] transition-transform duration-700 group-hover:scale-[1.02] bg-stone-900 border-8 border-stone-800">
                <img
                  src="/banner/brand-art.png"
                  alt="Talk Jhal Dhaka Metro Rickshaw Art"
                  className="w-full h-auto block transition-all duration-500"
                  onError={(e) => {
                    // If the image fails to load, we show a styled empty state rather than a generic broken icon
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    console.error("Please ensure 'brand-art.png' is uploaded to the root directory.");
                  }}
                />

                {/* Artwork Accent Overlays */}
                <div className="absolute inset-0 bg-gradient-to-tr from-stone-950/40 to-transparent pointer-events-none"></div>

                {/* Decorative Frame */}
                <div className="absolute inset-4 border border-white/5 rounded-xl pointer-events-none"></div>
              </div>

              {/* Glowing Accents pulled from the art's Royal Blue and Yellow palette */}
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-blue-600/10 rounded-full blur-[100px] animate-pulse"></div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-yellow-400/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }}></div>

              {/* Floating License Plate Tag */}
              <div className="absolute -bottom-6 -right-6 bg-white py-4 px-8 rounded-2xl shadow-2xl z-20 border border-stone-200 transform rotate-3 hover:rotate-0 transition-transform cursor-default">
                <p className="text-stone-950 font-black text-xl tracking-tighter">T4LK JH4L</p>
                <p className="text-red-600 font-bold text-[10px] uppercase tracking-[0.2em]">Dhaka Metro Plate</p>
              </div>
            </FadeIn>
          </div>

          {/* Text Side */}
          <div className="lg:w-1/2">
            <div className="mb-10">
              <span className="inline-block h-1 w-12 bg-red-600 mb-6"></span>
              <h4 className="text-red-500 font-black tracking-[0.4em] uppercase mb-4 text-xs">Our Heritage</h4>
              <h2 className="text-5xl md:text-7xl font-black text-white mb-8 leading-[1.1]">
                STREET SOUL,<br />
                <span className="text-yellow-400 italic font-medium">MODERN HEAT.</span>
              </h2>
            </div>

            <div className="space-y-6 text-stone-400 text-lg leading-relaxed max-w-xl">
              <p className="text-yellow-400 font-semibold mb-2">
                First ever Bangladeshi street food spot in DFW.
              </p>
              <p>
                Talk Jhal is a vibrant tribute to the colorful and insanely delicious street culture of <span className="text-white font-bold">Dhaka, Bangladesh.</span>
              </p>
              <p>
                Our aesthetic is anchored by our iconic <span className="text-yellow-400 font-bold italic">Rickshaw Art</span> bus. Every dish we serve is as bold, hand-crafted, and authentic as the "Dhaka Metro" spirit displayed on our walls.
              </p>
              <p>
                We don't just serve food; we serve nostalgia. Every spice is toasted in-house, and every <span className="text-white font-bold italic underline decoration-blue-600 decoration-2 underline-offset-4">Fuchka</span> shell is a promise of pure street-side joy.
              </p>
            </div>

            <div className="flex items-center gap-12 mt-12">
              <div className="flex flex-col">
                <span className="text-4xl font-black text-white uppercase">Dhaka</span>
                <span className="text-stone-500 text-[10px] font-bold uppercase tracking-widest mt-1">Soul Origin</span>
              </div>
              <div className="w-px h-12 bg-stone-800"></div>
              <div className="flex flex-col">
                <span className="text-4xl font-black text-white">100%</span>
                <span className="text-stone-500 text-[10px] font-bold uppercase tracking-widest mt-1">Authentic Spices</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
