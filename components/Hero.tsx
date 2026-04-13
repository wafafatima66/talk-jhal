
import React from 'react';
import FadeIn from './FadeIn';

const Hero: React.FC = () => {
  return (
    <>
      {/* 
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-40"
          >
            <source src="/videos/1.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/60 to-transparent"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="inline-block mb-6 px-4 py-1 rounded-full bg-red-600/20 border border-red-500/30 text-red-500 font-bold tracking-widest text-xs uppercase">
            🔥 DFW's First Authentic Fuchka Spot
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
            <span className="block text-yellow-400">TALK</span>
            <span className="block text-white bengali-font -mt-4">ঝাল</span>
          </h1>
          <p className="text-xl md:text-2xl text-stone-300 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Bringing the heart and soul of <span className="text-red-500 font-semibold">Dhaka Street Food</span> to Frisco. Experience the crunch, the spice, and the tangy zest.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#menu" className="w-full sm:w-auto px-10 py-4 bg-yellow-400 hover:bg-yellow-500 text-stone-950 font-black rounded-xl transition-all shadow-[0_0_20px_rgba(250,204,21,0.3)] transform hover:-translate-y-1 uppercase">
              Explore Menu
            </a>
            <a href="#events" className="w-full sm:w-auto px-10 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold rounded-xl transition-all border border-white/20 uppercase">
              Upcoming Events
            </a>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-1 h-12 rounded-full bg-gradient-to-b from-yellow-400 to-transparent"></div>
        </div>
      </section>
      */}

      <section className="relative h-[98vh] min-h-[600px] w-full flex items-center justify-start overflow-hidden">
        {/* Background Video (No Overlay) */}
        <div className="absolute inset-0">

          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-top"
          >
            <source src="/videos/2.mp4" type="video/mp4" />
          </video>

          {/* <img
            src="/banner/1.png"
            alt="Talk Jhal Banner"
            className="w-full h-full object-cover object-top"
          /> */}
        </div>

        <div className="container mx-auto px-6 relative z-10 text-left pt-32">
          <div className="max-w-3xl">
            {/* <div className="inline-block mb-6 px-4 py-2 rounded-full bg-stone-900 border border-stone-800 text-yellow-400 font-black tracking-widest text-xs uppercase shadow-xl">
              🔥 DFW's First Authentic Fuchka Spot
            </div> */}

            <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black mb-6 leading-[1.1]">
              <span
                className="block w-fit bg-gradient-to-b from-yellow-200 to-amber-500 text-transparent bg-clip-text pb-2 md:pb-4"
                style={{ filter: 'drop-shadow(6px 4px 0 #dc2626) drop-shadow(0px 8px 15px rgba(0,0,0,0.9))' }}
              >
                TALK
              </span>
              <span
                className="block w-fit bg-gradient-to-b from-yellow-200 to-amber-500 text-transparent bg-clip-text bengali-font pb-2 md:pb-4 -mt-2 md:-mt-6"
                style={{ filter: 'drop-shadow(6px 4px 0 #dc2626) drop-shadow(0px 8px 15px rgba(0,0,0,0.9))' }}
              >
                ঝাল
              </span>
            </h1>

            <p className="text-xl md:text-3xl text-white mb-10 leading-relaxed font-bold drop-shadow-[0_4px_10px_rgba(0,0,0,0.9)] max-w-xl">
              Bringing the heart and soul of <span className="text-yellow-400 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">Dhaka Street</span> to Frisco. Experience the crunch, the spice, and the tangy zest.
            </p>

            <FadeIn delay={600} direction="up">
              <div className="flex flex-col sm:flex-row items-start justify-start gap-4">
                <a href="#menu" className="w-full sm:w-auto px-10 py-5 bg-yellow-400 hover:bg-yellow-500 text-stone-950 font-black rounded-xl transition-all shadow-[0_10px_30px_rgba(250,204,21,0.5)] transform hover:-translate-y-1 uppercase text-center text-lg">
                  Explore Menu
                </a>
                <a href="#offers" className="w-full sm:w-auto px-10 py-5 bg-stone-950/60 hover:bg-stone-950/80 backdrop-blur-xl text-white font-bold rounded-xl transition-all border border-white/20 uppercase text-center text-lg shadow-xl">
                  Latest Offers
                </a>
              </div>
            </FadeIn>
          </div>
        </div>

        <div className="absolute bottom-10 left-12 animate-bounce p-4 rounded-full bg-black/20 backdrop-blur-sm">
          <div className="w-1 h-12 rounded-full bg-gradient-to-b from-yellow-400 to-transparent"></div>
        </div>
      </section>
    </>
  );
};

export default Hero;
