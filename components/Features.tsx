import React from 'react';
import { Box, Zap, Crown } from 'lucide-react';
import { FeatureCardProps } from '../types';

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <div className="group relative bg-black/40 border border-white/10 p-8 hover:border-[#D93036]/50 transition-colors duration-500 overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D93036] to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
    
    <div className="mb-6 inline-flex items-center justify-center w-12 h-12 border border-white/10 rounded-sm group-hover:border-[#D93036] group-hover:text-[#D93036] transition-colors text-white/70">
      {icon}
    </div>
    
    <h3 className="text-xl font-bold uppercase text-white mb-4 tracking-wide group-hover:text-glow transition-all">{title}</h3>
    <p className="text-gray-400 leading-relaxed text-sm">
      {description}
    </p>
  </div>
);

export const Features: React.FC = () => {
  const features = [
    {
      icon: <Box className="w-6 h-6" />,
      title: "Shape Reality",
      description: "Biomes shift unnaturally. Structures appear where no builder existed. The land reshapes around your decisions."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "The Glitch",
      description: "The world is unfinished. Left to decay, glitch, regenerate, and rewrite itself endlessly."
    },
    {
      icon: <Crown className="w-6 h-6" />,
      title: "Become The Hammer",
      description: "BangForge is not just a realm. It is a forge. And you are the newest Hammer."
    }
  ];

  return (
    <section className="py-24 relative z-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((feature, idx) => (
          <FeatureCard key={idx} {...feature} />
        ))}
      </div>
    </section>
  );
};