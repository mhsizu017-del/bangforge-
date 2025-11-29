import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Features } from './Features';
import { ServerStatus } from './ServerStatus';
import { Button } from './ui/Button';

interface HomeViewProps {
  onReadLore: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onReadLore }) => {
  return (
    <>
      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center justify-center px-6 pt-20 pb-32 overflow-hidden">
        
        <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
          
          <div className="mb-8 animate-fade-in-up flex justify-center">
             <div className="relative w-24 h-24 md:w-32 md:h-32">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-green-500/20 blur-3xl rounded-full animate-pulse"></div>
                
                <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_25px_rgba(34,197,94,0.5)] filter">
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
                    fill="#4b5563"
                    stroke="#d1d5db"
                    strokeWidth="1"
                  />
                  <rect x="35" y="45" width="30" height="5" fill="#9ca3af" /> 
                </svg>
             </div>
          </div>

          <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-4 leading-tight">
            Build With <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-white to-[#D93036]">
              Intention
            </span>
          </h1>

          <p className="text-gray-400 max-w-xl mx-auto mb-10 text-sm md:text-base leading-relaxed">
            Welcome to <strong className="text-white">BangForge</strong>. A forge that does not shape metal, but shapes reality. The world listens to your decisions.
          </p>

          <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
            <Button 
              onClick={() => document.getElementById('join')?.scrollIntoView({ behavior: 'smooth' })}
              fullWidth={true} 
              className="md:w-auto"
            >
              Enter The Forge <ChevronRight className="w-4 h-4" />
            </Button>
            <Button 
              variant="secondary" 
              fullWidth={true} 
              className="md:w-auto"
              onClick={onReadLore}
            >
              Read Origins
            </Button>
          </div>
        </div>
      </header>

      <Features />
      
      {/* Quote Break */}
      <section className="py-20 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
           <h2 className="text-[12rem] md:text-[20rem] font-black text-white/5 whitespace-nowrap">CONSEQUENCES</h2>
        </div>
        <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="text-2xl md:text-4xl font-bold text-white mb-2">"Creation has <span className="text-[#D93036]">Consequences</span>"</h3>
            <div className="h-1 w-20 bg-gradient-to-r from-emerald-500 to-[#D93036] mx-auto mt-6"></div>
        </div>
      </section>

      <ServerStatus />
    </>
  );
};