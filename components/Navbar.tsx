
import React, { useState, useEffect } from 'react';
import { Menu, X, Droplet } from 'lucide-react';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="relative flex items-center justify-center w-10 h-10 bg-pool-blue rounded-full text-white shadow-lg shadow-pool-blue/30 group-hover:scale-110 transition-transform">
            <Droplet className="w-6 h-6 fill-current" />
          </div>
          <span className={`text-2xl font-bold font-serif tracking-tight transition-colors ${isScrolled ? 'text-pool-dark' : 'text-pool-dark'}`}>
            HYDRO<span className="text-pool-blue">SCAPES</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={`font-semibold text-sm uppercase tracking-wider hover:text-pool-blue transition-colors relative group ${isScrolled ? 'text-slate-600' : 'text-slate-700'}`}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-pool-blue transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          <button className="px-8 py-3 bg-pool-dark text-white font-bold text-sm uppercase tracking-widest hover:bg-pool-blue transition-all duration-300 rounded-full shadow-lg shadow-pool-dark/20 hover:shadow-pool-blue/40 transform hover:-translate-y-1">
            Book Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-pool-dark p-2 bg-white/50 backdrop-blur-sm rounded-lg"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-100 p-6 flex flex-col gap-6 shadow-xl">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-2xl font-serif text-pool-dark hover:text-pool-blue"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <button className="w-full py-4 bg-pool-blue text-white font-bold uppercase tracking-widest rounded-lg shadow-lg">
            Book Now
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
