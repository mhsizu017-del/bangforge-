import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { LoreView } from './components/LoreView';
import { Footer } from './components/Footer';
import { PageView } from './types';

function App() {
  const [page, setPage] = useState<PageView>('home');

  const handleJoinClick = () => {
    // If not on home, go home then scroll
    if (page !== 'home') {
      setPage('home');
      // Timeout to allow render
      setTimeout(() => {
        document.getElementById('join')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById('join')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#D93036] selection:text-white overflow-x-hidden">
      
      {/* Background Layer */}
      <div className="fixed inset-0 pointer-events-none z-0">
         <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
         <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]"></div>
         <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-[#D93036]/10 to-transparent opacity-50 blur-3xl"></div>
      </div>

      <Navbar 
        currentPage={page} 
        setPage={setPage} 
        onJoinClick={handleJoinClick}
      />

      <main className="relative z-10">
        {page === 'home' ? (
          <HomeView onReadLore={() => setPage('lore')} />
        ) : (
          <LoreView onBack={() => setPage('home')} />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;