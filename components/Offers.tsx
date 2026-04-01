
import React from 'react';
import FadeIn from './FadeIn';

const Offers: React.FC = () => {
  return (
    <section id="offers" className="py-20">
      <div className="container mx-auto px-6">
        <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-red-600 to-orange-600 p-8 md:p-16 text-center text-white shadow-2xl">
          {/* Decorative background elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-yellow-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-black/20 rounded-full blur-3xl animate-pulse"></div>

          <FadeIn delay={200} direction="up">
            <div className="relative z-10">
              <h3 className="text-sm font-black uppercase tracking-[0.3em] mb-4">Limited Time Offer</h3>
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight italic drop-shadow-md">
                BUY 1 LUCHI CHAAP,<br />
                GET A PLATE OF <span className="text-yellow-400 underline decoration-4 underline-offset-8">FUCHKA FREE!</span>
              </h2>
              <div className="flex flex-col items-center gap-6">
                <p className="text-xl md:text-2xl font-semibold bg-black/20 backdrop-blur-md px-8 py-2 rounded-full inline-block shadow-inner">
                  Only for Today
                </p>
                <FadeIn delay={400} direction="up">
                  <a
                    href="https://www.doordash.com/store/talk-jhal-coppell-coppell-41333209/99243554/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white text-red-600 px-12 py-4 rounded-2xl font-black text-xl shadow-2xl transition-all transform hover:scale-110 active:scale-95 inline-block"
                  >
                    CLAIM THIS DEAL
                  </a>
                </FadeIn>
              </div>
            </div>
          </FadeIn>

          {/* Flame effects */}
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-t from-yellow-500/30 to-transparent"></div>
        </div>
      </div>
    </section>
  );
};

export default Offers;
