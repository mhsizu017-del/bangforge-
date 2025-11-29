import React, { useState } from 'react';
import { Copy, Check, Wifi, Users, Shield } from 'lucide-react';

export const ServerStatus: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const serverIp = "yar1k.duckdns.org";

  const handleCopy = () => {
    navigator.clipboard.writeText(serverIp);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="join" className="py-24 px-6 relative border-t border-white/5 bg-black/20">
      <div className="max-w-4xl mx-auto text-center">
        
        <div className="mb-12">
          <h2 className="text-3xl md:text-5xl font-bold uppercase mb-4 text-white">
            Join The <span className="text-[#D93036]">Forge</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Connect to the BangForge. Shape reality with others. The world is waiting for its next Hammer.
          </p>
        </div>

        {/* IP Copy Box */}
        <div className="relative group max-w-2xl mx-auto mb-16">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#D93036] to-[#5e1518] opacity-30 group-hover:opacity-75 transition duration-1000 blur rounded-lg"></div>
          <div className="relative bg-[#0a0a0a] border border-white/10 rounded-lg p-2 md:p-4 flex flex-col md:flex-row items-center justify-between gap-4">
            
            <div className="flex items-center gap-4 pl-4 w-full md:w-auto">
              <div className="w-10 h-10 bg-white/5 rounded flex items-center justify-center text-[#D93036] font-mono font-bold text-lg">
                {'>_'}
              </div>
              <div className="text-left">
                <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Server Address</div>
                <div className="text-lg md:text-xl font-mono text-white font-bold tracking-wide">{serverIp}</div>
              </div>
            </div>

            <button 
              onClick={handleCopy}
              className="w-full md:w-auto bg-[#D93036] hover:bg-[#b02227] text-white px-6 py-3 rounded font-bold uppercase text-sm tracking-wider flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? "Copied" : "Copy IP"}
            </button>
          </div>
        </div>

        {/* Status Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          
          <div className="bg-[#0a0a0a] border border-white/10 p-6 rounded-lg">
            <div className="flex justify-between items-start mb-4">
              <Wifi className="text-gray-500 w-6 h-6" />
              <span className="flex items-center gap-2 text-[10px] font-bold uppercase bg-green-500/10 text-green-500 px-2 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                Live
              </span>
            </div>
            <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Status</div>
            <div className="text-2xl font-bold text-white">ONLINE</div>
            <div className="text-xs text-gray-600 mt-1">Latency: 24ms</div>
          </div>

          <div className="bg-[#0a0a0a] border border-white/10 p-6 rounded-lg">
            <div className="flex justify-between items-start mb-4">
              <Users className="text-gray-500 w-6 h-6" />
            </div>
            <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Players</div>
            <div className="text-2xl font-bold text-white">100+</div>
            <div className="text-xs text-gray-600 mt-1">Playing Now</div>
          </div>

          <div className="bg-[#0a0a0a] border border-white/10 p-6 rounded-lg">
            <div className="flex justify-between items-start mb-4">
              <Shield className="text-[#D93036] w-6 h-6" />
            </div>
            <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Version</div>
            <div className="text-2xl font-bold text-white">1.21.10+</div>
            <div className="text-xs text-gray-600 mt-1">Survival & RPG</div>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-white/5 text-center">
             <div className="text-[10px] text-[#D93036] font-mono animate-pulse">
                &gt; WARNING: WORLD REGENERATION ACTIVE
             </div>
             <div className="text-[10px] text-[#D93036]/70 font-mono mt-1">
                &gt; BUILD WITH CAUTION
             </div>
        </div>

      </div>
    </section>
  );
};