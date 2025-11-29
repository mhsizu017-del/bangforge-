import React, { useEffect } from 'react';
import { ArrowLeft, Terminal } from 'lucide-react';
import { Button } from './ui/Button';

interface LoreViewProps {
  onBack: () => void;
}

export const LoreView: React.FC<LoreViewProps> = ({ onBack }) => {
  
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-24 px-6 relative z-10">
      <div className="max-w-3xl mx-auto">
        
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors mb-12 text-sm uppercase tracking-widest font-bold"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Entrance
        </button>

        <div className="border-l-2 border-[#D93036] pl-6 mb-12">
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-white mb-2">
            The BangForge
          </h1>
          <div className="text-xs font-mono text-[#D93036]">ARCHIVE_ENTRY_001 // ORIGIN</div>
        </div>

        <article className="prose prose-invert prose-lg max-w-none space-y-8 text-gray-300">
          
          <p className="lead text-xl md:text-2xl text-white font-medium">
            Long before the first player spawned, the world was silent. Not dead—just waiting.
          </p>

          <p>
            Buried deep beneath the overworld lay a structure older than the oceans and wiser than any kingdom that would ever rise: a forge that did not shape metal, but shaped <strong className="text-white">reality</strong>.
          </p>

          <div className="my-12 p-8 bg-white/5 border border-white/10 rounded-lg relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-20">
                <Terminal className="w-12 h-12" />
             </div>
             <p className="italic font-serif text-lg text-white/80 m-0 relative z-10">
               "Legends claim it was created by an ancient order known only as <span className="text-emerald-400 font-bold">The Forgers</span> — beings who could bend the world like molten iron. Every mountain, river, and cave was not formed by nature, but forged with intention."
             </p>
          </div>

          <h3 className="text-2xl font-bold text-white uppercase tracking-wide">The Vanishing</h3>
          <p>
            Then one day, they vanished. Not destroyed. Not defeated. Gone, as though they stepped behind the veil they once controlled.
          </p>

          <h3 className="text-2xl font-bold text-[#D93036] uppercase tracking-wide">The Glitch</h3>
          <p>
            The world remained incomplete — left to decay, glitch, regenerate, and rewrite itself endlessly. Biomes shifted unnaturally. Structures appeared where no builder existed. Something was… <span className="font-mono text-[#D93036] bg-[#D93036]/10 px-1">unfinished</span>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
             <div className="bg-black border border-white/10 p-6">
                <h4 className="font-bold text-emerald-400 mb-2 font-mono">&gt; SYSTEM CHECK: FAILED</h4>
                <h4 className="font-bold text-[#D93036] mb-2 font-mono">&gt; BIOME_ID: UNKNOWN</h4>
                <h4 className="font-bold text-gray-500 font-mono animate-pulse">&gt; REGENERATING SECTOR...</h4>
             </div>
             <div className="flex flex-col justify-center text-sm text-gray-400">
                <p>When you spawned here, the world reacted.</p>
                <p className="mt-2">Paths formed where you walked. Caves opened where you mined. The land began to reshape around your decisions.</p>
             </div>
          </div>

          <p className="text-lg font-medium text-white border-b border-white/10 pb-8">
            As if the BangForge itself had chosen you.
          </p>

          <h3 className="text-2xl font-bold text-white uppercase tracking-wide pt-4">The Cost of Creation</h3>
          <p>
            But power never comes without consequence. Whispers say the Forge remembers the mistakes of past builders. It watches from the unseen. It tests those who touch its power.
          </p>
          <ul className="list-disc pl-5 space-y-2 marker:text-[#D93036]">
            <li>Every creation strengthens the world.</li>
            <li>Every destruction awakens something beneath it.</li>
          </ul>

          <div className="bg-[#D93036]/10 border border-[#D93036] p-8 text-center mt-12 rounded-lg">
            <h3 className="text-xl md:text-3xl font-black uppercase text-white mb-4">You are the Hammer</h3>
            <p className="mb-6 text-white/80">
              BangForge is not just a realm. It is a forge. Build with intention. Shape with purpose. The world listens.
            </p>
            <Button onClick={onBack}>
              Accept The Burden
            </Button>
          </div>

        </article>

      </div>
    </div>
  );
};