
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/95 backdrop-blur-md py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="text-3xl font-extrabold tracking-tighter">
            <span className="text-yellow-400">TALK</span>
            <span className="text-red-500 ml-1">ঝাল</span>
            <span className="inline-block animate-bounce ml-1">🌶️</span>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-8 text-sm font-semibold uppercase tracking-widest">
          <a href="#menu" className="hover:text-yellow-400 transition-colors">Menu</a>
          <a href="#about" className="hover:text-yellow-400 transition-colors">Our Story</a>
          <a href="#offers" className="hover:text-yellow-400 transition-colors">Offers</a>
          <a href="#location" className="hover:text-yellow-400 transition-colors">Find Us</a>
        </div>

        <a
          href="https://www.doordash.com/store/talk-jhal-coppell-coppell-41333209/99243554/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full font-bold text-sm transition-all transform hover:scale-105 inline-block text-center"
        >
          ORDER NOW
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
