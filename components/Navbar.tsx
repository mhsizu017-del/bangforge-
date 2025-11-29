import React, { useState, useEffect } from 'react';
import { Menu, X, Disc } from 'lucide-react';
import { PageView } from '../types';

interface NavbarProps {
  currentPage: PageView;
  setPage: (page: PageView) => void;
  onJoinClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, setPage, onJoinClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', action: () => setPage('home'), active: currentPage === 'home' },
    { label: 'The BangForge', action: () => setPage('lore'), active: currentPage === 'lore' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-md py-3 border-b border-white/10' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo - Custom SVG to match the provided photo (Shield, Anvil, Green Fire) */}
        <div 
          className="flex items-center gap-3 cursor-pointer group" 
          onClick={() => setPage('home')}
        >
          <div className="relative w-12 h-12 md:w-14 md:h-14">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-green-500/20 blur-xl rounded-full group-hover:bg-green-500/40 transition-all duration-500"></div>
            
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg filter group-hover:brightness-110 transition-all">
              {/* Shield Background */}
              <path 
                d="M50 95 C 20 80, 10 55, 10 25 L 50 5 L 90 25 C 90 55, 80 80, 50 95 Z" 
                fill="#1a1a1a" 
                stroke="#333" 
                strokeWidth="2"
              />
              {/* Inner Shield Border */}
              <path 
                d="M50 90 C 25 77, 16 55, 16 28 L 50 12 L 84 28 C 84 55, 75 77, 50 90 Z" 
                fill="none" 
                stroke="#22c55e" 
                strokeWidth="1.5"
                opacity="0.5"
              />
              
              {/* Green Flames */}
              <path 
                d="M35 50 Q 30 30, 40 20 Q 45 30, 48 35 Q 50 15, 60 25 Q 65 35, 65 50 Z" 
                fill="#22c55e"
                className="animate-pulse"
              />
              <path 
                d="M45 50 Q 45 35, 50 25 Q 55 35, 55 50 Z" 
                fill="#86efac"
              />

              {/* Anvil */}
              <path 
                d="M30 50 L 70 50 L 65 65 L 75 65 L 75 75 L 25 75 L 25 65 L 35 65 Z" 
                fill="#4b5563" // Zinc-600
                stroke="#d1d5db" // Gray-300
                strokeWidth="1"
              />
              <rect x="35" y="45" width="30" height="5" fill="#9ca3af" /> 
            </svg>
          </div>

          <div className="flex flex-col justify-center -space-y-1">
            <span className="text-2xl md:text-3xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-gray-100 to-gray-400 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
              BANG
            </span>
            <span className="text-lg md:text-xl font-black tracking-[0.3em] text-white ml-0.5">
              FORGE
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={link.action}
              className={`text-xs font-bold uppercase tracking-widest transition-colors ${
                link.active ? 'text-[#22c55e]' : 'text-gray-400 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
          
          <div className="h-4 w-px bg-white/20 mx-2"></div>
          
          <a 
            href="https://discord.gg/3EH9DRqZ" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-[#5865F2] transition-colors"
          >
            <Disc className="w-4 h-4" />
            Discord
          </a>

          <button 
            onClick={onJoinClick}
            className="ml-4 bg-[#D93036] hover:bg-[#b02227] text-white px-5 py-2 text-xs font-bold uppercase tracking-widest transition-all clip-path-slant shadow-[0_0_10px_rgba(217,48,54,0.3)] hover:shadow-[0_0_20px_rgba(217,48,54,0.5)]"
          >
            Join Order
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="text-white" /> : <Menu className="text-white" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-black border-b border-white/10 p-6 flex flex-col gap-6">
           {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => {
                link.action();
                setMobileMenuOpen(false);
              }}
              className={`text-left text-sm font-bold uppercase tracking-widest ${
                link.active ? 'text-[#22c55e]' : 'text-gray-400 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
          
          <a 
            href="https://discord.gg/3EH9DRqZ" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-left text-gray-400 hover:text-[#5865F2] text-sm font-bold uppercase tracking-widest flex items-center gap-2"
          >
            <Disc className="w-4 h-4" /> Discord
          </a>

           <button 
            onClick={() => {
              onJoinClick();
              setMobileMenuOpen(false);
            }}
            className="text-left text-[#D93036] font-bold uppercase text-sm tracking-widest"
          >
            Join Order
          </button>
        </div>
      )}
    </nav>
  );
};