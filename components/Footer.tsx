import React from 'react';
import { Crown, MessageCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-16 border-t border-white/10 bg-black text-center relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center justify-center">
        
        {/* Owner & Contact Section - Bold & Well Seen */}
        <div className="mb-12 w-full max-w-lg">
          <div className="bg-white/5 border border-white/10 p-8 rounded-lg relative overflow-hidden group hover:border-[#D93036]/50 transition-colors">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D93036] to-transparent opacity-50"></div>
            
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-2 mb-2 text-[#D93036]">
                <Crown className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-widest opacity-80">Server Owner</span>
              </div>
              
              <h3 className="text-4xl md:text-5xl font-black text-white tracking-widest mb-6 drop-shadow-lg">
                YAR1K
              </h3>

              <a 
                href="https://discord.gg/3EH9DRqZ" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#5865F2] hover:bg-[#4752C4] text-white px-8 py-3 rounded font-bold uppercase tracking-wider transition-all transform hover:scale-105 shadow-lg shadow-[#5865F2]/20"
              >
                <MessageCircle className="w-5 h-5" />
                Contact Support
              </a>
            </div>
          </div>
        </div>

        {/* Standard Footer Info */}
        <div className="space-y-2 opacity-60 hover:opacity-100 transition-opacity">
          <p className="text-gray-500 text-xs font-mono uppercase tracking-widest">
            &copy; {new Date().getFullYear()} BangForge. All rights reserved.
          </p>
          <p className="text-gray-700 text-[10px]">
            Not affiliated with Mojang Studios.
          </p>
        </div>

      </div>
    </footer>
  );
};