
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Offers from './components/Offers';
import Events from './components/Events';
import About from './components/About';
import InstagramFeed from './components/InstagramFeed';
import Footer from './components/Footer';
import HighlightBanner from './components/HighlightBanner';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-stone-950 selection:bg-yellow-400 selection:text-stone-900">
      <Navbar />
      <main>
        <Hero />
        
        <Menu />
        <HighlightBanner />
        <About />
        <Offers />
        <InstagramFeed />
        {/* <Events /> */}
        {/* Promotional Floating Button */}
        <div className="fixed bottom-8 right-8 z-40">
          <a
            href="https://www.doordash.com/store/talk-jhal-coppell-coppell-41333209/99243554/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-yellow-400 hover:bg-yellow-500 text-stone-950 px-6 py-4 rounded-full font-black shadow-[0_10px_40px_rgba(250,204,21,0.4)] flex items-center gap-3 animate-pulse group"
          >
            <span className="text-2xl group-hover:rotate-12 transition-transform">🔥</span>
            ORDER ONLINE
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
